-- =============================================================================
-- Hadjer Mall Global — Multi-Tenant Supabase Schema with Strict RLS Isolation
-- Execute manually in Supabase SQL Editor when connecting a live database.
-- Kept outside supabase/migrations/ until Supabase linking is configured.
--
-- SECURITY MODEL:
-- 1. mall_owner:
--    - CAN read/create/update ONLY shops metadata (name, phone, status, commission rule)
--    - CAN read/create shop_commission_payments
--    - CAN call get_mall_owner_shops_summary() which returns ONLY
--      (id, name, phone, is_active, commission_type, commission_value,
--       due_commission, paid_commission, remaining_commission)
--      — ZERO orders, ZERO order count, ZERO customers, ZERO products,
--        ZERO debts, ZERO sales totals.
--    - DENIED at RLS level on ALL shop data tables (orders, customers,
--      products, invoices, payments, commissions detail, settings, pixels,
--      blocked phones, abandoned carts).
-- 2. shop_manager / order_agent / accountant:
--    - Scoped strictly to their own shop_id (auth.jwt() ->> 'shop_id')
--    - Blocked automatically when their shop is deactivated (is_active = false)
-- =============================================================================

create extension if not exists "pgcrypto";

-- Helper functions reading verified JWT claims from the authenticated session
create or replace function public.app_current_role()
returns text
language sql
stable
as $$
  select coalesce(auth.jwt() ->> 'app_role', 'anon');
$$;

create or replace function public.app_current_shop_id()
returns text
language sql
stable
as $$
  select nullif(auth.jwt() ->> 'shop_id', '');
$$;

-- Sequential, non-repeating invoice counter (Facture N°)
create sequence if not exists public.invoice_number_seq start 1 increment 1;

-- 1. Shops directory & commission configuration (owned by mall_owner)
create table if not exists public.shops (
  id text primary key,
  name text not null,
  phone text not null,
  pavilion text not null default 'dz' check (pavilion in ('dz', 'cn', 'tr', 'fr', 'tn')),
  city text not null default '',
  is_active boolean not null default true,
  commission_type text not null default 'percentage' check (commission_type in ('percentage', 'fixed_per_order')),
  commission_value numeric(14, 2) not null default 5 check (commission_value >= 0),
  commission_currency text not null default 'DZD',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.app_is_shop_active(target_shop_id text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.shops s where s.id = target_shop_id and s.is_active = true
  );
$$;

-- 2. Server-side per-order commission ledger (calculated from delivered orders ONLY)
--    NO SELECT policy for mall_owner so individual order details/counts NEVER leak.
create table if not exists public.shop_commissions (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null references public.shops(id) on delete cascade,
  order_number text not null,
  delivered_subtotal numeric(14, 2) not null default 0,
  commission_type text not null check (commission_type in ('percentage', 'fixed_per_order')),
  commission_rate numeric(14, 2) not null default 0,
  commission_amount numeric(14, 2) not null default 0,
  currency text not null default 'DZD',
  status text not null check (status in ('accrued', 'cancelled')) default 'accrued',
  updated_at timestamptz not null default now(),
  unique (shop_id, order_number)
);

-- 3. Commission payments recorded by mall_owner (no order details)
create table if not exists public.shop_commission_payments (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null references public.shops(id) on delete cascade,
  amount numeric(14, 2) not null check (amount > 0),
  currency text not null default 'DZD',
  note text not null default '',
  recorded_by text not null,
  created_at timestamptz not null default now()
);

-- 4. Staff accounts scoped by role and shop_id (shop_id is NULL only for mall_owner)
create table if not exists public.staff_accounts (
  id uuid primary key default gen_random_uuid(),
  shop_id text references public.shops(id) on delete cascade,
  username text not null unique check (char_length(username) between 3 and 40),
  display_name text not null,
  role text not null check (role in ('mall_owner', 'shop_manager', 'order_agent', 'accountant')),
  password_hash text not null, -- scrypt salt:hash format
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (
    (role = 'mall_owner' and shop_id is null) or
    (role <> 'mall_owner' and shop_id is not null)
  )
);

-- 5. Per-shop products
create table if not exists public.shop_products (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null references public.shops(id) on delete cascade,
  code text not null,
  name text not null,
  category text not null,
  subcategory text not null default '',
  unit_price numeric(14, 2) not null default 0,
  retail_price numeric(14, 2),
  wholesale_price numeric(14, 2),
  stock_qty integer not null default 0,
  purchase_cost_dzd numeric(14, 2) not null default 0,
  status text not null default 'available',
  is_active boolean not null default true,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (shop_id, code)
);

-- 6. Per-shop customers & debt balance ledger
create table if not exists public.customers (
  shop_id text not null references public.shops(id) on delete cascade,
  phone_key text not null,
  display_phone text not null,
  full_name text not null,
  wilaya text not null default '',
  current_balance numeric(14, 2) not null default 0,
  currency text not null default 'DZD',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (shop_id, phone_key)
);

-- 7. Per-shop orders
create table if not exists public.shop_orders (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null references public.shops(id) on delete cascade,
  order_number text not null unique,
  tracking_number text not null,
  customer_name text not null,
  customer_phone text not null,
  country text not null default 'الجزائر',
  wilaya text not null default '',
  shipment_status text not null default 'new',
  subtotal numeric(14, 2) not null default 0,
  shipping_cost numeric(14, 2) not null default 0,
  grand_total numeric(14, 2) not null default 0,
  currency text not null default 'DZD',
  items jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 8. Thermal Sale Invoices (Bon de Vente - 80mm) scoped per shop
create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null references public.shops(id) on delete cascade,
  facture_number text not null unique default (
    'BV-' || to_char(now(), 'YYYY') || '-' || lpad(nextval('public.invoice_number_seq')::text, 5, '0')
  ),
  order_number text not null unique,
  customer_phone_key text not null,
  customer_name text not null,
  customer_phone text not null,
  wilaya text not null default '',
  currency text not null default 'DZD',
  items jsonb not null default '[]'::jsonb,
  ancien_solde numeric(14, 2) not null default 0,
  total_amount numeric(14, 2) not null default 0,
  versement numeric(14, 2) not null default 0,
  nouveau_solde numeric(14, 2) not null default 0, -- ancien_solde + total_amount - versement
  created_by text not null default 'system',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (shop_id, customer_phone_key) references public.customers(shop_id, phone_key) on delete restrict
);

-- 9. Per-shop customer payment history
create table if not exists public.customer_payments (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null references public.shops(id) on delete cascade,
  customer_phone_key text not null,
  invoice_number text references public.invoices(facture_number) on delete set null,
  entry_type text not null check (entry_type in ('invoice', 'versement', 'adjustment')),
  amount numeric(14, 2) not null,
  balance_after numeric(14, 2) not null,
  currency text not null default 'DZD',
  note text not null default '',
  recorded_by text not null,
  created_at timestamptz not null default now(),
  foreign key (shop_id, customer_phone_key) references public.customers(shop_id, phone_key) on delete cascade
);

-- 10. Per-shop order attribution & Google Sheets sync
create table if not exists public.order_attribution (
  shop_id text not null references public.shops(id) on delete cascade,
  order_number text primary key,
  source text not null check (source in ('facebook', 'tiktok', 'direct')) default 'direct',
  sheets_sync_status text not null check (sheets_sync_status in ('idle', 'synced', 'failed')) default 'idle',
  sheets_sync_error text,
  synced_at timestamptz,
  created_at timestamptz not null default now()
);

-- 11. Per-shop settings (Meta Pixel, TikTok Pixel, Sheets Webhook — kept private per shop)
create table if not exists public.shop_settings (
  shop_id text primary key references public.shops(id) on delete cascade,
  meta_pixel_id text not null default '',
  tiktok_pixel_id text not null default '',
  sheets_webhook_url text not null default '',
  updated_at timestamptz not null default now()
);

-- 12. Per-shop blocked phones & abandoned carts
create table if not exists public.shop_blocked_phones (
  shop_id text not null references public.shops(id) on delete cascade,
  phone_key text not null,
  display_phone text not null,
  reason text not null default '',
  blocked_at timestamptz not null default now(),
  primary key (shop_id, phone_key)
);

create table if not exists public.shop_abandoned_carts (
  id uuid primary key default gen_random_uuid(),
  shop_id text not null references public.shops(id) on delete cascade,
  phone_key text not null,
  phone text not null,
  customer_name text not null,
  estimated_total numeric(14, 2) not null default 0,
  currency text not null default 'DZD',
  consent_given boolean not null check (consent_given = true),
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (shop_id, phone_key)
);

-- =============================================================================
-- Enable Row Level Security (RLS) on EVERY table
-- =============================================================================
alter table public.shops enable row level security;
alter table public.shop_commissions enable row level security;
alter table public.shop_commission_payments enable row level security;
alter table public.staff_accounts enable row level security;
alter table public.shop_products enable row level security;
alter table public.customers enable row level security;
alter table public.shop_orders enable row level security;
alter table public.invoices enable row level security;
alter table public.customer_payments enable row level security;
alter table public.order_attribution enable row level security;
alter table public.shop_settings enable row level security;
alter table public.shop_blocked_phones enable row level security;
alter table public.shop_abandoned_carts enable row level security;

-- SHOPS: mall_owner manages all; active shop users see ONLY their own shop row
create policy "mall_owner_manage_shops" on public.shops
  for all using (public.app_current_role() = 'mall_owner')
  with check (public.app_current_role() = 'mall_owner');

create policy "shop_user_read_own_shop" on public.shops
  for select using (
    id = public.app_current_shop_id()
    and is_active = true
  );

-- COMMISSION DETAIL LEDGER: server-only (NEVER readable by mall_owner directly!)
create policy "deny_direct_commission_rows" on public.shop_commissions
  for all using (false);

-- COMMISSION PAYMENTS: mall_owner can view/insert; shop_manager can view own shop payouts
create policy "mall_owner_manage_commission_payments" on public.shop_commission_payments
  for all using (public.app_current_role() = 'mall_owner')
  with check (public.app_current_role() = 'mall_owner');

create policy "shop_manager_read_own_commission_payments" on public.shop_commission_payments
  for select using (
    public.app_current_role() = 'shop_manager'
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  );

-- STAFF ACCOUNTS: mall_owner manages ONLY shop_manager accounts; shop_manager manages own shop staff
create policy "mall_owner_manage_shop_managers" on public.staff_accounts
  for all using (public.app_current_role() = 'mall_owner' and role = 'shop_manager')
  with check (public.app_current_role() = 'mall_owner' and role = 'shop_manager' and shop_id is not null);

create policy "shop_manager_manage_own_staff" on public.staff_accounts
  for all using (
    public.app_current_role() = 'shop_manager'
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  )
  with check (
    public.app_current_role() = 'shop_manager'
    and shop_id = public.app_current_shop_id()
    and role in ('shop_manager', 'order_agent', 'accountant')
  );

-- SHOP DATA TABLES — mall_owner is STRICTLY EXCLUDED from every single policy below!
create policy "shop_isolate_products" on public.shop_products
  for all using (
    public.app_current_role() in ('shop_manager', 'order_agent')
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  )
  with check (
    public.app_current_role() = 'shop_manager'
    and shop_id = public.app_current_shop_id()
  );

create policy "shop_isolate_customers" on public.customers
  for all using (
    public.app_current_role() in ('shop_manager', 'accountant')
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  )
  with check (
    public.app_current_role() in ('shop_manager', 'accountant')
    and shop_id = public.app_current_shop_id()
  );

create policy "shop_isolate_orders" on public.shop_orders
  for all using (
    public.app_current_role() in ('shop_manager', 'order_agent', 'accountant')
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  )
  with check (
    public.app_current_role() in ('shop_manager', 'order_agent')
    and shop_id = public.app_current_shop_id()
  );

create policy "shop_isolate_invoices" on public.invoices
  for all using (
    public.app_current_role() in ('shop_manager', 'order_agent', 'accountant')
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  )
  with check (
    public.app_current_role() in ('shop_manager', 'accountant')
    and shop_id = public.app_current_shop_id()
  );

create policy "shop_isolate_payments" on public.customer_payments
  for all using (
    public.app_current_role() in ('shop_manager', 'accountant')
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  )
  with check (
    public.app_current_role() in ('shop_manager', 'accountant')
    and shop_id = public.app_current_shop_id()
  );

create policy "shop_isolate_attribution" on public.order_attribution
  for all using (
    public.app_current_role() in ('shop_manager', 'order_agent', 'accountant')
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  );

create policy "shop_isolate_settings" on public.shop_settings
  for all using (
    public.app_current_role() = 'shop_manager'
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  )
  with check (
    public.app_current_role() = 'shop_manager'
    and shop_id = public.app_current_shop_id()
  );

create policy "shop_isolate_blocked_phones" on public.shop_blocked_phones
  for all using (
    public.app_current_role() in ('shop_manager', 'order_agent')
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  );

create policy "shop_isolate_abandoned_carts" on public.shop_abandoned_carts
  for all using (
    public.app_current_role() in ('shop_manager', 'order_agent')
    and shop_id = public.app_current_shop_id()
    and public.app_is_shop_active(shop_id)
  );

-- =============================================================================
-- Automatic server-side commission trigger on delivered / returned orders
-- =============================================================================
create or replace function public.sync_shop_commission_on_order()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_type text;
  v_rate numeric(14, 2);
  v_currency text;
  v_amount numeric(14, 2);
begin
  select commission_type, commission_value, commission_currency
    into v_type, v_rate, v_currency
    from public.shops
    where id = new.shop_id;

  if new.shipment_status = 'delivered' then
    v_amount := case
      when v_type = 'percentage' then round((new.subtotal * v_rate / 100.0), 2)
      else v_rate
    end;
    insert into public.shop_commissions (
      shop_id, order_number, delivered_subtotal, commission_type,
      commission_rate, commission_amount, currency, status, updated_at
    ) values (
      new.shop_id, new.order_number, new.subtotal, v_type,
      v_rate, v_amount, v_currency, 'accrued', now()
    )
    on conflict (shop_id, order_number) do update set
      delivered_subtotal = excluded.delivered_subtotal,
      commission_type = excluded.commission_type,
      commission_rate = excluded.commission_rate,
      commission_amount = excluded.commission_amount,
      status = 'accrued',
      updated_at = now();
  else
    update public.shop_commissions
      set status = 'cancelled', updated_at = now()
      where shop_id = new.shop_id and order_number = new.order_number;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_sync_shop_commission on public.shop_orders;
create trigger trg_sync_shop_commission
  after insert or update of shipment_status, subtotal on public.shop_orders
  for each row execute function public.sync_shop_commission_on_order();

-- =============================================================================
-- Safe Aggregate RPC for mall_owner:
-- Returns ONLY shop directory metadata and Due / Paid / Remaining commissions.
-- NEVER returns order counts, order IDs, sales amounts, customers, or products.
-- =============================================================================
create or replace function public.get_mall_owner_shops_summary()
returns table (
  shop_id text,
  shop_name text,
  phone text,
  is_active boolean,
  commission_type text,
  commission_value numeric(14, 2),
  commission_currency text,
  due_commission numeric(14, 2),
  paid_commission numeric(14, 2),
  remaining_commission numeric(14, 2)
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if public.app_current_role() <> 'mall_owner' then
    raise exception 'Access denied: mall_owner role required';
  end if;

  return query
  select
    s.id,
    s.name,
    s.phone,
    s.is_active,
    s.commission_type,
    s.commission_value,
    s.commission_currency,
    coalesce((
      select sum(c.commission_amount) from public.shop_commissions c
      where c.shop_id = s.id and c.status = 'accrued'
    ), 0)::numeric(14, 2) as due_commission,
    coalesce((
      select sum(p.amount) from public.shop_commission_payments p
      where p.shop_id = s.id
    ), 0)::numeric(14, 2) as paid_commission,
    (
      coalesce((
        select sum(c.commission_amount) from public.shop_commissions c
        where c.shop_id = s.id and c.status = 'accrued'
      ), 0) -
      coalesce((
        select sum(p.amount) from public.shop_commission_payments p
        where p.shop_id = s.id
      ), 0)
    )::numeric(14, 2) as remaining_commission
  from public.shops s
  order by s.created_at asc;
end;
$$;

-- Helpful indexes
create index if not exists idx_shop_commissions_shop_status on public.shop_commissions(shop_id, status);
create index if not exists idx_shop_commission_payments_shop on public.shop_commission_payments(shop_id, created_at desc);
create index if not exists idx_staff_shop on public.staff_accounts(shop_id);
create index if not exists idx_shop_orders_shop on public.shop_orders(shop_id, created_at desc);
create index if not exists idx_invoices_shop_customer on public.invoices(shop_id, customer_phone_key);
create index if not exists idx_payments_shop_customer on public.customer_payments(shop_id, customer_phone_key, created_at desc);
create index if not exists idx_attribution_shop_source on public.order_attribution(shop_id, source);
