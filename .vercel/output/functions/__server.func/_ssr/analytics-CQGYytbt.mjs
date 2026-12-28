//#region node_modules/.nitro/vite/services/ssr/assets/analytics-CQGYytbt.js
var META_ID_RE = /^[0-9]{6,20}$/;
var TIKTOK_ID_RE = /^[A-Z0-9]{8,28}$/;
function isValidMetaPixelId(id) {
	return META_ID_RE.test(id.trim());
}
function isValidTikTokPixelId(id) {
	return TIKTOK_ID_RE.test(id.trim().toUpperCase());
}
function trackStoreEvent(event, payload = {}) {
	if (typeof window === "undefined") return;
	const currency = payload.currency ?? "DZD";
	const value = typeof payload.value === "number" ? payload.value : 0;
	const metaId = payload.metaPixelId?.trim() ?? "";
	const tiktokId = payload.tiktokPixelId?.trim().toUpperCase() ?? "";
	try {
		if (typeof window.fbq === "function") {
			const fbData = {
				...payload.contentId ? { content_ids: [payload.contentId] } : {},
				...payload.contentName ? { content_name: payload.contentName } : {},
				...payload.quantity ? { num_items: payload.quantity } : {},
				content_type: "product",
				value,
				currency
			};
			if (metaId && isValidMetaPixelId(metaId)) window.fbq("trackSingle", metaId, event, fbData);
			else window.fbq("track", event, fbData);
		}
	} catch {}
	try {
		if (window.ttq) {
			const ttEvent = event === "Purchase" ? "CompletePayment" : event === "InitiateCheckout" ? "InitiateCheckout" : event;
			const ttData = {
				...payload.contentId ? { content_id: payload.contentId } : {},
				...payload.contentName ? { content_name: payload.contentName } : {},
				...payload.quantity ? { quantity: payload.quantity } : {},
				value,
				currency
			};
			if (tiktokId && isValidTikTokPixelId(tiktokId) && typeof window.ttq.instance === "function") window.ttq.instance(tiktokId).track?.(ttEvent, ttData);
			else if (typeof window.ttq.track === "function") window.ttq.track(ttEvent, ttData);
		}
	} catch {}
}
//#endregion
export { isValidTikTokPixelId as n, trackStoreEvent as r, isValidMetaPixelId as t };
