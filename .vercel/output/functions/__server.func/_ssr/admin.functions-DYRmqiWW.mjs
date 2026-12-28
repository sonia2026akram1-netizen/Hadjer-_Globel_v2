import { H as resolveProductOwnerShopId, P as productInputSchema, U as saveAdminProduct, V as resolveOrderSubtotalsByShop, X as uploadAdminImage, _ as commerceRepo, b as fetchAdminProducts, d as assertShopTrialNotExpired, h as changeProductVisibility, u as assertShopSession, w as getProductPavilion } from "./ssr.mjs";
import { c as string, i as boolean, l as uuid, n as _instanceof, s as object } from "../_libs/zod.mjs";
import { u as SHIPMENT_STATUS_LABELS, v as getDefaultProductShippingMeta } from "./shipping-core-Dttym1_c.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { n as shippingRouteConfigSchema, t as productShippingMetaSchema } from "./shipping-D7ixIIeq.mjs";
import { E as unblockPhone, S as resetDailyCashRegister, T as savePixelSettings, _ as listAbandonedCarts, a as buildAnalyticsReport, c as getAdminPixelSettings, d as getProductInventoryLookup, h as inventoryUpdateSchema, i as blockPhoneInputSchema, l as getDailyCashRegisterSummary, n as applyStockTransitionForOrder, r as blockPhone, s as deleteAbandonedCart, v as listBlockedPhones, w as saveInventoryRecord, y as pixelSettingsSchema } from "./operations-store.server-0l4qkI0X.mjs";
import { a as setTrackingStockDeducted, c as upsertProductShippingMeta, l as upsertShippingRoute, n as getShippingConfigSnapshot, o as updateTrackingInputSchema, r as listTrackingRecords, s as updateTrackingRecord } from "./shipping-store.server-CkJWGgPn.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.functions-DYRmqiWW.js
var tokenSchema = string().trim().min(16).max(256);
function sanitizeCashRegisterForRole(summary, canViewProfitAndCost) {
	if (canViewProfitAndCost) return {
		...summary,
		canViewProfitAndCost: true
	};
	return {
		...summary,
		canViewProfitAndCost: false,
		totalCostDzd: null,
		netProfitDzd: null,
		entries: summary.entries.map((entry) => ({
			...entry,
			costDzd: null,
			profitDzd: null
		}))
	};
}
var listAdminProducts_createServerFn_handler = createServerRpc({
	id: "be89d9609832320cde8bceea123c378285db708e3ed11c71c8c450e6d25627f9",
	name: "listAdminProducts",
	filename: "src/lib/admin.functions.ts"
}, (opts) => listAdminProducts.__executeServer(opts));
var listAdminProducts = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(listAdminProducts_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	return fetchAdminProducts(shopId);
});
var upsertAdminProduct_createServerFn_handler = createServerRpc({
	id: "5531a0135ee81507b0e495a270d3ce8472d5051d8c02110013b2cce4d1b6e863",
	name: "upsertAdminProduct",
	filename: "src/lib/admin.functions.ts"
}, (opts) => upsertAdminProduct.__executeServer(opts));
var upsertAdminProduct = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	product: productInputSchema
}).parse(data)).handler(upsertAdminProduct_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	await assertShopTrialNotExpired(shopId);
	const saved = await saveAdminProduct(data.product, shopId);
	if (typeof data.product.weight_kg === "number" && Number.isFinite(data.product.weight_kg)) {
		const code = saved.code.toUpperCase();
		const existingMeta = getShippingConfigSnapshot().productMeta[code] ?? getDefaultProductShippingMeta(code, getProductPavilion(code), saved.category, saved.subcategory);
		upsertProductShippingMeta({
			...existingMeta,
			code,
			weightKg: Number(data.product.weight_kg.toFixed(2))
		});
	}
	if (session.role === "shop_owner" && typeof data.product.purchase_cost_dzd === "number" && Number.isFinite(data.product.purchase_cost_dzd)) {
		const products = await fetchAdminProducts(shopId);
		const existingInv = getProductInventoryLookup(products)[saved.code.toUpperCase()];
		saveInventoryRecord({
			code: saved.code.toUpperCase(),
			stockQty: existingInv?.stockQty ?? 24,
			purchaseCostDzd: Math.round(data.product.purchase_cost_dzd)
		}, products);
	}
	return saved;
});
var setAdminProductVisibility_createServerFn_handler = createServerRpc({
	id: "38a22b9b2e2dcb9f65513519259dba2e736f1a4a812fc56d72741299ce80c1f8",
	name: "setAdminProductVisibility",
	filename: "src/lib/admin.functions.ts"
}, (opts) => setAdminProductVisibility.__executeServer(opts));
var setAdminProductVisibility = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	id: uuid(),
	is_active: boolean()
}).parse(data)).handler(setAdminProductVisibility_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	await assertShopTrialNotExpired(shopId);
	return changeProductVisibility(data.id, data.is_active, shopId);
});
var uploadAdminProductImage_createServerFn_handler = createServerRpc({
	id: "4def36c8e4e702895a848ae0dde670ea0b13ae14b8bb5d60773b54bea2c0c9b6",
	name: "uploadAdminProductImage",
	filename: "src/lib/admin.functions.ts"
}, (opts) => uploadAdminProductImage.__executeServer(opts));
var uploadAdminProductImage = createServerFn({ method: "POST" }).inputValidator((data) => {
	if (!(data instanceof FormData)) throw new Error("بيانات الصورة غير صالحة");
	return object({
		token: tokenSchema,
		file: _instanceof(File).refine((file) => file.size <= 8388608, "حجم الصورة يتجاوز 8 ميغابايت").refine((file) => [
			"image/jpeg",
			"image/png",
			"image/webp"
		].includes(file.type), "الصيغة المدعومة هي JPG أو PNG أو WebP")
	}).parse({
		token: data.get("token"),
		file: data.get("file")
	});
}).handler(uploadAdminProductImage_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	await assertShopTrialNotExpired(shopId);
	return uploadAdminImage(data.file);
});
var getAdminShippingData_createServerFn_handler = createServerRpc({
	id: "7aab450cbd29c6deea6a4cdd1bc9a4e2cbf7fe2b2b894bea1b71d893a9595668",
	name: "getAdminShippingData",
	filename: "src/lib/admin.functions.ts"
}, (opts) => getAdminShippingData.__executeServer(opts));
var getAdminShippingData = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getAdminShippingData_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	const snapshot = getShippingConfigSnapshot();
	const filteredMeta = {};
	for (const [code, meta] of Object.entries(snapshot.productMeta)) if (resolveProductOwnerShopId(code) === shopId) filteredMeta[code] = meta;
	return {
		routes: snapshot.routes,
		productMeta: filteredMeta,
		orders: listTrackingRecords(shopId),
		blockedPhones: listBlockedPhones(shopId)
	};
});
var saveAdminShippingRoute_createServerFn_handler = createServerRpc({
	id: "4569c9bd09eb8bcd47d359ed5c86d45643bdef6cb659463281fbb82166df92cd",
	name: "saveAdminShippingRoute",
	filename: "src/lib/admin.functions.ts"
}, (opts) => saveAdminShippingRoute.__executeServer(opts));
var saveAdminShippingRoute = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	route: shippingRouteConfigSchema
}).parse(data)).handler(saveAdminShippingRoute_createServerFn_handler, async ({ data }) => {
	await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	return upsertShippingRoute(data.route);
});
var saveAdminProductShipping_createServerFn_handler = createServerRpc({
	id: "6754ccd8a06f613797860c6e78ac853c4d7883aec242abd911f21e96ad82d4d4",
	name: "saveAdminProductShipping",
	filename: "src/lib/admin.functions.ts"
}, (opts) => saveAdminProductShipping.__executeServer(opts));
var saveAdminProductShipping = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	meta: productShippingMetaSchema
}).parse(data)).handler(saveAdminProductShipping_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	await assertShopTrialNotExpired(shopId);
	const ownerShopId = resolveProductOwnerShopId(data.meta.code);
	if (ownerShopId && ownerShopId !== shopId) throw new Error("لا يمكنك تعديل إعدادات شحن منتج تابع لمحل آخر");
	return upsertProductShippingMeta(data.meta);
});
var updateAdminShipmentTracking_createServerFn_handler = createServerRpc({
	id: "9526824b52649e774b54aa145c7af129e5e4b72ac9e80b604264689a1b81efbf",
	name: "updateAdminShipmentTracking",
	filename: "src/lib/admin.functions.ts"
}, (opts) => updateAdminShipmentTracking.__executeServer(opts));
var updateAdminShipmentTracking = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	tracking: updateTrackingInputSchema
}).parse(data)).handler(updateAdminShipmentTracking_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	await assertShopTrialNotExpired(shopId);
	if (!listTrackingRecords(shopId).find((r) => r.order_number.toUpperCase() === data.tracking.order_number.toUpperCase())) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
	const updated = updateTrackingRecord(data.tracking);
	const products = await fetchAdminProducts(shopId);
	const stockResult = applyStockTransitionForOrder(updated.order_number, updated.shipment_status, products);
	setTrackingStockDeducted(updated.order_number, stockResult.stockDeducted);
	const subtotalsByShop = resolveOrderSubtotalsByShop(updated.items ?? []);
	commerceRepo.syncOrderCommission(updated.order_number, updated.shipment_status, subtotalsByShop, updated.currency);
	await commerceRepo.persistShopCommissionAccruals(updated.order_number, updated.shipment_status, subtotalsByShop, updated.currency);
	return {
		...updated,
		stock_deducted: stockResult.stockDeducted
	};
});
var publishOrderToSharedTransport_createServerFn_handler = createServerRpc({
	id: "725cb75d94a7e91b17ef14ecec026c8dbac19354ff076c2cfd3a8924653129ad",
	name: "publishOrderToSharedTransport",
	filename: "src/lib/admin.functions.ts"
}, (opts) => publishOrderToSharedTransport.__executeServer(opts));
var publishOrderToSharedTransport = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	order_number: string().trim().min(3).max(40)
}).parse(data)).handler(publishOrderToSharedTransport_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	await assertShopTrialNotExpired(shopId);
	const normalized = data.order_number.toUpperCase();
	const existing = listTrackingRecords(shopId).find((row) => row.order_number === normalized);
	if (!existing) throw new Error("لم يتم العثور على الطلب ضمن هذا المحل");
	const updated = updateTrackingRecord({
		order_number: existing.order_number,
		tracking_number: existing.tracking_number,
		carrier: "النقل التشاركي / مسافرين",
		shipment_status: "awaiting_traveler",
		payment_method_note: existing.payment_method_note
	});
	const products = await fetchAdminProducts(shopId);
	const stockResult = applyStockTransitionForOrder(updated.order_number, "awaiting_traveler", products);
	setTrackingStockDeducted(updated.order_number, stockResult.stockDeducted);
	const subtotalsByShop = resolveOrderSubtotalsByShop(updated.items ?? []);
	commerceRepo.syncOrderCommission(updated.order_number, "awaiting_traveler", subtotalsByShop, updated.currency);
	await commerceRepo.persistShopCommissionAccruals(updated.order_number, "awaiting_traveler", subtotalsByShop, updated.currency);
	return {
		...updated,
		shipment_status_label: SHIPMENT_STATUS_LABELS.awaiting_traveler,
		stock_deducted: stockResult.stockDeducted
	};
});
var getAdminOperationsData_createServerFn_handler = createServerRpc({
	id: "441d85999d1709ea993e8004f4d9c2fb9ec835002b65e321209f68bb2677d90f",
	name: "getAdminOperationsData",
	filename: "src/lib/admin.functions.ts"
}, (opts) => getAdminOperationsData.__executeServer(opts));
var getAdminOperationsData = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getAdminOperationsData_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	const canViewProfitAndCost = session.role === "shop_owner";
	const products = await fetchAdminProducts(shopId);
	const rawReport = buildAnalyticsReport(products, shopId);
	return {
		canViewProfitAndCost,
		report: canViewProfitAndCost ? {
			...rawReport,
			summary: {
				...rawReport.summary,
				totalCostDzd: rawReport.summary.totalCostDzd,
				totalProfitDzd: rawReport.summary.totalProfitDzd
			},
			salesByCategoryAndCurrency: rawReport.salesByCategoryAndCurrency.map((row) => ({
				...row,
				estimatedCostDzd: row.estimatedCostDzd,
				estimatedProfitDzd: row.estimatedProfitDzd
			})),
			stockByCategory: rawReport.stockByCategory.map((row) => ({
				...row,
				inventoryCostValueDzd: row.inventoryCostValueDzd
			})),
			inventoryRows: rawReport.inventoryRows.map((row) => ({
				...row,
				purchaseCostDzd: row.purchaseCostDzd,
				marginPerPieceDzd: row.marginPerPieceDzd
			}))
		} : {
			...rawReport,
			summary: {
				...rawReport.summary,
				totalCostDzd: null,
				totalProfitDzd: null
			},
			salesByCategoryAndCurrency: rawReport.salesByCategoryAndCurrency.map((row) => ({
				...row,
				estimatedCostDzd: null,
				estimatedProfitDzd: null
			})),
			stockByCategory: rawReport.stockByCategory.map((row) => ({
				...row,
				inventoryCostValueDzd: null
			})),
			inventoryRows: rawReport.inventoryRows.map((row) => ({
				...row,
				purchaseCostDzd: null,
				marginPerPieceDzd: null
			}))
		},
		orders: listTrackingRecords(shopId),
		blockedPhones: listBlockedPhones(shopId),
		abandonedCarts: listAbandonedCarts(shopId),
		pixels: getAdminPixelSettings(shopId)
	};
});
var saveAdminInventoryItem_createServerFn_handler = createServerRpc({
	id: "cf349317d5916c3dc454462c6033c26ad6e50d9bcbb5e88894d264f52627987c",
	name: "saveAdminInventoryItem",
	filename: "src/lib/admin.functions.ts"
}, (opts) => saveAdminInventoryItem.__executeServer(opts));
var saveAdminInventoryItem = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	item: inventoryUpdateSchema
}).parse(data)).handler(saveAdminInventoryItem_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	await assertShopTrialNotExpired(shopId);
	const ownerShopId = resolveProductOwnerShopId(data.item.code);
	if (ownerShopId && ownerShopId !== shopId) throw new Error("لا يمكنك تعديل مخزون منتج تابع لمحل آخر");
	const products = await fetchAdminProducts(shopId);
	const canEditCost = session.role === "shop_owner";
	let effectiveCost = data.item.purchaseCostDzd;
	if (!canEditCost) effectiveCost = getProductInventoryLookup(products)[data.item.code.toUpperCase()]?.purchaseCostDzd ?? 0;
	const saved = saveInventoryRecord({
		code: data.item.code,
		stockQty: data.item.stockQty,
		purchaseCostDzd: effectiveCost
	}, products);
	return {
		...saved,
		purchaseCostDzd: canEditCost ? saved.purchaseCostDzd : null
	};
});
var getAdminProductCostMap_createServerFn_handler = createServerRpc({
	id: "55f3d14feaea2c3860f0aa5613f88ca40751e0899c51fc4342a28e70b1c2ccc6",
	name: "getAdminProductCostMap",
	filename: "src/lib/admin.functions.ts"
}, (opts) => getAdminProductCostMap.__executeServer(opts));
var getAdminProductCostMap = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getAdminProductCostMap_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	const products = await fetchAdminProducts(shopId);
	const rawLookup = getProductInventoryLookup(products);
	const canViewProfitAndCost = session.role === "shop_owner";
	const result = {};
	for (const [code, entry] of Object.entries(rawLookup)) result[code] = {
		stockQty: entry.stockQty,
		purchaseCostDzd: canViewProfitAndCost ? entry.purchaseCostDzd : null
	};
	return result;
});
var getDailyCashRegister_createServerFn_handler = createServerRpc({
	id: "d414e8db97e09ef1bd5caa8fc92011a2341b6f782126a87d1f3b59e011924277",
	name: "getDailyCashRegister",
	filename: "src/lib/admin.functions.ts"
}, (opts) => getDailyCashRegister.__executeServer(opts));
var getDailyCashRegister = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(getDailyCashRegister_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent",
		"accountant"
	]);
	return sanitizeCashRegisterForRole(getDailyCashRegisterSummary(shopId), session.role === "shop_owner");
});
var closeDailyCashRegister_createServerFn_handler = createServerRpc({
	id: "aeee6692d3fba9e5390e82e6f0d6970036a9002059f9349de0f04683182956ec",
	name: "closeDailyCashRegister",
	filename: "src/lib/admin.functions.ts"
}, (opts) => closeDailyCashRegister.__executeServer(opts));
var closeDailyCashRegister = createServerFn({ method: "POST" }).inputValidator((data) => object({ token: tokenSchema }).parse(data)).handler(closeDailyCashRegister_createServerFn_handler, async ({ data }) => {
	const { session, shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	return sanitizeCashRegisterForRole(resetDailyCashRegister(shopId), session.role === "shop_owner");
});
var blockAdminPhone_createServerFn_handler = createServerRpc({
	id: "bdf7049fee7a7cca98558bee36780654d0749ca634746435d3689b93fc543ea1",
	name: "blockAdminPhone",
	filename: "src/lib/admin.functions.ts"
}, (opts) => blockAdminPhone.__executeServer(opts));
var blockAdminPhone = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	entry: blockPhoneInputSchema
}).parse(data)).handler(blockAdminPhone_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	return blockPhone(data.entry, shopId);
});
var unblockAdminPhone_createServerFn_handler = createServerRpc({
	id: "4a9e0a45d83f081cc7862a5b67c3b2a7a21ff7e48b8e38d5a2deb46dd6d3232e",
	name: "unblockAdminPhone",
	filename: "src/lib/admin.functions.ts"
}, (opts) => unblockAdminPhone.__executeServer(opts));
var unblockAdminPhone = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	phoneKey: string().trim().min(3).max(40)
}).parse(data)).handler(unblockAdminPhone_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	return unblockPhone(data.phoneKey, "DZ", shopId);
});
var removeAdminAbandonedCart_createServerFn_handler = createServerRpc({
	id: "92558a598bea4fbb33ccaeb6f86bac2f1fc54f93ced903d5242fa0b912f2018e",
	name: "removeAdminAbandonedCart",
	filename: "src/lib/admin.functions.ts"
}, (opts) => removeAdminAbandonedCart.__executeServer(opts));
var removeAdminAbandonedCart = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	id: string().trim().min(2).max(80)
}).parse(data)).handler(removeAdminAbandonedCart_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	return deleteAbandonedCart(data.id, shopId);
});
var saveAdminPixels_createServerFn_handler = createServerRpc({
	id: "3c0d594f5ae28ca5810bc95c8b3bce654adae61e05da2584d2e52b1d60a2deca",
	name: "saveAdminPixels",
	filename: "src/lib/admin.functions.ts"
}, (opts) => saveAdminPixels.__executeServer(opts));
var saveAdminPixels = createServerFn({ method: "POST" }).inputValidator((data) => object({
	token: tokenSchema,
	pixels: pixelSettingsSchema
}).parse(data)).handler(saveAdminPixels_createServerFn_handler, async ({ data }) => {
	const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	return savePixelSettings(data.pixels, shopId);
});
//#endregion
export { blockAdminPhone_createServerFn_handler, closeDailyCashRegister_createServerFn_handler, getAdminOperationsData_createServerFn_handler, getAdminProductCostMap_createServerFn_handler, getAdminShippingData_createServerFn_handler, getDailyCashRegister_createServerFn_handler, listAdminProducts_createServerFn_handler, publishOrderToSharedTransport_createServerFn_handler, removeAdminAbandonedCart_createServerFn_handler, saveAdminInventoryItem_createServerFn_handler, saveAdminPixels_createServerFn_handler, saveAdminProductShipping_createServerFn_handler, saveAdminShippingRoute_createServerFn_handler, setAdminProductVisibility_createServerFn_handler, unblockAdminPhone_createServerFn_handler, updateAdminShipmentTracking_createServerFn_handler, uploadAdminProductImage_createServerFn_handler, upsertAdminProduct_createServerFn_handler };
