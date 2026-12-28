import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as useLanguage, r as cn } from "./button-CI5K_LGF.mjs";
import { t as BadgeCheck } from "../_libs/lucide-react4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/verified-merchant-badge-DGPLfCbL.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/verified-merchant-badge.tsx";
function VerifiedMerchantBadge({ variant = "gold", compact = false, className }) {
	const { locale } = useLanguage();
	const label = locale === "fr" ? "Marchand vérifié ✓" : locale === "en" ? "Verified Merchant ✓" : locale === "tr" ? "Onaylı Satıcı ✓" : locale === "zh" ? "认证商家 ✓" : "تاجر موثق ✓";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-testid": "verified-merchant-badge",
		className: cn("inline-flex shrink-0 items-center gap-1 rounded-full font-extrabold whitespace-nowrap shadow-xs", compact ? "px-2 py-0.5 text-[9.5px] leading-tight" : "px-2.5 py-0.5 text-[10.5px] leading-tight", variant === "blue" ? "border border-sky-400/70 bg-sky-500/15 text-sky-700 dark:text-sky-300" : "border border-gold/80 bg-gradient-to-r from-gold/25 via-champagne/40 to-gold/25 text-ink dark:text-champagne", className),
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BadgeCheck, {
			className: cn(compact ? "size-3 shrink-0" : "size-3.5 shrink-0", variant === "blue" ? "text-sky-500" : "text-gold"),
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 40,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: label }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 47,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 27,
		columnNumber: 5
	}, this);
}
//#endregion
export { VerifiedMerchantBadge as t };
