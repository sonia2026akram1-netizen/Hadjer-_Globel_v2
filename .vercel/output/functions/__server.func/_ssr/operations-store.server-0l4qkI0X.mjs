import { Q as normalizePhoneKey } from "./ssr.mjs";
import { a as literal, c as string, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/operations-store.server-0l4qkI0X.js
var inventoryUpdateSchema = object({
	code: string().trim().toUpperCase().min(2).max(20),
	stockQty: number().int().min(0).max(1e5),
	purchaseCostDzd: number().min(0).max(1e7)
});
var blockPhoneInputSchema = object({
	phone: string().trim().min(6).max(24),
	country: string().trim().min(2).max(10).default("DZ"),
	reason: string().trim().max(180).default("طلب غير مؤكد / محظور من الإدارة")
});
var abandonedCartInputSchema = object({
	shopName: string().trim().min(2).max(100),
	phone: string().trim().min(6).max(24),
	country: string().trim().min(2).max(10).default("DZ"),
	currency: _enum([
		"DZD",
		"TRY",
		"USD",
		"EUR",
		"TND"
	]).default("DZD"),
	wilaya: string().trim().max(120).default(""),
	estimatedTotal: number().min(0).max(1e8),
	consentGiven: literal(true),
	items: array(object({
		code: string().trim().min(2).max(20),
		name: string().trim().min(1).max(120),
		quantity: number().int().min(1).max(99),
		sale_mode: _enum(["retail", "wholesale"]),
		total_pieces: number().int().min(1).max(1e4)
	})).min(1).max(50)
});
var pixelSettingsSchema = object({
	metaPixelId: string().trim().refine((v) => v === "" || /^[0-9]{6,20}$/.test(v), "معرّف Meta Pixel يجب أن يتكون من أرقام فقط (6 إلى 20 رقماً)"),
	tiktokPixelId: string().trim().toUpperCase().refine((v) => v === "" || /^[A-Z0-9]{8,28}$/.test(v), "معرّف TikTok Pixel يجب أن يتكون من حروف إنجليزية وأرقام فقط (8 إلى 28 خانة)")
});
var DEFAULT_OPS_SHOP_ID = "dar-hadjer-dz";
var inventoryMap = /* @__PURE__ */ new Map();
var blockedPhones = /* @__PURE__ */ new Map();
var abandonedCarts = /* @__PURE__ */ new Map();
var orderPhoneHistory = [];
var salesLedger = /* @__PURE__ */ new Map();
var shopPixelSettings = /* @__PURE__ */ new Map();
var pixelSettings = {
	metaPixelId: "",
	tiktokPixelId: "",
	updatedAt: (/* @__PURE__ */ new Date()).toISOString()
};
var DUPLICATE_WINDOW_MS = 864e5;
function getOrInitInventory(product) {
	const code = product.code.toUpperCase();
	const existing = inventoryMap.get(code);
	if (existing) return { ...existing };
	const record = {
		code,
		stockQty: product.status === "out_of_stock" ? 0 : 24,
		purchaseCostDzd: Math.round(product.unit_price * .65),
		autoOutOfStock: false,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	inventoryMap.set(code, record);
	return { ...record };
}
function getPublicStockSnapshot(products) {
	if (products) for (const p of products) getOrInitInventory(p);
	const result = {};
	for (const [code, rec] of inventoryMap.entries()) result[code] = rec.stockQty;
	return result;
}
function saveInventoryRecord(input, products) {
	const code = input.code.toUpperCase();
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const existing = inventoryMap.get(code);
	const record = {
		code,
		stockQty: input.stockQty,
		purchaseCostDzd: Math.round(input.purchaseCostDzd),
		autoOutOfStock: input.stockQty === 0,
		updatedAt: now
	};
	inventoryMap.set(code, record);
	if (products) {
		const product = products.find((p) => p.code.toUpperCase() === code);
		if (product) {
			if (input.stockQty === 0 && product.status !== "out_of_stock") {
				product.status = "out_of_stock";
				product.updated_at = now;
			} else if (input.stockQty > 0 && product.status === "out_of_stock" && (existing?.autoOutOfStock || input.stockQty > 0)) {
				product.status = "available";
				product.updated_at = now;
			}
		}
	}
	return { ...record };
}
function isPhoneBlocked(rawPhone, country = "DZ") {
	const key = normalizePhoneKey(rawPhone, country);
	return blockedPhones.has(key);
}
function blockPhone(input, shopId) {
	const key = normalizePhoneKey(input.phone, input.country);
	const record = {
		...shopId ? { shopId } : {},
		phoneKey: key,
		displayPhone: input.phone.trim(),
		reason: input.reason || "محظور من الإدارة",
		blockedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	blockedPhones.set(shopId ? `${shopId}::${key}` : key, record);
	return {
		phoneKey: record.phoneKey,
		displayPhone: record.displayPhone,
		reason: record.reason,
		blockedAt: record.blockedAt
	};
}
function unblockPhone(phoneKeyOrRaw, country = "DZ", shopId) {
	const key = normalizePhoneKey(phoneKeyOrRaw, country);
	return { removed: (shopId ? blockedPhones.delete(`${shopId}::${phoneKeyOrRaw}`) || blockedPhones.delete(`${shopId}::${key}`) : false) || !shopId && (blockedPhones.delete(phoneKeyOrRaw) || blockedPhones.delete(key)) };
}
function listBlockedPhones(shopId) {
	return [...blockedPhones.values()].filter((entry) => !shopId || entry.shopId === shopId).map(({ phoneKey, displayPhone, reason, blockedAt }) => ({
		phoneKey,
		displayPhone,
		reason,
		blockedAt
	})).sort((a, b) => b.blockedAt.localeCompare(a.blockedAt));
}
function checkDuplicateOrder24h(rawPhone, country = "DZ") {
	const key = normalizePhoneKey(rawPhone, country);
	const cutoff = Date.now() - DUPLICATE_WINDOW_MS;
	for (let i = orderPhoneHistory.length - 1; i >= 0; i--) {
		const entry = orderPhoneHistory[i];
		if (entry.createdAtMs >= cutoff && entry.phoneKey === key) return {
			duplicate24h: true,
			previousOrderNumber: entry.orderNumber
		};
	}
	return { duplicate24h: false };
}
function recordOrderPhonePlaced(rawPhone, country, orderNumber) {
	const key = normalizePhoneKey(rawPhone, country);
	orderPhoneHistory.push({
		phoneKey: key,
		orderNumber,
		createdAtMs: Date.now()
	});
	abandonedCarts.delete(key);
	if (orderPhoneHistory.length > 2e3) orderPhoneHistory.splice(0, orderPhoneHistory.length - 2e3);
}
function saveAbandonedCartRecord(input, shopId = DEFAULT_OPS_SHOP_ID) {
	const key = normalizePhoneKey(input.phone, input.country);
	const record = {
		id: abandonedCarts.get(key)?.id ?? crypto.randomUUID(),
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
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	abandonedCarts.set(key, record);
	return { ...record };
}
function listAbandonedCarts(shopId) {
	return [...abandonedCarts.values()].filter((entry) => !shopId || entry.shopId === shopId).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
function deleteAbandonedCart(id, shopId) {
	for (const [key, value] of abandonedCarts.entries()) if (value.id === id && (!shopId || value.shopId === shopId)) {
		abandonedCarts.delete(key);
		return { deleted: true };
	}
	return { deleted: false };
}
function recordOrderInSalesLedger(receipt, productLookup, shopId) {
	const items = receipt.items.map((item) => {
		const product = productLookup.get(item.code.toUpperCase());
		const costDzd = ((product ? getOrInitInventory(product) : void 0)?.purchaseCostDzd ?? Math.round((product?.unit_price ?? 0) * .65)) * item.total_pieces;
		const salePriceDzd = (receipt.currency ?? "DZD") === "DZD" && item.total_amount > 0 ? item.total_amount : (product?.unit_price ?? 0) * item.total_pieces;
		return {
			code: item.code.toUpperCase(),
			name: item.name,
			category: product?.category ?? "clothing",
			totalPieces: item.total_pieces,
			revenue: item.total_amount,
			costDzd,
			salePriceDzd
		};
	});
	salesLedger.set(receipt.order_number.toUpperCase(), {
		orderNumber: receipt.order_number,
		...shopId ? { shopId } : {},
		createdAt: receipt.created_at,
		currency: receipt.currency ?? "DZD",
		country: receipt.country ?? "الجزائر",
		status: receipt.shipment_status ?? "preparing",
		items,
		stockDeducted: false
	});
}
var DEDUCT_STATUSES = /* @__PURE__ */ new Set([
	"confirmed",
	"preparing",
	"awaiting_traveler",
	"shipped",
	"in_transit",
	"delivered"
]);
function applyStockTransitionForOrder(orderNumber, nextStatus, products) {
	const entry = salesLedger.get(orderNumber.toUpperCase());
	if (!entry) return {
		stockDeducted: false,
		changed: false
	};
	const now = (/* @__PURE__ */ new Date()).toISOString();
	let changed = false;
	if (DEDUCT_STATUSES.has(nextStatus) && !entry.stockDeducted) {
		for (const item of entry.items) {
			const product = products.find((p) => p.code.toUpperCase() === item.code);
			const inv = inventoryMap.get(item.code) ?? (product ? getOrInitInventory(product) : void 0);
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
			const inv = inventoryMap.get(item.code) ?? (product ? getOrInitInventory(product) : void 0);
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
	return {
		stockDeducted: entry.stockDeducted,
		changed
	};
}
function getPublicPixelSettings(shopId) {
	if (shopId) {
		const shop = shopPixelSettings.get(shopId);
		if (shop) return {
			metaPixelId: shop.metaPixelId || pixelSettings.metaPixelId,
			tiktokPixelId: shop.tiktokPixelId || pixelSettings.tiktokPixelId
		};
	}
	return {
		metaPixelId: pixelSettings.metaPixelId,
		tiktokPixelId: pixelSettings.tiktokPixelId
	};
}
function getPublicShopPixelsMap() {
	const result = {};
	for (const [shopId, settings] of shopPixelSettings.entries()) if (settings.metaPixelId || settings.tiktokPixelId) result[shopId] = {
		metaPixelId: settings.metaPixelId,
		tiktokPixelId: settings.tiktokPixelId
	};
	return result;
}
function getAdminPixelSettings(shopId) {
	if (shopId) return shopPixelSettings.get(shopId) ?? {
		metaPixelId: "",
		tiktokPixelId: "",
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	return { ...pixelSettings };
}
function savePixelSettings(input, shopId) {
	const saved = {
		metaPixelId: input.metaPixelId.trim(),
		tiktokPixelId: input.tiktokPixelId.trim().toUpperCase(),
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (shopId) shopPixelSettings.set(shopId, saved);
	else pixelSettings = saved;
	return { ...saved };
}
function buildAnalyticsReport(products, shopId) {
	const byCategoryCurrency = /* @__PURE__ */ new Map();
	let activeOrdersCount = 0;
	let cancelledOrdersCount = 0;
	let totalProfitDzd = 0;
	let totalCostDzd = 0;
	const revenueByCurrency = {};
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
					orders: /* @__PURE__ */ new Set(),
					unitsSold: 0,
					salesAmount: 0,
					estimatedCostDzd: 0,
					estimatedProfitDzd: 0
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
			revenueByCurrency[entry.currency] = Number(((revenueByCurrency[entry.currency] ?? 0) + item.revenue).toFixed(2));
		}
	}
	const salesByCategoryAndCurrency = [...byCategoryCurrency.values()].map((b) => ({
		category: b.category,
		currency: b.currency,
		ordersCount: b.orders.size,
		unitsSold: b.unitsSold,
		salesAmount: b.salesAmount,
		estimatedCostDzd: Math.round(b.estimatedCostDzd),
		estimatedProfitDzd: Math.round(b.estimatedProfitDzd)
	}));
	const stockMap = /* @__PURE__ */ new Map();
	const inventoryRows = products.map((product) => {
		const inv = getOrInitInventory(product);
		const existing = stockMap.get(product.category) ?? {
			category: product.category,
			productsCount: 0,
			totalUnits: 0,
			outOfStockCount: 0,
			inventoryCostValueDzd: 0
		};
		existing.productsCount += 1;
		existing.totalUnits += inv.stockQty;
		if (inv.stockQty <= 0 || product.status === "out_of_stock") existing.outOfStockCount += 1;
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
			marginPerPieceDzd: product.unit_price - inv.purchaseCostDzd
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
			outOfStockProductsCount: inventoryRows.filter((r) => r.stockQty <= 0 || r.status === "out_of_stock").length
		},
		salesByCategoryAndCurrency,
		stockByCategory: [...stockMap.values()],
		inventoryRows
	};
}
var cashRegisterResetAt = /* @__PURE__ */ new Map();
function startOfTodayIso() {
	const now = /* @__PURE__ */ new Date();
	return new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).toISOString();
}
function getProductInventoryLookup(products) {
	const result = {};
	for (const product of products) {
		const inv = getOrInitInventory(product);
		result[product.code.toUpperCase()] = {
			stockQty: inv.stockQty,
			purchaseCostDzd: inv.purchaseCostDzd
		};
	}
	return result;
}
function getDailyCashRegisterSummary(shopId) {
	const todayMs = Date.parse(startOfTodayIso());
	const resetIso = cashRegisterResetAt.get(shopId) ?? null;
	const resetMs = resetIso ? Date.parse(resetIso) : null;
	let totalSalesDzd = 0;
	let totalCostDzd = 0;
	let posOrdersCount = 0;
	let mallOrdersCount = 0;
	const entries = [];
	for (const entry of salesLedger.values()) {
		if (entry.shopId !== shopId) continue;
		if (entry.status === "cancelled" || entry.status === "returned") continue;
		const entryMs = Date.parse(entry.createdAt);
		if (!Number.isFinite(entryMs) || entryMs < todayMs) continue;
		if (resetMs !== null && entryMs <= resetMs) continue;
		let orderSales = 0;
		let orderCost = 0;
		let totalPieces = 0;
		const summaryParts = [];
		for (const item of entry.items) {
			orderSales += item.salePriceDzd;
			orderCost += item.costDzd;
			totalPieces += item.totalPieces;
			summaryParts.push(`${item.code} ×${item.totalPieces}`);
		}
		const source = entry.orderNumber.toUpperCase().startsWith("POS-") ? "pos" : "mall";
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
			itemsSummary: summaryParts.join("، ")
		});
	}
	entries.sort((a, b) => b.createdAt > a.createdAt ? 1 : -1);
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
		entries
	};
}
function resetDailyCashRegister(shopId) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	cashRegisterResetAt.set(shopId, now);
	return getDailyCashRegisterSummary(shopId);
}
//#endregion
export { saveAbandonedCartRecord as C, unblockPhone as E, resetDailyCashRegister as S, savePixelSettings as T, listAbandonedCarts as _, buildAnalyticsReport as a, recordOrderInSalesLedger as b, getAdminPixelSettings as c, getProductInventoryLookup as d, getPublicPixelSettings as f, isPhoneBlocked as g, inventoryUpdateSchema as h, blockPhoneInputSchema as i, getDailyCashRegisterSummary as l, getPublicStockSnapshot as m, applyStockTransitionForOrder as n, checkDuplicateOrder24h as o, getPublicShopPixelsMap as p, blockPhone as r, deleteAbandonedCart as s, abandonedCartInputSchema as t, getOrInitInventory as u, listBlockedPhones as v, saveInventoryRecord as w, recordOrderPhonePlaced as x, pixelSettingsSchema as y };
