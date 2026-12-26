import { z } from "zod";
import type { OrderReceipt, Product } from "./catalog";
import { normalizePhoneKey } from "./phone";

export const INVENTORY_DEFAULT_QTY = 24;

export type InventoryRecord = {
  code: string;
  stockQty: number;
  purchaseCostDzd: number;
  autoOutOfStock: boolean;
  updatedAt: string;
};

export type BlockedPhoneRecord = {
  phoneKey: string;
  displayPhone: string;
  reason: string;
  blockedAt: string;
};

export type AbandonedCartItem = {
  code: string;
  name: string;
  quantity: number;
  sale_mode: "retail" | "wholesale";
  total_pieces: number;
};

export type AbandonedCartRecord = {
  id: string;
  phoneKey: string;
  phone: string;
  shopName: string;
  country: string;
  currency: string;
  wilaya: string;
  estimatedTotal: number;
  consentGiven: true;
  items: AbandonedCartItem[];
  shopId?: string | undefined;
  updatedAt: string;
};

export type PixelSettings = {
  metaPixelId: string;
  tiktokPixelId: string;
  updatedAt: string;
};

export type SalesLedgerEntry = {
  orderNumber: string;
  shopId?: string | undefined;
  createdAt: string;
  currency: string;
  country: string;
  status: string;
  items: Array<{
    code: string;
    name: string;
    category: string;
    totalPieces: number;
    revenue: number;
    costDzd: number;
    salePriceDzd: number;
  }>;
  stockDeducted: boolean;
};

export const inventoryUpdateSchema = z.object({
  code: z.string().trim().toUpperCase().min(2).max(20),
  stockQty: z.number().int().min(0).max(100_000),
  purchaseCostDzd: z.number().min(0).max(10_000_000),
});

export const blockPhoneInputSchema = z.object({
  phone: z.string().trim().min(6).max(24),
  country: z.string().trim().min(2).max(10).default("DZ"),
  reason: z.string().trim().max(180).default("طلب غير مؤكد / محظور من الإدارة"),
});

export const abandonedCartInputSchema = z.object({
  shopName: z.string().trim().min(2).max(100),
  phone: z.string().trim().min(6).max(24),
  country: z.string().trim().min(2).max(10).default("DZ"),
  currency: z.enum(["DZD", "TRY", "USD", "EUR", "TND"]).default("DZD"),
  wilaya: z.string().trim().max(120).default(""),
  estimatedTotal: z.number().min(0).max(100_000_000),
  consentGiven: z.literal(true),
  items: z
    .array(
      z.object({
        code: z.string().trim().min(2).max(20),
        name: z.string().trim().min(1).max(120),
        quantity: z.number().int().min(1).max(99),
        sale_mode: z.enum(["retail", "wholesale"]),
        total_pieces: z.number().int().min(1).max(10000),
      }),
    )
    .min(1)
    .max(50),
});

export const pixelSettingsSchema = z.object({
  metaPixelId: z
    .string()
    .trim()
    .refine(
      (v) => v === "" || /^[0-9]{6,20}$/.test(v),
      "معرّف Meta Pixel يجب أن يتكون من أرقام فقط (6 إلى 20 رقماً)",
    ),
  tiktokPixelId: z
    .string()
    .trim()
    .toUpperCase()
    .refine(
      (v) => v === "" || /^[A-Z0-9]{8,28}$/.test(v),
      "معرّف TikTok Pixel يجب أن يتكون من حروف إنجليزية وأرقام فقط (8 إلى 28 خانة)",
    ),
});

// In-memory runtime store scoped per shopId.
const DEFAULT_OPS_SHOP_ID = "dar-hadjer-dz";
const inventoryMap = new Map<string, InventoryRecord>();
const blockedPhones = new Map<string, BlockedPhoneRecord & { shopId?: string }>();
const abandonedCarts = new Map<string, AbandonedCartRecord>();
const orderPhoneHistory: Array<{ phoneKey: string; orderNumber: string; createdAtMs: number }> = [];
const salesLedger = new Map<string, SalesLedgerEntry>();
const shopPixelSettings = new Map<string, PixelSettings>();
let pixelSettings: PixelSettings = {
  metaPixelId: "",
  tiktokPixelId: "",
  updatedAt: new Date().toISOString(),
};

const DUPLICATE_WINDOW_MS = 24 * 60 * 60 * 1000;

export function getOrInitInventory(
  product: Pick<Product, "code" | "status" | "unit_price">,
): InventoryRecord {
  const code = product.code.toUpperCase();
  const existing = inventoryMap.get(code);
  if (existing) return { ...existing };

  const record: InventoryRecord = {
    code,
    stockQty: product.status === "out_of_stock" ? 0 : INVENTORY_DEFAULT_QTY,
    purchaseCostDzd: Math.round(product.unit_price * 0.65),
    autoOutOfStock: false,
    updatedAt: new Date().toISOString(),
  };
  inventoryMap.set(code, record);
  return { ...record };
}

export function getPublicStockSnapshot(products?: Product[]): Record<string, number> {
  if (products) {
    for (const p of products) {
      getOrInitInventory(p);
    }
  }
  const result: Record<string, number> = {};
  for (const [code, rec] of inventoryMap.entries()) {
    result[code] = rec.stockQty;
  }
  return result;
}

export function listAdminInventory(products: Product[]): InventoryRecord[] {
  return products.map((product) => getOrInitInventory(product));
}

export function saveInventoryRecord(
  input: z.infer<typeof inventoryUpdateSchema>,
  products?: Product[],
): InventoryRecord {
  const code = input.code.toUpperCase();
  const now = new Date().toISOString();
  const existing = inventoryMap.get(code);
  const record: InventoryRecord = {
    code,
    stockQty: input.stockQty,
    purchaseCostDzd: Math.round(input.purchaseCostDzd),
    autoOutOfStock: input.stockQty === 0,
    updatedAt: now,
  };
  inventoryMap.set(code, record);

  if (products) {
    const product = products.find((p) => p.code.toUpperCase() === code);
    if (product) {
      if (input.stockQty === 0 && product.status !== "out_of_stock") {
        product.status = "out_of_stock";
        product.updated_at = now;
      } else if (
        input.stockQty > 0 &&
        product.status === "out_of_stock" &&
        (existing?.autoOutOfStock || input.stockQty > 0)
      ) {
        product.status = "available";
        product.updated_at = now;
      }
    }
  }

  return { ...record };
}

export function isPhoneBlocked(rawPhone: string, country = "DZ"): boolean {
  const key = normalizePhoneKey(rawPhone, country);
  return blockedPhones.has(key);
}

export function blockPhone(
  input: z.infer<typeof blockPhoneInputSchema>,
  shopId?: string,
): BlockedPhoneRecord {
  const key = normalizePhoneKey(input.phone, input.country);
  const record: BlockedPhoneRecord & { shopId?: string } = {
    ...(shopId ? { shopId } : {}),
    phoneKey: key,
    displayPhone: input.phone.trim(),
    reason: input.reason || "محظور من الإدارة",
    blockedAt: new Date().toISOString(),
  };
  blockedPhones.set(shopId ? `${shopId}::${key}` : key, record);
  return {
    phoneKey: record.phoneKey,
    displayPhone: record.displayPhone,
    reason: record.reason,
    blockedAt: record.blockedAt,
  };
}

export function unblockPhone(
  phoneKeyOrRaw: string,
  country = "DZ",
  shopId?: string,
): { removed: boolean } {
  const key = normalizePhoneKey(phoneKeyOrRaw, country);
  const deleted =
    (shopId
      ? blockedPhones.delete(`${shopId}::${phoneKeyOrRaw}`) ||
        blockedPhones.delete(`${shopId}::${key}`)
      : false) ||
    (!shopId && (blockedPhones.delete(phoneKeyOrRaw) || blockedPhones.delete(key)));
  return { removed: deleted };
}

export function listBlockedPhones(shopId?: string): BlockedPhoneRecord[] {
  return [...blockedPhones.values()]
    .filter((entry) => !shopId || entry.shopId === shopId)
    .map(({ phoneKey, displayPhone, reason, blockedAt }) => ({
      phoneKey,
      displayPhone,
      reason,
      blockedAt,
    }))
    .sort((a, b) => b.blockedAt.localeCompare(a.blockedAt));
}

export function checkDuplicateOrder24h(
  rawPhone: string,
  country = "DZ",
): {
  duplicate24h: boolean;
  previousOrderNumber?: string | undefined;
} {
  const key = normalizePhoneKey(rawPhone, country);
  const cutoff = Date.now() - DUPLICATE_WINDOW_MS;
  for (let i = orderPhoneHistory.length - 1; i >= 0; i--) {
    const entry = orderPhoneHistory[i]!;
    if (entry.createdAtMs >= cutoff && entry.phoneKey === key) {
      return { duplicate24h: true, previousOrderNumber: entry.orderNumber };
    }
  }
  return { duplicate24h: false };
}

export function recordOrderPhonePlaced(
  rawPhone: string,
  country: string,
  orderNumber: string,
): void {
  const key = normalizePhoneKey(rawPhone, country);
  orderPhoneHistory.push({ phoneKey: key, orderNumber, createdAtMs: Date.now() });
  // Remove matching abandoned cart once order is completed.
  abandonedCarts.delete(key);
  if (orderPhoneHistory.length > 2000) {
    orderPhoneHistory.splice(0, orderPhoneHistory.length - 2000);
  }
}

export function saveAbandonedCartRecord(
  input: z.infer<typeof abandonedCartInputSchema>,
  shopId = DEFAULT_OPS_SHOP_ID,
): AbandonedCartRecord {
  const key = normalizePhoneKey(input.phone, input.country);
  const existing = abandonedCarts.get(key);
  const record: AbandonedCartRecord = {
    id: existing?.id ?? crypto.randomUUID(),
    shopId,
    phoneKey: key,
    phone: input.phone.trim(),
    shopName: input.shopName.trim(),
    country: input.country.toUpperCase(),
    currency: input.currency,
    wilaya: input.wilaya.trim(),
    estimatedTotal: Number(input.estimatedTotal.toFixed(2)),
    consentGiven: true,
    items: input.items,
    updatedAt: new Date().toISOString(),
  };
  abandonedCarts.set(key, record);
  return { ...record };
}

export function listAbandonedCarts(shopId?: string): AbandonedCartRecord[] {
  return [...abandonedCarts.values()]
    .filter((entry) => !shopId || entry.shopId === shopId)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function deleteAbandonedCart(id: string, shopId?: string): { deleted: boolean } {
  for (const [key, value] of abandonedCarts.entries()) {
    if (value.id === id && (!shopId || value.shopId === shopId)) {
      abandonedCarts.delete(key);
      return { deleted: true };
    }
  }
  return { deleted: false };
}

export function recordOrderInSalesLedger(
  receipt: OrderReceipt,
  productLookup: ReadonlyMap<string, Pick<Product, "code" | "category" | "unit_price" | "status">>,
  shopId?: string,
): void {
  const items = receipt.items.map((item) => {
    const product = productLookup.get(item.code.toUpperCase());
    const inv = product ? getOrInitInventory(product) : undefined;
    const costDzd =
      (inv?.purchaseCostDzd ?? Math.round((product?.unit_price ?? 0) * 0.65)) * item.total_pieces;
    const salePriceDzd =
      (receipt.currency ?? "DZD") === "DZD" && item.total_amount > 0
        ? item.total_amount
        : (product?.unit_price ?? 0) * item.total_pieces;
    return {
      code: item.code.toUpperCase(),
      name: item.name,
      category: product?.category ?? "clothing",
      totalPieces: item.total_pieces,
      revenue: item.total_amount,
      costDzd,
      salePriceDzd,
    };
  });

  salesLedger.set(receipt.order_number.toUpperCase(), {
    orderNumber: receipt.order_number,
    ...(shopId ? { shopId } : {}),
    createdAt: receipt.created_at,
    currency: receipt.currency ?? "DZD",
    country: receipt.country ?? "الجزائر",
    status: receipt.shipment_status ?? "preparing",
    items,
    stockDeducted: false,
  });
}

const DEDUCT_STATUSES = new Set([
  "confirmed",
  "preparing",
  "awaiting_traveler",
  "shipped",
  "in_transit",
  "delivered",
]);

export function applyStockTransitionForOrder(
  orderNumber: string,
  nextStatus: string,
  products: Product[],
): { stockDeducted: boolean; changed: boolean } {
  const entry = salesLedger.get(orderNumber.toUpperCase());
  if (!entry) return { stockDeducted: false, changed: false };
  const now = new Date().toISOString();
  let changed = false;

  if (DEDUCT_STATUSES.has(nextStatus) && !entry.stockDeducted) {
    for (const item of entry.items) {
      const product = products.find((p) => p.code.toUpperCase() === item.code);
      const inv =
        inventoryMap.get(item.code) ?? (product ? getOrInitInventory(product) : undefined);
      if (inv) {
        inv.stockQty = Math.max(0, inv.stockQty - item.totalPieces);
        inv.updatedAt = now;
        if (inv.stockQty === 0) {
          inv.autoOutOfStock = true;
          if (product) {
            product.status = "out_of_stock";
            product.updated_at = now;
          }
        }
        inventoryMap.set(item.code, inv);
      }
    }
    entry.stockDeducted = true;
    changed = true;
  } else if ((nextStatus === "cancelled" || nextStatus === "returned") && entry.stockDeducted) {
    for (const item of entry.items) {
      const product = products.find((p) => p.code.toUpperCase() === item.code);
      const inv =
        inventoryMap.get(item.code) ?? (product ? getOrInitInventory(product) : undefined);
      if (inv) {
        inv.stockQty += item.totalPieces;
        inv.updatedAt = now;
        if (inv.autoOutOfStock && inv.stockQty > 0) {
          inv.autoOutOfStock = false;
          if (product && product.status === "out_of_stock") {
            product.status = "available";
            product.updated_at = now;
          }
        }
        inventoryMap.set(item.code, inv);
      }
    }
    entry.stockDeducted = false;
    changed = true;
  }

  entry.status = nextStatus;
  salesLedger.set(orderNumber.toUpperCase(), entry);
  return { stockDeducted: entry.stockDeducted, changed };
}

export function getPublicPixelSettings(
  shopId?: string,
): Pick<PixelSettings, "metaPixelId" | "tiktokPixelId"> {
  if (shopId) {
    const shop = shopPixelSettings.get(shopId);
    if (shop) {
      return {
        metaPixelId: shop.metaPixelId || pixelSettings.metaPixelId,
        tiktokPixelId: shop.tiktokPixelId || pixelSettings.tiktokPixelId,
      };
    }
  }
  return {
    metaPixelId: pixelSettings.metaPixelId,
    tiktokPixelId: pixelSettings.tiktokPixelId,
  };
}

export function getPublicShopPixelsMap(): Record<
  string,
  Pick<PixelSettings, "metaPixelId" | "tiktokPixelId">
> {
  const result: Record<string, Pick<PixelSettings, "metaPixelId" | "tiktokPixelId">> = {};
  for (const [shopId, settings] of shopPixelSettings.entries()) {
    if (settings.metaPixelId || settings.tiktokPixelId) {
      result[shopId] = {
        metaPixelId: settings.metaPixelId,
        tiktokPixelId: settings.tiktokPixelId,
      };
    }
  }
  return result;
}

export function getAdminPixelSettings(shopId?: string): PixelSettings {
  if (shopId) {
    return (
      shopPixelSettings.get(shopId) ?? {
        metaPixelId: "",
        tiktokPixelId: "",
        updatedAt: new Date().toISOString(),
      }
    );
  }
  return { ...pixelSettings };
}

export function savePixelSettings(
  input: z.infer<typeof pixelSettingsSchema>,
  shopId?: string,
): PixelSettings {
  const saved: PixelSettings = {
    metaPixelId: input.metaPixelId.trim(),
    tiktokPixelId: input.tiktokPixelId.trim().toUpperCase(),
    updatedAt: new Date().toISOString(),
  };
  if (shopId) {
    shopPixelSettings.set(shopId, saved);
  } else {
    pixelSettings = saved;
  }
  return { ...saved };
}

export type CategoryCurrencyReportRow = {
  category: string;
  currency: string;
  ordersCount: number;
  unitsSold: number;
  salesAmount: number;
  estimatedCostDzd: number;
  estimatedProfitDzd: number;
};

export type StockCategoryRow = {
  category: string;
  productsCount: number;
  totalUnits: number;
  outOfStockCount: number;
  inventoryCostValueDzd: number;
};

export function buildAnalyticsReport(products: Product[], shopId?: string) {
  const byCategoryCurrency = new Map<
    string,
    {
      category: string;
      currency: string;
      orders: Set<string>;
      unitsSold: number;
      salesAmount: number;
      estimatedCostDzd: number;
      estimatedProfitDzd: number;
    }
  >();

  let activeOrdersCount = 0;
  let cancelledOrdersCount = 0;
  let totalProfitDzd = 0;
  let totalCostDzd = 0;
  const revenueByCurrency: Record<string, number> = {};

  for (const entry of salesLedger.values()) {
    if (shopId && entry.shopId !== shopId) continue;
    if (entry.status === "cancelled" || entry.status === "returned") {
      cancelledOrdersCount++;
      continue;
    }
    activeOrdersCount++;
    for (const item of entry.items) {
      const bucketKey = `${item.category}::${entry.currency}`;
      let bucket = byCategoryCurrency.get(bucketKey);
      if (!bucket) {
        bucket = {
          category: item.category,
          currency: entry.currency,
          orders: new Set<string>(),
          unitsSold: 0,
          salesAmount: 0,
          estimatedCostDzd: 0,
          estimatedProfitDzd: 0,
        };
        byCategoryCurrency.set(bucketKey, bucket);
      }
      bucket.orders.add(entry.orderNumber);
      bucket.unitsSold += item.totalPieces;
      bucket.salesAmount = Number((bucket.salesAmount + item.revenue).toFixed(2));
      bucket.estimatedCostDzd += item.costDzd;
      const lineProfitDzd = item.salePriceDzd - item.costDzd;
      bucket.estimatedProfitDzd += lineProfitDzd;
      totalCostDzd += item.costDzd;
      totalProfitDzd += lineProfitDzd;
      revenueByCurrency[entry.currency] = Number(
        ((revenueByCurrency[entry.currency] ?? 0) + item.revenue).toFixed(2),
      );
    }
  }

  const salesByCategoryAndCurrency: CategoryCurrencyReportRow[] = [
    ...byCategoryCurrency.values(),
  ].map((b) => ({
    category: b.category,
    currency: b.currency,
    ordersCount: b.orders.size,
    unitsSold: b.unitsSold,
    salesAmount: b.salesAmount,
    estimatedCostDzd: Math.round(b.estimatedCostDzd),
    estimatedProfitDzd: Math.round(b.estimatedProfitDzd),
  }));

  const stockMap = new Map<string, StockCategoryRow>();
  const inventoryRows = products.map((product) => {
    const inv = getOrInitInventory(product);
    const existing = stockMap.get(product.category) ?? {
      category: product.category,
      productsCount: 0,
      totalUnits: 0,
      outOfStockCount: 0,
      inventoryCostValueDzd: 0,
    };
    existing.productsCount += 1;
    existing.totalUnits += inv.stockQty;
    if (inv.stockQty <= 0 || product.status === "out_of_stock") {
      existing.outOfStockCount += 1;
    }
    existing.inventoryCostValueDzd += inv.stockQty * inv.purchaseCostDzd;
    stockMap.set(product.category, existing);
    return {
      code: product.code,
      name: product.name,
      category: product.category,
      status: product.status,
      stockQty: inv.stockQty,
      purchaseCostDzd: inv.purchaseCostDzd,
      unitPriceDzd: product.unit_price,
      marginPerPieceDzd: product.unit_price - inv.purchaseCostDzd,
    };
  });

  return {
    summary: {
      activeOrdersCount,
      cancelledOrdersCount,
      totalCostDzd: Math.round(totalCostDzd),
      totalProfitDzd: Math.round(totalProfitDzd),
      revenueByCurrency,
      blockedPhonesCount: listBlockedPhones(shopId).length,
      abandonedCartsCount: listAbandonedCarts(shopId).length,
      outOfStockProductsCount: inventoryRows.filter(
        (r) => r.stockQty <= 0 || r.status === "out_of_stock",
      ).length,
    },
    salesByCategoryAndCurrency,
    stockByCategory: [...stockMap.values()],
    inventoryRows,
  };
}

export type DailyCashRegisterEntry = {
  orderNumber: string;
  source: "pos" | "mall";
  createdAt: string;
  totalPieces: number;
  salesDzd: number;
  costDzd: number;
  profitDzd: number;
  itemsSummary: string;
};

export type DailyCashRegisterSummary = {
  totalSalesDzd: number;
  totalCostDzd: number;
  netProfitDzd: number;
  ordersCount: number;
  posOrdersCount: number;
  mallOrdersCount: number;
  lastResetAt: string | null;
  entries: DailyCashRegisterEntry[];
};

const cashRegisterResetAt = new Map<string, string>();

function startOfTodayIso(): string {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
  return start.toISOString();
}

export function getProductInventoryLookup(
  products: Product[],
): Record<string, { stockQty: number; purchaseCostDzd: number }> {
  const result: Record<string, { stockQty: number; purchaseCostDzd: number }> = {};
  for (const product of products) {
    const inv = getOrInitInventory(product);
    result[product.code.toUpperCase()] = {
      stockQty: inv.stockQty,
      purchaseCostDzd: inv.purchaseCostDzd,
    };
  }
  return result;
}

export function getDailyCashRegisterSummary(shopId: string): DailyCashRegisterSummary {
  const todayMs = Date.parse(startOfTodayIso());
  const resetIso = cashRegisterResetAt.get(shopId) ?? null;
  const resetMs = resetIso ? Date.parse(resetIso) : null;

  let totalSalesDzd = 0;
  let totalCostDzd = 0;
  let posOrdersCount = 0;
  let mallOrdersCount = 0;
  const entries: DailyCashRegisterEntry[] = [];

  for (const entry of salesLedger.values()) {
    if (entry.shopId !== shopId) continue;
    if (entry.status === "cancelled" || entry.status === "returned") continue;
    const entryMs = Date.parse(entry.createdAt);
    if (!Number.isFinite(entryMs) || entryMs < todayMs) continue;
    if (resetMs !== null && entryMs <= resetMs) continue;

    let orderSales = 0;
    let orderCost = 0;
    let totalPieces = 0;
    const summaryParts: string[] = [];

    for (const item of entry.items) {
      orderSales += item.salePriceDzd;
      orderCost += item.costDzd;
      totalPieces += item.totalPieces;
      summaryParts.push(`${item.code} ×${item.totalPieces}`);
    }

    const source: "pos" | "mall" = entry.orderNumber.toUpperCase().startsWith("POS-")
      ? "pos"
      : "mall";
    if (source === "pos") posOrdersCount += 1;
    else mallOrdersCount += 1;

    totalSalesDzd += orderSales;
    totalCostDzd += orderCost;

    entries.push({
      orderNumber: entry.orderNumber,
      source,
      createdAt: entry.createdAt,
      totalPieces,
      salesDzd: Math.round(orderSales),
      costDzd: Math.round(orderCost),
      profitDzd: Math.round(orderSales - orderCost),
      itemsSummary: summaryParts.join("، "),
    });
  }

  entries.sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1));
  const roundedSales = Math.round(totalSalesDzd);
  const roundedCost = Math.round(totalCostDzd);

  return {
    totalSalesDzd: roundedSales,
    totalCostDzd: roundedCost,
    netProfitDzd: roundedSales - roundedCost,
    ordersCount: entries.length,
    posOrdersCount,
    mallOrdersCount,
    lastResetAt: resetIso,
    entries,
  };
}

export function resetDailyCashRegister(shopId: string): DailyCashRegisterSummary {
  const now = new Date().toISOString();
  cashRegisterResetAt.set(shopId, now);
  return getDailyCashRegisterSummary(shopId);
}
