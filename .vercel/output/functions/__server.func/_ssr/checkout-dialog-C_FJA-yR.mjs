import { o as __toESM } from "../_runtime.mjs";
import { $ as validatePhoneForCountry, S as getAlgerianDeliveryType, r as ALGERIAN_DELIVERY_OPTIONS, w as getProductPavilion } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as getCommunesForWilaya, i as TUNISIA_24_GOVERNORATES, o as getMarketCountryMeta, s as useMarket, t as ALGERIA_69_WILAYAS } from "./market-provider--JbHaIo7.mjs";
import { l as getLineUnitPrice, o as formatMarketPrice, s as formatPrice } from "./pricing-TrW4S6XA.mjs";
import { C as getSmartIntlShippingOption, S as getRouteDisplayLabel, T as localizeAlgerianDelivery, _ as getCustomsNoticeText, b as getInternationalPaymentNotice, h as getAvailableCountriesForPavilions, k as localizeCountryName, m as formatShippingAmount, p as evaluateOrderShipping, w as isInternationalPavilion, x as getLocalizedIntlPaymentOptions } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-DjIwipUS.mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { i as useShippingConfig } from "./shipping-config-provider-B4gCsfEw.mjs";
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
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as Input, r as DialogDescription, t as Dialog } from "./input-DopGhoK-.mjs";
import { t as Label } from "./label-DWOn9yD7.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query6.mjs";
import { n as useStore } from "./store-provider-JCkQP_wv.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CEonethB.mjs";
import { n as saveAbandonedCart, t as checkOrderPhoneStatus } from "./shipping.functions-DexkFgw8.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-dialog-C_FJA-yR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "max-h-[92svh] w-[95vw] max-w-md mx-auto sm:max-w-lg overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:p-7",
			dir,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "flex items-center gap-2 text-xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-5 text-gold" }),
							" ",
							t("orderInfoTitle")
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, {
						className: "leading-6",
						children: [
							t("orderInfoDesc"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: marketCurrency }),
							"."
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 rounded-2xl bg-champagne/25 p-4 text-xs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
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
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: formatMarketPrice(currencySubtotal, marketCurrency, locale)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-3 text-gold" }),
									" ",
									t("estimatedWeightLabel")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-semibold text-foreground",
								children: [
									roundedWeightKg,
									" ",
									t("kgUnit")
								]
							})]
						}),
						shipping?.available && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							displayedCarrier && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2 text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("carrierLabel") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-end font-semibold text-foreground",
									children: displayedCarrier
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t("shippingPriceLabel"), displayedDuration ? ` (${displayedDuration})` : ""] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground tabular-nums",
									children: formatShippingAmount(displayedShippingCost, displayedShippingCurrency)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-t border-gold/25 pt-2 text-sm font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t("grandTotalLabel"),
									" (",
									marketCurrency,
									")"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatMarketPrice(grandTotal, marketCurrency, locale) })]
							})
						] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: submit,
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "shop-name",
								children: t("customerOrShopNameLabel")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "shop-name",
								required: true,
								minLength: 2,
								maxLength: 100,
								value: shopName,
								onChange: (event) => setShopName(event.target.value),
								placeholder: locale === "ar" ? "مثال: محل الأناقة" : locale === "tr" ? "Örn. Zarafet Butik" : locale === "zh" ? "例如：雅韵精品店" : "Boutique Elegance",
								className: "h-11"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									className: "flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "size-4 text-gold" }),
										" ",
										t("destinationCountryLabel")
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: country,
									onValueChange: handleCountryChange,
									required: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
										"aria-label": t("destinationCountryLabel"),
										className: "h-11 w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("selectDestinationPlaceholder") })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: availableCountries.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: item.code,
										children: [
											item.flag,
											" ",
											localizeCountryName(item.code, locale, item.name)
										]
									}, item.code)) })]
								}),
								availableCountries.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "alert",
									className: "flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-xs font-semibold text-destructive",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("noSharedShippingRoute") })]
								}),
								shipping?.available && smartIntl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2.5 rounded-xl border border-gold/55 bg-ink p-3 text-xs text-champagne",
									children: [smartIntl.isLightParcel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plane, {
										className: "mt-0.5 size-4 shrink-0 text-gold",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, {
										className: "mt-0.5 size-4 shrink-0 text-gold",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "font-extrabold text-gold",
												children: smartIntl.isLightParcel ? `${t("smartLightParcelTitle")} (< 3 ${t("kgUnit")})` : `${t("smartHeavyParcelTitle")} (3+ ${t("kgUnit")})`
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-0.5 font-bold leading-5",
												children: smartIntl.carrierLabel
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-0.5 text-[11px] text-champagne/80",
												children: [
													smartIntl.estimatedDuration,
													" ·",
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "font-bold text-gold tabular-nums",
														children: formatShippingAmount(displayedShippingCost, displayedShippingCurrency)
													})
												]
											})
										]
									})]
								}),
								shipping?.available && !smartIntl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2 rounded-xl border border-success/30 bg-success/10 px-3 py-2.5 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "flex items-center gap-1.5 font-semibold text-success",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-4 shrink-0" }),
											" ",
											uniqueCartPavilions.length === 1 ? getRouteDisplayLabel(uniqueCartPavilions[0], country, locale) : localizeCountryName(country, locale)
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "shrink-0 text-[11px] font-medium text-foreground",
										children: [formatShippingAmount(displayedShippingCost, displayedShippingCurrency), displayedDuration ? ` • ${displayedDuration}` : ""]
									})]
								}),
								country && shipping && !shipping.available && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "alert",
									className: "flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-xs font-semibold text-destructive",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("shippingUnavailableNow") })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "order-phone",
									children: country === "FR" || country === "TR" ? `${t("intlPhoneLabel")} (${activeCountryMeta.dialCode})` : t("phoneLabel")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "order-phone",
									required: true,
									inputMode: "tel",
									dir: "ltr",
									value: phone,
									onChange: (event) => setPhone(event.target.value),
									placeholder: activeCountryMeta.phonePlaceholder,
									className: "h-11 text-start"
								}),
								phoneValidation && !phoneValidation.valid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									className: "text-[11px] font-medium text-destructive",
									children: phoneValidation.message
								}),
								phoneCheck?.blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "alert",
									className: "flex items-center gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("blockedPhoneAlert") })]
								}),
								phoneCheck?.duplicate24h && !phoneCheck.blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									role: "status",
									className: "flex items-start gap-2 rounded-xl border border-gold/55 bg-gold/10 px-3 py-2 text-xs text-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t("duplicateOrderAlert"), phoneCheck.previousOrderNumber ? ` (${phoneCheck.previousOrderNumber})` : ""] })]
								})
							]
						}),
						hasDzItems && country === "DZ" && shipping?.travelerDeliveryAllowed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-2xl border border-gold/35 bg-champagne/20 p-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								className: "flex items-center gap-1.5 text-xs font-bold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-4 text-gold" }),
									" ",
									t("algeriaDeliveryMethodLabel")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid grid-cols-2 gap-2",
								children: ["shared", "standard"].map((optionKey) => {
									const option = ALGERIAN_DELIVERY_OPTIONS[optionKey];
									const localizedOption = localizeAlgerianDelivery(optionKey, locale);
									const active = effectiveDzDelivery === optionKey;
									const Icon = optionKey === "shared" ? Users : Truck;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-pressed": active,
										onClick: () => setDzDeliveryType(optionKey),
										className: cn("rounded-xl border px-3 py-2.5 text-start transition-all", active ? "border-gold bg-ink text-ink-foreground shadow-sm" : "border-border bg-card text-foreground hover:border-gold/60"),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "flex items-center gap-1.5 text-xs font-bold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5 shrink-0 text-gold" }), localizedOption.shortLabel]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: cn("mt-1 text-[11px] tabular-nums", active ? "text-gold" : "text-muted-foreground"),
											children: [
												formatPrice(option.priceDzd),
												" · ",
												localizedOption.duration
											]
										})]
									}, optionKey);
								})
							})]
						}),
						country === "DZ" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("wilayaDzLabel") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
									value: wilaya,
									onValueChange: (value) => {
										setWilaya(value);
										setCommune("");
									},
									required: true,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger, {
										"aria-label": t("wilayaDzLabel"),
										className: "h-11 w-full",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("selectWilayaPlaceholder") })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
										className: "max-h-72",
										children: ALGERIA_69_WILAYAS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
											value: item,
											children: item
										}, item))
									})]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "order-commune",
										children: t("communeLabel")
									}),
									dzCommunes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
										value: dzCommunes.includes(commune) ? commune : "",
										onValueChange: setCommune,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
											"aria-label": t("communeLabel"),
											className: "h-11 w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("selectCommunePlaceholder") })
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
											className: "max-h-60",
											children: dzCommunes.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
												value: item,
												children: item
											}, item))
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "order-commune",
										required: true,
										minLength: 2,
										maxLength: 80,
										value: commune,
										onChange: (e) => setCommune(e.target.value),
										placeholder: t("selectCommunePlaceholder"),
										className: "h-11"
									})
								]
							})]
						}),
						country === "TN" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: t("wilayaTnLabel") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: wilaya,
								onValueChange: setWilaya,
								required: true,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectTrigger, {
									"aria-label": t("wilayaTnLabel"),
									className: "h-11 w-full",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("selectTnWilayaPlaceholder") })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, {
									className: "max-h-72",
									children: TUNISIA_24_GOVERNORATES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: item,
										children: item
									}, item))
								})]
							})]
						}),
						(country === "FR" || country === "TR") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "order-city",
										children: t("cityLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "order-city",
										required: true,
										minLength: 2,
										maxLength: 80,
										value: city,
										onChange: (e) => setCity(e.target.value),
										placeholder: country === "FR" ? "Paris / Lyon / Marseille" : "Istanbul / Ankara / Bursa",
										className: "h-11"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "order-district",
										children: t("districtLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "order-district",
										required: true,
										minLength: 2,
										maxLength: 80,
										value: district,
										onChange: (e) => setDistrict(e.target.value),
										placeholder: country === "FR" ? "Quartier / Rue" : "Mahalle / İlçe",
										className: "h-11"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5 sm:col-span-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "order-postal",
										children: t("postalCodeLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "order-postal",
										required: true,
										dir: "ltr",
										minLength: 3,
										maxLength: 20,
										value: postalCode,
										onChange: (e) => setPostalCode(e.target.value),
										placeholder: country === "FR" ? "75001" : "34000",
										className: "h-11 text-start"
									})]
								})
							]
						}),
						isDomesticCod && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 rounded-xl border border-gold/45 bg-ink p-3 text-xs font-semibold text-champagne",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Banknote, { className: "size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								t("paymentMethodLabel"),
								": ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-gold",
									children: t("codLabel")
								})
							] })]
						}),
						shipping?.hasCrossBorder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2.5 rounded-2xl border border-gold/45 bg-champagne/15 p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									className: "flex items-center gap-1.5 text-xs font-bold text-ink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
										className: "size-4 text-gold",
										"aria-hidden": "true"
									}), t("intlPaymentOrderLabel")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-2",
									children: ["intl_card", "mall_escrow"].map((methodKey) => {
										const opt = getLocalizedIntlPaymentOptions(locale)[methodKey];
										const active = intlPaymentMethod === methodKey;
										const Icon = methodKey === "intl_card" ? CreditCard : ShieldCheck;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-pressed": active,
											onClick: () => {
												setIntlPaymentMethod(methodKey);
												if (typeof window !== "undefined") window.sessionStorage.setItem("hadjer-mall-intl-payment", methodKey);
											},
											className: cn("flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-start transition-all", active ? "border-gold bg-ink text-champagne shadow-sm" : "border-border bg-card text-foreground hover:border-gold/60"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												className: cn("mt-0.5 size-4 shrink-0", active ? "text-gold" : "text-muted-foreground"),
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-xs font-bold",
													children: opt.label
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: cn("mt-0.5 text-[10px] leading-4", active ? "text-champagne/80" : "text-muted-foreground"),
													children: opt.description
												})]
											})]
										}, methodKey);
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "note",
									className: "text-[11px] leading-5 text-muted-foreground",
									children: getInternationalPaymentNotice(locale)
								})
							]
						}),
						shipping?.hasCrossBorder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "note",
							className: "flex items-start gap-2 rounded-xl border border-gold/40 bg-champagne/25 p-3 text-xs leading-5 text-foreground",
							children: [shipping.customsIncluded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 size-4 shrink-0 text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getCustomsNoticeText(shipping.customsIncluded, locale) })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer items-start gap-2.5 rounded-2xl border border-gold/30 bg-champagne/15 p-3 text-[11px] leading-5 text-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: saveCartConsent,
								onChange: (e) => {
									setSaveCartConsent(e.target.checked);
									if (!e.target.checked) setConsentSaved(false);
								},
								className: "mt-1 size-4 shrink-0 accent-[#b58e46]"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t("abandonedCartConsent"), consentSaved && saveCartConsent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "mt-0.5 block text-success",
								children: t("abandonedCartSaved")
							})] })]
						}),
						mutation.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
							children: mutation.error instanceof Error ? mutation.error.message : t("shipmentNotFound")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							size: "lg",
							disabled: mutation.isPending || !isAddressComplete || shippingBlocked || Boolean(phoneCheck?.blocked) || Boolean(phoneValidation && !phoneValidation.valid) || cart.length === 0,
							className: "min-h-12 h-auto w-full rounded-full bg-ink px-4 py-2.5 text-center text-ink-foreground whitespace-normal break-words hover:bg-ink/90",
							children: mutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "shrink-0 animate-spin" }),
								" ",
								t("submittingOrder")
							] }) : shipping?.hasCrossBorder ? t("submitManualConfirmOrder") : t("confirmCodOrder")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "size-3" }),
								" ",
								t("orderSecurityNote")
							]
						})
					]
				})
			]
		})
	});
}
//#endregion
export { CheckoutDialog };
