import type { OrderSource } from "./attribution";
import type { MallPavilionKey } from "./mall";
import type { ShipmentStatus } from "./shipping";

export const STAFF_ROLES = [
  "mall_owner",
  "shop_owner",
  "shop_manager",
  "order_agent",
  "accountant",
] as const;
export type StaffRole = (typeof STAFF_ROLES)[number];

export const SHOP_STAFF_ROLES = [
  "shop_owner",
  "shop_manager",
  "order_agent",
  "accountant",
] as const;
export type ShopStaffRole = (typeof SHOP_STAFF_ROLES)[number];

export const MANAGED_SHOP_STAFF_ROLES = ["shop_manager", "order_agent", "accountant"] as const;
export type ManagedShopStaffRole = (typeof MANAGED_SHOP_STAFF_ROLES)[number];

export const STAFF_ROLE_LABELS: Record<StaffRole, string> = {
  mall_owner: "صاحب المول",
  shop_owner: "صاحب المحل",
  shop_manager: "مدير المحل",
  order_agent: "موظف طلبيات",
  accountant: "محاسب (الديون والمقبوضات)",
};

export const FREE_TRIAL_DAYS = 30;
export const FREE_TRIAL_MAX_PRODUCTS = 30;
export const DEFAULT_MALL_COMMISSION_RATE = 5;

export const ADMIN_WHATSAPP_NUMBER = "213656950534";
export const ADMIN_WHATSAPP_DISPLAY = "+213 656 95 05 34";

export const SHOP_PACKAGE_TYPES = ["free_trial", "monthly", "lifetime"] as const;
export type ShopPackageType = (typeof SHOP_PACKAGE_TYPES)[number];

export type ShopDataJsonb = {
  package_type: ShopPackageType;
  plan_name: string;
  trial_days: number;
  trial_ends_at: string | null;
  max_products: number | null;
  commission_rate: number;
  pavilion?: MallPavilionKey;
  city?: string;
  commission_type?: CommissionType;
  commission_value?: number;
  commission_currency?: string;
  specialty?: string;
  owner_name?: string;
  delivered_sales_total?: number;
  due_commission_total?: number;
  paid_commission_total?: number;
  commission_payments?: CommissionPaymentRecord[];
  recovery_code_hash?: string;
  last_login_at?: string | null;
};

export const DORMANT_SHOP_DAYS = 14;
export type ShopActivityStatus = "active" | "dormant" | "empty";

export function computeShopActivityStatus(
  input: {
    productCount: number;
    lastLoginAt?: string | null;
    createdAt?: string | null;
    isActive: boolean;
  },
  nowMs = Date.now(),
): ShopActivityStatus {
  if (!input.isActive) return "dormant";
  if (input.productCount <= 0) return "empty";
  const refIso = input.lastLoginAt ?? input.createdAt ?? null;
  if (!refIso) return "dormant";
  const refMs = Date.parse(refIso);
  if (!Number.isFinite(refMs)) return "dormant";
  const daysSince = (nowMs - refMs) / 86_400_000;
  return daysSince > DORMANT_SHOP_DAYS ? "dormant" : "active";
}

export type ShopSubscriptionStatus = {
  packageType: ShopPackageType;
  planName: string;
  trialDays: number;
  trialEndsAt: string | null;
  maxProducts: number | null;
  commissionRate: number;
  isTrialExpired: boolean;
};

export function isShopTrialExpired(
  shop: { packageType?: ShopPackageType; trialEndsAt?: string | null },
  nowMs = Date.now(),
): boolean {
  if (shop.packageType !== "free_trial") return false;
  if (!shop.trialEndsAt) return false;
  const endMs = Date.parse(shop.trialEndsAt);
  if (!Number.isFinite(endMs)) return false;
  return nowMs >= endMs;
}

export const COMMISSION_TYPES = ["percentage", "fixed_per_order"] as const;
export type CommissionType = (typeof COMMISSION_TYPES)[number];

export type CommissionPaymentRecord = {
  id: string;
  shopId: string;
  amount: number;
  currency: string;
  note: string;
  recordedBy: string;
  createdAt: string;
};

export type MallOwnerShopSummary = {
  id: string;
  name: string;
  phone: string;
  pavilion: MallPavilionKey;
  city: string;
  isActive: boolean;
  isVip: boolean;
  isVerified?: boolean;
  commercialRegister?: string;
  nif?: string;
  activityProof?: string;
  isLifetimeLicense?: boolean;
  packageType: ShopPackageType;
  planName: string;
  trialDays: number;
  trialEndsAt: string | null;
  maxProducts: number | null;
  isTrialExpired: boolean;
  deliveredSalesTotal: number;
  referralCode: string;
  referredByCode?: string | undefined;
  subscriptionPaidMonth: string | null;
  monthlyPlanPriceDzd: number;
  activeReferredCount: number;
  hasReferralDiscount30: boolean;
  discountedMonthlyFeeDzd: number;
  commissionType: CommissionType;
  commissionValue: number;
  commissionCurrency: string;
  dueCommission: number;
  paidCommission: number;
  remainingCommission: number;
  managerUsername?: string | undefined;
  managerDisplayName?: string | undefined;
  managerActive?: boolean | undefined;
  lastLoginAt?: string | null;
  productCount: number;
  activityStatus: ShopActivityStatus;
  createdAt: string;
  updatedAt: string;
};

export type ReferralInvitedShopItem = {
  shopId: string;
  name: string;
  pavilion: MallPavilionKey;
  isActive: boolean;
  isPaidThisMonth: boolean;
  isQualified: boolean;
};

export type ShopReferralStatus = {
  shopId: string;
  shopName: string;
  referralCode: string;
  targetCount: 3;
  activeCount: number;
  discountPercent: number;
  discountActive: boolean;
  currentMonth: string;
  baseMonthlyFeeDzd: number;
  finalMonthlyFeeDzd: number;
  alertMessage: string | null;
  invitedShops: ReferralInvitedShopItem[];
};

export type PublicShopFlag = {
  id: string;
  isActive: boolean;
  isVip: boolean;
  isTrialExpired?: boolean;
};

export type PendingShopRegistrationResult = {
  shopId: string;
  shopName: string;
  ownerName: string;
  phone: string;
  pavilion: MallPavilionKey;
  city: string;
  specialty: string;
  planId: ShopPackageType;
  planName: string;
  isActive: false;
  createdAt: string;
  recoveryCode?: string;
};

export type MallOwnerOverview = {
  shops: MallOwnerShopSummary[];
  supabaseConfigured?: boolean;
  totals: {
    totalDue: number;
    totalPaid: number;
    totalRemaining: number;
    currency: string;
  };
};

export type StaffAccountPublic = {
  id: string;
  shopId: string | null;
  username: string;
  displayName: string;
  role: StaffRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type PublicSessionInfo = {
  token: string;
  username: string;
  displayName: string;
  role: StaffRole;
  shopId: string | null;
  shopName?: string | undefined;
  subscription?: ShopSubscriptionStatus | undefined;
};

export type InvoiceItem = {
  code: string;
  name: string;
  qty: number;
  priceU: number;
  total: number;
};

export type InvoiceRecord = {
  id: string;
  shopId: string;
  factureNumber: string;
  orderNumber: string;
  customerPhoneKey: string;
  customerName: string;
  customerPhone: string;
  wilaya: string;
  currency: string;
  items: InvoiceItem[];
  ancienSolde: number;
  totalAmount: number;
  versement: number;
  nouveauSolde: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

export type CustomerPaymentEntry = {
  id: string;
  shopId: string;
  customerPhoneKey: string;
  invoiceNumber?: string | undefined;
  entryType: "invoice" | "versement" | "adjustment";
  amount: number;
  balanceAfter: number;
  currency: string;
  note: string;
  recordedBy: string;
  createdAt: string;
};

export type CustomerLedger = {
  shopId: string;
  phoneKey: string;
  displayPhone: string;
  fullName: string;
  wilaya: string;
  currentBalance: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
};

export type CustomerLedgerWithHistory = CustomerLedger & {
  invoices: InvoiceRecord[];
  payments: CustomerPaymentEntry[];
};

export type SheetsSyncStatus = "idle" | "synced" | "failed";

export type OrderAttributionRecord = {
  shopId: string;
  orderNumber: string;
  source: OrderSource;
  sheetsSyncStatus: SheetsSyncStatus;
  sheetsSyncError?: string | undefined;
  syncedAt?: string | undefined;
  createdAt: string;
};

export type DailySummary = {
  dateIso: string;
  salesToday: number;
  collectedToday: number;
  totalDebts: number;
  ordersTodayCount: number;
  bySource: Record<OrderSource, number>;
  currency: string;
};

export type TrackingRecord = {
  order_number: string;
  tracking_number: string;
  shop_name: string;
  phone: string;
  country: string;
  wilaya: string;
  carrier: string;
  shipping_duration: string;
  total_weight_kg: number;
  shipping_cost: number;
  grand_total: number;
  currency: string;
  customs_included: boolean;
  payment_mode: "cod_domestic" | "manual_admin_confirmation";
  payment_method_note: string;
  shipment_status: ShipmentStatus;
  duplicate_warning?: boolean | undefined;
  previous_order_number?: string | undefined;
  stock_deducted?: boolean | undefined;
  commune?: string | undefined;
  city?: string | undefined;
  district?: string | undefined;
  postal_code?: string | undefined;
  source?: OrderSource | undefined;
  facture_number?: string | undefined;
  sheets_sync_status?: SheetsSyncStatus | undefined;
  is_direct_pos?: boolean | undefined;
  items?:
    | Array<{
        code: string;
        name: string;
        quantity: number;
        unit_price: number;
        total_amount: number;
      }>
    | undefined;
  shop_id?: string | undefined;
  sender_name?: string | undefined;
  sender_commercial_register?: string | undefined;
  sender_phone?: string | undefined;
  sender_city?: string | undefined;
  created_at: string;
  updated_at: string;
};

export type AdminAuthStatus = {
  demoMode: boolean;
  previewBypassEnabled: boolean;
  envPasswordConfigured: boolean;
  passwordClaimed: boolean;
  optionalServices: {
    supabase: boolean;
    telegram: boolean;
    resend: boolean;
    sheets: boolean;
  };
};
