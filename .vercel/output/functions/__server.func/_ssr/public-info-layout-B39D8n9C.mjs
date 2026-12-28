import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as useLanguage } from "./button-DjIwipUS.mjs";
import { n as ArrowLeft, t as ArrowRight } from "../_libs/lucide-react2.mjs";
import { i as SiteHeader, r as SiteFooter, t as CommercePanels } from "./commerce-panels-C21f8dRe.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-info-layout-B39D8n9C.js
var import_jsx_runtime = require_jsx_runtime();
function PublicInfoLayout({ eyebrow, title, intro, children }) {
	const { dir, t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		dir,
		className: "storefront flex min-h-screen flex-col overflow-x-clip bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "/",
						className: "inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background px-4 py-2 text-xs font-bold text-foreground transition-colors hover:border-gold hover:bg-ink hover:text-champagne",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(dir === "rtl" ? ArrowRight : ArrowLeft, {
							className: "size-3.5 text-gold",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("infoBackToMall") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mt-6 rounded-3xl border border-gold/35 bg-ink px-6 py-8 text-champagne shadow-sm sm:px-10 sm:py-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold tracking-wider text-gold",
								children: eyebrow
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-2 text-2xl font-extrabold sm:text-3xl",
								children: title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-2xl text-sm leading-7 text-champagne/85",
								children: intro
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 space-y-6",
						children
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CommercePanels, {})
		]
	});
}
//#endregion
export { PublicInfoLayout as t };
