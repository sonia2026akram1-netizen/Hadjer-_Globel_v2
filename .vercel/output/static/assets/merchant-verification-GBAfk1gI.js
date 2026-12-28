import { i as listProducts } from "./shipping-config-provider-D5Zdic72.js";
//#region node_modules/@tanstack/react-query/build/modern/queryOptions.js
function queryOptions(options) {
	return options;
}
//#endregion
//#region src/lib/offline-cache.ts
var CATALOG_CACHE_KEY = "hadjer_offline_catalog_v1";
var SHOP_FLAGS_CACHE_KEY = "hadjer_offline_shop_flags_v1";
function canUseStorage() {
	return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}
function saveCachedCatalog(products) {
	if (!canUseStorage() || !Array.isArray(products) || products.length === 0) return;
	try {
		window.localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(products));
	} catch {}
}
function loadCachedCatalog() {
	if (!canUseStorage()) return null;
	try {
		const raw = window.localStorage.getItem(CATALOG_CACHE_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) && parsed.length > 0 ? parsed : null;
	} catch {
		return null;
	}
}
function saveCachedShopFlags(flags) {
	if (!canUseStorage() || !Array.isArray(flags)) return;
	try {
		window.localStorage.setItem(SHOP_FLAGS_CACHE_KEY, JSON.stringify(flags));
	} catch {}
}
function loadCachedShopFlags() {
	if (!canUseStorage()) return [];
	try {
		const raw = window.localStorage.getItem(SHOP_FLAGS_CACHE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
//#endregion
//#region src/lib/catalog-query.ts
var catalogQueryOptions = queryOptions({
	queryKey: ["catalog", "public"],
	queryFn: async () => {
		if (typeof window === "undefined") return listProducts();
		if (typeof navigator !== "undefined" && navigator.onLine === false) {
			const cached = loadCachedCatalog();
			if (cached) return cached;
		}
		try {
			const fresh = await listProducts();
			saveCachedCatalog(fresh);
			return fresh;
		} catch (error) {
			const cached = loadCachedCatalog();
			if (cached) return cached;
			throw error;
		}
	},
	staleTime: 0,
	gcTime: 864e5,
	refetchOnReconnect: true,
	refetchOnWindowFocus: false,
	retry: 1
});
//#endregion
//#region src/lib/merchant-verification.ts
var STORAGE_KEY = "hadjer-mall-merchant-verifications";
var EVENT_NAME = "hadjer-mall-verification-updated";
function readAll() {
	if (typeof window === "undefined") return {};
	try {
		const raw = window.localStorage.getItem(STORAGE_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function getMerchantVerification(shopId) {
	if (!shopId) return null;
	return readAll()[shopId] ?? null;
}
function saveMerchantVerification(record) {
	const saved = {
		...record,
		commercialRegister: record.commercialRegister.trim(),
		nif: record.nif.trim(),
		...record.activityProof?.trim() ? { activityProof: record.activityProof.trim() } : {},
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	if (typeof window !== "undefined") try {
		const all = readAll();
		all[record.shopId] = saved;
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
		window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: saved }));
	} catch {}
	return saved;
}
function subscribeMerchantVerification(callback) {
	if (typeof window === "undefined") return () => {};
	const onCustom = (event) => {
		callback(event.detail);
	};
	const onStorage = (event) => {
		if (event.key === STORAGE_KEY) callback();
	};
	window.addEventListener(EVENT_NAME, onCustom);
	window.addEventListener("storage", onStorage);
	return () => {
		window.removeEventListener(EVENT_NAME, onCustom);
		window.removeEventListener("storage", onStorage);
	};
}
function isShopMerchantVerified(shop) {
	if (!shop) return false;
	const local = getMerchantVerification(shop.id);
	if (local) return local.isVerified;
	return Boolean(shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime");
}
//#endregion
export { catalogQueryOptions as a, saveCachedShopFlags as c, subscribeMerchantVerification as i, isShopMerchantVerified as n, loadCachedShopFlags as o, saveMerchantVerification as r, saveCachedCatalog as s, getMerchantVerification as t };
