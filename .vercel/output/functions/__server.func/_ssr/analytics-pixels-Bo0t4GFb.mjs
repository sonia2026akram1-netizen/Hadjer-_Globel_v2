import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { i as useShippingConfig } from "./shipping-config-provider-Duwiwf2P.mjs";
import { n as isValidTikTokPixelId, t as isValidMetaPixelId } from "./analytics-CQGYytbt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/analytics-pixels-Bo0t4GFb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var initializedMetaIds = /* @__PURE__ */ new Set();
var initializedTikTokIds = /* @__PURE__ */ new Set();
function initMetaPixel(rawId) {
	if (typeof window === "undefined" || typeof document === "undefined") return;
	const id = rawId.trim();
	if (!id || !isValidMetaPixelId(id) || initializedMetaIds.has(id)) return;
	initializedMetaIds.add(id);
	if (!window.fbq) {
		const fbq = function(...args) {
			const stub = fbq;
			if (stub.callMethod) stub.callMethod(...args);
			else stub.queue.push(args);
		};
		fbq.push = fbq;
		fbq.loaded = true;
		fbq.version = "2.0";
		fbq.queue = [];
		window.fbq = fbq;
		const script = document.createElement("script");
		script.async = true;
		script.src = "https://connect.facebook.net/en_US/fbevents.js";
		document.head.appendChild(script);
	}
	window.fbq("init", id);
	window.fbq("trackSingle", id, "PageView");
}
function initTikTokPixel(rawId) {
	if (typeof window === "undefined" || typeof document === "undefined") return;
	const id = rawId.trim().toUpperCase();
	if (!id || !isValidTikTokPixelId(id) || initializedTikTokIds.has(id)) return;
	initializedTikTokIds.add(id);
	if (typeof window.ttq?.load === "function") {
		try {
			window.ttq.load(id);
			window.ttq.page?.();
		} catch {}
		return;
	}
	const script = document.createElement("script");
	script.async = true;
	script.src = `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(id)}&lib=ttq`;
	script.onload = () => {
		try {
			window.ttq?.load?.(id);
			window.ttq?.page?.();
		} catch {}
	};
	document.head.appendChild(script);
}
/**
* Safely initializes a shop's (or global) Meta and TikTok Pixel IDs on demand.
* Regex-validated and deduplicated so each Pixel ID is only loaded once.
*/
function ensurePixelsInitialized(pixels) {
	if (pixels.metaPixelId) initMetaPixel(pixels.metaPixelId);
	if (pixels.tiktokPixelId) initTikTokPixel(pixels.tiktokPixelId);
}
function AnalyticsPixels() {
	const { pixels } = useShippingConfig();
	(0, import_react.useEffect)(() => {
		ensurePixelsInitialized(pixels);
	}, [pixels]);
	return null;
}
//#endregion
export { ensurePixelsInitialized as n, AnalyticsPixels as t };
