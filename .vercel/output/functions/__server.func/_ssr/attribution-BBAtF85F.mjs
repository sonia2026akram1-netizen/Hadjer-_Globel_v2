import { M as orderInputSchema } from "./ssr.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-Wk1qECDc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/attribution-BBAtF85F.js
var createOrder = createServerFn({ method: "POST" }).inputValidator((data) => orderInputSchema.parse(data)).handler(createSsrRpc("2d07cb522ef680a352b6ba6d8b9164cd4f519ca02301558a208814cb0926df56"));
var STORAGE_KEY = "hadjer-mall-order-source";
function detectOrderSourceFromUrl(search = "", referrer = "") {
	const params = new URLSearchParams(search);
	const utmSource = (params.get("utm_source") ?? "").toLowerCase();
	const hasFb = params.has("fbclid") || utmSource.includes("facebook") || utmSource.includes("fb") || utmSource.includes("meta") || utmSource.includes("instagram") || utmSource.includes("ig");
	if (params.has("ttclid") || utmSource.includes("tiktok") || utmSource.includes("tt")) return "tiktok";
	if (hasFb) return "facebook";
	const ref = referrer.toLowerCase();
	if (ref.includes("tiktok.com")) return "tiktok";
	if (ref.includes("facebook.com") || ref.includes("instagram.com") || ref.includes("fb.com")) return "facebook";
	return "direct";
}
function captureAndReadOrderSource() {
	if (typeof window === "undefined") return "direct";
	const detected = detectOrderSourceFromUrl(window.location.search, document.referrer);
	try {
		if (detected !== "direct") {
			window.sessionStorage.setItem(STORAGE_KEY, detected);
			return detected;
		}
		const stored = window.sessionStorage.getItem(STORAGE_KEY);
		if (stored === "facebook" || stored === "tiktok" || stored === "direct") return stored;
	} catch {}
	return detected;
}
//#endregion
export { createOrder as n, captureAndReadOrderSource as t };
