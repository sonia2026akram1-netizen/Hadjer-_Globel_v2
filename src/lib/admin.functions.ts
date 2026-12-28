import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { productInputSchema } from "./catalog";
import {
  changeProductVisibility,
  fetchAdminProducts,
  resolveProductOwnerShopId,
  saveAdminProduct,
  uploadAdminImage,
} from "./admin.server";
import {
  assertShopSession,
  assertShopTrialNotExpired,
  commerceRepo,
  resolveOrderSubtotalsByShop,
} from "./commerce-repository.server";
import {
  applyStockTransitionForOrder,
  blockPhone,
  blockPhoneInputSchema,
  buildAnalyticsReport,
  deleteAbandonedCart,
  getAdminPixelSettings,
  getDailyCashRegisterSummary,
  getProductInventoryLookup,
  inventoryUpdateSchema,
  listAbandonedCarts,
  listBlockedPhones,
  pixelSettingsSchema,
  resetDailyCashRegister,
  saveInventoryRecord,
  savePixelSettings,
  unblockPhone,
} from "./operations-store.server";
import { getProductPavilion } from "./mall";
import {
  SHIPMENT_STATUS_LABELS,
  getDefaultProductShippingMeta,
  productShippingMetaSchema,
  shippingRouteConfigSchema,
} from "./shipping";
import {
  getShippingConfigSnapshot,
  listTrackingRecords,
  setTrackingStockDeducted,
  updateTrackingInputSchema,
  updateTrackingRecord,
  upsertProductShippingMeta,
  upsertShippingRoute,
} from "./shipping-store.server";

const tokenSchema = z.string().trim().min(16).max(256);

function sanitizeCashRegisterForRole(
  summary: ReturnType<typeof getDailyCashRegisterSummary>,
  canViewProfitAndCost: boolean,
) {
  if (canViewProfitAndCost) {
    return {
      ...summary,
      canViewProfitAndCost: true as const,
    };
  }
  return {
    ...summary,
    canViewProfitAndCost: false as const,
    totalCostDzd: null as number | null,
    netProfitDzd: null as number | null,
    entries: summary.entries.map((entry) => ({
      ...entry,
      costDzd: null as number | null,
      profitDzd: null as number | null,
    })),
  };
}

export const listAdminProducts = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    return fetchAdminProducts(shopId);
  });

export const upsertAdminProduct = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, product: productInputSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    await assertShopTrialNotExpired(shopId);
    const saved = await saveAdminProduct(data.product, shopId);
    if (typeof data.product.weight_kg === "number" && Number.isFinite(data.product.weight_kg)) {
      const code = saved.code.toUpperCase();
      const snapshot = getShippingConfigSnapshot();
      const existingMeta =
        snapshot.productMeta[code] ??
        getDefaultProductShippingMeta(
          code,
          getProductPavilion(code),
          saved.category,
          saved.subcategory,
        );
      upsertProductShippingMeta({
        ...existingMeta,
        code,
        weightKg: Number(data.product.weight_kg.toFixed(2)),
      });
    }
    if (
      session.role === "shop_owner" &&
      typeof data.product.purchase_cost_dzd === "number" &&
      Number.isFinite(data.product.purchase_cost_dzd)
    ) {
      const products = await fetchAdminProducts(shopId);
      const lookup = getProductInventoryLookup(products);
      const existingInv = lookup[saved.code.toUpperCase()];
      saveInventoryRecord(
        {
          code: saved.code.toUpperCase(),
          stockQty: existingInv?.stockQty ?? 24,
          purchaseCostDzd: Math.round(data.product.purchase_cost_dzd),
        },
        products,
      );
    }
    return saved;
  });

export const setAdminProductVisibility = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, id: z.uuid(), is_active: z.boolean() }).parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    await assertShopTrialNotExpired(shopId);
    return changeProductVisibility(data.id, data.is_active, shopId);
  });

export const uploadAdminProductImage = createServerFn({ method: "POST" })
  .inputValidator((data) => {
    if (!(data instanceof FormData)) throw new Error("بيانات الصورة غير صالحة");
    return z
      .object({
        token: tokenSchema,
        file: z
          .instanceof(File)
          .refine((file) => file.size <= 8 * 1024 * 1024, "حجم الصورة يتجاوز 8 ميغابايت")
          .refine(
            (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),
            "الصيغة المدعومة هي JPG أو PNG أو WebP",
          ),
      })
      .parse({ token: data.get("token"), file: data.get("file") });
  })
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    await assertShopTrialNotExpired(shopId);
    return uploadAdminImage(data.file);
  });

export const getAdminShippingData = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    const snapshot = getShippingConfigSnapshot();
    const filteredMeta: typeof snapshot.productMeta = {};
    for (const [code, meta] of Object.entries(snapshot.productMeta)) {
      if (resolveProductOwnerShopId(code) === shopId) {
        filteredMeta[code] = meta;
      }
    }
    return {
      routes: snapshot.routes,
      productMeta: filteredMeta,
      orders: listTrackingRecords(shopId),
      blockedPhones: listBlockedPhones(shopId),
    };
  });

export const saveAdminShippingRoute = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, route: shippingRouteConfigSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    return upsertShippingRoute(data.route);
  });

export const saveAdminProductShipping = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, meta: productShippingMetaSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    await assertShopTrialNotExpired(shopId);
    const ownerShopId = resolveProductOwnerShopId(data.meta.code);
    if (ownerShopId && ownerShopId !== shopId) {
      throw new Error("لا يمكنك تعديل إعدادات شحن منتج تابع لمحل آخر");
    }
    return upsertProductShippingMeta(data.meta);
  });

export const updateAdminShipmentTracking = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, tracking: updateTrackingInputSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    await assertShopTrialNotExpired(shopId);
    const existing = listTrackingRecords(shopId).find(
      (r) => r.order_number.toUpperCase() === data.tracking.order_number.toUpperCase(),
    );
    if (!existing) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
    const updated = updateTrackingRecord(data.tracking);
    const products = await fetchAdminProducts(shopId);
    const stockResult = applyStockTransitionForOrder(
      updated.order_number,
      updated.shipment_status,
      products,
    );
    setTrackingStockDeducted(updated.order_number, stockResult.stockDeducted);
    const subtotalsByShop = resolveOrderSubtotalsByShop(updated.items ?? []);
    commerceRepo.syncOrderCommission(
      updated.order_number,
      updated.shipment_status,
      subtotalsByShop,
      updated.currency,
    );
    await commerceRepo.persistShopCommissionAccruals(
      updated.order_number,
      updated.shipment_status,
      subtotalsByShop,
      updated.currency,
    );
    return { ...updated, stock_deducted: stockResult.stockDeducted };
  });

export const publishOrderToSharedTransport = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        order_number: z.string().trim().min(3).max(40),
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
    const normalized = data.order_number.toUpperCase();
    const existing = listTrackingRecords(shopId).find((row) => row.order_number === normalized);
    if (!existing) {
      throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
    }
    const updated = updateTrackingRecord({
      order_number: existing.order_number,
      tracking_number: existing.tracking_number,
      carrier: "النقل التشاركي / مسافرين",
      shipment_status: "awaiting_traveler",
      payment_method_note: existing.payment_method_note,
    });
    const products = await fetchAdminProducts(shopId);
    const stockResult = applyStockTransitionForOrder(
      updated.order_number,
      "awaiting_traveler",
      products,
    );
    setTrackingStockDeducted(updated.order_number, stockResult.stockDeducted);
    const subtotalsByShop = resolveOrderSubtotalsByShop(updated.items ?? []);
    commerceRepo.syncOrderCommission(
      updated.order_number,
      "awaiting_traveler",
      subtotalsByShop,
      updated.currency,
    );
    await commerceRepo.persistShopCommissionAccruals(
      updated.order_number,
      "awaiting_traveler",
      subtotalsByShop,
      updated.currency,
    );
    return {
      ...updated,
      shipment_status_label: SHIPMENT_STATUS_LABELS.awaiting_traveler,
      stock_deducted: stockResult.stockDeducted,
    };
  });

export const getAdminOperationsData = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    const canViewProfitAndCost = session.role === "shop_owner";
    const products = await fetchAdminProducts(shopId);
    const rawReport = buildAnalyticsReport(products, shopId);

    const report = canViewProfitAndCost
      ? {
          ...rawReport,
          summary: {
            ...rawReport.summary,
            totalCostDzd: rawReport.summary.totalCostDzd as number | null,
            totalProfitDzd: rawReport.summary.totalProfitDzd as number | null,
          },
          salesByCategoryAndCurrency: rawReport.salesByCategoryAndCurrency.map((row) => ({
            ...row,
            estimatedCostDzd: row.estimatedCostDzd as number | null,
            estimatedProfitDzd: row.estimatedProfitDzd as number | null,
          })),
          stockByCategory: rawReport.stockByCategory.map((row) => ({
            ...row,
            inventoryCostValueDzd: row.inventoryCostValueDzd as number | null,
          })),
          inventoryRows: rawReport.inventoryRows.map((row) => ({
            ...row,
            purchaseCostDzd: row.purchaseCostDzd as number | null,
            marginPerPieceDzd: row.marginPerPieceDzd as number | null,
          })),
        }
      : {
          ...rawReport,
          summary: {
            ...rawReport.summary,
            totalCostDzd: null,
            totalProfitDzd: null,
          },
          salesByCategoryAndCurrency: rawReport.salesByCategoryAndCurrency.map((row) => ({
            ...row,
            estimatedCostDzd: null,
            estimatedProfitDzd: null,
          })),
          stockByCategory: rawReport.stockByCategory.map((row) => ({
            ...row,
            inventoryCostValueDzd: null,
          })),
          inventoryRows: rawReport.inventoryRows.map((row) => ({
            ...row,
            purchaseCostDzd: null,
            marginPerPieceDzd: null,
          })),
        };

    return {
      canViewProfitAndCost,
      report,
      orders: listTrackingRecords(shopId),
      blockedPhones: listBlockedPhones(shopId),
      abandonedCarts: listAbandonedCarts(shopId),
      pixels: getAdminPixelSettings(shopId),
    };
  });

export const saveAdminInventoryItem = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, item: inventoryUpdateSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    await assertShopTrialNotExpired(shopId);
    const ownerShopId = resolveProductOwnerShopId(data.item.code);
    if (ownerShopId && ownerShopId !== shopId) {
      throw new Error("لا يمكنك تعديل مخزون منتج تابع لمحل آخر");
    }
    const products = await fetchAdminProducts(shopId);
    const canEditCost = session.role === "shop_owner";
    let effectiveCost = data.item.purchaseCostDzd;
    if (!canEditCost) {
      const lookup = getProductInventoryLookup(products);
      const existing = lookup[data.item.code.toUpperCase()];
      effectiveCost = existing?.purchaseCostDzd ?? 0;
    }
    const saved = saveInventoryRecord(
      {
        code: data.item.code,
        stockQty: data.item.stockQty,
        purchaseCostDzd: effectiveCost,
      },
      products,
    );
    return {
      ...saved,
      purchaseCostDzd: canEditCost ? saved.purchaseCostDzd : null,
    };
  });

export const getAdminProductCostMap = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    const products = await fetchAdminProducts(shopId);
    const rawLookup = getProductInventoryLookup(products);
    const canViewProfitAndCost = session.role === "shop_owner";
    const result: Record<string, { stockQty: number; purchaseCostDzd: number | null }> = {};
    for (const [code, entry] of Object.entries(rawLookup)) {
      result[code] = {
        stockQty: entry.stockQty,
        purchaseCostDzd: canViewProfitAndCost ? entry.purchaseCostDzd : null,
      };
    }
    return result;
  });

export const getDailyCashRegister = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
      "accountant",
    ]);
    return sanitizeCashRegisterForRole(
      getDailyCashRegisterSummary(shopId),
      session.role === "shop_owner",
    );
  });

export const closeDailyCashRegister = createServerFn({ method: "POST" })
  .inputValidator((data) => z.object({ token: tokenSchema }).parse(data))
  .handler(async ({ data }) => {
    const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    return sanitizeCashRegisterForRole(
      resetDailyCashRegister(shopId),
      session.role === "shop_owner",
    );
  });

export const blockAdminPhone = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, entry: blockPhoneInputSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, [
      "shop_owner",
      "shop_manager",
      "order_agent",
    ]);
    return blockPhone(data.entry, shopId);
  });

export const unblockAdminPhone = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        phoneKey: z.string().trim().min(3).max(40),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    return unblockPhone(data.phoneKey, "DZ", shopId);
  });

export const removeAdminAbandonedCart = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, id: z.string().trim().min(2).max(80) }).parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    return deleteAbandonedCart(data.id, shopId);
  });

export const saveAdminPixels = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z.object({ token: tokenSchema, pixels: pixelSettingsSchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    return savePixelSettings(data.pixels, shopId);
  });
