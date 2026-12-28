import { Et as require_jsx_runtime, J as cn, Tt as createLucideIcon, rt as useLanguage } from "./dist-CVSYuQSx.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BadgeCheck = createLucideIcon("badge-check", [["path", {
	d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
	key: "3c2336"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
//#endregion
//#region src/components/verified-merchant-badge.tsx
var import_jsx_runtime = require_jsx_runtime();
function VerifiedMerchantBadge({ variant = "gold", compact = false, className }) {
	const { locale } = useLanguage();
	const label = locale === "fr" ? "Marchand vérifié ✓" : locale === "en" ? "Verified Merchant ✓" : locale === "tr" ? "Onaylı Satıcı ✓" : locale === "zh" ? "认证商家 ✓" : "تاجر موثق ✓";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		"data-testid": "verified-merchant-badge",
		className: cn("inline-flex shrink-0 items-center gap-1 rounded-full font-extrabold whitespace-nowrap shadow-xs", compact ? "px-2 py-0.5 text-[9.5px] leading-tight" : "px-2.5 py-0.5 text-[10.5px] leading-tight", variant === "blue" ? "border border-sky-400/70 bg-sky-500/15 text-sky-700 dark:text-sky-300" : "border border-gold/80 bg-gradient-to-r from-gold/25 via-champagne/40 to-gold/25 text-ink dark:text-champagne", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, {
			className: cn(compact ? "size-3 shrink-0" : "size-3.5 shrink-0", variant === "blue" ? "text-sky-500" : "text-gold"),
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })]
	});
}
//#endregion
export { BadgeCheck as n, VerifiedMerchantBadge as t };
