import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { o as formatMarketPrice } from "./pricing-TrW4S6XA.mjs";
import { B as localizeShipmentStatus, _ as getCustomsNoticeText, b as getInternationalPaymentNotice, m as formatShippingAmount } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, t as Button } from "./button-DjIwipUS.mjs";
import { t as Check } from "../_libs/lucide-react11.mjs";
import { n as CreditCard, t as TriangleAlert } from "../_libs/lucide-react19.mjs";
import { n as Printer } from "../_libs/lucide-react26.mjs";
import { t as MessageCircle } from "../_libs/lucide-react34.mjs";
import { t as PackageSearch } from "../_libs/lucide-react36.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as Users } from "../_libs/lucide-react49.mjs";
import { a as DialogTitle, n as DialogContent, r as DialogDescription, t as Dialog } from "./input-DopGhoK-.mjs";
import { n as getWhatsAppUrl } from "./whatsapp-DSgmQm-I.mjs";
import { n as PrintableInvoiceDialog, r as buildOfficialInvoiceFromReceipt, t as INVOICE_COPY } from "./printable-invoice-dialog-DdMjmn2O.mjs";
import { t as Brand } from "./brand-BHMBlzSL.mjs";
import { TrackShipmentDialog } from "./track-shipment-dialog-GbDKmWpD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/receipt-dialog-C84RuY8-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: true,
			onOpenChange: (open) => !open && onClose(),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-h-[94svh] w-[95vw] max-w-md mx-auto sm:max-w-xl overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:p-7",
				dir,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "sr-only",
						children: [
							t("orderNumberLabel"),
							" ",
							receipt.order_number
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "sr-only",
						children: t("orderSuccessTitle")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-gold/30 bg-card p-5 shadow-sm sm:p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "mx-auto mb-4 grid size-11 place-items-center rounded-full bg-success text-success-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-5" })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { compact: true }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-4 text-xs text-muted-foreground",
										children: t("orderSuccessTitle")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "mt-2 text-lg font-bold tracking-wider",
										children: receipt.order_number
									}),
									receipt.tracking_number && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mx-auto mt-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/55 bg-ink px-4 py-1.5 text-xs text-champagne",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-champagne/75",
											children: [t("trackingNumberLabel"), ":"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											dir: "ltr",
											className: "font-extrabold tracking-widest text-gold",
											children: receipt.tracking_number
										})]
									}),
									localizedStatus && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: receipt.shipment_status === "awaiting_traveler" ? "mx-auto mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-ink px-3 py-1 text-[11px] font-bold text-gold" : "mt-2 text-[11px] font-semibold text-gold",
										children: [receipt.shipment_status === "awaiting_traveler" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5" }), localizedStatus]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "gold-line my-5 h-px" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3 text-[11px]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("customerOrShopNameLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-semibold",
										children: receipt.shop_name
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("phoneLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "mt-1 text-start font-semibold",
										children: receipt.phone
									})] }),
									receipt.country && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("destinationCountryLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-semibold",
										children: receipt.country
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: receipt.country ? "" : "col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground",
											children: t("cityOrWilayaLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-semibold",
											children: receipt.wilaya
										})]
									}),
									receipt.commune && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("communeLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-semibold",
										children: receipt.commune
									})] }),
									receipt.district && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("districtLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-semibold",
										children: receipt.district
									})] }),
									receipt.postal_code && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("postalCodeLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "mt-1 text-start font-semibold",
										children: receipt.postal_code
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("paymentMethodLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-semibold",
										children: isManualPayment ? t("manualConfirmPaymentLabel") : t("codLabel")
									})] }),
									receipt.carrier && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("carrierLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-semibold",
										children: receipt.carrier
									})] }),
									receipt.total_weight_kg !== void 0 && receipt.total_weight_kg > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-muted-foreground",
										children: t("estimatedWeightLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 font-semibold",
										children: [
											receipt.total_weight_kg,
											" ",
											t("kgUnit")
										]
									})] }),
									receipt.delivery_method_label && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-muted-foreground",
											children: t("algeriaDeliveryMethodLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 font-semibold",
											children: receipt.delivery_method_label
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 space-y-3 border-y py-4",
								children: receipt.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-4 text-[11px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-semibold",
											children: item.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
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
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "shrink-0 font-semibold",
										children: formatMarketPrice(item.total_amount, currency)
									})]
								}, `${item.product_id}:${item.sale_mode}`))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 space-y-2 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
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
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatMarketPrice(receipt.total_amount, currency) })]
									}),
									receipt.shipping_cost !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t("shippingPriceLabel"), receipt.shipping_duration ? ` (${receipt.shipping_duration})` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatShippingAmount(shippingCost, currency) })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between border-t pt-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold",
											children: [
												t("grandTotalLabel"),
												" (",
												currency,
												")"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-lg font-bold",
											children: formatMarketPrice(grandTotal, currency)
										})]
									})
								]
							}),
							isManualPayment && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-start gap-2 rounded-xl border border-gold/55 bg-ink p-3 text-[11px] leading-5 text-champagne",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "mt-0.5 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "min-w-0 break-words",
									children: getInternationalPaymentNotice(locale)
								})]
							}),
							(receipt.has_customs_notice || isManualPayment && receipt.customs_included) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex items-start gap-2 rounded-xl border border-gold/40 bg-champagne/25 p-3 text-[11px] leading-5 text-foreground",
								children: [receipt.customs_included ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 size-4 shrink-0 text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "min-w-0 break-words",
									children: getCustomsNoticeText(Boolean(receipt.customs_included), locale)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-center text-[10px] leading-5 text-muted-foreground",
								children: t("orderSecurityNote")
							})
						]
					}),
					receipt.tracking_number && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "lg",
						variant: "outline",
						onClick: () => setTrackOpen(true),
						className: "min-h-11 h-auto w-full rounded-full border-gold/55 bg-ink px-4 py-2 text-center text-champagne whitespace-normal break-words hover:bg-ink/90 hover:text-gold",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageSearch, { className: "shrink-0 text-gold" }),
							" ",
							t("trackShipmentNow")
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "lg",
						className: "min-h-12 h-auto w-full rounded-full bg-success px-4 py-2.5 text-center text-success-foreground whitespace-normal break-words hover:bg-success/90",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: getWhatsAppUrl(receipt),
							target: "_blank",
							rel: "noreferrer",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "shrink-0" }),
								" ",
								t("sendOrderWhatsapp")
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						"data-testid": "receipt-open-invoice-btn",
						className: "min-h-11 h-auto w-full rounded-full border-gold/60 bg-champagne/25 px-4 py-2 text-center text-xs font-extrabold text-ink whitespace-normal break-words hover:bg-champagne/55",
						onClick: () => setInvoiceOpen(true),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Printer, { className: "size-4 shrink-0 text-gold" }),
							" ",
							INVOICE_COPY[locale].triggerBtn
						]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackShipmentDialog, {
			open: trackOpen,
			initialCode: receipt.tracking_number ?? receipt.order_number,
			onOpenChange: setTrackOpen
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrintableInvoiceDialog, {
			open: invoiceOpen,
			invoice: buildOfficialInvoiceFromReceipt(receipt, locale),
			onOpenChange: setInvoiceOpen
		})
	] });
}
//#endregion
export { ReceiptDialog };
