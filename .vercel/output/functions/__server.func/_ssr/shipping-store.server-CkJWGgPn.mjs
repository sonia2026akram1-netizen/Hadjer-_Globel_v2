import { c as string, s as object, t as _enum } from "../_libs/zod.mjs";
import { a as DEFAULT_ROUTE_TABLE, l as SHIPMENT_STATUSES, u as SHIPMENT_STATUS_LABELS } from "./shipping-core-Dttym1_c.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shipping-store.server-CkJWGgPn.js
var updateTrackingInputSchema = object({
	order_number: string().trim().min(3).max(40),
	tracking_number: string().trim().min(3).max(60),
	carrier: string().trim().min(2).max(80),
	shipment_status: _enum(SHIPMENT_STATUSES),
	payment_method_note: string().trim().max(160).default("")
});
var routeConfigs = DEFAULT_ROUTE_TABLE.map((route) => ({ ...route }));
var productMetaOverrides = /* @__PURE__ */ new Map();
var trackingRecords = [];
function getShippingConfigSnapshot() {
	return {
		routes: routeConfigs.map((route) => ({ ...route })),
		productMeta: Object.fromEntries(productMetaOverrides.entries())
	};
}
function upsertShippingRoute(route) {
	const index = routeConfigs.findIndex((item) => item.id === route.id);
	const next = { ...route };
	if (index >= 0) routeConfigs[index] = next;
	else routeConfigs.push(next);
	return next;
}
function upsertProductShippingMeta(meta) {
	const normalized = {
		...meta,
		code: meta.code.toUpperCase()
	};
	productMetaOverrides.set(normalized.code, normalized);
	return normalized;
}
function recordOrderTracking(receipt, shopId) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const existingIndex = trackingRecords.findIndex((r) => r.order_number === receipt.order_number);
	const record = {
		...shopId ? { shop_id: shopId } : {},
		order_number: receipt.order_number,
		tracking_number: receipt.tracking_number ?? `HJM-${receipt.order_number.replace(/^HH-/, "")}`,
		shop_name: receipt.shop_name,
		phone: receipt.phone,
		country: receipt.country ?? "الجزائر",
		wilaya: receipt.wilaya,
		carrier: receipt.carrier ?? "شركة شحن معتمدة",
		shipping_duration: receipt.shipping_duration ?? "—",
		total_weight_kg: receipt.total_weight_kg ?? 0,
		shipping_cost: receipt.shipping_cost ?? 0,
		grand_total: receipt.grand_total ?? receipt.total_amount + (receipt.shipping_cost ?? 0),
		currency: receipt.currency ?? "DZD",
		customs_included: receipt.customs_included ?? false,
		payment_mode: receipt.payment_mode ?? "cod_domestic",
		payment_method_note: receipt.payment_method_note ?? "",
		shipment_status: receipt.shipment_status ?? "preparing",
		...receipt.duplicate_warning ? { duplicate_warning: true } : {},
		...receipt.previous_order_number ? { previous_order_number: receipt.previous_order_number } : {},
		...receipt.commune ? { commune: receipt.commune } : {},
		...receipt.city ? { city: receipt.city } : {},
		...receipt.district ? { district: receipt.district } : {},
		...receipt.postal_code ? { postal_code: receipt.postal_code } : {},
		...receipt.source ? { source: receipt.source } : {},
		...receipt.facture_number ? { facture_number: receipt.facture_number } : {},
		...receipt.order_number.toUpperCase().startsWith("POS-") ? { is_direct_pos: true } : {},
		items: receipt.items.map((item) => ({
			code: item.code,
			name: item.name,
			quantity: item.quantity,
			unit_price: item.unit_price,
			total_amount: item.total_amount
		})),
		stock_deducted: false,
		created_at: receipt.created_at,
		updated_at: now
	};
	if (existingIndex >= 0) trackingRecords[existingIndex] = record;
	else trackingRecords.unshift(record);
	return record;
}
function listTrackingRecords(shopId) {
	return trackingRecords.filter((item) => !shopId || item.shop_id === shopId).map((item) => ({ ...item }));
}
function updateTrackingRecord(input) {
	const index = trackingRecords.findIndex((item) => item.order_number.toUpperCase() === input.order_number.toUpperCase());
	if (index < 0) throw new Error("لم يتم العثور على الطلب");
	const updated = {
		...trackingRecords[index],
		tracking_number: input.tracking_number,
		carrier: input.carrier,
		shipment_status: input.shipment_status,
		payment_method_note: input.payment_method_note,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	};
	trackingRecords[index] = updated;
	return updated;
}
function setTrackingStockDeducted(orderNumber, deducted) {
	const index = trackingRecords.findIndex((item) => item.order_number.toUpperCase() === orderNumber.toUpperCase());
	if (index >= 0) trackingRecords[index] = {
		...trackingRecords[index],
		stock_deducted: deducted,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	};
}
function findPublicTrackingByCode(rawCode) {
	const code = rawCode.trim().toUpperCase();
	if (!code) return null;
	const record = trackingRecords.find((item) => item.order_number.toUpperCase() === code || item.tracking_number.toUpperCase() === code);
	if (!record) return null;
	return {
		order_number: record.order_number,
		tracking_number: record.tracking_number,
		country: record.country,
		carrier: record.carrier,
		shipping_duration: record.shipping_duration,
		total_weight_kg: record.total_weight_kg,
		customs_included: record.customs_included,
		payment_mode: record.payment_mode,
		payment_method_note: record.payment_method_note,
		shipment_status: record.shipment_status,
		shipment_status_label: SHIPMENT_STATUS_LABELS[record.shipment_status],
		updated_at: record.updated_at
	};
}
//#endregion
export { setTrackingStockDeducted as a, upsertProductShippingMeta as c, recordOrderTracking as i, upsertShippingRoute as l, getShippingConfigSnapshot as n, updateTrackingInputSchema as o, listTrackingRecords as r, updateTrackingRecord as s, findPublicTrackingByCode as t };
