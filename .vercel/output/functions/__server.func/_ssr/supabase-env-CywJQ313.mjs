//#region node_modules/.nitro/vite/services/ssr/assets/supabase-env-CywJQ313.js
function isValidHttpUrl(raw) {
	if (!raw) return false;
	const trimmed = raw.trim();
	if (!trimmed || trimmed === "azertyqsdfg") return false;
	try {
		const parsed = new URL(trimmed);
		return parsed.protocol === "https:" || parsed.protocol === "http:";
	} catch {
		return false;
	}
}
function isUsablePublishableKey(raw) {
	if (!raw) return false;
	const trimmed = raw.trim();
	return trimmed.length >= 20 && trimmed !== "azertyqsdfg";
}
function isSupabaseConfigured() {
	const env = {
		"BASE_URL": "/",
		"DEV": false,
		"MODE": "production",
		"PROD": true,
		"SSR": true,
		"TSS_DEV_SERVER": "false",
		"TSS_DEV_SSR_STYLES_BASEPATH": "/",
		"TSS_DEV_SSR_STYLES_ENABLED": "true",
		"TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false",
		"TSS_INLINE_CSS_ENABLED": "false",
		"TSS_ROUTER_BASEPATH": "",
		"TSS_SERVER_FN_BASE": "/_serverFn/"
	};
	const url = env["VITE_SUPABASE_URL"];
	const key = env["VITE_SUPABASE_PUBLISHABLE_KEY"];
	return isValidHttpUrl(url) && isUsablePublishableKey(key);
}
//#endregion
export { isSupabaseConfigured as t };
