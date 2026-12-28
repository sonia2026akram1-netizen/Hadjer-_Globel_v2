import { $ as validatePhoneForCountry } from "./ssr.mjs";
import { c as string, s as object } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { C as saveAbandonedCartRecord, g as isPhoneBlocked, o as checkDuplicateOrder24h, t as abandonedCartInputSchema } from "./operations-store.server-0l4qkI0X.mjs";
import { t as findPublicTrackingByCode } from "./shipping-store.server-CkJWGgPn.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shipping.functions-E40-1mZD.js
var trackShipment_createServerFn_handler = createServerRpc({
	id: "6b771b0d49dbff5c7084de4bf6cbe37fd4ae2d689d524e4e9c62e4d91ae6147d",
	name: "trackShipment",
	filename: "src/lib/shipping.functions.ts"
}, (opts) => trackShipment.__executeServer(opts));
var trackShipment = createServerFn({ method: "POST" }).inputValidator((data) => object({ code: string().trim().min(3).max(60) }).parse(data)).handler(trackShipment_createServerFn_handler, async ({ data }) => {
	const result = findPublicTrackingByCode(data.code);
	if (!result) throw new Error("لم يتم العثور على شحنة بهذا الرقم. تحقق من رقم الطلب أو رقم التتبع.");
	return result;
});
var checkOrderPhoneStatus_createServerFn_handler = createServerRpc({
	id: "376443be63a8c1f7ce2ecfe50aac4ce1c6b210583bab317837c30c30b041b940",
	name: "checkOrderPhoneStatus",
	filename: "src/lib/shipping.functions.ts"
}, (opts) => checkOrderPhoneStatus.__executeServer(opts));
var checkOrderPhoneStatus = createServerFn({ method: "POST" }).inputValidator((data) => object({
	phone: string().trim().min(4).max(24),
	country: string().trim().min(2).max(10).default("DZ")
}).parse(data)).handler(checkOrderPhoneStatus_createServerFn_handler, async ({ data }) => {
	const validation = validatePhoneForCountry(data.phone, data.country);
	if (!validation.valid) return {
		valid: false,
		message: validation.message,
		blocked: false,
		duplicate24h: false
	};
	const blocked = isPhoneBlocked(data.phone, data.country);
	const dup = blocked ? { duplicate24h: false } : checkDuplicateOrder24h(data.phone, data.country);
	return {
		valid: true,
		normalized: validation.normalized,
		blocked,
		duplicate24h: dup.duplicate24h,
		previousOrderNumber: dup.previousOrderNumber
	};
});
var saveAbandonedCart_createServerFn_handler = createServerRpc({
	id: "b0afc209dcfb6142282fa03c5e8fdefe2a4d4195664d65b809c45a3f215ef765",
	name: "saveAbandonedCart",
	filename: "src/lib/shipping.functions.ts"
}, (opts) => saveAbandonedCart.__executeServer(opts));
var saveAbandonedCart = createServerFn({ method: "POST" }).inputValidator((data) => abandonedCartInputSchema.parse(data)).handler(saveAbandonedCart_createServerFn_handler, async ({ data }) => {
	const validation = validatePhoneForCountry(data.phone, data.country);
	if (!validation.valid) throw new Error(validation.message);
	if (isPhoneBlocked(data.phone, data.country)) return { saved: false };
	saveAbandonedCartRecord(data);
	return { saved: true };
});
//#endregion
export { checkOrderPhoneStatus_createServerFn_handler, saveAbandonedCart_createServerFn_handler, trackShipment_createServerFn_handler };
