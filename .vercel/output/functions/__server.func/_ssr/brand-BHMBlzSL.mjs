import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as useLanguage, r as cn } from "./button-DjIwipUS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand-BHMBlzSL.js
var import_jsx_runtime = require_jsx_runtime();
function Brand({ light = false, compact = false }) {
	const { t } = useLanguage();
	if (compact) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: cn("whitespace-nowrap text-xl font-bold tracking-tight sm:text-2xl", light ? "text-ink-foreground" : "text-foreground"),
		children: [
			t("brandPart1"),
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "brand-gold-shimmer",
				children: t("brandPart2")
			}),
			" ",
			t("brandPart3")
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("inline-flex flex-col items-center", light ? "text-ink-foreground" : "text-foreground"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-3xl font-bold tracking-tight sm:text-4xl",
			children: [
				t("brandPart1"),
				" ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "brand-gold-shimmer",
					children: t("brandPart2")
				}),
				" ",
				t("brandPart3")
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			dir: "ltr",
			className: "brand-gold-shimmer mt-1 font-display text-lg font-medium tracking-wide",
			children: "Hadjer Global Mall"
		})]
	});
}
//#endregion
export { Brand as t };
