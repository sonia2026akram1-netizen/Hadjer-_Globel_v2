import { createHash, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { assertAdminPassword, getConfiguredAdminPasscode } from "./admin.server";
import type { OrderSource } from "./attribution";
import type { OrderReceipt } from "./catalog";
import {
  COMMISSION_TYPES,
  MANAGED_SHOP_STAFF_ROLES,
  SHOP_STAFF_ROLES,
  STAFF_ROLES,
  STAFF_ROLE_LABELS,
  type CommissionPaymentRecord,
  type CommissionType,
  type CustomerLedger,
  type CustomerLedgerWithHistory,
  type CustomerPaymentEntry,
  type DailySummary,
  type InvoiceItem,
  type InvoiceRecord,
  type ManagedShopStaffRole,
  type MallOwnerOverview,
  type MallOwnerShopSummary,
  type OrderAttributionRecord,
  type PublicSessionInfo,
  type PublicShopFlag,
  type ReferralInvitedShopItem,
  type SheetsSyncStatus,
  type ShopReferralStatus,
  type ShopStaffRole,
  type StaffAccountPublic,
  type StaffRole,
} from "./commerce-shared";
import { INITIAL_MALL_SHOPS, getProductShop, type MallPavilionKey } from "./mall";
import { hasSupabaseAdminEnv } from "./mock-store.server";
import { normalizePhoneKey } from "./phone";
import { validateSheetsWebhookUrl } from "./sheets.server";
import { supabaseShopsDal, type DbShopRow } from "./supabase-shops-dal.server";

export {
  COMMISSION_TYPES,
  MANAGED_SHOP_STAFF_ROLES,
  SHOP_STAFF_ROLES,
  STAFF_ROLES,
  STAFF_ROLE_LABELS,
  type CommissionPaymentRecord,
  type CommissionType,
  type CustomerLedger,
  type CustomerLedgerWithHistory,
  type CustomerPaymentEntry,
  type DailySummary,
  type InvoiceItem,
  type InvoiceRecord,
  type ManagedShopStaffRole,
  type MallOwnerOverview,
  type MallOwnerShopSummary,
  type OrderAttributionRecord,
  type PublicSessionInfo,
  type PublicShopFlag,
  type ReferralInvitedShopItem,
  type SheetsSyncStatus,
  type ShopReferralStatus,
  type ShopStaffRole,
  type StaffAccountPublic,
  type StaffRole,
};

export type ShopRecord = {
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
  referralCode: string;
  referredByCode?: string | undefined;
  subscriptionPaidMonth: string | null;
  monthlyPlanPriceDzd: number;
  commissionType: CommissionType;
  commissionValue: number;
  commissionCurrency: string;
  createdAt: string;
  updatedAt: string;
};

type ShopExtraMeta = {
  isVip?: boolean;
  isVerified?: boolean;
  commercialRegister?: string;
  nif?: string;
  activityProof?: string;
  isLifetimeLicense?: boolean;
  referralCode?: string;
  referredByCode?: string;
  subscriptionPaidMonth?: string | null;
  monthlyPlanPriceDzd?: number;
};

export const REFERRAL_TARGET_SHOPS = 3;
export const REFERRAL_DISCOUNT_PERCENT = 30;
export const DEFAULT_MONTHLY_PLAN_PRICE_DZD = 15000;

export function getCurrentBillingMonth(referenceDate = new Date()): string {
  return referenceDate.toISOString().slice(0, 7);
}

export function computeMonthlyFeeWithReferral(
  baseMonthlyFeeDzd: number,
  activeQualifiedReferrals: number,
): { hasDiscount30: boolean; discountPercent: number; finalMonthlyFeeDzd: number } {
  const hasDiscount30 = activeQualifiedReferrals >= REFERRAL_TARGET_SHOPS;
  const discountPercent = hasDiscount30 ? REFERRAL_DISCOUNT_PERCENT : 0;
  const finalMonthlyFeeDzd = hasDiscount30
    ? Number((baseMonthlyFeeDzd * (1 - REFERRAL_DISCOUNT_PERCENT / 100)).toFixed(2))
    : Number(baseMonthlyFeeDzd.toFixed(2));
  return { hasDiscount30, discountPercent, finalMonthlyFeeDzd };
}

// Strictly server-internal — NEVER returned to mall_owner.
type CommissionLedgerEntry = {
  shopId: string;
  orderNumber: string;
  deliveredSubtotal: number;
  commissionType: CommissionType;
  commissionRate: number;
  commissionAmount: number;
  currency: string;
  status: "accrued" | "cancelled";
  updatedAt: string;
};

type StaffAccountRecord = StaffAccountPublic & {
  passwordHash: string;
};

export type AuthSession = {
  token: string;
  userId: string;
  username: string;
  displayName: string;
  role: StaffRole;
  shopId: string | null;
  shopName?: string | undefined;
  expiresAt: number;
};

export const DEFAULT_SHOP_ID = INITIAL_MALL_SHOPS[0]?.id ?? "dar-hadjer-dz";

export const createShopWithManagerSchema = z
  .object({
    name: z.string().trim().min(2, "اكتب اسم المحل").max(100),
    phone: z.string().trim().min(6, "أدخل رقم هاتف صحيح").max(24),
    pavilion: z.enum(["dz", "cn", "tr", "fr", "tn"]).default("dz"),
    city: z.string().trim().max(80).default(""),
    referredByCode: z.string().trim().toUpperCase().max(24).optional(),
    isVip: z.boolean().optional(),
    commissionType: z.enum(COMMISSION_TYPES).default("percentage"),
    commissionValue: z.number().min(0, "قيمة العمولة يجب أن تكون موجبة").max(1_000_000),
    commissionCurrency: z.enum(["DZD", "EUR", "USD", "TRY", "TND"]).default("DZD"),
    managerDisplayName: z.string().trim().min(2, "اكتب اسم صاحب المحل").max(80),
    managerUsername: z
      .string()
      .trim()
      .toLowerCase()
      .regex(/^[a-z0-9_.-]{3,32}$/, "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً"),
    managerPassword: z.string().min(8, "كلمة المرور 8 أحرف على الأقل").max(120),
  })
  .refine((val) => val.commissionType !== "percentage" || val.commissionValue <= 100, {
    message: "نسبة العمولة لا تتجاوز 100%",
    path: ["commissionValue"],
  });

export const updateShopCommissionSchema = z
  .object({
    shopId: z.string().trim().min(2).max(80),
    commissionType: z.enum(COMMISSION_TYPES),
    commissionValue: z.number().min(0).max(1_000_000),
    commissionCurrency: z.enum(["DZD", "EUR", "USD", "TRY", "TND"]).default("DZD"),
  })
  .refine((val) => val.commissionType !== "percentage" || val.commissionValue <= 100, {
    message: "نسبة العمولة لا تتجاوز 100%",
    path: ["commissionValue"],
  });

export const assignShopManagerSchema = z.object({
  shopId: z.string().trim().min(2).max(80),
  displayName: z.string().trim().min(2, "اكتب اسم صاحب المحل").max(80),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_.-]{3,32}$/, "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً"),
  password: z.string().min(8, "كلمة المرور 8 أحرف على الأقل").max(120),
});

export const recordCommissionPaymentSchema = z.object({
  shopId: z.string().trim().min(2).max(80),
  amount: z.number().positive("أدخل مبلغاً أكبر من صفر").max(50_000_000),
  note: z.string().trim().max(160).default(""),
});

export const createStaffSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_.-]{3,32}$/, "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً"),
  displayName: z.string().trim().min(2, "اكتب اسم الموظف").max(80),
  role: z.enum(MANAGED_SHOP_STAFF_ROLES),
  password: z.string().min(8, "كلمة المرور 8 أحرف على الأقل").max(120),
});

export const updateStaffSchema = z.object({
  id: z.string().trim().min(3).max(80),
  role: z.enum(MANAGED_SHOP_STAFF_ROLES).optional(),
  isActive: z.boolean().optional(),
  newPassword: z.string().min(8).max(120).optional(),
});

export const recordPaymentSchema = z.object({
  phoneKey: z.string().trim().min(3).max(60),
  amount: z.number().positive("أدخل مبلغاً أكبر من صفر").max(50_000_000),
  invoiceNumber: z.string().trim().max(40).optional(),
  note: z.string().trim().max(160).default(""),
});

export const updateInvoiceVersementSchema = z.object({
  orderNumber: z.string().trim().min(3).max(40),
  versement: z.number().min(0).max(50_000_000),
  note: z.string().trim().max(160).default(""),
});

export function hashStaffPassword(password: string): string {
  return bcrypt.hashSync(password, 10);
}

export function verifyStaffPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.startsWith("$2")) return false;
  return bcrypt.compareSync(password, storedHash);
}

export function computeNouveauSolde(
  ancienSolde: number,
  totalAmount: number,
  versement: number,
): number {
  return Number((ancienSolde + totalAmount - versement).toFixed(2));
}

export function computeCommissionAmount(
  commissionType: CommissionType,
  commissionValue: number,
  deliveredSubtotal: number,
): number {
  if (commissionType === "percentage") {
    return Number(((Math.max(0, deliveredSubtotal) * commissionValue) / 100).toFixed(2));
  }
  return Number(Math.max(0, commissionValue).toFixed(2));
}

function getSafePhoneKey(phone: string, countryHint?: string): string {
  const key = normalizePhoneKey(phone, countryHint ?? "DZ");
  if (key.length >= 6) return key;
  return phone.replace(/\D/g, "") || createHash("sha256").update(phone).digest("hex").slice(0, 12);
}

function customerMapKey(shopId: string, phoneKey: string): string {
  return `${shopId}::${phoneKey}`;
}

function commissionMapKey(shopId: string, orderNumber: string): string {
  return `${shopId}::${orderNumber.toUpperCase()}`;
}

function slugifyShopId(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);
  const suffix = randomBytes(3).toString("hex");
  return base ? `${base}-${suffix}` : `shop-${suffix}`;
}

function defaultReferralCodeForShopId(shopId: string): string {
  const hash = createHash("sha256").update(shopId).digest("hex").slice(0, 6).toUpperCase();
  return `HM-${hash}`;
}

export function resolveOrderShopId(receipt: Pick<OrderReceipt, "items">): string {
  const firstCode = receipt.items[0]?.code;
  if (!firstCode) return DEFAULT_SHOP_ID;
  return getProductShop(firstCode)?.id ?? DEFAULT_SHOP_ID;
}

export function resolveOrderSubtotalsByShop(
  items: ReadonlyArray<{ code: string; total_amount: number }>,
): Map<string, number> {
  const map = new Map<string, number>();
  for (const item of items) {
    const shopId = getProductShop(item.code)?.id ?? DEFAULT_SHOP_ID;
    map.set(shopId, Number(((map.get(shopId) ?? 0) + item.total_amount).toFixed(2)));
  }
  return map;
}

export interface CommerceRepository {
  // Mall owner shop directory & commission operations (shops & staff backed by Supabase DAL when configured)
  getShop(shopId: string): Promise<ShopRecord | null>;
  listActivePublicShops(): Promise<ShopRecord[]>;
  listPublicShopFlags(): Promise<PublicShopFlag[]>;
  isShopActive(shopId: string): Promise<boolean>;
  getMallOwnerOverview(): Promise<MallOwnerOverview>;
  createShopWithManager(
    input: z.infer<typeof createShopWithManagerSchema>,
  ): Promise<MallOwnerShopSummary>;
  setShopActive(shopId: string, isActive: boolean): Promise<MallOwnerShopSummary>;
  setShopVip(shopId: string, isVip: boolean): Promise<MallOwnerShopSummary>;
  setShopVerified(shopId: string, isVerified: boolean): Promise<MallOwnerShopSummary>;
  updateShopVerification(input: {
    shopId: string;
    commercialRegister?: string;
    nif?: string;
    activityProof?: string;
  }): Promise<MallOwnerShopSummary>;
  setShopSubscriptionPaid(shopId: string, paidThisMonth: boolean): Promise<MallOwnerShopSummary>;
  getShopReferralStatus(shopId: string): Promise<ShopReferralStatus>;
  updateShopCommission(
    input: z.infer<typeof updateShopCommissionSchema>,
  ): Promise<MallOwnerShopSummary>;
  assignShopManager(input: z.infer<typeof assignShopManagerSchema>): Promise<MallOwnerShopSummary>;
  recordCommissionPayment(
    input: z.infer<typeof recordCommissionPaymentSchema>,
    actor: string,
  ): Promise<{ payment: CommissionPaymentRecord; shop: MallOwnerShopSummary }>;
  listCommissionPayments(shopId: string): CommissionPaymentRecord[];
  // Strictly server-internal commission calculation triggered by order status transitions
  syncOrderCommission(
    orderNumber: string,
    nextStatus: string,
    subtotalsByShop: ReadonlyMap<string, number>,
    currency?: string,
  ): void;
  // Idempotent demo data seeder used strictly in preview mode
  seedPreviewDemoData(): void;

  // Shop-scoped invoices, customers & payments
  nextFactureNumber(): string;
  createOrGetInvoiceFromOrder(
    receipt: OrderReceipt,
    actor?: string,
    shopId?: string,
  ): InvoiceRecord;
  getInvoiceByOrderNumber(orderNumber: string, shopId?: string): InvoiceRecord | null;
  listInvoices(shopId: string): InvoiceRecord[];
  updateInvoiceVersement(
    orderNumber: string,
    versement: number,
    note: string,
    actor: string,
    shopId?: string,
  ): InvoiceRecord;
  recordCustomerPayment(
    input: z.infer<typeof recordPaymentSchema>,
    actor: string,
    shopId?: string,
  ): CustomerLedgerWithHistory;
  listCustomerLedgers(shopId: string): CustomerLedgerWithHistory[];
  getCustomerLedger(phoneKey: string, shopId?: string): CustomerLedgerWithHistory | null;

  // Shop-scoped attribution & Sheets webhook
  recordAttribution(
    orderNumber: string,
    source: OrderSource,
    shopId?: string,
  ): OrderAttributionRecord;
  getAttribution(orderNumber: string, shopId?: string): OrderAttributionRecord | null;
  listAttributions(shopId?: string): OrderAttributionRecord[];
  updateSheetsSyncStatus(
    orderNumber: string,
    status: SheetsSyncStatus,
    error?: string,
  ): OrderAttributionRecord | null;
  getSheetsWebhookUrl(shopId: string): string;
  setSheetsWebhookUrl(shopId: string, rawUrl: string): string;

  // Accounts & Sessions
  listStaff(shopId: string): Promise<StaffAccountPublic[]>;
  createStaff(
    input: z.infer<typeof createStaffSchema>,
    shopId: string,
  ): Promise<StaffAccountPublic>;
  updateStaff(
    input: z.infer<typeof updateStaffSchema>,
    shopId: string,
  ): Promise<StaffAccountPublic>;
  authenticateStaff(username: string, password: string): Promise<PublicSessionInfo>;
  authenticateMallOwner(password: string): Promise<PublicSessionInfo>;
  createMallOwnerSession(
    displayName?: string,
    userId?: string,
    username?: string,
  ): PublicSessionInfo;
  verifySession(token: string): Promise<AuthSession | null>;
  revokeSession(token: string): void;
  buildDailySummary(orderCountToday: number, shopId: string): DailySummary;
}

const SESSION_TTL_MS = 12 * 60 * 60 * 1000;

class HybridCommerceRepository implements CommerceRepository {
  // Auxiliary metadata for optional UI flags not stored in minimal public.shops columns
  private shopExtraMeta = new Map<string, ShopExtraMeta>();

  // Test/non-Supabase fallback ONLY when SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are absent
  private fallbackShops = new Map<string, ShopRecord>();
  private fallbackStaff = new Map<string, StaffAccountRecord>();

  private commissions = new Map<string, CommissionLedgerEntry>();
  private commissionPayments: CommissionPaymentRecord[] = [];
  private invoiceSeq = 0;
  private invoices = new Map<string, InvoiceRecord>(); // keyed by orderNumber.toUpperCase()
  private customers = new Map<string, CustomerLedger>(); // keyed by shopId::phoneKey
  private payments: CustomerPaymentEntry[] = [];
  private attributions = new Map<string, OrderAttributionRecord>();
  private sessions = new Map<string, AuthSession>();
  private sheetsWebhookUrls = new Map<string, string>(); // keyed by shopId
  private previewSeeded = false;

  constructor() {
    const now = new Date().toISOString();
    const currentMonth = getCurrentBillingMonth();
    const seedReferredBy: Record<string, { referredByCode: string; paidThisMonth: boolean }> = {
      "atelier-djurdjura-dz": { referredByCode: "HM-01", paidThisMonth: true },
      "istanbul-couture-tr": { referredByCode: "HM-01", paidThisMonth: true },
      "el-jem-coton-tn": { referredByCode: "HM-01", paidThisMonth: false },
    };

    INITIAL_MALL_SHOPS.forEach((seed, index) => {
      const code = `HM-${String(index + 1).padStart(2, "0")}`;
      const rel = seedReferredBy[seed.id];
      const planPrice =
        seed.planId === "annual"
          ? 10000
          : seed.planId === "quarterly"
            ? 13000
            : DEFAULT_MONTHLY_PLAN_PRICE_DZD;

      this.fallbackShops.set(seed.id, {
        id: seed.id,
        name: seed.name,
        phone: seed.phone,
        pavilion: seed.pavilion,
        city: seed.city,
        isActive: true,
        isVip: Boolean(seed.isVip),
        referralCode: code,
        ...(rel ? { referredByCode: rel.referredByCode } : {}),
        subscriptionPaidMonth: rel ? (rel.paidThisMonth ? currentMonth : null) : currentMonth,
        monthlyPlanPriceDzd: planPrice,
        commissionType: "percentage",
        commissionValue: 5,
        commissionCurrency: "DZD",
        createdAt: seed.rentedAt ? `${seed.rentedAt}T08:00:00.000Z` : now,
        updatedAt: now,
      });
    });
  }

  private mapDbShopRow(row: DbShopRow): ShopRecord {
    const extra = this.shopExtraMeta.get(row.id);
    const currentMonth = getCurrentBillingMonth();
    return {
      id: row.id,
      name: row.name,
      phone: row.phone,
      pavilion: row.pavilion,
      city: row.city,
      isActive: row.is_active,
      isVip: extra?.isVip ?? false,
      isVerified: extra?.isVerified,
      commercialRegister: extra?.commercialRegister,
      nif: extra?.nif,
      activityProof: extra?.activityProof,
      isLifetimeLicense: extra?.isLifetimeLicense,
      referralCode: extra?.referralCode ?? defaultReferralCodeForShopId(row.id),
      referredByCode: extra?.referredByCode,
      subscriptionPaidMonth:
        extra && "subscriptionPaidMonth" in extra
          ? (extra.subscriptionPaidMonth ?? null)
          : currentMonth,
      monthlyPlanPriceDzd: extra?.monthlyPlanPriceDzd ?? DEFAULT_MONTHLY_PLAN_PRICE_DZD,
      commissionType: row.commission_type,
      commissionValue: Number(row.commission_value),
      commissionCurrency: row.commission_currency,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  private async listAllShops(): Promise<ShopRecord[]> {
    if (hasSupabaseAdminEnv()) {
      const rows = await supabaseShopsDal.listShops();
      return rows.map((row) => this.mapDbShopRow(row));
    }
    return [...this.fallbackShops.values()]
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .map((s) => ({ ...s }));
  }

  async getShop(shopId: string): Promise<ShopRecord | null> {
    if (hasSupabaseAdminEnv()) {
      const row = await supabaseShopsDal.getShopById(shopId);
      return row ? this.mapDbShopRow(row) : null;
    }
    const found = this.fallbackShops.get(shopId);
    return found ? { ...found } : null;
  }

  async listActivePublicShops(): Promise<ShopRecord[]> {
    const all = await this.listAllShops();
    return all.filter((s) => s.isActive);
  }

  async listPublicShopFlags(): Promise<PublicShopFlag[]> {
    const all = await this.listAllShops();
    return all.map((s) => ({
      id: s.id,
      isActive: s.isActive,
      isVip: s.isVip,
    }));
  }

  async isShopActive(shopId: string): Promise<boolean> {
    const shop = await this.getShop(shopId);
    return shop?.isActive === true;
  }

  private getQualifiedReferralCount(
    allShops: ShopRecord[],
    referralCode: string,
    currentMonth = getCurrentBillingMonth(),
  ): number {
    return allShops.filter(
      (s) =>
        s.referredByCode === referralCode && s.isActive && s.subscriptionPaidMonth === currentMonth,
    ).length;
  }

  async getShopReferralStatus(shopId: string): Promise<ShopReferralStatus> {
    const allShops = await this.listAllShops();
    const shop = allShops.find((s) => s.id === shopId);
    if (!shop) throw new Error("المحل غير موجود");
    const currentMonth = getCurrentBillingMonth();
    const invitedShops: ReferralInvitedShopItem[] = allShops
      .filter((candidate) => candidate.referredByCode === shop.referralCode)
      .map((candidate) => {
        const isPaidThisMonth = candidate.subscriptionPaidMonth === currentMonth;
        return {
          shopId: candidate.id,
          name: candidate.name,
          pavilion: candidate.pavilion,
          isActive: candidate.isActive,
          isPaidThisMonth,
          isQualified: candidate.isActive && isPaidThisMonth,
        };
      });

    const activeCount = invitedShops.filter((item) => item.isQualified).length;
    const feeCalc = computeMonthlyFeeWithReferral(shop.monthlyPlanPriceDzd, activeCount);

    return {
      shopId: shop.id,
      shopName: shop.name,
      referralCode: shop.referralCode,
      targetCount: REFERRAL_TARGET_SHOPS,
      activeCount,
      discountPercent: feeCalc.discountPercent,
      discountActive: feeCalc.hasDiscount30,
      currentMonth,
      baseMonthlyFeeDzd: shop.monthlyPlanPriceDzd,
      finalMonthlyFeeDzd: feeCalc.finalMonthlyFeeDzd,
      alertMessage: feeCalc.hasDiscount30
        ? null
        : `لديك حالياً (${activeCount}/3) محلات نشطة، أضف محلاً ثالثاً لاستعادة خصم 30%`,
      invitedShops,
    };
  }

  private buildShopSummary(
    shop: ShopRecord,
    allShops: ShopRecord[],
    allStaff: StaffAccountPublic[],
  ): MallOwnerShopSummary {
    let dueCommission = 0;
    for (const entry of this.commissions.values()) {
      if (entry.shopId === shop.id && entry.status === "accrued") {
        dueCommission += entry.commissionAmount;
      }
    }
    let paidCommission = 0;
    for (const pay of this.commissionPayments) {
      if (pay.shopId === shop.id) {
        paidCommission += pay.amount;
      }
    }
    const due = Number(dueCommission.toFixed(2));
    const paid = Number(paidCommission.toFixed(2));
    const remaining = Number((due - paid).toFixed(2));
    const shopOwner =
      allStaff.find((s) => s.shopId === shop.id && s.role === "shop_owner") ??
      allStaff.find((s) => s.shopId === shop.id && s.role === "shop_manager");
    const activeReferredCount = this.getQualifiedReferralCount(allShops, shop.referralCode);
    const feeCalc = computeMonthlyFeeWithReferral(shop.monthlyPlanPriceDzd, activeReferredCount);

    return {
      id: shop.id,
      name: shop.name,
      phone: shop.phone,
      pavilion: shop.pavilion,
      city: shop.city,
      isActive: shop.isActive,
      isVip: shop.isVip,
      isVerified: shop.isVerified,
      commercialRegister: shop.commercialRegister,
      nif: shop.nif,
      activityProof: shop.activityProof,
      isLifetimeLicense: shop.isLifetimeLicense,
      referralCode: shop.referralCode,
      referredByCode: shop.referredByCode,
      subscriptionPaidMonth: shop.subscriptionPaidMonth,
      monthlyPlanPriceDzd: shop.monthlyPlanPriceDzd,
      activeReferredCount,
      hasReferralDiscount30: feeCalc.hasDiscount30,
      discountedMonthlyFeeDzd: feeCalc.finalMonthlyFeeDzd,
      commissionType: shop.commissionType,
      commissionValue: shop.commissionValue,
      commissionCurrency: shop.commissionCurrency,
      dueCommission: due,
      paidCommission: paid,
      remainingCommission: remaining,
      ...(shopOwner
        ? {
            managerUsername: shopOwner.username,
            managerDisplayName: shopOwner.displayName,
            managerActive: shopOwner.isActive,
          }
        : {}),
      createdAt: shop.createdAt,
      updatedAt: shop.updatedAt,
    };
  }

  private async getAllPublicStaff(): Promise<StaffAccountPublic[]> {
    if (hasSupabaseAdminEnv()) {
      return supabaseShopsDal.listAllPublicStaff();
    }
    return [...this.fallbackStaff.values()].map(({ passwordHash: _ignored, ...pub }) => pub);
  }

  async getMallOwnerOverview(): Promise<MallOwnerOverview> {
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    const shops = allShops
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .map((s) => this.buildShopSummary(s, allShops, allStaff));

    let totalDue = 0;
    let totalPaid = 0;
    let totalRemaining = 0;
    for (const s of shops) {
      totalDue += s.dueCommission;
      totalPaid += s.paidCommission;
      totalRemaining += s.remainingCommission;
    }

    return {
      shops,
      totals: {
        totalDue: Number(totalDue.toFixed(2)),
        totalPaid: Number(totalPaid.toFixed(2)),
        totalRemaining: Number(totalRemaining.toFixed(2)),
        currency: "DZD",
      },
    };
  }

  async createShopWithManager(
    input: z.infer<typeof createShopWithManagerSchema>,
  ): Promise<MallOwnerShopSummary> {
    const username = input.managerUsername.toLowerCase();
    const referredByCode = input.referredByCode?.trim().toUpperCase() || undefined;
    const allShops = await this.listAllShops();

    if (referredByCode && !allShops.some((s) => s.referralCode === referredByCode)) {
      throw new Error("كود الإحالة المدخل غير موجود ضمن محلات المول");
    }

    const id = slugifyShopId(input.name);
    const currentMonth = getCurrentBillingMonth();
    const referralCode = defaultReferralCodeForShopId(id);

    if (hasSupabaseAdminEnv()) {
      const existingUser = await supabaseShopsDal.findPublicStaffByUsername(username);
      if (existingUser) {
        throw new Error("اسم المستخدم لصاحب المحل مستعمل مسبقاً");
      }

      const insertedShop = await supabaseShopsDal.insertShop({
        id,
        name: input.name,
        phone: input.phone,
        pavilion: input.pavilion,
        city: input.city,
        is_active: true,
        commission_type: input.commissionType,
        commission_value: Number(input.commissionValue.toFixed(2)),
        commission_currency: input.commissionCurrency,
      });

      this.shopExtraMeta.set(id, {
        isVip: Boolean(input.isVip),
        referralCode,
        ...(referredByCode ? { referredByCode } : {}),
        subscriptionPaidMonth: currentMonth,
        monthlyPlanPriceDzd: DEFAULT_MONTHLY_PLAN_PRICE_DZD,
      });

      await supabaseShopsDal.insertStaffAccount({
        shop_id: id,
        username,
        display_name: input.managerDisplayName,
        role: "shop_owner",
        password_hash: hashStaffPassword(input.managerPassword),
        is_active: true,
      });

      const shop = this.mapDbShopRow(insertedShop);
      const updatedAllShops = await this.listAllShops();
      const allStaff = await this.getAllPublicStaff();
      return this.buildShopSummary(shop, updatedAllShops, allStaff);
    }

    if ([...this.fallbackStaff.values()].some((s) => s.username === username)) {
      throw new Error("اسم المستخدم لصاحب المحل مستعمل مسبقاً");
    }

    const now = new Date().toISOString();
    const shop: ShopRecord = {
      id,
      name: input.name,
      phone: input.phone,
      pavilion: input.pavilion,
      city: input.city,
      isActive: true,
      isVip: Boolean(input.isVip),
      referralCode,
      ...(referredByCode ? { referredByCode } : {}),
      subscriptionPaidMonth: currentMonth,
      monthlyPlanPriceDzd: DEFAULT_MONTHLY_PLAN_PRICE_DZD,
      commissionType: input.commissionType,
      commissionValue: Number(input.commissionValue.toFixed(2)),
      commissionCurrency: input.commissionCurrency,
      createdAt: now,
      updatedAt: now,
    };
    this.fallbackShops.set(id, shop);

    const ownerRecord: StaffAccountRecord = {
      id: crypto.randomUUID(),
      shopId: id,
      username,
      displayName: input.managerDisplayName,
      role: "shop_owner",
      passwordHash: hashStaffPassword(input.managerPassword),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };
    this.fallbackStaff.set(ownerRecord.id, ownerRecord);

    const updatedAllShops = await this.listAllShops();
    const allStaff = await this.getAllPublicStaff();
    return this.buildShopSummary(shop, updatedAllShops, allStaff);
  }

  async setShopActive(shopId: string, isActive: boolean): Promise<MallOwnerShopSummary> {
    if (hasSupabaseAdminEnv()) {
      const updatedRow = await supabaseShopsDal.updateShop(shopId, { is_active: isActive });
      if (!isActive) {
        for (const [token, session] of this.sessions.entries()) {
          if (session.shopId === shopId) {
            this.sessions.delete(token);
          }
        }
      }
      const shop = this.mapDbShopRow(updatedRow);
      const [allShops, allStaff] = await Promise.all([
        this.listAllShops(),
        this.getAllPublicStaff(),
      ]);
      return this.buildShopSummary(shop, allShops, allStaff);
    }

    const shop = this.fallbackShops.get(shopId);
    if (!shop) throw new Error("المحل غير موجود");
    shop.isActive = isActive;
    shop.updatedAt = new Date().toISOString();
    if (!isActive) {
      for (const [token, session] of this.sessions.entries()) {
        if (session.shopId === shopId) {
          this.sessions.delete(token);
        }
      }
    }
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    return this.buildShopSummary(shop, allShops, allStaff);
  }

  async setShopVip(shopId: string, isVip: boolean): Promise<MallOwnerShopSummary> {
    const shop = await this.getShop(shopId);
    if (!shop) throw new Error("المحل غير موجود");
    const extra = this.shopExtraMeta.get(shopId) ?? {};
    extra.isVip = isVip;
    this.shopExtraMeta.set(shopId, extra);

    const fallback = this.fallbackShops.get(shopId);
    if (fallback) {
      fallback.isVip = isVip;
      fallback.updatedAt = new Date().toISOString();
    }

    const refreshed = (await this.getShop(shopId))!;
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    return this.buildShopSummary(refreshed, allShops, allStaff);
  }

  async setShopVerified(shopId: string, isVerified: boolean): Promise<MallOwnerShopSummary> {
    const shop = await this.getShop(shopId);
    if (!shop) throw new Error("المحل غير موجود");
    const extra = this.shopExtraMeta.get(shopId) ?? {};
    extra.isVerified = isVerified;
    this.shopExtraMeta.set(shopId, extra);

    const fallback = this.fallbackShops.get(shopId);
    if (fallback) {
      fallback.isVerified = isVerified;
      fallback.updatedAt = new Date().toISOString();
    }

    const refreshed = (await this.getShop(shopId))!;
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    return this.buildShopSummary(refreshed, allShops, allStaff);
  }

  async updateShopVerification(input: {
    shopId: string;
    commercialRegister?: string;
    nif?: string;
    activityProof?: string;
  }): Promise<MallOwnerShopSummary> {
    const shop = await this.getShop(input.shopId);
    if (!shop) throw new Error("المحل غير موجود");
    const extra = this.shopExtraMeta.get(input.shopId) ?? {};
    if (input.commercialRegister !== undefined) extra.commercialRegister = input.commercialRegister;
    if (input.nif !== undefined) extra.nif = input.nif;
    if (input.activityProof !== undefined) extra.activityProof = input.activityProof;
    this.shopExtraMeta.set(input.shopId, extra);

    const fallback = this.fallbackShops.get(input.shopId);
    if (fallback) {
      if (input.commercialRegister !== undefined) {
        fallback.commercialRegister = input.commercialRegister;
      }
      if (input.nif !== undefined) fallback.nif = input.nif;
      if (input.activityProof !== undefined) fallback.activityProof = input.activityProof;
      fallback.updatedAt = new Date().toISOString();
    }

    const refreshed = (await this.getShop(input.shopId))!;
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    return this.buildShopSummary(refreshed, allShops, allStaff);
  }

  async setShopSubscriptionPaid(
    shopId: string,
    paidThisMonth: boolean,
  ): Promise<MallOwnerShopSummary> {
    const shop = await this.getShop(shopId);
    if (!shop) throw new Error("المحل غير موجود");
    const paidMonth = paidThisMonth ? getCurrentBillingMonth() : null;
    const extra = this.shopExtraMeta.get(shopId) ?? {};
    extra.subscriptionPaidMonth = paidMonth;
    this.shopExtraMeta.set(shopId, extra);

    const fallback = this.fallbackShops.get(shopId);
    if (fallback) {
      fallback.subscriptionPaidMonth = paidMonth;
      fallback.updatedAt = new Date().toISOString();
    }

    const refreshed = (await this.getShop(shopId))!;
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    return this.buildShopSummary(refreshed, allShops, allStaff);
  }

  async updateShopCommission(
    input: z.infer<typeof updateShopCommissionSchema>,
  ): Promise<MallOwnerShopSummary> {
    const cleanValue = Number(input.commissionValue.toFixed(2));
    if (hasSupabaseAdminEnv()) {
      const updatedRow = await supabaseShopsDal.updateShop(input.shopId, {
        commission_type: input.commissionType,
        commission_value: cleanValue,
        commission_currency: input.commissionCurrency,
      });
      const shop = this.mapDbShopRow(updatedRow);
      const [allShops, allStaff] = await Promise.all([
        this.listAllShops(),
        this.getAllPublicStaff(),
      ]);
      return this.buildShopSummary(shop, allShops, allStaff);
    }

    const shop = this.fallbackShops.get(input.shopId);
    if (!shop) throw new Error("المحل غير موجود");
    shop.commissionType = input.commissionType;
    shop.commissionValue = cleanValue;
    shop.commissionCurrency = input.commissionCurrency;
    shop.updatedAt = new Date().toISOString();
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    return this.buildShopSummary(shop, allShops, allStaff);
  }

  async assignShopManager(
    input: z.infer<typeof assignShopManagerSchema>,
  ): Promise<MallOwnerShopSummary> {
    const username = input.username.toLowerCase();

    if (hasSupabaseAdminEnv()) {
      const shopRow = await supabaseShopsDal.getShopById(input.shopId);
      if (!shopRow) throw new Error("المحل غير موجود");

      const existingOwner = await supabaseShopsDal.findShopOwnerByShopId(shopRow.id);
      const conflict = await supabaseShopsDal.findPublicStaffByUsername(username);
      if (conflict && conflict.id !== existingOwner?.id) {
        throw new Error("اسم المستخدم مستعمل مسبقاً");
      }

      const passwordHash = hashStaffPassword(input.password);
      if (existingOwner) {
        await supabaseShopsDal.updateStaffAccount(
          existingOwner.id,
          {
            username,
            display_name: input.displayName,
            role: "shop_owner",
            password_hash: passwordHash,
            is_active: true,
          },
          shopRow.id,
        );
      } else {
        await supabaseShopsDal.insertStaffAccount({
          shop_id: shopRow.id,
          username,
          display_name: input.displayName,
          role: "shop_owner",
          password_hash: passwordHash,
          is_active: true,
        });
      }

      const shop = this.mapDbShopRow(shopRow);
      const [allShops, allStaff] = await Promise.all([
        this.listAllShops(),
        this.getAllPublicStaff(),
      ]);
      return this.buildShopSummary(shop, allShops, allStaff);
    }

    const shop = this.fallbackShops.get(input.shopId);
    if (!shop) throw new Error("المحل غير موجود");
    const existingOwner =
      [...this.fallbackStaff.values()].find(
        (s) => s.shopId === shop.id && s.role === "shop_owner",
      ) ??
      [...this.fallbackStaff.values()].find(
        (s) => s.shopId === shop.id && s.role === "shop_manager",
      );
    const conflict = [...this.fallbackStaff.values()].find(
      (s) => s.username === username && s.id !== existingOwner?.id,
    );
    if (conflict) {
      throw new Error("اسم المستخدم مستعمل مسبقاً");
    }
    const now = new Date().toISOString();
    if (existingOwner) {
      existingOwner.username = username;
      existingOwner.displayName = input.displayName;
      existingOwner.role = "shop_owner";
      existingOwner.passwordHash = hashStaffPassword(input.password);
      existingOwner.isActive = true;
      existingOwner.updatedAt = now;
    } else {
      const created: StaffAccountRecord = {
        id: crypto.randomUUID(),
        shopId: shop.id,
        username,
        displayName: input.displayName,
        role: "shop_owner",
        passwordHash: hashStaffPassword(input.password),
        isActive: true,
        createdAt: now,
        updatedAt: now,
      };
      this.fallbackStaff.set(created.id, created);
    }
    shop.updatedAt = now;
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    return this.buildShopSummary(shop, allShops, allStaff);
  }

  async recordCommissionPayment(
    input: z.infer<typeof recordCommissionPaymentSchema>,
    actor: string,
  ): Promise<{ payment: CommissionPaymentRecord; shop: MallOwnerShopSummary }> {
    const shop = await this.getShop(input.shopId);
    if (!shop) throw new Error("المحل غير موجود");
    const payment: CommissionPaymentRecord = {
      id: crypto.randomUUID(),
      shopId: shop.id,
      amount: Number(input.amount.toFixed(2)),
      currency: shop.commissionCurrency,
      note: input.note || "دفعة عمولة",
      recordedBy: actor,
      createdAt: new Date().toISOString(),
    };
    this.commissionPayments.unshift(payment);
    const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
    return { payment: { ...payment }, shop: this.buildShopSummary(shop, allShops, allStaff) };
  }

  listCommissionPayments(shopId: string): CommissionPaymentRecord[] {
    return this.commissionPayments.filter((p) => p.shopId === shopId).map((p) => ({ ...p }));
  }

  syncOrderCommission(
    orderNumber: string,
    nextStatus: string,
    subtotalsByShop: ReadonlyMap<string, number>,
    currency = "DZD",
  ): void {
    const normalizedOrder = orderNumber.toUpperCase();
    // Direct in-shop POS sales are counted in shop reports only and NEVER accrue mall commission.
    if (normalizedOrder.startsWith("POS-")) return;
    const now = new Date().toISOString();

    if (nextStatus === "delivered") {
      for (const [shopId, subtotal] of subtotalsByShop.entries()) {
        const shop = this.fallbackShops.get(shopId);
        const commissionType = shop?.commissionType ?? "percentage";
        const commissionValue = shop?.commissionValue ?? 5;
        const commissionCurrency = shop?.commissionCurrency || currency;
        const amount = computeCommissionAmount(commissionType, commissionValue, subtotal);
        this.commissions.set(commissionMapKey(shopId, normalizedOrder), {
          shopId,
          orderNumber: normalizedOrder,
          deliveredSubtotal: Number(subtotal.toFixed(2)),
          commissionType,
          commissionRate: commissionValue,
          commissionAmount: amount,
          currency: commissionCurrency,
          status: "accrued",
          updatedAt: now,
        });
      }
      return;
    }

    // Any transition away from delivered (especially returned / cancelled) voids the commission.
    for (const [key, entry] of this.commissions.entries()) {
      if (entry.orderNumber === normalizedOrder) {
        entry.status = "cancelled";
        entry.updatedAt = now;
        this.commissions.set(key, entry);
      }
    }
  }

  seedPreviewDemoData(): void {
    if (hasSupabaseAdminEnv()) return;
    if (this.previewSeeded) return;
    this.previewSeeded = true;

    // Seed realistic delivered commissions (strictly internal; mall_owner sees ONLY aggregates)
    this.syncOrderCommission(
      "HH-DEMO-101",
      "delivered",
      new Map([["dar-hadjer-dz", 64000]]),
      "DZD",
    );
    this.syncOrderCommission(
      "HH-DEMO-102",
      "delivered",
      new Map([["dar-hadjer-dz", 48000]]),
      "DZD",
    );
    this.syncOrderCommission(
      "HH-DEMO-103",
      "delivered",
      new Map([["istanbul-couture-tr", 92000]]),
      "DZD",
    );
    this.syncOrderCommission(
      "HH-DEMO-104",
      "delivered",
      new Map([["guangzhou-kids-cn", 120000]]),
      "DZD",
    );
    this.syncOrderCommission(
      "HH-DEMO-105",
      "delivered",
      new Map([["maison-lumiere-fr", 54000]]),
      "DZD",
    );
    this.syncOrderCommission(
      "HH-DEMO-106",
      "delivered",
      new Map([["carthage-kids-tn", 38000]]),
      "DZD",
    );
    // Sample returned order whose commission is automatically voided
    this.syncOrderCommission(
      "HH-DEMO-107",
      "delivered",
      new Map([["dar-hadjer-dz", 22000]]),
      "DZD",
    );
    this.syncOrderCommission("HH-DEMO-107", "returned", new Map([["dar-hadjer-dz", 22000]]), "DZD");

    if (this.fallbackShops.has("dar-hadjer-dz")) {
      void this.recordCommissionPayment(
        { shopId: "dar-hadjer-dz", amount: 3000, note: "دفعة عمولة تجريبية — تحويل بنكي" },
        "صاحب المول (معاينة)",
      );
    }
    if (this.fallbackShops.has("guangzhou-kids-cn")) {
      void this.recordCommissionPayment(
        { shopId: "guangzhou-kids-cn", amount: 4000, note: "دفعة عمولة تجريبية — نقداً" },
        "صاحب المول (معاينة)",
      );
    }
    if (this.fallbackShops.has("istanbul-couture-tr")) {
      void this.recordCommissionPayment(
        { shopId: "istanbul-couture-tr", amount: 2500, note: "دفعة عمولة تجريبية" },
        "صاحب المول (معاينة)",
      );
    }
  }

  nextFactureNumber(): string {
    this.invoiceSeq += 1;
    const year = new Date().getFullYear();
    return `BV-${year}-${String(this.invoiceSeq).padStart(5, "0")}`;
  }

  private getOrCreateCustomer(
    shopId: string,
    phone: string,
    fullName: string,
    wilaya: string,
    currency: string,
    countryHint?: string,
  ): CustomerLedger {
    const phoneKey = getSafePhoneKey(phone, countryHint);
    const key = customerMapKey(shopId, phoneKey);
    const existing = this.customers.get(key);
    if (existing) {
      existing.fullName = fullName || existing.fullName;
      existing.wilaya = wilaya || existing.wilaya;
      existing.updatedAt = new Date().toISOString();
      return existing;
    }
    const now = new Date().toISOString();
    const created: CustomerLedger = {
      shopId,
      phoneKey,
      displayPhone: phone,
      fullName,
      wilaya,
      currentBalance: 0,
      currency,
      createdAt: now,
      updatedAt: now,
    };
    this.customers.set(key, created);
    return created;
  }

  createOrGetInvoiceFromOrder(
    receipt: OrderReceipt,
    actor = "system",
    explicitShopId?: string,
  ): InvoiceRecord {
    const key = receipt.order_number.toUpperCase();
    const existing = this.invoices.get(key);
    if (existing) return { ...existing };

    const shopId = explicitShopId || resolveOrderShopId(receipt);
    const customer = this.getOrCreateCustomer(
      shopId,
      receipt.phone,
      receipt.shop_name,
      receipt.wilaya,
      receipt.currency ?? "DZD",
      receipt.country,
    );
    const items: InvoiceItem[] = receipt.items.map((item) => ({
      code: item.code,
      name: item.name,
      qty: item.quantity,
      priceU:
        item.total_pieces > 0
          ? Number((item.total_amount / item.quantity).toFixed(2))
          : item.unit_price,
      total: item.total_amount,
    }));
    const shippingCost = receipt.shipping_cost ?? 0;
    if (shippingCost > 0) {
      items.push({
        code: "LIV",
        name: "Livraison",
        qty: 1,
        priceU: shippingCost,
        total: shippingCost,
      });
    }
    const totalAmount = Number(
      (receipt.grand_total ?? receipt.total_amount + shippingCost).toFixed(2),
    );
    const ancienSolde = customer.currentBalance;
    const versement = 0;
    const nouveauSolde = computeNouveauSolde(ancienSolde, totalAmount, versement);
    const now = new Date().toISOString();
    const factureNumber = this.nextFactureNumber();

    const invoice: InvoiceRecord = {
      id: crypto.randomUUID(),
      shopId,
      factureNumber,
      orderNumber: key,
      customerPhoneKey: customer.phoneKey,
      customerName: receipt.shop_name,
      customerPhone: receipt.phone,
      wilaya: receipt.wilaya,
      currency: receipt.currency ?? "DZD",
      items,
      ancienSolde,
      totalAmount,
      versement,
      nouveauSolde,
      createdBy: actor,
      createdAt: receipt.created_at || now,
      updatedAt: now,
    };

    this.invoices.set(key, invoice);
    customer.currentBalance = nouveauSolde;
    customer.updatedAt = now;

    this.payments.unshift({
      id: crypto.randomUUID(),
      shopId,
      customerPhoneKey: customer.phoneKey,
      invoiceNumber: factureNumber,
      entryType: "invoice",
      amount: totalAmount,
      balanceAfter: nouveauSolde,
      currency: invoice.currency,
      note: `Facture ${factureNumber} (${invoice.orderNumber})`,
      recordedBy: actor,
      createdAt: now,
    });

    return { ...invoice };
  }

  getInvoiceByOrderNumber(orderNumber: string, shopId?: string): InvoiceRecord | null {
    const found = this.invoices.get(orderNumber.toUpperCase());
    if (!found) return null;
    if (shopId && found.shopId !== shopId) return null;
    return { ...found, items: found.items.map((i) => ({ ...i })) };
  }

  listInvoices(shopId: string): InvoiceRecord[] {
    return [...this.invoices.values()]
      .filter((inv) => inv.shopId === shopId)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((inv) => ({ ...inv, items: inv.items.map((i) => ({ ...i })) }));
  }

  updateInvoiceVersement(
    orderNumber: string,
    versement: number,
    note: string,
    actor: string,
    shopId?: string,
  ): InvoiceRecord {
    const key = orderNumber.toUpperCase();
    const invoice = this.invoices.get(key);
    if (!invoice || (shopId && invoice.shopId !== shopId)) {
      throw new Error("لم يتم العثور على الفاتورة");
    }

    const customer = this.customers.get(customerMapKey(invoice.shopId, invoice.customerPhoneKey));
    if (!customer) throw new Error("لم يتم العثور على سجل الزبون");

    const cleanVersement = Number(Math.max(0, versement).toFixed(2));
    const deltaPaid = Number((cleanVersement - invoice.versement).toFixed(2));
    invoice.versement = cleanVersement;
    invoice.nouveauSolde = computeNouveauSolde(
      invoice.ancienSolde,
      invoice.totalAmount,
      cleanVersement,
    );
    const now = new Date().toISOString();
    invoice.updatedAt = now;

    customer.currentBalance = Number((customer.currentBalance - deltaPaid).toFixed(2));
    customer.updatedAt = now;

    if (Math.abs(deltaPaid) > 0) {
      this.payments.unshift({
        id: crypto.randomUUID(),
        shopId: invoice.shopId,
        customerPhoneKey: customer.phoneKey,
        invoiceNumber: invoice.factureNumber,
        entryType: deltaPaid > 0 ? "versement" : "adjustment",
        amount: deltaPaid,
        balanceAfter: customer.currentBalance,
        currency: invoice.currency,
        note: note || `Versement sur ${invoice.factureNumber}`,
        recordedBy: actor,
        createdAt: now,
      });
    }

    return { ...invoice, items: invoice.items.map((i) => ({ ...i })) };
  }

  recordCustomerPayment(
    input: z.infer<typeof recordPaymentSchema>,
    actor: string,
    shopId = DEFAULT_SHOP_ID,
  ): CustomerLedgerWithHistory {
    const customer = this.customers.get(customerMapKey(shopId, input.phoneKey));
    if (!customer) throw new Error("لم يتم العثور على سجل الزبون");

    const amount = Number(input.amount.toFixed(2));
    const now = new Date().toISOString();
    customer.currentBalance = Number((customer.currentBalance - amount).toFixed(2));
    customer.updatedAt = now;

    this.payments.unshift({
      id: crypto.randomUUID(),
      shopId,
      customerPhoneKey: customer.phoneKey,
      invoiceNumber: input.invoiceNumber,
      entryType: "versement",
      amount,
      balanceAfter: customer.currentBalance,
      currency: customer.currency,
      note: input.note || "Versement manuel",
      recordedBy: actor,
      createdAt: now,
    });

    if (input.invoiceNumber) {
      const inv = [...this.invoices.values()].find(
        (item) => item.shopId === shopId && item.factureNumber === input.invoiceNumber,
      );
      if (inv) {
        inv.versement = Number((inv.versement + amount).toFixed(2));
        inv.nouveauSolde = computeNouveauSolde(inv.ancienSolde, inv.totalAmount, inv.versement);
        inv.updatedAt = now;
      }
    }

    return this.getCustomerLedger(customer.phoneKey, shopId)!;
  }

  getCustomerLedger(phoneKey: string, shopId = DEFAULT_SHOP_ID): CustomerLedgerWithHistory | null {
    const customer = this.customers.get(customerMapKey(shopId, phoneKey));
    if (!customer) return null;
    const invoices = [...this.invoices.values()]
      .filter((i) => i.shopId === shopId && i.customerPhoneKey === phoneKey)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((i) => ({ ...i }));
    const payments = this.payments
      .filter((p) => p.shopId === shopId && p.customerPhoneKey === phoneKey)
      .map((p) => ({ ...p }));
    return { ...customer, invoices, payments };
  }

  listCustomerLedgers(shopId: string): CustomerLedgerWithHistory[] {
    return [...this.customers.values()]
      .filter((c) => c.shopId === shopId)
      .sort((a, b) => b.currentBalance - a.currentBalance || b.updatedAt.localeCompare(a.updatedAt))
      .map((c) => this.getCustomerLedger(c.phoneKey, shopId)!)
      .filter(Boolean);
  }

  recordAttribution(
    orderNumber: string,
    source: OrderSource,
    shopId = DEFAULT_SHOP_ID,
  ): OrderAttributionRecord {
    const key = orderNumber.toUpperCase();
    const record: OrderAttributionRecord = {
      shopId,
      orderNumber: key,
      source,
      sheetsSyncStatus: "idle",
      createdAt: new Date().toISOString(),
    };
    this.attributions.set(key, record);
    return { ...record };
  }

  getAttribution(orderNumber: string, shopId?: string): OrderAttributionRecord | null {
    const found = this.attributions.get(orderNumber.toUpperCase());
    if (!found) return null;
    if (shopId && found.shopId !== shopId) return null;
    return { ...found };
  }

  listAttributions(shopId?: string): OrderAttributionRecord[] {
    return [...this.attributions.values()]
      .filter((r) => !shopId || r.shopId === shopId)
      .map((r) => ({ ...r }));
  }

  updateSheetsSyncStatus(
    orderNumber: string,
    status: SheetsSyncStatus,
    error?: string,
  ): OrderAttributionRecord | null {
    const key = orderNumber.toUpperCase();
    const record = this.attributions.get(key);
    if (!record) return null;
    record.sheetsSyncStatus = status;
    record.sheetsSyncError = error;
    if (status === "synced") {
      record.syncedAt = new Date().toISOString();
    }
    return { ...record };
  }

  getSheetsWebhookUrl(shopId: string): string {
    return this.sheetsWebhookUrls.get(shopId) || "";
  }

  setSheetsWebhookUrl(shopId: string, rawUrl: string): string {
    const check = validateSheetsWebhookUrl(rawUrl);
    if (!check.valid) throw new Error(check.error);
    this.sheetsWebhookUrls.set(shopId, check.url);
    return check.url;
  }

  private toPublicStaff(record: StaffAccountRecord): StaffAccountPublic {
    const { passwordHash: _ignored, ...pub } = record;
    return pub;
  }

  async listStaff(shopId: string): Promise<StaffAccountPublic[]> {
    if (hasSupabaseAdminEnv()) {
      const list = await supabaseShopsDal.listShopPublicStaff(shopId);
      return list.filter((s) => s.role !== "mall_owner");
    }
    return [...this.fallbackStaff.values()]
      .filter((s) => s.shopId === shopId && s.role !== "mall_owner")
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .map((s) => this.toPublicStaff(s));
  }

  async createStaff(
    input: z.infer<typeof createStaffSchema>,
    shopId: string,
  ): Promise<StaffAccountPublic> {
    if (!MANAGED_SHOP_STAFF_ROLES.includes(input.role)) {
      throw new Error("لا يمكن إنشاء هذا الدور من قائمة موظفي المحل");
    }
    const shop = await this.getShop(shopId);
    if (!shop) throw new Error("المحل غير موجود");
    const username = input.username.toLowerCase();

    if (hasSupabaseAdminEnv()) {
      const existing = await supabaseShopsDal.findPublicStaffByUsername(username);
      if (existing) {
        throw new Error("اسم المستخدم مسجل مسبقاً");
      }
      return supabaseShopsDal.insertStaffAccount({
        shop_id: shopId,
        username,
        display_name: input.displayName,
        role: input.role,
        password_hash: hashStaffPassword(input.password),
        is_active: true,
      });
    }

    if ([...this.fallbackStaff.values()].some((s) => s.username === username)) {
      throw new Error("اسم المستخدم مسجل مسبقاً");
    }
    const now = new Date().toISOString();
    const record: StaffAccountRecord = {
      id: crypto.randomUUID(),
      shopId,
      username,
      displayName: input.displayName,
      role: input.role,
      passwordHash: hashStaffPassword(input.password),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };
    this.fallbackStaff.set(record.id, record);
    return this.toPublicStaff(record);
  }

  async updateStaff(
    input: z.infer<typeof updateStaffSchema>,
    shopId: string,
  ): Promise<StaffAccountPublic> {
    if (input.role && !MANAGED_SHOP_STAFF_ROLES.includes(input.role)) {
      throw new Error("لا يمكن ترقية الموظف إلى هذا الدور");
    }
    if (hasSupabaseAdminEnv()) {
      const shopStaff = await supabaseShopsDal.listShopPublicStaff(shopId);
      const target = shopStaff.find((s) => s.id === input.id);
      if (!target) {
        throw new Error("الموظف غير موجود ضمن هذا المحل");
      }
      if (target.role === "shop_owner" || target.role === "mall_owner") {
        throw new Error("لا يمكن تعديل صلاحيات حساب صاحب المحل من قائمة الموظفين");
      }
      const patch: Parameters<typeof supabaseShopsDal.updateStaffAccount>[1] = {};
      if (input.role) patch.role = input.role;
      if (typeof input.isActive === "boolean") patch.is_active = input.isActive;
      if (input.newPassword) patch.password_hash = hashStaffPassword(input.newPassword);
      return supabaseShopsDal.updateStaffAccount(input.id, patch, shopId);
    }

    const record = this.fallbackStaff.get(input.id);
    if (!record || record.shopId !== shopId) {
      throw new Error("الموظف غير موجود ضمن هذا المحل");
    }
    if (record.role === "shop_owner" || record.role === "mall_owner") {
      throw new Error("لا يمكن تعديل صلاحيات حساب صاحب المحل من قائمة الموظفين");
    }
    if (input.role) record.role = input.role;
    if (typeof input.isActive === "boolean") record.isActive = input.isActive;
    if (input.newPassword) record.passwordHash = hashStaffPassword(input.newPassword);
    record.updatedAt = new Date().toISOString();
    return this.toPublicStaff(record);
  }

  async authenticateStaff(username: string, password: string): Promise<PublicSessionInfo> {
    await ensureMallOwnerInitialized();
    const normalized = username.trim().toLowerCase();

    let account:
      | {
          id: string;
          shopId: string | null;
          username: string;
          displayName: string;
          role: StaffRole;
          passwordHash: string;
          isActive: boolean;
        }
      | undefined;

    if (hasSupabaseAdminEnv()) {
      const row = await supabaseShopsDal.findStaffForAuth(normalized);
      if (row) {
        account = {
          id: row.id,
          shopId: row.shop_id,
          username: row.username,
          displayName: row.display_name,
          role: row.role,
          passwordHash: row.password_hash,
          isActive: row.is_active,
        };
      }
    } else {
      account = [...this.fallbackStaff.values()].find((s) => s.username === normalized);
    }

    if (!account || !account.isActive) {
      throw new Error("بيانات الدخول غير صحيحة أو الحساب معطل");
    }
    if (!verifyStaffPassword(password, account.passwordHash)) {
      throw new Error("بيانات الدخول غير صحيحة أو الحساب معطل");
    }

    let shopName: string | undefined;
    if (account.role !== "mall_owner") {
      if (!account.shopId) {
        throw new Error("هذا المحل موقوف حالياً من طرف إدارة المول");
      }
      const shop = await this.getShop(account.shopId);
      if (!shop || !shop.isActive) {
        throw new Error("هذا المحل موقوف حالياً من طرف إدارة المول");
      }
      shopName = shop.name;
    }

    const token = randomBytes(32).toString("hex");
    const session: AuthSession = {
      token,
      userId: account.id,
      username: account.username,
      displayName: account.displayName,
      role: account.role,
      shopId: account.shopId,
      ...(shopName ? { shopName } : {}),
      expiresAt: Date.now() + SESSION_TTL_MS,
    };
    this.sessions.set(token, session);
    return {
      token,
      username: session.username,
      displayName: session.displayName,
      role: session.role,
      shopId: session.shopId,
      ...(shopName ? { shopName } : {}),
    };
  }

  async authenticateMallOwner(password: string): Promise<PublicSessionInfo> {
    if (hasSupabaseAdminEnv()) {
      await ensureMallOwnerInitialized();
      const mallOwner = await supabaseShopsDal.findMallOwnerForAuth();
      if (!mallOwner) {
        throw new Error(
          "الدخول مغلق: لم يتم ضبط كلمة سر المدير في متغيرات البيئة (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD).",
        );
      }
      if (!mallOwner.is_active) {
        throw new Error("حساب صاحب المول معطل");
      }
      if (!verifyStaffPassword(password, mallOwner.password_hash)) {
        throw new Error("كلمة سر الإدارة غير صحيحة");
      }
      return this.createMallOwnerSession(mallOwner.display_name, mallOwner.id, mallOwner.username);
    }

    assertAdminPassword(password);
    return this.createMallOwnerSession("صاحب المول");
  }

  createMallOwnerSession(
    displayName = "صاحب المول",
    userId = "mall-owner-master",
    username = "mall_owner",
  ): PublicSessionInfo {
    const token = randomBytes(32).toString("hex");
    const session: AuthSession = {
      token,
      userId,
      username,
      displayName,
      role: "mall_owner",
      shopId: null,
      expiresAt: Date.now() + SESSION_TTL_MS,
    };
    this.sessions.set(token, session);
    return {
      token,
      username: session.username,
      displayName: session.displayName,
      role: session.role,
      shopId: null,
    };
  }

  async verifySession(token: string): Promise<AuthSession | null> {
    if (!token) return null;
    const session = this.sessions.get(token);
    if (!session) return null;
    if (Date.now() > session.expiresAt) {
      this.sessions.delete(token);
      return null;
    }
    if (session.role !== "mall_owner") {
      if (!session.shopId || !(await this.isShopActive(session.shopId))) {
        this.sessions.delete(token);
        return null;
      }
    }
    return session;
  }

  revokeSession(token: string): void {
    this.sessions.delete(token);
  }

  buildDailySummary(orderCountToday: number, shopId: string): DailySummary {
    const todayPrefix = new Date().toISOString().slice(0, 10);
    let salesToday = 0;
    let collectedToday = 0;
    for (const inv of this.invoices.values()) {
      if (inv.shopId === shopId && inv.createdAt.startsWith(todayPrefix)) {
        salesToday += inv.totalAmount;
      }
    }
    for (const pay of this.payments) {
      if (
        pay.shopId === shopId &&
        (pay.entryType === "versement" || pay.entryType === "adjustment") &&
        pay.createdAt.startsWith(todayPrefix)
      ) {
        collectedToday += pay.amount;
      }
    }
    let totalDebts = 0;
    for (const customer of this.customers.values()) {
      if (customer.shopId === shopId && customer.currentBalance > 0) {
        totalDebts += customer.currentBalance;
      }
    }
    const bySource: Record<OrderSource, number> = { facebook: 0, tiktok: 0, direct: 0 };
    for (const attr of this.attributions.values()) {
      if (attr.shopId === shopId) {
        bySource[attr.source] += 1;
      }
    }
    return {
      dateIso: todayPrefix,
      salesToday: Number(salesToday.toFixed(2)),
      collectedToday: Number(collectedToday.toFixed(2)),
      totalDebts: Number(totalDebts.toFixed(2)),
      ordersTodayCount: orderCountToday,
      bySource,
      currency: "DZD",
    };
  }
}

let mallOwnerInitDone = false;
let mallOwnerInitPromise: Promise<{ created: boolean; existed: boolean }> | null = null;

/**
 * One-time server-only initializer that creates the single `mall_owner` row
 * (with shop_id = NULL) in `public.staff_accounts` using the secret from
 * `ADMIN_PANEL` / `ADMIN_PANEL_PASSWORD`, hashed with bcryptjs.
 * Does nothing if the `mall_owner` account already exists or if Supabase/secret is unset.
 */
export async function ensureMallOwnerInitialized(): Promise<{
  created: boolean;
  existed: boolean;
}> {
  if (mallOwnerInitDone) {
    return { created: false, existed: true };
  }
  if (!hasSupabaseAdminEnv()) {
    return { created: false, existed: false };
  }
  const secret = getConfiguredAdminPasscode();
  if (!secret) {
    return { created: false, existed: false };
  }

  if (mallOwnerInitPromise) {
    return mallOwnerInitPromise;
  }

  mallOwnerInitPromise = (async () => {
    try {
      const existing = await supabaseShopsDal.findMallOwnerForAuth();
      if (existing) {
        mallOwnerInitDone = true;
        return { created: false, existed: true };
      }

      const passwordHash = hashStaffPassword(secret);
      try {
        await supabaseShopsDal.insertStaffAccount({
          shop_id: null,
          username: "mall_owner",
          display_name: "صاحب المول",
          role: "mall_owner",
          password_hash: passwordHash,
          is_active: true,
        });
        mallOwnerInitDone = true;
        return { created: true, existed: false };
      } catch (err) {
        const checkAgain = await supabaseShopsDal.findMallOwnerForAuth();
        if (checkAgain) {
          mallOwnerInitDone = true;
          return { created: false, existed: true };
        }
        throw err;
      }
    } finally {
      mallOwnerInitPromise = null;
    }
  })();

  return mallOwnerInitPromise;
}

export const commerceRepo: CommerceRepository = new HybridCommerceRepository();

export async function assertAuthorizedSession(
  token: string,
  allowedRoles: readonly StaffRole[],
): Promise<AuthSession> {
  const session = await commerceRepo.verifySession(token);
  if (!session) {
    throw new Error("انتهت صلاحية الجلسة أو تم إيقاف المحل، يرجى تسجيل الدخول مجدداً");
  }
  if (!allowedRoles.includes(session.role)) {
    throw new Error("ليس لديك صلاحية للوصول إلى هذا القسم");
  }
  return session;
}

export async function assertMallOwnerSession(token: string): Promise<AuthSession> {
  const session = await assertAuthorizedSession(token, ["mall_owner"]);
  if (session.shopId !== null) {
    throw new Error("صلاحية صاحب المول مطلوبة");
  }
  return session;
}

export async function assertShopSession(
  token: string,
  allowedRoles: readonly ShopStaffRole[],
): Promise<{ session: AuthSession; shopId: string }> {
  const session = await commerceRepo.verifySession(token);
  if (!session) {
    throw new Error("انتهت صلاحية الجلسة أو تم إيقاف المحل، يرجى تسجيل الدخول مجدداً");
  }
  if (session.role === "mall_owner" || !session.shopId) {
    throw new Error("صاحب المول لا يملك صلاحية الوصول إلى بيانات المحلات");
  }
  if (!allowedRoles.includes(session.role)) {
    throw new Error("ليس لديك صلاحية للوصول إلى هذا القسم داخل المحل");
  }
  if (!(await commerceRepo.isShopActive(session.shopId))) {
    throw new Error("هذا المحل موقوف حالياً من طرف إدارة المول");
  }
  return { session, shopId: session.shopId };
}
