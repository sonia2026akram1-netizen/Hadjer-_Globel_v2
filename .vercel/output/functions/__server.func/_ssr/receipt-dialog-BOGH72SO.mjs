import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { o as formatMarketPrice } from "./pricing-TrW4S6XA.mjs";
import { B as localizeShipmentStatus, _ as getCustomsNoticeText, b as getInternationalPaymentNotice, m as formatShippingAmount } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, t as Button } from "./button-CI5K_LGF.mjs";
import { t as Check } from "../_libs/lucide-react11.mjs";
import { n as CreditCard, t as TriangleAlert } from "../_libs/lucide-react19.mjs";
import { n as Printer } from "../_libs/lucide-react26.mjs";
import { t as MessageCircle } from "../_libs/lucide-react34.mjs";
import { t as PackageSearch } from "../_libs/lucide-react36.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as Users } from "../_libs/lucide-react49.mjs";
import { a as DialogTitle, n as DialogContent, r as DialogDescription, t as Dialog } from "./input-De4MNM-t.mjs";
import { n as getWhatsAppUrl } from "./whatsapp-C3nqNNac.mjs";
import { n as PrintableInvoiceDialog, r as buildOfficialInvoiceFromReceipt, t as INVOICE_COPY } from "./printable-invoice-dialog-GelVAFb4.mjs";
import { t as Brand } from "./brand-_0MuLPxF.mjs";
import { TrackShipmentDialog } from "./track-shipment-dialog-ByP7nEqM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/receipt-dialog-BOGH72SO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/receipt-dialog.tsx";
function ReceiptDialog({ receipt, onClose }) {
	const { locale, dir, t } = useLanguage();
	const [trackOpen, setTrackOpen] = (0, import_react.useState)(false);
	const [invoiceOpen, setInvoiceOpen] = (0, import_react.useState)(false);
	if (!receipt) return null;
	const currency = receipt.currency ?? "DZD";
	const shippingCost = receipt.shipping_cost ?? 0;
	const grandTotal = receipt.grand_total ?? receipt.total_amount + shippingCost;
	const isManualPayment = receipt.payment_mode === "manual_admin_confirmation";
	const localizedStatus = receipt.shipment_status ? localizeShipmentStatus(receipt.shipment_status, locale) : receipt.shipment_status_label;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
			open: true,
			onOpenChange: (open) => !open && onClose(),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
				className: "max-h-[94svh] w-[95vw] max-w-md mx-auto sm:max-w-xl overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:p-7",
				dir,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
						className: "sr-only",
						children: [
							t("orderNumberLabel"),
							" ",
							receipt.order_number
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
						className: "sr-only",
						children: t("orderSuccessTitle")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 61,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "rounded-2xl border border-gold/30 bg-card p-5 shadow-sm sm:p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "mx-auto mb-4 grid size-11 place-items-center rounded-full bg-success text-success-foreground",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "size-5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 65,
											columnNumber: 17
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 64,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Brand, { compact: true }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 67,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-4 text-xs text-muted-foreground",
										children: t("orderSuccessTitle")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 68,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										dir: "ltr",
										className: "mt-2 text-lg font-bold tracking-wider",
										children: receipt.order_number
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 69,
										columnNumber: 15
									}, this),
									receipt.tracking_number && /* @__PURE__ */ (void 0)("div", {
										className: "mx-auto mt-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/55 bg-ink px-4 py-1.5 text-xs text-champagne",
										children: [/* @__PURE__ */ (void 0)("span", {
											className: "text-champagne/75",
											children: [t("trackingNumberLabel"), ":"]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 74,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("span", {
											dir: "ltr",
											className: "font-extrabold tracking-widest text-gold",
											children: receipt.tracking_number
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 75,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 73,
										columnNumber: 17
									}, this),
									localizedStatus && /* @__PURE__ */ (void 0)("p", {
										className: receipt.shipment_status === "awaiting_traveler" ? "mx-auto mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-ink px-3 py-1 text-[11px] font-bold text-gold" : "mt-2 text-[11px] font-semibold text-gold",
										children: [receipt.shipment_status === "awaiting_traveler" && /* @__PURE__ */ (void 0)(Users, { className: "size-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 89,
											columnNumber: 21
										}, this), localizedStatus]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 81,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 63,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "gold-line my-5 h-px" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 95,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "grid grid-cols-2 gap-3 text-[11px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-muted-foreground",
										children: t("customerOrShopNameLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 98,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-1 font-semibold",
										children: receipt.shop_name
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 99,
										columnNumber: 17
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 97,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-muted-foreground",
										children: t("phoneLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 102,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										dir: "ltr",
										className: "mt-1 text-start font-semibold",
										children: receipt.phone
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 103,
										columnNumber: 17
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 101,
										columnNumber: 15
									}, this),
									receipt.country && /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-muted-foreground",
										children: t("destinationCountryLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 109,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-1 font-semibold",
										children: receipt.country
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 110,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 108,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: receipt.country ? "" : "col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-muted-foreground",
											children: t("cityOrWilayaLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 114,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-1 font-semibold",
											children: receipt.wilaya
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 115,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 113,
										columnNumber: 15
									}, this),
									receipt.commune && /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-muted-foreground",
										children: t("communeLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 119,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-1 font-semibold",
										children: receipt.commune
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 120,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 118,
										columnNumber: 17
									}, this),
									receipt.district && /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-muted-foreground",
										children: t("districtLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 125,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-1 font-semibold",
										children: receipt.district
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 126,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 124,
										columnNumber: 17
									}, this),
									receipt.postal_code && /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-muted-foreground",
										children: t("postalCodeLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 131,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("p", {
										dir: "ltr",
										className: "mt-1 text-start font-semibold",
										children: receipt.postal_code
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 132,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 130,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-muted-foreground",
										children: t("paymentMethodLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 138,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-1 font-semibold",
										children: isManualPayment ? t("manualConfirmPaymentLabel") : t("codLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 139,
										columnNumber: 17
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 137,
										columnNumber: 15
									}, this),
									receipt.carrier && /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-muted-foreground",
										children: t("carrierLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 145,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-1 font-semibold",
										children: receipt.carrier
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 146,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 144,
										columnNumber: 17
									}, this),
									receipt.total_weight_kg !== void 0 && receipt.total_weight_kg > 0 && /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
										className: "text-muted-foreground",
										children: t("estimatedWeightLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 151,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("p", {
										className: "mt-1 font-semibold",
										children: [
											receipt.total_weight_kg,
											" ",
											t("kgUnit")
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 152,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 150,
										columnNumber: 17
									}, this),
									receipt.delivery_method_label && /* @__PURE__ */ (void 0)("div", {
										className: "col-span-2",
										children: [/* @__PURE__ */ (void 0)("p", {
											className: "text-muted-foreground",
											children: t("algeriaDeliveryMethodLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 159,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("p", {
											className: "mt-1 font-semibold",
											children: receipt.delivery_method_label
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 160,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 158,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 96,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-5 space-y-3 border-y py-4",
								children: receipt.items.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex items-start justify-between gap-4 text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "font-semibold",
											children: item.name
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 171,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-1 text-[10px] text-muted-foreground",
											children: [
												item.code,
												" • ",
												item.quantity,
												" ",
												item.sale_mode === "retail" ? t("pieceUnit") : t("seriesWord"),
												" •",
												" ",
												item.total_pieces,
												" ",
												t("pieceUnit")
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 172,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 170,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "shrink-0 font-semibold",
										children: formatMarketPrice(item.total_amount, currency)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 178,
										columnNumber: 19
									}, this)]
								}, `${item.product_id}:${item.sale_mode}`, true, {
									fileName: _jsxFileName,
									lineNumber: 166,
									columnNumber: 17
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 164,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-4 space-y-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center justify-between text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
											t("productsSubtotalLabel"),
											" (",
											receipt.total_series,
											" ",
											t("seriesWord"),
											" /",
											" ",
											receipt.total_pieces,
											" ",
											t("pieceUnit"),
											")"
										] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 186,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: formatMarketPrice(receipt.total_amount, currency) }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 190,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 185,
										columnNumber: 15
									}, this),
									receipt.shipping_cost !== void 0 && /* @__PURE__ */ (void 0)("div", {
										className: "flex items-center justify-between text-muted-foreground",
										children: [/* @__PURE__ */ (void 0)("span", { children: [t("shippingPriceLabel"), receipt.shipping_duration ? ` (${receipt.shipping_duration})` : ""] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 194,
											columnNumber: 19
										}, this), /* @__PURE__ */ (void 0)("span", { children: formatShippingAmount(shippingCost, currency) }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 198,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 193,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center justify-between border-t pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold",
											children: [
												t("grandTotalLabel"),
												" (",
												currency,
												")"
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 202,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-lg font-bold",
											children: formatMarketPrice(grandTotal, currency)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 205,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 201,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 184,
								columnNumber: 13
							}, this),
							isManualPayment && /* @__PURE__ */ (void 0)("div", {
								className: "mt-4 flex items-start gap-2 rounded-xl border border-gold/55 bg-ink p-3 text-[11px] leading-5 text-champagne",
								children: [/* @__PURE__ */ (void 0)(CreditCard, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 210,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "min-w-0 break-words",
									children: getInternationalPaymentNotice(locale)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 211,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 209,
								columnNumber: 15
							}, this),
							(receipt.has_customs_notice || isManualPayment && receipt.customs_included) && /* @__PURE__ */ (void 0)("div", {
								className: "mt-3 flex items-start gap-2 rounded-xl border border-gold/40 bg-champagne/25 p-3 text-[11px] leading-5 text-foreground",
								children: [receipt.customs_included ? /* @__PURE__ */ (void 0)(ShieldCheck, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 217,
									columnNumber: 19
								}, this) : /* @__PURE__ */ (void 0)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 219,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "min-w-0 break-words",
									children: getCustomsNoticeText(Boolean(receipt.customs_included), locale)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 221,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 215,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-3 text-center text-[10px] leading-5 text-muted-foreground",
								children: t("orderSecurityNote")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 226,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 62,
						columnNumber: 11
					}, this),
					receipt.tracking_number && /* @__PURE__ */ (void 0)(Button, {
						size: "lg",
						variant: "outline",
						onClick: () => setTrackOpen(true),
						className: "min-h-11 h-auto w-full rounded-full border-gold/55 bg-ink px-4 py-2 text-center text-champagne whitespace-normal break-words hover:bg-ink/90 hover:text-gold",
						children: [
							/* @__PURE__ */ (void 0)(PackageSearch, { className: "shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 237,
								columnNumber: 15
							}, this),
							" ",
							t("trackShipmentNow")
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 231,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						asChild: true,
						size: "lg",
						className: "min-h-12 h-auto w-full rounded-full bg-success px-4 py-2.5 text-center text-success-foreground whitespace-normal break-words hover:bg-success/90",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: getWhatsAppUrl(receipt),
							target: "_blank",
							rel: "noreferrer",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 246,
									columnNumber: 15
								}, this),
								" ",
								t("sendOrderWhatsapp")
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 245,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 240,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						type: "button",
						variant: "outline",
						"data-testid": "receipt-open-invoice-btn",
						className: "min-h-11 h-auto w-full rounded-full border-gold/60 bg-champagne/25 px-4 py-2 text-center text-xs font-extrabold text-ink whitespace-normal break-words hover:bg-champagne/55",
						onClick: () => setInvoiceOpen(true),
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Printer, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 256,
								columnNumber: 13
							}, this),
							" ",
							INVOICE_COPY[locale].triggerBtn
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 249,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 54,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 53,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TrackShipmentDialog, {
			open: trackOpen,
			initialCode: receipt.tracking_number ?? receipt.order_number,
			onOpenChange: setTrackOpen
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 260,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PrintableInvoiceDialog, {
			open: invoiceOpen,
			invoice: buildOfficialInvoiceFromReceipt(receipt, locale),
			onOpenChange: setInvoiceOpen
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 265,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 52,
		columnNumber: 5
	}, this);
}
//#endregion
export { ReceiptDialog };
