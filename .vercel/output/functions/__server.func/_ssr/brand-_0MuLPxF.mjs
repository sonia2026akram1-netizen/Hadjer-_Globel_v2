import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as useLanguage, r as cn } from "./button-CI5K_LGF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/brand-_0MuLPxF.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/brand.tsx";
function Brand({ light = false, compact = false }) {
	const { t } = useLanguage();
	if (compact) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: cn("whitespace-nowrap text-xl font-bold tracking-tight sm:text-2xl", light ? "text-ink-foreground" : "text-foreground"),
		children: [
			t("brandPart1"),
			" ",
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "brand-gold-shimmer",
				children: t("brandPart2")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 27
			}, this),
			" ",
			t("brandPart3")
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 9,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: cn("inline-flex flex-col items-center", light ? "text-ink-foreground" : "text-foreground"),
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "text-3xl font-bold tracking-tight sm:text-4xl",
			children: [
				t("brandPart1"),
				" ",
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "brand-gold-shimmer",
					children: t("brandPart2")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 27
				}, this),
				" ",
				t("brandPart3")
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			dir: "ltr",
			className: "brand-gold-shimmer mt-1 font-display text-lg font-medium tracking-wide",
			children: "Hadjer Global Mall"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Brand as t };
