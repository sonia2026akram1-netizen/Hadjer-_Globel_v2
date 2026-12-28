import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { Et as require_jsx_runtime, Ot as require_react, bt as localizeShipmentStatus, q as Button, rt as useLanguage } from "./dist-CVSYuQSx.js";
import { n as useServerFn } from "./createServerFn-qEt8mvKK.js";
import { t as useMutation } from "./useMutation-DYsVxLCb.js";
import { n as CreditCard, t as TriangleAlert } from "./triangle-alert-ChM82quh.js";
import { t as Scale } from "./scale-UW9McvyR.js";
import { t as ShieldCheck } from "./shield-check-BZYJrqKd.js";
import { f as getCustomsNoticeText, h as getInternationalPaymentNotice } from "./shipping-core-DmLNdsWW.js";
import { B as PackageSearch, D as DialogDescription, E as DialogContent, G as LoaderCircle, N as Truck, O as DialogHeader, T as Dialog, j as Users, k as DialogTitle, w as Input } from "./index-BCCYsoId.js";
import { r as trackShipment } from "./shipping.functions-DYHcyqiV.js";
//#region src/components/track-shipment-dialog.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function TrackShipmentDialog({ open, initialCode = "", onOpenChange }) {
	const { locale, dir, t } = useLanguage();
	const [code, setCode] = (0, import_react.useState)(initialCode);
	const trackFn = useServerFn(trackShipment);
	const mutation = useMutation({ mutationFn: trackFn });
	(0, import_react.useEffect)(() => {
		if (open && initialCode) {
			setCode(initialCode);
			mutation.mutate({ data: { code: initialCode } });
		}
		if (!open) mutation.reset();
	}, [open, initialCode]);
	const handleSubmit = (event) => {
		event.preventDefault();
		if (code.trim().length < 3) return;
		mutation.mutate({ data: { code: code.trim() } });
	};
	const result = mutation.data;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[92svh] w-[95vw] max-w-md mx-auto sm:max-w-lg overflow-y-auto overflow-x-hidden rounded-3xl border border-gold/45 p-4 sm:p-7",
			dir,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "flex items-center gap-2 whitespace-normal break-words text-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PackageSearch, { className: "size-5 shrink-0 text-gold" }),
							" ",
							t("trackShipmentTitle")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "whitespace-normal break-words",
						children: t("trackShipmentDesc")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "mt-2 flex flex-col gap-2 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						dir: "ltr",
						value: code,
						onChange: (e) => setCode(e.target.value),
						placeholder: "HJM-XXXXXXXX / HH-XXXXXXXX",
						className: "h-11 flex-1 text-center font-semibold uppercase tracking-wider",
						required: true,
						minLength: 3
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: mutation.isPending || code.trim().length < 3,
						className: "h-11 rounded-full border border-gold/55 bg-ink px-5 text-champagne hover:bg-ink/90",
						children: mutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }) : t("searchBtn")
					})]
				}),
				mutation.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "alert",
					className: "mt-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-medium text-destructive",
					children: mutation.error instanceof Error ? mutation.error.message : t("shipmentNotFound")
				}),
				result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-3 rounded-2xl border border-gold/45 bg-ink p-4 text-champagne shadow-lg sm:p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-b border-gold/25 pb-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] text-champagne/70",
								children: t("trackingNumberLabel")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								dir: "ltr",
								className: "text-base font-extrabold tracking-widest text-gold",
								children: result.tracking_number
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-gold/15 px-3 py-1 text-xs font-bold text-gold",
								children: [result.shipment_status === "awaiting_traveler" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-3.5" }), result.shipment_status ? localizeShipmentStatus(result.shipment_status, locale) : result.shipment_status_label]
							})]
						}),
						result.shipment_status === "awaiting_traveler" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-gold/55 bg-gold/10 p-3 text-[11px] leading-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "mt-0.5 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-gold",
								children: t("awaitingTravelerTitle")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-champagne/90",
								children: t("awaitingTravelerDesc")
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-champagne/65",
									children: t("orderNumberLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									dir: "ltr",
									className: "mt-0.5 text-start font-semibold",
									children: result.order_number
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-champagne/65",
									children: t("destinationCountryLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 font-semibold",
									children: result.country
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1 text-[10px] text-champagne/65",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-3 text-gold" }),
										" ",
										t("carrierLabel")
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 font-semibold",
									children: result.carrier
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1 text-[10px] text-champagne/65",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-3 text-gold" }),
										" ",
										t("weightDurationLabel")
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 font-semibold",
									children: [
										result.total_weight_kg,
										" ",
										t("kgUnit"),
										" • ",
										result.shipping_duration
									]
								})] })
							]
						}),
						result.payment_mode === "manual_admin_confirmation" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-gold/35 bg-white/5 p-3 text-[11px] leading-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "mt-0.5 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-gold",
									children: t("intlPaymentStatusTitle")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "break-words text-champagne/90",
									children: result.payment_method_note ? result.payment_method_note : getInternationalPaymentNotice(locale)
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-gold/30 bg-white/5 p-3 text-[11px] leading-5",
							children: [result.customs_included ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 size-4 shrink-0 text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 break-words text-champagne/90",
								children: getCustomsNoticeText(Boolean(result.customs_included), locale)
							})]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { TrackShipmentDialog };
