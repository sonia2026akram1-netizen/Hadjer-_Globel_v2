import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  claimInitialAdminPassword,
  fetchAdminProducts,
  getAdminAuthStatusSnapshot,
  isPreviewAdminBypassEnabled,
} from "./admin.server";
import {
  assertMallOwnerSession,
  assertShopSession,
  assertShopTrialNotExpired,
  assignShopManagerSchema,
  commerceRepo,
  createShopWithManagerSchema,
  createStaffSchema,
  recordCommissionPaymentSchema,
  recordPaymentSchema,
  registerPendingShopSchema,
  resetStaffPasswordSchema,
  resolveOrderSubtotalsByShop,
  updateInvoiceVersementSchema,
  updateShopCommissionSchema,
  updateStaffSchema,
} from "./commerce-repository.server";
import { ADMIN_WHATSAPP_DISPLAY, ADMIN_WHATSAPP_NUMBER, FREE_TRIAL_DAYS } from "./commerce-shared";
import { getPavilionInfo, RENTAL_PLANS } from "./mall";
import {
  clearSessionCookie,
  emitSessionCookie,
  readVerifiedSessionCookie,
} from "./session-cookie.server";
import { sendTelegramPendingShopNotification } from "./telegram.server";
import {
  applyStockTransitionForOrder,
  getOrInitInventory,
  recordOrderInSalesLedger,
} from "./operations-store.server";
import { postOrderToGoogleSheets, validateSheetsWebhookUrl } from "./sheets.server";
import { SHIPMENT_STATUSES, SHIPMENT_STATUS_LABELS } from "./shipping";
import {
  listTrackingRecords,
  recordOrderTracking,
  setTrackingStockDeducted,
  updateTrackingRecord,
} from "./shipping-store.server";

const tokenSchema = z.string().trim().min(16).max(256);

// =============================================================================
// Authentication
// =============================================================================

export const getAdminAuthStatus = createServerFn({ method: "GET" }).handler(async () => {
  return getAdminAuthStatusSnapshot();
});

export const restoreCommerceSession = createServerFn({ method: "POST" }).handler(async () => {
  const payload = readVerifiedSessionCookie();
  if (!payload) return { session: null, products: [] };
  const session = await commerceRepo.restoreSessionFromPayload(payload);
  if (!session) {
    clearSessionCookie();
    return { session: null, products: [] };
  }
  const products =
    session.shopId &&
    (session.role === "shop_owner" ||
      session.role === "shop_manager" ||
      session.role === "order_agent")
      ? await fetchAdminProducts(session.shopId)
      : [];
  return { session, products };
});

export const enterPreviewMallOwnerSession = createServerFn({ method: "POST" }).handler(async () => {
  if (!isPreviewAdminBypassEnabled()) {
    throw new Error("الدخول المباشر معطل في النسخة المنشورة، يرجى تسجيل الدخول بكلمة السر");
  }
  await commerceRepo.seedPreviewDemoData();
  const session = commerceRepo.createMallOwnerSession("صاحب المول (معاينة)");
  const userId = commerceRepo.getSessionUserId(session.token);
  if (userId) emitSessionCookie({ ...session, userId });
  return { session, status: getAdminAuthStatusSnapshot() };
});

export const setupInitialAdminPassword = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        password: z.string().trim().min(8, "كلمة سر الإدارة يجب أن تكون 8 أحرف على الأقل").max(128),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    if (!isPreviewAdminBypassEnabled()) {
      throw new Error(
        "تعيين كلمة سر المدير من الواجهة معطل في النسخة المنشورة؛ يجب ضبطها في متغيرات البيئة (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD).",
      );
    }
    claimInitialAdminPassword(data.password);
    const session = commerceRepo.createMallOwnerSession("صاحب المول");
    const userId = commerceRepo.getSessionUserId(session.token);
    if (userId) emitSessionCookie({ ...session, userId });
    return { session, status: getAdminAuthStatusSnapshot() };
  });

export const loginOwnerSession = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        password: z.string().trim().min(4, "أدخل كلمة سر الإدارة").max(128),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    // Strict separation: mall_owner receives NO products, NO orders, NO shop data.
    const session = await commerceRepo.authenticateMallOwner(data.password);
    const userId = commerceRepo.getSessionUserId(session.token);
    if (userId) emitSessionCookie({ ...session, userId });
    return { session };
  });

export const loginStaffAccount = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        username: z.string().trim().min(3).max(40),
        password: z.string().min(6).max(120),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const session = await commerceRepo.authenticateStaff(data.username, data.password);
    const userId = commerceRepo.getSessionUserId(session.token);
    if (userId) emitSessionCookie({ ...session, userId });
    const products =
      session.shopId &&
      (session.role === "shop_owner" ||
        session.role === "shop_manager" ||
        session.role === "order_agent")
        ? await fetchAdminProducts(session.shopId)
        : [];
    return { session, products };
  });

export const loginMerchantAccount = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        username: z.string().trim().min(3).max(40),
        password: z.string().min(6).max(120),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const session = await commerceRepo.authenticateStaff(data.username, data.password);
    if (session.role === "mall_owner" || !session.shopId) {
      commerceRepo.revokeSession(session.token);
      throw new Error("هذا الحساب مخصص لبوابة صاحب المول (/admin) وليس لبوابة التجار");
    }
    const userId = commerceRepo.getSessionUserId(session.token);
    if (userId) emitSessionCookie({ ...session, userId });
    const products =
      session.role === "shop_owner" ||
      session.role === "shop_manager" ||
      session.role === "order_agent"
        ? await fetchAdminProducts(session.shopId)
        : [];
    return { session, products };
  });

export const resetMerchantPassword = createServerFn({ method: "POST" })
  .inputValidator((data) => resetStaffPasswordSchema.parse(data))
  .handler(async ({ data }) => {
    return commerceRepo.resetStaffPasswordWithRecoveryCode(data);
  });

export const registerPendingShop = createServerFn({ method: "POST" })
  .inputValidator((data) => registerPendingShopSchema.parse(data))
  .handler(async ({ data }) => {
    const created = await commerceRepo.registerPendingShop(data);
    const pavilion = getPavilionInfo(created.pavilion);
    const plan = RENTAL_PLANS.find((p) => p.id === created.planId);
    try {
      const planPriceLabel = plan
        ? plan.price === 0
          ? `${plan.name} (مجانية 0 دج — ${plan.period})`
          : `${plan.name} (${plan.period})`
        : created.planName || created.planId;
      await sendTelegramPendingShopNotification({
        shopName: created.shopName,
        ownerName: created.ownerName,
        phone: created.phone,
        pavilionLabel: `${pavilion.flag} ${pavilion.label}${created.city ? ` (${created.city})` : ""}`,
        specialty: created.specialty,
        planLabel: planPriceLabel,
      });
    } catch {
      // Never block registration if Telegram webhook fails
    }
    return created;
  });

export const logoutCommerceSession = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: z.string().max(256) }).parse(data))
  .handler(async ({ data }) => {
    if (data.token) {
      commerceRepo.revokeSession(data.token);
    }
    clearSessionCookie();
    return { ok: true };
  });

export { getPublicShopFlags } from "./public-store.functions";

// =============================================================================
// Mall Owner Console — STRICTLY shops metadata & commission aggregates ONLY
// =============================================================================

export const getMallOwnerOverview = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    return await commerceRepo.getMallOwnerOverview();
  });

export const createMallShop = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, shop: createShopWithManagerSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const created = await commerceRepo.createShopWithManager(data.shop);
    return { shop: created, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const setMallShopActive = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        shopId: z.string().trim().min(2).max(80),
        isActive: z.boolean(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.setShopActive(data.shopId, data.isActive);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const approvePendingMallShop = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, shopId: z.string().trim().min(2).max(80) }).parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.setShopActive(data.shopId, true);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const rejectPendingMallShop = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, shopId: z.string().trim().min(2).max(80) }).parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.setShopActive(data.shopId, false);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const extendMallShopTrial = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        shopId: z.string().trim().min(2).max(80),
        extraDays: z.number().int().min(1).max(365).default(FREE_TRIAL_DAYS),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.extendShopTrial(data.shopId, data.extraDays);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const upgradeMallShopPackage = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        shopId: z.string().trim().min(2).max(80),
        packageType: z.enum(["monthly", "lifetime"]).default("monthly"),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.upgradeShopPackage(data.shopId, data.packageType);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const setMallShopVip = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        shopId: z.string().trim().min(2).max(80),
        isVip: z.boolean(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.setShopVip(data.shopId, data.isVip);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const setMallShopVerified = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        shopId: z.string().trim().min(2).max(80),
        isVerified: z.boolean(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.setShopVerified(data.shopId, data.isVerified);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const updateMallShopVerification = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        shopId: z.string().trim().min(2).max(80),
        commercialRegister: z.string().trim().max(100).optional(),
        nif: z.string().trim().max(100).optional(),
        activityProof: z.string().trim().max(1000).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.updateShopVerification({
      shopId: data.shopId,
      commercialRegister: data.commercialRegister,
      nif: data.nif,
      activityProof: data.activityProof,
    });
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const setMallShopSubscriptionPaid = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        shopId: z.string().trim().min(2).max(80),
        paidThisMonth: z.boolean(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.setShopSubscriptionPaid(data.shopId, data.paidThisMonth);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const updateMallShopCommission = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, commission: updateShopCommissionSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.updateShopCommission(data.commission);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const assignMallShopManager = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, manager: assignShopManagerSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    const updated = await commerceRepo.assignShopManager(data.manager);
    return { shop: updated, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const recordMallCommissionPayment = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, payment: recordCommissionPaymentSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const session = await assertMallOwnerSession(data.token);
    const result = await commerceRepo.recordCommissionPayment(data.payment, session.displayName);
    return { ...result, overview: await commerceRepo.getMallOwnerOverview() };
  });

export const listMallCommissionPayments = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, shopId: z.string().trim().min(2).max(80) }).parse(data),
  )
  .handler(async ({ data }) => {
    await assertMallOwnerSession(data.token);
    return commerceRepo.listCommissionPayments(data.shopId);
  });

// =============================================================================
// Per-Shop Dashboard — mall_owner is STRICTLY DENIED on EVERY function below
// =============================================================================

export const getDailySummary = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "accountant",
    ]);
    const todayPrefix = new Date().toISOString().slice(0, 10);
    const todayOrders = listTrackingRecords(shopId).filter((o) =>
      o.created_at.startsWith(todayPrefix),
    ).length;
    return commerceRepo.buildDailySummary(todayOrders, shopId);
  });

export const getShopReferralStatus = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "accountant",
    ]);
    return await commerceRepo.getShopReferralStatus(shopId);
  });

export const getShopSubscriptionStatus = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
      "accountant",
    ]);
    return await commerceRepo.getShopSubscriptionStatus(shopId);
  });

export const listEnrichedOrders = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
      "accountant",
    ]);
    const attrMap = new Map(
      commerceRepo.listAttributions(shopId).map((a) => [a.orderNumber.toUpperCase(), a]),
    );
    const orders = listTrackingRecords(shopId);
    const uniqueShopIds = Array.from(new Set(orders.map((o) => o.shop_id ?? shopId)));
    const shopsMap = new Map<string, Awaited<ReturnType<typeof commerceRepo.getShop>>>();
    await Promise.all(
      uniqueShopIds.map(async (id) => {
        shopsMap.set(id, await commerceRepo.getShop(id));
      }),
    );

    return orders.map((order) => {
      const attr = attrMap.get(order.order_number.toUpperCase());
      const inv = commerceRepo.getInvoiceByOrderNumber(order.order_number, shopId);
      const orderShop = shopsMap.get(order.shop_id ?? shopId);
      return {
        ...order,
        source: attr?.source ?? order.source ?? "direct",
        sheets_sync_status: attr?.sheetsSyncStatus ?? order.sheets_sync_status ?? "idle",
        facture_number: inv?.factureNumber ?? order.facture_number,
        sender_name: orderShop?.name,
        sender_commercial_register: orderShop?.commercialRegister,
        sender_phone: orderShop?.phone,
        sender_city: orderShop?.city,
      };
    });
  });

export const updateOrderStatusAuthorized = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        order_number: z.string().trim().min(3).max(40),
        shipment_status: z.enum(SHIPMENT_STATUSES),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    await assertShopTrialNotExpired(shopId);
    const existing = listTrackingRecords(shopId).find(
      (r) => r.order_number.toUpperCase() === data.order_number.toUpperCase(),
    );
    if (!existing) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
    const updated = updateTrackingRecord({
      order_number: existing.order_number,
      tracking_number: existing.tracking_number,
      carrier: existing.carrier,
      shipment_status: data.shipment_status,
      payment_method_note: existing.payment_method_note,
    });
    const products = await fetchAdminProducts(shopId);
    const stockResult = applyStockTransitionForOrder(
      updated.order_number,
      data.shipment_status,
      products,
    );
    setTrackingStockDeducted(updated.order_number, stockResult.stockDeducted);
    // Automatic server-side commission accrual (on delivered) or cancellation (on returned/other)
    // Direct in-shop POS sales NEVER accrue mall commission.
    if (!existing.is_direct_pos && !updated.order_number.toUpperCase().startsWith("POS-")) {
      const subtotalsByShop = resolveOrderSubtotalsByShop(updated.items ?? []);
      commerceRepo.syncOrderCommission(
        updated.order_number,
        data.shipment_status,
        subtotalsByShop,
        updated.currency,
      );
      await commerceRepo.persistShopCommissionAccruals(
        updated.order_number,
        data.shipment_status,
        subtotalsByShop,
        updated.currency,
      );
    }
    return {
      ...updated,
      shipment_status_label: SHIPMENT_STATUS_LABELS[data.shipment_status],
      stock_deducted: stockResult.stockDeducted,
    };
  });

const directSaleInputSchema = z.object({
  customerName: z.string().trim().min(1, "أدخل اسم الزبون").max(100),
  customerPhone: z.string().trim().max(24).default(""),
  wilaya: z.string().trim().max(100).default("بيع مباشر — المحل"),
  paidAmount: z.number().min(0, "المبلغ المدفوع يجب أن يكون موجباً").max(50_000_000),
  note: z.string().trim().max(160).default(""),
  items: z
    .array(
      z.object({
        code: z.string().trim().toUpperCase().min(2).max(20),
        quantity: z.number().int().min(1).max(999),
        saleMode: z.enum(["retail", "wholesale"]).default("retail"),
      }),
    )
    .min(1, "اختر منتجاً واحداً على الأقل")
    .max(50),
});

export const getShopPosCatalog = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    const products = await fetchAdminProducts(shopId);
    return products.map((product) => {
      const inv = getOrInitInventory(product);
      return {
        product,
        stockQty: inv.stockQty,
      };
    });
  });

export const createDirectShopSale = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, sale: directSaleInputSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    await assertShopTrialNotExpired(shopId);
    const products = await fetchAdminProducts(shopId);
    const productByCode = new Map(products.map((p) => [p.code.toUpperCase(), p]));

    // Consolidate duplicate codes + sale modes so stock validation is exact
    const grouped = new Map<
      string,
      { code: string; saleMode: "retail" | "wholesale"; quantity: number }
    >();
    for (const rawItem of data.sale.items) {
      const key = `${rawItem.code.toUpperCase()}::${rawItem.saleMode}`;
      const existing = grouped.get(key);
      if (existing) {
        existing.quantity += rawItem.quantity;
      } else {
        grouped.set(key, {
          code: rawItem.code.toUpperCase(),
          saleMode: rawItem.saleMode,
          quantity: rawItem.quantity,
        });
      }
    }

    const totalPiecesByCode = new Map<string, number>();
    const receiptItems = [];
    let totalSeries = 0;
    let totalPieces = 0;
    let totalAmount = 0;
    let hasWholesale = false;
    let hasRetail = false;

    for (const entry of grouped.values()) {
      const product = productByCode.get(entry.code);
      if (!product) {
        throw new Error(`المنتج ${entry.code} غير تابع لهذا المحل`);
      }
      const effectiveMode =
        product.sale_mode === "wholesale"
          ? "wholesale"
          : product.sale_mode === "retail"
            ? "retail"
            : entry.saleMode;
      const piecesPerSeries = Math.max(1, product.pieces_per_series || 1);
      const linePieces =
        effectiveMode === "wholesale" ? entry.quantity * piecesPerSeries : entry.quantity;
      const unitPrice =
        effectiveMode === "wholesale"
          ? (product.wholesale_price ?? product.unit_price * piecesPerSeries)
          : (product.retail_price ?? product.unit_price);
      const lineTotal = Number((unitPrice * entry.quantity).toFixed(2));

      totalPiecesByCode.set(entry.code, (totalPiecesByCode.get(entry.code) ?? 0) + linePieces);
      const inv = getOrInitInventory(product);
      const requestedForCode = totalPiecesByCode.get(entry.code) ?? linePieces;
      if (inv.stockQty < requestedForCode) {
        throw new Error(
          `الكمية غير كافية في المخزون للموديل ${product.code} (${product.name}) — المتوفر: ${inv.stockQty}`,
        );
      }

      if (effectiveMode === "wholesale") {
        hasWholesale = true;
        totalSeries += entry.quantity;
      } else {
        hasRetail = true;
      }
      totalPieces += linePieces;
      totalAmount = Number((totalAmount + lineTotal).toFixed(2));

      receiptItems.push({
        product_id: product.id,
        code: product.code,
        name: product.name,
        quantity: entry.quantity,
        sale_mode: effectiveMode,
        pieces_per_series: effectiveMode === "wholesale" ? piecesPerSeries : 1,
        unit_price: unitPrice,
        total_pieces: linePieces,
        total_amount: lineTotal,
      });
    }

    const paidAmount = Number(Math.max(0, data.sale.paidAmount).toFixed(2));
    const remainingDebt = Number(Math.max(0, totalAmount - paidAmount).toFixed(2));
    const rawPhone = data.sale.customerPhone.trim();
    if (remainingDebt > 0 && rawPhone.replace(/\D/g, "").length < 6) {
      throw new Error("أدخل رقم هاتف الزبون لتسجيل المبلغ الباقي ديناً في سجله");
    }

    const now = new Date().toISOString();
    const orderNumber = `POS-${crypto.randomUUID().slice(0, 6).toUpperCase()}`;
    const customerPhone = rawPhone || "0000000000";
    const orderMode = hasWholesale && hasRetail ? "mixed" : hasWholesale ? "wholesale" : "retail";

    const receipt = {
      order_number: orderNumber,
      shop_name: data.sale.customerName.trim(),
      phone: customerPhone,
      country: "الجزائر",
      wilaya: data.sale.wilaya.trim() || "بيع مباشر — المحل",
      order_mode: orderMode as "retail" | "wholesale" | "mixed",
      created_at: now,
      items: receiptItems,
      total_series: totalSeries,
      total_pieces: totalPieces,
      total_amount: totalAmount,
      shipping_cost: 0,
      grand_total: totalAmount,
      currency: "DZD",
      carrier: "بيع مباشر (المحل)",
      shipment_status: "delivered" as const,
      payment_mode: "cod_domestic" as const,
      payment_method_note:
        data.sale.note.trim() || (remainingDebt > 0 ? "بيع مباشر (مع دين)" : "بيع مباشر (خالص)"),
      source: "direct" as const,
    };

    const invoice = commerceRepo.createOrGetInvoiceFromOrder(receipt, session.displayName, shopId);
    const finalInvoice =
      paidAmount > 0
        ? commerceRepo.updateInvoiceVersement(
            orderNumber,
            paidAmount,
            data.sale.note.trim() || "دفعة بيع مباشر",
            session.displayName,
            shopId,
          )
        : invoice;

    commerceRepo.recordAttribution(orderNumber, "direct", shopId);
    recordOrderTracking({ ...receipt, facture_number: finalInvoice.factureNumber }, shopId);

    // Count in shop sales reports & deduct stock immediately — NEVER accrue mall commission!
    recordOrderInSalesLedger(receipt, productByCode, shopId);
    const stockResult = applyStockTransitionForOrder(orderNumber, "delivered", products);
    setTrackingStockDeducted(orderNumber, stockResult.stockDeducted);

    return {
      orderNumber,
      invoice: finalInvoice,
      remainingDebt,
      products,
    };
  });

export const getOrderInvoice = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        orderNumber: z.string().trim().min(3).max(40),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
      "accountant",
    ]);
    const shop = await commerceRepo.getShop(shopId);
    const shopMeta = {
      name: shop?.name || session.shopName || "Hadjer Global Mall",
      wilaya: shop?.city || "الجزائر",
      phone: shop?.phone || ADMIN_WHATSAPP_DISPLAY,
    };
    const existing = commerceRepo.getInvoiceByOrderNumber(data.orderNumber, shopId);
    const canEditVersement =
      session.role === "shop_owner" ||
      session.role === "shop_manager" ||
      session.role === "accountant";
    if (existing) {
      return {
        invoice: existing,
        canEditVersement,
        shopMeta,
      };
    }
    const tracking = listTrackingRecords(shopId).find(
      (r) => r.order_number.toUpperCase() === data.orderNumber.toUpperCase(),
    );
    if (!tracking) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
    const fallbackInvoice = commerceRepo.createOrGetInvoiceFromOrder(
      {
        order_number: tracking.order_number,
        shop_name: tracking.shop_name,
        phone: tracking.phone,
        country: tracking.country,
        wilaya: tracking.wilaya,
        order_mode: "retail",
        created_at: tracking.created_at,
        items: (tracking.items ?? []).map((item) => ({
          product_id: crypto.randomUUID(),
          code: item.code,
          name: item.name,
          quantity: item.quantity,
          sale_mode: "retail" as const,
          pieces_per_series: 1,
          unit_price: item.unit_price,
          total_pieces: item.quantity,
          total_amount: item.total_amount,
        })),
        total_series: 0,
        total_pieces: (tracking.items ?? []).reduce((s, i) => s + i.quantity, 0),
        total_amount: Math.max(0, tracking.grand_total - tracking.shipping_cost),
        shipping_cost: tracking.shipping_cost,
        grand_total: tracking.grand_total,
        currency: tracking.currency,
      },
      session.username,
      shopId,
    );
    return {
      invoice: fallbackInvoice,
      canEditVersement,
      shopMeta,
    };
  });

export const updateInvoiceVersement = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        payload: updateInvoiceVersementSchema,
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "accountant",
    ]);
    return commerceRepo.updateInvoiceVersement(
      data.payload.orderNumber,
      data.payload.versement,
      data.payload.note,
      session.displayName,
      shopId,
    );
  });

export const listCustomerLedgers = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "accountant",
    ]);
    return commerceRepo.listCustomerLedgers(shopId);
  });

export const recordCustomerPayment = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        payment: recordPaymentSchema,
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "accountant",
    ]);
    return commerceRepo.recordCustomerPayment(data.payment, session.displayName, shopId);
  });

// Staff management inside a shop is strictly reserved for shop_owner.
export const listStaffAccounts = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner"]);
    return await commerceRepo.listStaff(shopId);
  });

export const createStaffAccount = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema, staff: createStaffSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner"]);
    return await commerceRepo.createStaff(data.staff, shopId);
  });

export const updateStaffAccount = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema, update: updateStaffSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner"]);
    return await commerceRepo.updateStaff(data.update, shopId);
  });

export const getSheetsSettings = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    const url = commerceRepo.getSheetsWebhookUrl(shopId);
    return {
      webhookUrl: url,
      configured: Boolean(url),
    };
  });

export const saveSheetsSettings = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        webhookUrl: z.string().trim().max(500),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    const saved = commerceRepo.setSheetsWebhookUrl(shopId, data.webhookUrl);
    return { webhookUrl: saved, configured: Boolean(saved) };
  });

export const testSheetsWebhook = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, webhookUrl: z.string().trim().max(500).optional() }).parse(data),
  )
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    const targetUrl = data.webhookUrl?.trim() || commerceRepo.getSheetsWebhookUrl(shopId);
    const check = validateSheetsWebhookUrl(targetUrl);
    if (!check.valid) throw new Error(check.error);
    if (!check.url) throw new Error("أدخل رابط Google Apps Script أولاً");
    const result = await postOrderToGoogleSheets(check.url, {
      event: "test_connection",
      order_number: "TEST-CONNECTION",
      created_at: new Date().toISOString(),
      shop_name: session.shopName || "متجر في هاجر مول",
      phone: `+${ADMIN_WHATSAPP_NUMBER}`,
      country: "الجزائر",
      wilaya: "الجزائر",
      source: "direct",
      items_summary: "Test Google Sheets Webhook",
      total_pieces: 1,
      items_total: 0,
      shipping_cost: 0,
      grand_total: 0,
      currency: "DZD",
      status: "new",
    });
    if (!result.ok) {
      throw new Error(result.error ?? "تعذر الاتصال بـ Google Sheets");
    }
    return { ok: true };
  });

export const resyncOrderToSheets = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        orderNumber: z.string().trim().min(3).max(40),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    const webhookUrl = commerceRepo.getSheetsWebhookUrl(shopId);
    if (!webhookUrl) throw new Error("رابط Google Sheets غير مضبوط بعد لهذا المحل");
    const order = listTrackingRecords(shopId).find(
      (o) => o.order_number.toUpperCase() === data.orderNumber.toUpperCase(),
    );
    if (!order) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
    const attr = commerceRepo.getAttribution(order.order_number, shopId);
    const inv = commerceRepo.getInvoiceByOrderNumber(order.order_number, shopId);
    const result = await postOrderToGoogleSheets(webhookUrl, {
      event: "order_created",
      order_number: order.order_number,
      facture_number: inv?.factureNumber,
      created_at: order.created_at,
      shop_name: order.shop_name,
      phone: order.phone,
      country: order.country,
      wilaya: order.wilaya,
      source: attr?.source ?? "direct",
      items_summary: (order.items ?? []).map((i) => `${i.name} (x${i.quantity})`).join(" | "),
      total_pieces: (order.items ?? []).reduce((s, i) => s + i.quantity, 0),
      items_total: Math.max(0, order.grand_total - order.shipping_cost),
      shipping_cost: order.shipping_cost,
      grand_total: order.grand_total,
      currency: order.currency,
      status: order.shipment_status,
    });
    commerceRepo.updateSheetsSyncStatus(
      order.order_number,
      result.ok ? "synced" : "failed",
      result.error,
    );
    if (!result.ok) {
      throw new Error(result.error ?? "تعذرت المزامنة");
    }
    return { ok: true, sheets_sync_status: "synced" as const };
  });
