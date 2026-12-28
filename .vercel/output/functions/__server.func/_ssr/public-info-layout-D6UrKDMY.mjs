import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as useLanguage } from "./button-CI5K_LGF.mjs";
import { n as ArrowLeft, t as ArrowRight } from "../_libs/lucide-react2.mjs";
import { i as SiteHeader, r as SiteFooter, t as CommercePanels } from "./commerce-panels-BFfzbWmT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-info-layout-D6UrKDMY.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/public-info-layout.tsx";
function PublicInfoLayout({ eyebrow, title, intro, children }) {
	const { dir, t } = useLanguage();
	const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		dir,
		className: "storefront flex min-h-screen flex-col overflow-x-clip bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SiteHeader, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/",
						className: "inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background px-4 py-2 text-xs font-bold text-foreground transition-colors hover:border-gold hover:bg-ink hover:text-champagne",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BackIcon, {
							className: "size-3.5 text-gold",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("infoBackToMall") }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 31,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
						className: "mt-6 rounded-3xl border border-gold/35 bg-ink px-6 py-8 text-champagne shadow-sm sm:px-10 sm:py-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold tracking-wider text-gold",
								children: eyebrow
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 35,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "mt-2 text-2xl font-extrabold sm:text-3xl",
								children: title
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 36,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 max-w-2xl text-sm leading-7 text-champagne/85",
								children: intro
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 37,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-8 space-y-6",
						children
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SiteFooter, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 42,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommercePanels, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
//#endregion
export { PublicInfoLayout as t };
