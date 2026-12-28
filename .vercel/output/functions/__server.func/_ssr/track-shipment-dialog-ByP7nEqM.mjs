import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { B as localizeShipmentStatus, _ as getCustomsNoticeText, b as getInternationalPaymentNotice } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, t as Button } from "./button-CI5K_LGF.mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { n as CreditCard, t as TriangleAlert } from "../_libs/lucide-react19.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { t as PackageSearch } from "../_libs/lucide-react36.mjs";
import { t as Scale } from "../_libs/lucide-react40.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as Truck } from "../_libs/lucide-react47.mjs";
import { t as Users } from "../_libs/lucide-react49.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as Input, r as DialogDescription, t as Dialog } from "./input-De4MNM-t.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query6.mjs";
import { r as trackShipment } from "./shipping.functions-DexkFgw8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/track-shipment-dialog-ByP7nEqM.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/track-shipment-dialog.tsx";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
			className: "max-h-[92svh] w-[95vw] max-w-md mx-auto sm:max-w-lg overflow-y-auto overflow-x-hidden rounded-3xl border border-gold/45 p-4 sm:p-7",
			dir,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, {
					className: "text-start",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
						className: "flex items-center gap-2 whitespace-normal break-words text-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PackageSearch, { className: "size-5 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 67,
								columnNumber: 13
							}, this),
							" ",
							t("trackShipmentTitle")
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 66,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
						className: "whitespace-normal break-words",
						children: t("trackShipmentDesc")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 69,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 65,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
					onSubmit: handleSubmit,
					className: "mt-2 flex flex-col gap-2 sm:flex-row",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
						dir: "ltr",
						value: code,
						onChange: (e) => setCode(e.target.value),
						placeholder: "HJM-XXXXXXXX / HH-XXXXXXXX",
						className: "h-11 flex-1 text-center font-semibold uppercase tracking-wider",
						required: true,
						minLength: 3
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 75,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						type: "submit",
						disabled: mutation.isPending || code.trim().length < 3,
						className: "h-11 rounded-full border border-gold/55 bg-ink px-5 text-champagne hover:bg-ink/90",
						children: mutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin text-gold" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 90,
							columnNumber: 15
						}, this) : t("searchBtn")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 84,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 74,
					columnNumber: 9
				}, this),
				mutation.isError && /* @__PURE__ */ (void 0)("p", {
					role: "alert",
					className: "mt-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-medium text-destructive",
					children: mutation.error instanceof Error ? mutation.error.message : t("shipmentNotFound")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 98,
					columnNumber: 11
				}, this),
				result && /* @__PURE__ */ (void 0)("div", {
					className: "mt-4 space-y-3 rounded-2xl border border-gold/45 bg-ink p-4 text-champagne shadow-lg sm:p-5",
					children: [
						/* @__PURE__ */ (void 0)("div", {
							className: "flex flex-wrap items-center justify-between gap-2 border-b border-gold/25 pb-3",
							children: [/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
								className: "text-[10px] text-champagne/70",
								children: t("trackingNumberLabel")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 110,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("p", {
								dir: "ltr",
								className: "text-base font-extrabold tracking-widest text-gold",
								children: result.tracking_number
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 111,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 109,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("span", {
								className: "inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-gold/15 px-3 py-1 text-xs font-bold text-gold",
								children: [result.shipment_status === "awaiting_traveler" && /* @__PURE__ */ (void 0)(Users, { className: "size-3.5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 116,
									columnNumber: 68
								}, this), result.shipment_status ? localizeShipmentStatus(result.shipment_status, locale) : result.shipment_status_label]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 115,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 108,
							columnNumber: 13
						}, this),
						result.shipment_status === "awaiting_traveler" && /* @__PURE__ */ (void 0)("div", {
							className: "flex items-start gap-2 rounded-xl border border-gold/55 bg-gold/10 p-3 text-[11px] leading-5",
							children: [/* @__PURE__ */ (void 0)(Users, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 125,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
								className: "font-bold text-gold",
								children: t("awaitingTravelerTitle")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 127,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("p", {
								className: "text-champagne/90",
								children: t("awaitingTravelerDesc")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 128,
								columnNumber: 19
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 126,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 124,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (void 0)("div", {
							className: "grid grid-cols-2 gap-3 text-xs",
							children: [
								/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
									className: "text-[10px] text-champagne/65",
									children: t("orderNumberLabel")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 135,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("p", {
									dir: "ltr",
									className: "mt-0.5 text-start font-semibold",
									children: result.order_number
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 136,
									columnNumber: 17
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 134,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
									className: "text-[10px] text-champagne/65",
									children: t("destinationCountryLabel")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 141,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("p", {
									className: "mt-0.5 font-semibold",
									children: result.country
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 142,
									columnNumber: 17
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 140,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
									className: "flex items-center gap-1 text-[10px] text-champagne/65",
									children: [
										/* @__PURE__ */ (void 0)(Truck, { className: "size-3 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 146,
											columnNumber: 19
										}, this),
										" ",
										t("carrierLabel")
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 145,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("p", {
									className: "mt-0.5 font-semibold",
									children: result.carrier
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 148,
									columnNumber: 17
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 144,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("div", { children: [/* @__PURE__ */ (void 0)("p", {
									className: "flex items-center gap-1 text-[10px] text-champagne/65",
									children: [
										/* @__PURE__ */ (void 0)(Scale, { className: "size-3 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 152,
											columnNumber: 19
										}, this),
										" ",
										t("weightDurationLabel")
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 151,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("p", {
									className: "mt-0.5 font-semibold",
									children: [
										result.total_weight_kg,
										" ",
										t("kgUnit"),
										" • ",
										result.shipping_duration
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 154,
									columnNumber: 17
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 150,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 133,
							columnNumber: 13
						}, this),
						result.payment_mode === "manual_admin_confirmation" && /* @__PURE__ */ (void 0)("div", {
							className: "flex items-start gap-2 rounded-xl border border-gold/35 bg-white/5 p-3 text-[11px] leading-5",
							children: [/* @__PURE__ */ (void 0)(CreditCard, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 162,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (void 0)("p", {
									className: "font-semibold text-gold",
									children: t("intlPaymentStatusTitle")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 164,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("p", {
									className: "break-words text-champagne/90",
									children: result.payment_method_note ? result.payment_method_note : getInternationalPaymentNotice(locale)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 165,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 163,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 161,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (void 0)("div", {
							className: "flex items-start gap-2 rounded-xl border border-gold/30 bg-white/5 p-3 text-[11px] leading-5",
							children: [result.customs_included ? /* @__PURE__ */ (void 0)(ShieldCheck, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 176,
								columnNumber: 17
							}, this) : /* @__PURE__ */ (void 0)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 178,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("span", {
								className: "min-w-0 break-words text-champagne/90",
								children: getCustomsNoticeText(Boolean(result.customs_included), locale)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 180,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 174,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 107,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 61,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 60,
		columnNumber: 5
	}, this);
}
//#endregion
export { TrackShipmentDialog };
