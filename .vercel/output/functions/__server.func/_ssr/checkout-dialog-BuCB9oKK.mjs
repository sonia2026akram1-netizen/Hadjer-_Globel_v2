import { o as __toESM } from "../_runtime.mjs";
import { $ as validatePhoneForCountry, S as getAlgerianDeliveryType, r as ALGERIAN_DELIVERY_OPTIONS, w as getProductPavilion } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as getCommunesForWilaya, i as TUNISIA_24_GOVERNORATES, o as getMarketCountryMeta, s as useMarket, t as ALGERIA_69_WILAYAS } from "./market-provider-CDeYiS1F.mjs";
import { l as getLineUnitPrice, o as formatMarketPrice, s as formatPrice } from "./pricing-TrW4S6XA.mjs";
import { C as getSmartIntlShippingOption, S as getRouteDisplayLabel, T as localizeAlgerianDelivery, _ as getCustomsNoticeText, b as getInternationalPaymentNotice, h as getAvailableCountriesForPavilions, k as localizeCountryName, m as formatShippingAmount, p as evaluateOrderShipping, w as isInternationalPavilion, x as getLocalizedIntlPaymentOptions } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { i as useShippingConfig } from "./shipping-config-provider-Duwiwf2P.mjs";
import { n as createOrder, t as captureAndReadOrderSource } from "./attribution-BBAtF85F.mjs";
import { r as trackStoreEvent } from "./analytics-CQGYytbt.mjs";
import { t as Banknote } from "../_libs/lucide-react6.mjs";
import { t as CircleX } from "../_libs/lucide-react16.mjs";
import { n as CreditCard, t as TriangleAlert } from "../_libs/lucide-react19.mjs";
import { t as Earth } from "../_libs/lucide-react22.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { t as LockKeyhole } from "../_libs/lucide-react30.mjs";
import { t as MapPin } from "../_libs/lucide-react33.mjs";
import { t as Package } from "../_libs/lucide-react37.mjs";
import { t as Plane } from "../_libs/lucide-react38.mjs";
import { t as Scale } from "../_libs/lucide-react40.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as Store } from "../_libs/lucide-react45.mjs";
import { t as Truck } from "../_libs/lucide-react47.mjs";
import { t as Users } from "../_libs/lucide-react49.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as Input, r as DialogDescription, t as Dialog } from "./input-De4MNM-t.mjs";
import { t as Label } from "./label-BIPKV-Kd.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query6.mjs";
import { n as useStore } from "./store-provider-DlXEnvPR.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DwPUtp9A.mjs";
import { n as saveAbandonedCart, t as checkOrderPhoneStatus } from "./shipping.functions-DexkFgw8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-dialog-BuCB9oKK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/checkout-dialog.tsx";
function CheckoutDialog({ open, onOpenChange, onSuccess }) {
	const { locale, dir, t } = useLanguage();
	const { cart, totals } = useStore();
	const { routes, getProductMeta, getProductCurrencyPrice, refreshConfig } = useShippingConfig();
	const { marketCountry, marketCurrency, setMarketCountry } = useMarket();
	const [shopName, setShopName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [country, setCountry] = (0, import_react.useState)("");
	const [wilaya, setWilaya] = (0, import_react.useState)("");
	const [commune, setCommune] = (0, import_react.useState)("");
	const [city, setCity] = (0, import_react.useState)("");
	const [district, setDistrict] = (0, import_react.useState)("");
	const [postalCode, setPostalCode] = (0, import_react.useState)("");
	const [dzDeliveryType, setDzDeliveryType] = (0, import_react.useState)("standard");
	const [intlPaymentMethod, setIntlPaymentMethod] = (0, import_react.useState)("mall_escrow");
	const [saveCartConsent, setSaveCartConsent] = (0, import_react.useState)(false);
	const [phoneCheck, setPhoneCheck] = (0, import_react.useState)(null);
	const [consentSaved, setConsentSaved] = (0, import_react.useState)(false);
	const weightByPavilion = {};
	let totalWeightKg = 0;
	const lineMetas = cart.map((line) => {
		const meta = getProductMeta(line.product);
		const originPavilion = meta.originCountry.toLowerCase();
		const weight = line.quantity * (line.sale_mode === "retail" ? 1 : line.product.pieces_per_series) * meta.weightKg;
		weightByPavilion[originPavilion] = (weightByPavilion[originPavilion] ?? 0) + weight;
		totalWeightKg += weight;
		return {
			meta,
			originPavilion
		};
	});
	const roundedWeightKg = Number(totalWeightKg.toFixed(2));
	const cartPavilions = lineMetas.map((m) => m.originPavilion);
	const uniqueCartPavilions = [...new Set(cartPavilions)];
	const allowedLists = lineMetas.map((m) => m.meta.allowedDestinations);
	const availableCountries = getAvailableCountriesForPavilions(cartPavilions, allowedLists);
	const requiresIntlCountry = cartPavilions.some(isInternationalPavilion);
	const hasDzItems = cartPavilions.includes("dz");
	const defaultCartDzDelivery = cart.some((line) => getProductPavilion(line.product.code) === "dz" && getAlgerianDeliveryType(line.product.code) === "shared") ? "shared" : "standard";
	(0, import_react.useEffect)(() => {
		if (!open) return;
		if (availableCountries.some((c) => c.code === marketCountry)) setCountry(marketCountry);
		else {
			const saved = typeof window !== "undefined" ? window.sessionStorage.getItem("hadjer-mall-selected-country") : null;
			if (Boolean(saved && availableCountries.some((c) => c.code === saved)) && saved) setCountry(saved);
			else if (!requiresIntlCountry && availableCountries.some((c) => c.code === "DZ")) setCountry("DZ");
			else setCountry("");
		}
		if (hasDzItems && typeof window !== "undefined") {
			const savedDz = window.sessionStorage.getItem("hadjer-mall-dz-delivery");
			setDzDeliveryType(savedDz === "shared" || savedDz === "standard" ? savedDz : defaultCartDzDelivery);
		}
		if (typeof window !== "undefined") {
			const savedIntlPay = window.sessionStorage.getItem("hadjer-mall-intl-payment");
			if (savedIntlPay === "intl_card" || savedIntlPay === "mall_escrow") setIntlPaymentMethod(savedIntlPay);
		}
	}, [
		open,
		marketCountry,
		requiresIntlCountry,
		hasDzItems,
		defaultCartDzDelivery
	]);
	const handleCountryChange = (nextCountry) => {
		setCountry(nextCountry);
		setWilaya("");
		setCommune("");
		setCity("");
		setDistrict("");
		setPostalCode("");
		if ([
			"DZ",
			"TR",
			"FR",
			"TN"
		].includes(nextCountry)) setMarketCountry(nextCountry);
		if (typeof window !== "undefined") window.sessionStorage.setItem("hadjer-mall-selected-country", nextCountry);
	};
	const activeCountryMeta = getMarketCountryMeta(country || marketCountry);
	const dzCommunes = (0, import_react.useMemo)(() => country === "DZ" && wilaya ? getCommunesForWilaya(wilaya) : [], [country, wilaya]);
	const rawShipping = country ? evaluateOrderShipping(cartPavilions, country, dzDeliveryType, {
		weightByPavilion,
		totalWeightKg: roundedWeightKg,
		routes
	}) : null;
	const effectiveDzDelivery = rawShipping?.travelerDeliveryAllowed ? dzDeliveryType : "standard";
	const shipping = rawShipping && effectiveDzDelivery !== dzDeliveryType ? evaluateOrderShipping(cartPavilions, country, effectiveDzDelivery, {
		weightByPavilion,
		totalWeightKg: roundedWeightKg,
		routes
	}) : rawShipping;
	const shippingBlocked = !country || !shipping?.available;
	const isPureFrTrCart = cartPavilions.length > 0 && cartPavilions.every((p) => p === "fr" || p === "tr");
	const smartIntl = country === "DZ" ? getSmartIntlShippingOption(cartPavilions, country, roundedWeightKg, {
		weightByPavilion,
		routes
	}) : null;
	const useSmartOverrideCost = Boolean(smartIntl?.isLightParcel && isPureFrTrCart);
	const displayedShippingCost = shipping?.available ? useSmartOverrideCost ? smartIntl.shippingCostDzd : shipping.totalShippingCost : 0;
	const displayedCarrier = smartIntl?.carrierLabel ?? shipping?.carrier ?? null;
	const displayedDuration = smartIntl?.estimatedDuration ?? shipping?.estimatedDuration ?? null;
	const displayedShippingCurrency = useSmartOverrideCost ? "DZD" : shipping?.currency ?? "DZD";
	const currencySubtotal = Number(cart.reduce((sum, { product, quantity, sale_mode }) => {
		const piecePrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
		return sum + quantity * (sale_mode === "retail" ? getProductCurrencyPrice(product, getLineUnitPrice(product, sale_mode), marketCurrency) : Number((piecePrice * product.pieces_per_series).toFixed(2)));
	}, 0).toFixed(2));
	const grandTotal = Number((currencySubtotal + displayedShippingCost).toFixed(2));
	const isDomesticCod = Boolean(shipping?.available && !shipping.hasCrossBorder && (country === "DZ" || country === "TN"));
	const sendOrder = useServerFn(createOrder);
	const checkPhoneFn = useServerFn(checkOrderPhoneStatus);
	const saveCartFn = useServerFn(saveAbandonedCart);
	const phoneValidation = (0, import_react.useMemo)(() => phone.trim() ? validatePhoneForCountry(phone, country || marketCountry, locale) : null, [
		phone,
		country,
		marketCountry,
		locale
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		trackStoreEvent("InitiateCheckout", {
			value: currencySubtotal,
			currency: marketCurrency,
			quantity: totals.total_pieces
		});
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open || !phoneValidation?.valid) {
			setPhoneCheck(null);
			return;
		}
		const timer = window.setTimeout(() => {
			checkPhoneFn({ data: {
				phone,
				country: country || marketCountry
			} }).then((res) => {
				setPhoneCheck({
					blocked: res.blocked,
					duplicate24h: res.duplicate24h,
					previousOrderNumber: res.previousOrderNumber
				});
			}).catch(() => {});
		}, 450);
		return () => window.clearTimeout(timer);
	}, [
		open,
		phone,
		country,
		marketCountry,
		phoneValidation?.valid
	]);
	(0, import_react.useEffect)(() => {
		if (!open || !saveCartConsent || !phoneValidation?.valid || shopName.trim().length < 2 || cart.length === 0) return;
		const timer = window.setTimeout(() => {
			const composedWilaya = country === "FR" || country === "TR" ? [
				city.trim(),
				district.trim(),
				postalCode.trim()
			].filter(Boolean).join(" — ") : [wilaya.trim(), commune.trim()].filter(Boolean).join(" — ");
			saveCartFn({ data: {
				shopName: shopName.trim(),
				phone: phone.trim(),
				country: country || marketCountry,
				currency: marketCurrency,
				wilaya: composedWilaya,
				estimatedTotal: grandTotal,
				consentGiven: true,
				items: cart.map((line) => ({
					code: line.product.code,
					name: line.product.name,
					quantity: line.quantity,
					sale_mode: line.sale_mode,
					total_pieces: line.quantity * (line.sale_mode === "retail" ? 1 : line.product.pieces_per_series)
				}))
			} }).then((res) => {
				if (res.saved) setConsentSaved(true);
			}).catch(() => {});
		}, 900);
		return () => window.clearTimeout(timer);
	}, [
		open,
		saveCartConsent,
		shopName,
		phone,
		country,
		wilaya,
		commune,
		city,
		district,
		postalCode,
		grandTotal,
		marketCurrency
	]);
	const mutation = useMutation({
		mutationFn: sendOrder,
		onSuccess: (receipt) => {
			trackStoreEvent("Purchase", {
				contentId: receipt.order_number,
				value: receipt.grand_total ?? receipt.total_amount,
				currency: receipt.currency ?? marketCurrency,
				quantity: receipt.total_pieces
			});
			setSaveCartConsent(false);
			setConsentSaved(false);
			refreshConfig();
			onSuccess(receipt);
		}
	});
	const isAddressComplete = country === "DZ" ? Boolean(wilaya.trim() && commune.trim()) : country === "TN" ? Boolean(wilaya.trim()) : country === "FR" || country === "TR" ? Boolean(city.trim() && district.trim() && postalCode.trim()) : Boolean(wilaya.trim());
	const submit = (event) => {
		event.preventDefault();
		if (!isAddressComplete || shippingBlocked || phoneCheck?.blocked || phoneValidation && !phoneValidation.valid) return;
		const composedWilaya = country === "FR" || country === "TR" ? `${city.trim()} — ${district.trim()} (${postalCode.trim()})` : wilaya.trim();
		mutation.mutate({ data: {
			shop_name: shopName,
			phone,
			country,
			currency: marketCurrency,
			wilaya: composedWilaya,
			source: captureAndReadOrderSource(),
			...country === "DZ" && commune.trim() ? { commune: commune.trim() } : {},
			...country === "FR" || country === "TR" ? {
				city: city.trim(),
				district: district.trim(),
				postal_code: postalCode.trim()
			} : {},
			...hasDzItems && shipping?.travelerDeliveryAllowed ? { delivery_method: effectiveDzDelivery } : hasDzItems ? { delivery_method: "standard" } : {},
			...smartIntl && (isPureFrTrCart || !smartIntl.isLightParcel) ? { intl_shipping_method: smartIntl.tier } : {},
			...shipping?.hasCrossBorder ? { intl_payment_method: intlPaymentMethod } : {},
			items: cart.map((line) => ({
				product_id: line.product.id,
				quantity: line.quantity,
				sale_mode: line.sale_mode
			}))
		} });
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
			className: "max-h-[92svh] w-[95vw] max-w-md mx-auto sm:max-w-lg overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:p-7",
			dir,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, {
					className: "text-start",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
						className: "flex items-center gap-2 text-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, { className: "size-5 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 413,
								columnNumber: 13
							}, this),
							" ",
							t("orderInfoTitle")
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 412,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
						className: "leading-6",
						children: [
							t("orderInfoDesc"),
							" ",
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", { children: marketCurrency }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 416,
								columnNumber: 34
							}, this),
							"."
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 415,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 411,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "space-y-1.5 rounded-2xl bg-champagne/25 p-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-muted-foreground",
								children: [
									t("productsSubtotalLabel"),
									" (",
									totals.total_series,
									" ",
									t("seriesWord"),
									" •",
									" ",
									totals.total_pieces,
									" ",
									t("pieceUnit"),
									")"
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 421,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-semibold",
								children: formatMarketPrice(currencySubtotal, marketCurrency, locale)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 425,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 420,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Scale, { className: "size-3 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 431,
										columnNumber: 15
									}, this),
									" ",
									t("estimatedWeightLabel")
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 430,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-semibold text-foreground",
								children: [
									roundedWeightKg,
									" ",
									t("kgUnit")
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 433,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 429,
							columnNumber: 11
						}, this),
						shipping?.available && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [
							displayedCarrier && /* @__PURE__ */ (void 0)("div", {
								className: "flex items-center justify-between gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (void 0)("span", { children: t("carrierLabel") }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 441,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "text-end font-semibold text-foreground",
									children: displayedCarrier
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 442,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 440,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "flex items-center justify-between text-muted-foreground",
								children: [/* @__PURE__ */ (void 0)("span", { children: [t("shippingPriceLabel"), displayedDuration ? ` (${displayedDuration})` : ""] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 446,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "font-semibold text-foreground tabular-nums",
									children: formatShippingAmount(displayedShippingCost, displayedShippingCurrency)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 450,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 445,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "flex items-center justify-between border-t border-gold/25 pt-2 text-sm font-bold",
								children: [/* @__PURE__ */ (void 0)("span", { children: [
									t("grandTotalLabel"),
									" (",
									marketCurrency,
									")"
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 455,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("span", { children: formatMarketPrice(grandTotal, marketCurrency, locale) }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 458,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 454,
								columnNumber: 15
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 438,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 419,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
					onSubmit: submit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
								htmlFor: "shop-name",
								children: t("customerOrShopNameLabel")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 466,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
								id: "shop-name",
								required: true,
								minLength: 2,
								maxLength: 100,
								value: shopName,
								onChange: (event) => setShopName(event.target.value),
								placeholder: locale === "ar" ? "مثال: محل الأناقة" : locale === "tr" ? "Örn. Zarafet Butik" : locale === "zh" ? "例如：雅韵精品店" : "Boutique Elegance",
								className: "h-11"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 467,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 465,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Earth, { className: "size-4 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 489,
											columnNumber: 15
										}, this),
										" ",
										t("destinationCountryLabel")
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 488,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Select, {
									value: country,
									onValueChange: handleCountryChange,
									required: true,
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectTrigger, {
										"aria-label": t("destinationCountryLabel"),
										className: "h-11 w-full",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectValue, { placeholder: t("selectDestinationPlaceholder") }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 493,
											columnNumber: 17
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 492,
										columnNumber: 15
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectContent, { children: availableCountries.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectItem, {
										value: item.code,
										children: [
											item.flag,
											" ",
											localizeCountryName(item.code, locale, item.name)
										]
									}, item.code, true, {
										fileName: _jsxFileName,
										lineNumber: 497,
										columnNumber: 19
									}, this)) }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 495,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 491,
									columnNumber: 13
								}, this),
								availableCountries.length === 0 && /* @__PURE__ */ (void 0)("div", {
									role: "alert",
									className: "flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-xs font-semibold text-destructive",
									children: [/* @__PURE__ */ (void 0)(CircleX, { className: "size-4 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 508,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("span", { children: t("noSharedShippingRoute") }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 509,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 504,
									columnNumber: 15
								}, this),
								shipping?.available && smartIntl && /* @__PURE__ */ (void 0)("div", {
									className: "flex items-start gap-2.5 rounded-xl border border-gold/55 bg-ink p-3 text-xs text-champagne",
									children: [smartIntl.isLightParcel ? /* @__PURE__ */ (void 0)(Plane, {
										className: "mt-0.5 size-4 shrink-0 text-gold",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 515,
										columnNumber: 19
									}, this) : /* @__PURE__ */ (void 0)(Package, {
										className: "mt-0.5 size-4 shrink-0 text-gold",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 517,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)("div", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (void 0)("p", {
												className: "font-extrabold text-gold",
												children: smartIntl.isLightParcel ? `${t("smartLightParcelTitle")} (< 3 ${t("kgUnit")})` : `${t("smartHeavyParcelTitle")} (3+ ${t("kgUnit")})`
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 520,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-0.5 font-bold leading-5",
												children: smartIntl.carrierLabel
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 525,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (void 0)("p", {
												className: "mt-0.5 text-[11px] text-champagne/80",
												children: [
													smartIntl.estimatedDuration,
													" ·",
													" ",
													/* @__PURE__ */ (void 0)("span", {
														className: "font-bold text-gold tabular-nums",
														children: formatShippingAmount(displayedShippingCost, displayedShippingCurrency)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 528,
														columnNumber: 21
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 526,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 519,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 513,
									columnNumber: 15
								}, this),
								shipping?.available && !smartIntl && /* @__PURE__ */ (void 0)("div", {
									className: "flex items-center justify-between gap-2 rounded-xl border border-success/30 bg-success/10 px-3 py-2.5 text-xs",
									children: [/* @__PURE__ */ (void 0)("span", {
										className: "flex items-center gap-1.5 font-semibold text-success",
										children: [
											/* @__PURE__ */ (void 0)(Truck, { className: "size-4 shrink-0" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 538,
												columnNumber: 19
											}, this),
											" ",
											uniqueCartPavilions.length === 1 ? getRouteDisplayLabel(uniqueCartPavilions[0], country, locale) : localizeCountryName(country, locale)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 537,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("span", {
										className: "shrink-0 text-[11px] font-medium text-foreground",
										children: [formatShippingAmount(displayedShippingCost, displayedShippingCurrency), displayedDuration ? ` • ${displayedDuration}` : ""]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 543,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 536,
									columnNumber: 15
								}, this),
								country && shipping && !shipping.available && /* @__PURE__ */ (void 0)("div", {
									role: "alert",
									className: "flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-xs font-semibold text-destructive",
									children: [/* @__PURE__ */ (void 0)(CircleX, { className: "size-4 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 554,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("span", { children: t("shippingUnavailableNow") }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 555,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 550,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 487,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									htmlFor: "order-phone",
									children: country === "FR" || country === "TR" ? `${t("intlPhoneLabel")} (${activeCountryMeta.dialCode})` : t("phoneLabel")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 561,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									id: "order-phone",
									required: true,
									inputMode: "tel",
									dir: "ltr",
									value: phone,
									onChange: (event) => setPhone(event.target.value),
									placeholder: activeCountryMeta.phonePlaceholder,
									className: "h-11 text-start"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 566,
									columnNumber: 13
								}, this),
								phoneValidation && !phoneValidation.valid && /* @__PURE__ */ (void 0)("p", {
									role: "alert",
									className: "text-[11px] font-medium text-destructive",
									children: phoneValidation.message
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 577,
									columnNumber: 15
								}, this),
								phoneCheck?.blocked && /* @__PURE__ */ (void 0)("div", {
									role: "alert",
									className: "flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive",
									children: [/* @__PURE__ */ (void 0)(CircleX, { className: "size-4 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 586,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("span", { children: t("blockedPhoneAlert") }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 587,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 582,
									columnNumber: 15
								}, this),
								phoneCheck?.duplicate24h && !phoneCheck.blocked && /* @__PURE__ */ (void 0)("div", {
									role: "status",
									className: "flex items-start gap-2 rounded-xl border border-gold/55 bg-gold/10 px-3 py-2 text-xs text-foreground",
									children: [/* @__PURE__ */ (void 0)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 595,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)("span", { children: [t("duplicateOrderAlert"), phoneCheck.previousOrderNumber ? ` (${phoneCheck.previousOrderNumber})` : ""] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 596,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 591,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 560,
							columnNumber: 11
						}, this),
						hasDzItems && country === "DZ" && shipping?.travelerDeliveryAllowed && /* @__PURE__ */ (void 0)("div", {
							className: "space-y-2 rounded-2xl border border-gold/35 bg-champagne/20 p-3",
							children: [/* @__PURE__ */ (void 0)(Label, {
								className: "flex items-center gap-1.5 text-xs font-bold",
								children: [
									/* @__PURE__ */ (void 0)(Truck, { className: "size-4 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 607,
										columnNumber: 17
									}, this),
									" ",
									t("algeriaDeliveryMethodLabel")
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 606,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "grid grid-cols-2 gap-2",
								children: ["shared", "standard"].map((optionKey) => {
									const option = ALGERIAN_DELIVERY_OPTIONS[optionKey];
									const localizedOption = localizeAlgerianDelivery(optionKey, locale);
									const active = effectiveDzDelivery === optionKey;
									const Icon = optionKey === "shared" ? Users : Truck;
									return /* @__PURE__ */ (void 0)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => setDzDeliveryType(optionKey),
										className: cn("rounded-xl border px-3 py-2.5 text-start transition-all", active ? "border-gold bg-ink text-ink-foreground shadow-sm" : "border-border bg-card text-foreground hover:border-gold/60"),
										children: [/* @__PURE__ */ (void 0)("p", {
											className: "flex items-center gap-1.5 text-xs font-bold",
											children: [/* @__PURE__ */ (void 0)(Icon, { className: "size-3.5 shrink-0 text-gold" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 629,
												columnNumber: 25
											}, this), localizedOption.shortLabel]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 628,
											columnNumber: 23
										}, this), /* @__PURE__ */ (void 0)("p", {
											className: cn("mt-1 text-[11px] tabular-nums", active ? "text-gold" : "text-muted-foreground"),
											children: [
												formatPrice(option.priceDzd),
												" · ",
												localizedOption.duration
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 632,
											columnNumber: 23
										}, this)]
									}, optionKey, true, {
										fileName: _jsxFileName,
										lineNumber: 616,
										columnNumber: 21
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 609,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 605,
							columnNumber: 13
						}, this),
						country === "DZ" && /* @__PURE__ */ (void 0)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (void 0)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (void 0)(Label, { children: t("wilayaDzLabel") }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 650,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)(Select, {
									value: wilaya,
									onValueChange: (value) => {
										setWilaya(value);
										setCommune("");
									},
									required: true,
									children: [/* @__PURE__ */ (void 0)(SelectTrigger, {
										"aria-label": t("wilayaDzLabel"),
										className: "h-11 w-full",
										children: [/* @__PURE__ */ (void 0)(MapPin, { className: "size-4 text-muted-foreground" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 660,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)(SelectValue, { placeholder: t("selectWilayaPlaceholder") }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 661,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 659,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)(SelectContent, {
										className: "max-h-72",
										children: ALGERIA_69_WILAYAS.map((item) => /* @__PURE__ */ (void 0)(SelectItem, {
											value: item,
											children: item
										}, item, false, {
											fileName: _jsxFileName,
											lineNumber: 665,
											columnNumber: 23
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 663,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 651,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 649,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ (void 0)(Label, {
										htmlFor: "order-commune",
										children: t("communeLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 673,
										columnNumber: 17
									}, this),
									dzCommunes.length > 0 && /* @__PURE__ */ (void 0)(Select, {
										value: dzCommunes.includes(commune) ? commune : "",
										onValueChange: setCommune,
										children: [/* @__PURE__ */ (void 0)(SelectTrigger, {
											"aria-label": t("communeLabel"),
											className: "h-11 w-full",
											children: /* @__PURE__ */ (void 0)(SelectValue, { placeholder: t("selectCommunePlaceholder") }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 680,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 679,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)(SelectContent, {
											className: "max-h-60",
											children: dzCommunes.map((item) => /* @__PURE__ */ (void 0)(SelectItem, {
												value: item,
												children: item
											}, item, false, {
												fileName: _jsxFileName,
												lineNumber: 684,
												columnNumber: 25
											}, this))
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 682,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 675,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)(Input, {
										id: "order-commune",
										required: true,
										minLength: 2,
										maxLength: 80,
										value: commune,
										onChange: (e) => setCommune(e.target.value),
										placeholder: t("selectCommunePlaceholder"),
										className: "h-11"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 691,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 672,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 648,
							columnNumber: 13
						}, this),
						country === "TN" && /* @__PURE__ */ (void 0)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (void 0)(Label, { children: t("wilayaTnLabel") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 707,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)(Select, {
								value: wilaya,
								onValueChange: setWilaya,
								required: true,
								children: [/* @__PURE__ */ (void 0)(SelectTrigger, {
									"aria-label": t("wilayaTnLabel"),
									className: "h-11 w-full",
									children: [/* @__PURE__ */ (void 0)(MapPin, { className: "size-4 text-muted-foreground" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 710,
										columnNumber: 19
									}, this), /* @__PURE__ */ (void 0)(SelectValue, { placeholder: t("selectTnWilayaPlaceholder") }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 711,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 709,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)(SelectContent, {
									className: "max-h-72",
									children: TUNISIA_24_GOVERNORATES.map((item) => /* @__PURE__ */ (void 0)(SelectItem, {
										value: item,
										children: item
									}, item, false, {
										fileName: _jsxFileName,
										lineNumber: 715,
										columnNumber: 21
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 713,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 708,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 706,
							columnNumber: 13
						}, this),
						(country === "FR" || country === "TR") && /* @__PURE__ */ (void 0)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (void 0)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (void 0)(Label, {
										htmlFor: "order-city",
										children: t("cityLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 727,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)(Input, {
										id: "order-city",
										required: true,
										minLength: 2,
										maxLength: 80,
										value: city,
										onChange: (e) => setCity(e.target.value),
										placeholder: country === "FR" ? "Paris / Lyon / Marseille" : "Istanbul / Ankara / Bursa",
										className: "h-11"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 728,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 726,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (void 0)(Label, {
										htmlFor: "order-district",
										children: t("districtLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 742,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)(Input, {
										id: "order-district",
										required: true,
										minLength: 2,
										maxLength: 80,
										value: district,
										onChange: (e) => setDistrict(e.target.value),
										placeholder: country === "FR" ? "Quartier / Rue" : "Mahalle / İlçe",
										className: "h-11"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 743,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 741,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									className: "space-y-1.5 sm:col-span-2",
									children: [/* @__PURE__ */ (void 0)(Label, {
										htmlFor: "order-postal",
										children: t("postalCodeLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 755,
										columnNumber: 17
									}, this), /* @__PURE__ */ (void 0)(Input, {
										id: "order-postal",
										required: true,
										dir: "ltr",
										minLength: 3,
										maxLength: 20,
										value: postalCode,
										onChange: (e) => setPostalCode(e.target.value),
										placeholder: country === "FR" ? "75001" : "34000",
										className: "h-11 text-start"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 756,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 754,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 725,
							columnNumber: 13
						}, this),
						isDomesticCod && /* @__PURE__ */ (void 0)("div", {
							className: "flex items-center gap-2 rounded-xl border border-gold/45 bg-ink p-3 text-xs font-semibold text-champagne",
							children: [/* @__PURE__ */ (void 0)(Banknote, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 773,
								columnNumber: 15
							}, this), /* @__PURE__ */ (void 0)("span", { children: [
								t("paymentMethodLabel"),
								": ",
								/* @__PURE__ */ (void 0)("strong", {
									className: "text-gold",
									children: t("codLabel")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 775,
									columnNumber: 44
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 774,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 772,
							columnNumber: 13
						}, this),
						shipping?.hasCrossBorder && /* @__PURE__ */ (void 0)("div", {
							className: "space-y-2.5 rounded-2xl border border-gold/45 bg-champagne/15 p-3.5",
							children: [
								/* @__PURE__ */ (void 0)(Label, {
									className: "flex items-center gap-1.5 text-xs font-bold text-ink",
									children: [/* @__PURE__ */ (void 0)(CreditCard, {
										className: "size-4 text-gold",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 783,
										columnNumber: 17
									}, this), t("intlPaymentOrderLabel")]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 782,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("div", {
									className: "space-y-2",
									children: ["intl_card", "mall_escrow"].map((methodKey) => {
										const opt = getLocalizedIntlPaymentOptions(locale)[methodKey];
										const active = intlPaymentMethod === methodKey;
										const Icon = methodKey === "intl_card" ? CreditCard : ShieldCheck;
										return /* @__PURE__ */ (void 0)("button", {
											type: "button",
											"aria-pressed": active,
											onClick: () => {
												setIntlPaymentMethod(methodKey);
												if (typeof window !== "undefined") window.sessionStorage.setItem("hadjer-mall-intl-payment", methodKey);
											},
											className: cn("flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-start transition-all", active ? "border-gold bg-ink text-champagne shadow-sm" : "border-border bg-card text-foreground hover:border-gold/60"),
											children: [/* @__PURE__ */ (void 0)(Icon, {
												className: cn("mt-0.5 size-4 shrink-0", active ? "text-gold" : "text-muted-foreground"),
												"aria-hidden": "true"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 809,
												columnNumber: 23
											}, this), /* @__PURE__ */ (void 0)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (void 0)("p", {
													className: "text-xs font-bold",
													children: opt.label
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 817,
													columnNumber: 25
												}, this), /* @__PURE__ */ (void 0)("p", {
													className: cn("mt-0.5 text-[10px] leading-4", active ? "text-champagne/80" : "text-muted-foreground"),
													children: opt.description
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 818,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 816,
												columnNumber: 23
											}, this)]
										}, methodKey, true, {
											fileName: _jsxFileName,
											lineNumber: 792,
											columnNumber: 21
										}, this);
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 786,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("p", {
									role: "note",
									className: "text-[11px] leading-5 text-muted-foreground",
									children: getInternationalPaymentNotice(locale)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 831,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 781,
							columnNumber: 13
						}, this),
						shipping?.hasCrossBorder && /* @__PURE__ */ (void 0)("div", {
							role: "note",
							className: "flex items-start gap-2 rounded-xl border border-gold/40 bg-champagne/25 p-3 text-xs leading-5 text-foreground",
							children: [shipping.customsIncluded ? /* @__PURE__ */ (void 0)(ShieldCheck, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 842,
								columnNumber: 17
							}, this) : /* @__PURE__ */ (void 0)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 844,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("span", { children: getCustomsNoticeText(shipping.customsIncluded, locale) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 846,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 837,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
							className: "flex cursor-pointer items-start gap-2.5 rounded-2xl border border-gold/30 bg-champagne/15 p-3 text-[11px] leading-5 text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
								type: "checkbox",
								checked: saveCartConsent,
								onChange: (e) => {
									setSaveCartConsent(e.target.checked);
									if (!e.target.checked) setConsentSaved(false);
								},
								className: "mt-1 size-4 shrink-0 accent-[#b58e46]"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 850,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [t("abandonedCartConsent"), consentSaved && saveCartConsent && /* @__PURE__ */ (void 0)("strong", {
								className: "mt-0.5 block text-success",
								children: t("abandonedCartSaved")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 862,
								columnNumber: 17
							}, this)] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 859,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 849,
							columnNumber: 11
						}, this),
						mutation.isError && /* @__PURE__ */ (void 0)("p", {
							role: "alert",
							className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
							children: mutation.error instanceof Error ? mutation.error.message : t("shipmentNotFound")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 867,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							type: "submit",
							size: "lg",
							disabled: mutation.isPending || !isAddressComplete || shippingBlocked || Boolean(phoneCheck?.blocked) || Boolean(phoneValidation && !phoneValidation.valid) || cart.length === 0,
							className: "min-h-12 h-auto w-full rounded-full bg-ink px-4 py-2.5 text-center text-ink-foreground whitespace-normal break-words hover:bg-ink/90",
							children: mutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "shrink-0 animate-spin" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 889,
									columnNumber: 17
								}, this),
								" ",
								t("submittingOrder")
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 888,
								columnNumber: 15
							}, this) : shipping?.hasCrossBorder ? t("submitManualConfirmOrder") : t("confirmCodOrder")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 874,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LockKeyhole, { className: "size-3" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 898,
									columnNumber: 13
								}, this),
								" ",
								t("orderSecurityNote")
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 897,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 464,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 407,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 406,
		columnNumber: 5
	}, this);
}
//#endregion
export { CheckoutDialog };
