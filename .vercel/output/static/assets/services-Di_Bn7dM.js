import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { Et as require_jsx_runtime, Ot as require_react, q as Button, rt as useLanguage } from "./dist-CVSYuQSx.js";
import { t as FileText } from "./file-text-KRE8Go9Q.js";
import { H as MessageCircle, P as Store } from "./index-BCCYsoId.js";
import { OpenShopDialog } from "./open-shop-dialog-BMo4kDdn.js";
import { t as PublicInfoLayout } from "./public-info-layout-C6i3DlaB.js";
//#region src/routes/services.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ServicesPage() {
	const { t } = useLanguage();
	const [openShop, setOpenShop] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PublicInfoLayout, {
		eyebrow: t("servicesEyebrow"),
		title: t("servicesTitle"),
		intro: t("servicesIntro"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-gold/30 bg-card p-5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 text-sm font-extrabold text-ink",
								children: t("servicesCard1Title")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs leading-6 text-muted-foreground",
								children: t("servicesCard1Desc")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-gold/30 bg-card p-5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 text-sm font-extrabold text-ink",
								children: t("servicesCard2Title")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs leading-6 text-muted-foreground",
								children: t("servicesCard2Desc")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border border-gold/30 bg-card p-5 shadow-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-10 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {
									className: "size-5",
									"aria-hidden": "true"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 text-sm font-extrabold text-ink",
								children: t("servicesCard3Title")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs leading-6 text-muted-foreground",
								children: t("servicesCard3Desc")
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-3xl border border-gold/30 bg-card p-6 shadow-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "divide-y divide-border",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-ink",
									children: t("servicesPlaceholderPricingLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-lg border border-dashed border-gold/50 bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground",
									children: t("infoToBeFilled")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-ink",
									children: t("servicesPlaceholderTermsLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-lg border border-dashed border-gold/50 bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground",
									children: t("infoToBeFilled")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-bold text-ink",
									children: t("servicesPlaceholderContactLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-lg border border-dashed border-gold/50 bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground",
									children: t("infoToBeFilled")
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-[11px] leading-5 text-muted-foreground",
						children: t("servicesPlaceholderNote")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex justify-center sm:justify-start",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							"data-testid": "services-open-shop-btn",
							onClick: () => setOpenShop(true),
							className: "h-12 gap-2 rounded-full border-2 border-gold bg-ink px-8 text-sm font-extrabold text-champagne shadow-md hover:bg-ink/90",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, {
								className: "size-4 text-gold",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("servicesOpenShopBtn") })]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OpenShopDialog, {
				open: openShop,
				onOpenChange: setOpenShop
			})
		]
	});
}
//#endregion
export { ServicesPage as component };
