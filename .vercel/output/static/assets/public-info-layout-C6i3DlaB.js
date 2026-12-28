import { Et as require_jsx_runtime, rt as useLanguage } from "./dist-CVSYuQSx.js";
import { a as SiteHeader, nt as ArrowLeft, r as SiteFooter, t as CommercePanels, tt as ArrowRight } from "./index-BCCYsoId.js";
//#region src/components/public-info-layout.tsx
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
