import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type {
  CommissionType,
  ShopDataJsonb,
  StaffAccountPublic,
  StaffRole,
} from "./commerce-shared";
import type { MallPavilionKey } from "./mall";

export type DbShopRow = {
  id: string;
  name: string;
  phone: string;
  pavilion?: MallPavilionKey | null;
  city?: string | null;
  is_active: boolean;
  commission_type?: CommissionType | null;
  commission_value?: number | null;
  commission_currency?: string | null;
  data?: ShopDataJsonb | null;
  created_at: string;
  updated_at: string;
};

export type DbShopInsert = {
  id: string;
  name: string;
  phone: string;
  pavilion?: MallPavilionKey;
  city?: string;
  is_active?: boolean;
  commission_type?: CommissionType;
  commission_value?: number;
  commission_currency?: string;
  data?: ShopDataJsonb | null;
};

// Note: updated_at is intentionally omitted on UPDATE so the Supabase trigger updates it automatically.
export type DbShopUpdate = Partial<{
  name: string;
  phone: string;
  pavilion: MallPavilionKey;
  city: string;
  is_active: boolean;
  commission_type: CommissionType;
  commission_value: number;
  commission_currency: string;
  data: ShopDataJsonb | null;
}>;

export type DbStaffRow = {
  id: string;
  shop_id: string | null;
  username: string;
  display_name: string;
  role: StaffRole;
  password_hash: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type DbStaffInsert = {
  shop_id: string | null;
  username: string;
  display_name: string;
  role: StaffRole;
  password_hash: string;
  is_active?: boolean;
};

// Note: updated_at is intentionally omitted on UPDATE so the Supabase trigger updates it automatically.
export type DbStaffUpdate = Partial<{
  role: StaffRole;
  display_name: string;
  username: string;
  password_hash: string;
  is_active: boolean;
}>;

type ShopsStaffDatabase = {
  public: {
    Tables: {
      shops: {
        Row: DbShopRow;
        Insert: DbShopInsert;
        Update: DbShopUpdate;
        Relationships: [];
      };
      staff_accounts: {
        Row: DbStaffRow;
        Insert: DbStaffInsert;
        Update: DbStaffUpdate;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

const STAFF_PUBLIC_COLUMNS =
  "id, shop_id, username, display_name, role, is_active, created_at, updated_at" as const;

const SHOP_BASE_COLUMNS = "id, name, phone, is_active, data, created_at, updated_at" as const;

const SHOP_COMMISSION_COLUMNS =
  "id, name, phone, is_active, commission_type, commission_value, commission_currency, data, created_at, updated_at" as const;

const SHOP_FULL_COLUMNS =
  "id, name, phone, pavilion, city, is_active, commission_type, commission_value, commission_currency, data, created_at, updated_at" as const;

const SHOP_COLUMN_TIERS = [SHOP_FULL_COLUMNS, SHOP_COMMISSION_COLUMNS, SHOP_BASE_COLUMNS] as const;

let resolvedShopColumns: (typeof SHOP_COLUMN_TIERS)[number] | null = null;

function isMissingColumnError(
  error: { code?: string; message?: string } | null | undefined,
): boolean {
  if (!error) return false;
  if (error.code === "42703" || error.code === "PGRST204") return true;
  const msg = (error.message ?? "").toLowerCase();
  return msg.includes("column") && (msg.includes("does not exist") || msg.includes("schema cache"));
}

function sanitizeShopPayloadForColumns<T extends Record<string, unknown>>(
  payload: T,
  columns: (typeof SHOP_COLUMN_TIERS)[number],
): Record<string, unknown> {
  const next: Record<string, unknown> = { ...payload };
  if (columns === SHOP_BASE_COLUMNS) {
    delete next["pavilion"];
    delete next["city"];
    delete next["commission_type"];
    delete next["commission_value"];
    delete next["commission_currency"];
  } else if (columns === SHOP_COMMISSION_COLUMNS) {
    delete next["pavilion"];
    delete next["city"];
  }
  return next;
}

function isNewSupabaseApiKey(value: string): boolean {
  return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}

function createSupabaseFetch(supabaseKey: string): typeof fetch {
  return (input, init) => {
    const headers = new Headers(
      typeof Request !== "undefined" && input instanceof Request ? input.headers : undefined,
    );

    if (init?.headers) {
      new Headers(init.headers).forEach((value, key) => headers.set(key, value));
    }

    if (
      isNewSupabaseApiKey(supabaseKey) &&
      headers.get("Authorization") === `Bearer ${supabaseKey}`
    ) {
      headers.delete("Authorization");
    }

    headers.set("apikey", supabaseKey);
    return fetch(input, { ...init, headers });
  };
}

let cachedClient: SupabaseClient<ShopsStaffDatabase> | null = null;
let cachedEnvSignature = "";

function getSupabaseShopsClient(): SupabaseClient<ShopsStaffDatabase> {
  const supabaseUrl = (process.env["SUPABASE_URL"] ?? "").trim();
  const serviceRoleKey = (process.env["SUPABASE_SERVICE_ROLE_KEY"] ?? "").trim();

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing Supabase server configuration: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.",
    );
  }

  const signature = `${supabaseUrl}::${serviceRoleKey.slice(0, 12)}`;
  if (!cachedClient || cachedEnvSignature !== signature) {
    cachedClient = createClient<ShopsStaffDatabase>(supabaseUrl, serviceRoleKey, {
      global: {
        fetch: createSupabaseFetch(serviceRoleKey),
      },
      auth: {
        storage: undefined,
        persistSession: false,
        autoRefreshToken: false,
      },
    });
    cachedEnvSignature = signature;
  }
  return cachedClient;
}

function toPublicStaff(row: Omit<DbStaffRow, "password_hash"> | DbStaffRow): StaffAccountPublic {
  return {
    id: row.id,
    shopId: row.shop_id,
    username: row.username,
    displayName: row.display_name,
    role: row.role,
    isActive: row.is_active,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export const supabaseShopsDal = {
  async listShops(): Promise<DbShopRow[]> {
    const client = getSupabaseShopsClient();
    const tiers = resolvedShopColumns
      ? [resolvedShopColumns, ...SHOP_COLUMN_TIERS.filter((t) => t !== resolvedShopColumns)]
      : [...SHOP_COLUMN_TIERS];

    let lastError: { code?: string; message?: string } | null = null;
    for (const columns of tiers) {
      const { data, error } = await client
        .from("shops")
        .select(columns)
        .order("created_at", { ascending: true });
      if (!error) {
        resolvedShopColumns = columns;
        return (data ?? []) as DbShopRow[];
      }
      lastError = error;
      if (!isMissingColumnError(error)) {
        break;
      }
    }

    console.error("[Supabase DAL] listShops failed:", lastError?.message);
    throw new Error("تعذر قراءة قائمة المحلات من قاعدة البيانات");
  },

  async getShopById(shopId: string): Promise<DbShopRow | null> {
    const client = getSupabaseShopsClient();
    const tiers = resolvedShopColumns
      ? [resolvedShopColumns, ...SHOP_COLUMN_TIERS.filter((t) => t !== resolvedShopColumns)]
      : [...SHOP_COLUMN_TIERS];

    let lastError: { code?: string; message?: string } | null = null;
    for (const columns of tiers) {
      const { data, error } = await client
        .from("shops")
        .select(columns)
        .eq("id", shopId)
        .maybeSingle();
      if (!error) {
        resolvedShopColumns = columns;
        return (data as DbShopRow | null) ?? null;
      }
      lastError = error;
      if (!isMissingColumnError(error)) {
        break;
      }
    }

    console.error("[Supabase DAL] getShopById failed:", lastError?.message);
    throw new Error("تعذر التحقق من بيانات المحل");
  },

  async insertShop(input: DbShopInsert): Promise<DbShopRow> {
    const client = getSupabaseShopsClient();
    const tiers = resolvedShopColumns
      ? [resolvedShopColumns, ...SHOP_COLUMN_TIERS.filter((t) => t !== resolvedShopColumns)]
      : [...SHOP_COLUMN_TIERS];

    let lastError: { code?: string; message?: string } | null = null;
    for (const columns of tiers) {
      const payload = sanitizeShopPayloadForColumns(input, columns) as DbShopInsert;
      const { data, error } = await client.from("shops").insert(payload).select(columns).single();
      if (!error && data) {
        resolvedShopColumns = columns;
        return data as DbShopRow;
      }
      lastError = error;
      if (!isMissingColumnError(error)) {
        break;
      }
    }

    console.error("[Supabase DAL] insertShop failed:", lastError?.message);
    if (lastError?.code === "23505") {
      throw new Error("معرّف المحل مستعمل مسبقاً");
    }
    throw new Error("تعذر حفظ المحل في قاعدة البيانات");
  },

  async updateShop(shopId: string, patch: DbShopUpdate): Promise<DbShopRow> {
    const client = getSupabaseShopsClient();
    const tiers = resolvedShopColumns
      ? [resolvedShopColumns, ...SHOP_COLUMN_TIERS.filter((t) => t !== resolvedShopColumns)]
      : [...SHOP_COLUMN_TIERS];

    let lastError: { code?: string; message?: string } | null = null;
    for (const columns of tiers) {
      const safePatch = sanitizeShopPayloadForColumns(patch, columns) as DbShopUpdate;
      const { data, error } = await client
        .from("shops")
        .update(safePatch)
        .eq("id", shopId)
        .select(columns)
        .maybeSingle();
      if (!error) {
        resolvedShopColumns = columns;
        if (!data) {
          throw new Error("المحل غير موجود");
        }
        return data as DbShopRow;
      }
      lastError = error;
      if (!isMissingColumnError(error)) {
        break;
      }
    }

    console.error("[Supabase DAL] updateShop failed:", lastError?.message);
    throw new Error("تعذر تحديث بيانات المحل");
  },

  async deleteShop(shopId: string): Promise<void> {
    const client = getSupabaseShopsClient();
    const { error } = await client.from("shops").delete().eq("id", shopId);
    if (error) {
      console.error("[Supabase DAL] deleteShop failed:", error.message);
      throw new Error("تعذر التراجع عن إنشاء المحل");
    }
  },

  async listAllPublicStaff(): Promise<StaffAccountPublic[]> {
    const client = getSupabaseShopsClient();
    const { data, error } = await client
      .from("staff_accounts")
      .select(STAFF_PUBLIC_COLUMNS)
      .order("created_at", { ascending: true });
    if (error) {
      console.error("[Supabase DAL] listAllPublicStaff failed:", error.message);
      throw new Error("تعذر قراءة حسابات الطاقم");
    }
    return (data ?? []).map((row) => toPublicStaff(row as Omit<DbStaffRow, "password_hash">));
  },

  async listShopPublicStaff(shopId: string): Promise<StaffAccountPublic[]> {
    const client = getSupabaseShopsClient();
    const { data, error } = await client
      .from("staff_accounts")
      .select(STAFF_PUBLIC_COLUMNS)
      .eq("shop_id", shopId)
      .order("created_at", { ascending: true });
    if (error) {
      console.error("[Supabase DAL] listShopPublicStaff failed:", error.message);
      throw new Error("تعذر قراءة حسابات موظفي المحل");
    }
    return (data ?? []).map((row) => toPublicStaff(row as Omit<DbStaffRow, "password_hash">));
  },

  async findPublicStaffByUsername(username: string): Promise<StaffAccountPublic | null> {
    const client = getSupabaseShopsClient();
    const { data, error } = await client
      .from("staff_accounts")
      .select(STAFF_PUBLIC_COLUMNS)
      .eq("username", username.trim().toLowerCase())
      .maybeSingle();
    if (error) {
      console.error("[Supabase DAL] findPublicStaffByUsername failed:", error.message);
      throw new Error("تعذر التحقق من اسم المستخدم");
    }
    return data ? toPublicStaff(data as Omit<DbStaffRow, "password_hash">) : null;
  },

  async findStaffForAuth(username: string): Promise<DbStaffRow | null> {
    const client = getSupabaseShopsClient();
    const { data, error } = await client
      .from("staff_accounts")
      .select(
        "id, shop_id, username, display_name, role, password_hash, is_active, created_at, updated_at",
      )
      .eq("username", username.trim().toLowerCase())
      .maybeSingle();
    if (error) {
      console.error("[Supabase DAL] findStaffForAuth failed:", error.message);
      throw new Error("تعذر التحقق من بيانات الدخول");
    }
    return (data as DbStaffRow | null) ?? null;
  },

  async findMallOwnerForAuth(): Promise<DbStaffRow | null> {
    const client = getSupabaseShopsClient();
    const { data, error } = await client
      .from("staff_accounts")
      .select(
        "id, shop_id, username, display_name, role, password_hash, is_active, created_at, updated_at",
      )
      .eq("role", "mall_owner")
      .is("shop_id", null)
      .order("created_at", { ascending: true })
      .limit(1)
      .maybeSingle();
    if (error) {
      console.error("[Supabase DAL] findMallOwnerForAuth failed:", error.message);
      throw new Error("تعذر التحقق من حساب صاحب المول");
    }
    return (data as DbStaffRow | null) ?? null;
  },

  async findShopOwnerByShopId(shopId: string): Promise<StaffAccountPublic | null> {
    const client = getSupabaseShopsClient();
    const { data, error } = await client
      .from("staff_accounts")
      .select(STAFF_PUBLIC_COLUMNS)
      .eq("shop_id", shopId)
      .in("role", ["shop_owner", "shop_manager"])
      .order("created_at", { ascending: true });
    if (error) {
      console.error("[Supabase DAL] findShopOwnerByShopId failed:", error.message);
      throw new Error("تعذر قراءة بيانات مسؤول المحل");
    }
    const rows = (data ?? []) as Array<Omit<DbStaffRow, "password_hash">>;
    const preferred =
      rows.find((r) => r.role === "shop_owner") ?? rows.find((r) => r.role === "shop_manager");
    return preferred ? toPublicStaff(preferred) : null;
  },

  async insertStaffAccount(input: DbStaffInsert): Promise<StaffAccountPublic> {
    const client = getSupabaseShopsClient();
    const { data, error } = await client
      .from("staff_accounts")
      .insert({
        ...input,
        username: input.username.trim().toLowerCase(),
      })
      .select(STAFF_PUBLIC_COLUMNS)
      .single();
    if (error || !data) {
      console.error("[Supabase DAL] insertStaffAccount failed:", error?.message);
      if (error?.code === "23505") {
        throw new Error("اسم المستخدم مسجل مسبقاً");
      }
      throw new Error("تعذر إنشاء الحساب في قاعدة البيانات");
    }
    return toPublicStaff(data as Omit<DbStaffRow, "password_hash">);
  },

  async updateStaffAccount(
    id: string,
    patch: DbStaffUpdate,
    shopId?: string,
  ): Promise<StaffAccountPublic> {
    const client = getSupabaseShopsClient();
    const cleanPatch: DbStaffUpdate = {
      ...patch,
      ...(patch.username ? { username: patch.username.trim().toLowerCase() } : {}),
    };
    let query = client.from("staff_accounts").update(cleanPatch).eq("id", id);
    if (shopId) {
      query = query.eq("shop_id", shopId);
    }
    const { data, error } = await query.select(STAFF_PUBLIC_COLUMNS).maybeSingle();
    if (error) {
      console.error("[Supabase DAL] updateStaffAccount failed:", error.message);
      if (error.code === "23505") {
        throw new Error("اسم المستخدم مستعمل مسبقاً");
      }
      throw new Error("تعذر تحديث بيانات الحساب");
    }
    if (!data) {
      throw new Error("الموظف غير موجود ضمن هذا المحل");
    }
    return toPublicStaff(data as Omit<DbStaffRow, "password_hash">);
  },

  async setShopStaffActive(
    shopId: string,
    isActive: boolean,
    roleFilter?: StaffRole,
  ): Promise<void> {
    const client = getSupabaseShopsClient();
    let query = client.from("staff_accounts").update({ is_active: isActive }).eq("shop_id", shopId);
    if (roleFilter) {
      query = query.eq("role", roleFilter);
    }
    const { error } = await query;
    if (error) {
      console.error("[Supabase DAL] setShopStaffActive failed:", error.message);
      throw new Error("تعذر تحديث حالة حساب صاحب المحل");
    }
  },
};
