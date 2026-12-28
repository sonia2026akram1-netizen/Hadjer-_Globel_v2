import { o as __toESM } from "../_runtime.mjs";
import { r as ALGERIAN_DELIVERY_OPTIONS } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { s as useMarket } from "./market-provider--JbHaIo7.mjs";
import { l as getLineUnitPrice, o as formatMarketPrice, s as formatPrice } from "./pricing-TrW4S6XA.mjs";
import { C as getSmartIntlShippingOption, F as localizeProductName, T as localizeAlgerianDelivery, _ as getCustomsNoticeText, b as getInternationalPaymentNotice, h as getAvailableCountriesForPavilions, k as localizeCountryName, m as formatShippingAmount, p as evaluateOrderShipping, w as isInternationalPavilion, x as getLocalizedIntlPaymentOptions } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-DjIwipUS.mjs";
import { i as useShippingConfig } from "./shipping-config-provider-B4gCsfEw.mjs";
import { n as ArrowLeft, t as ArrowRight } from "../_libs/lucide-react2.mjs";
import { t as CircleX } from "../_libs/lucide-react16.mjs";
import { n as CreditCard, t as TriangleAlert } from "../_libs/lucide-react19.mjs";
import { t as Earth } from "../_libs/lucide-react22.mjs";
import { t as Minus } from "../_libs/lucide-react35.mjs";
import { t as Package } from "../_libs/lucide-react37.mjs";
import { t as Plane } from "../_libs/lucide-react38.mjs";
import { t as Plus } from "../_libs/lucide-react39.mjs";
import { t as Scale } from "../_libs/lucide-react40.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as ShoppingBag } from "../_libs/lucide-react43.mjs";
import { t as Trash2 } from "../_libs/lucide-react46.mjs";
import { t as Truck } from "../_libs/lucide-react47.mjs";
import { t as Users } from "../_libs/lucide-react49.mjs";
import { n as useStore } from "./store-provider-JCkQP_wv.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, r as SheetDescription, t as Sheet$1 } from "./sheet-CFW1BynQ.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CEonethB.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/cart-sheet-DXAMtjA7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CartSheet({ onCheckout }) {
	const { locale, dir, t } = useLanguage();
	const { cart, cartOpen, setCartOpen, updateQuantity, removeFromCart, totals } = useStore();
	const { routes, getProductMeta, getProductCurrencyPrice } = useShippingConfig();
	const { marketCountry, marketCurrency } = useMarket();
	const [country, setCountry] = (0, import_react.useState)("");
	const [dzDeliveryType, setDzDeliveryType] = (0, import_react.useState)("standard");
	const [intlPaymentMethod, setIntlPaymentMethod] = (0, import_react.useState)("mall_escrow");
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
			originPavilion,
			weight
		};
	});
	const roundedWeightKg = Number(totalWeightKg.toFixed(2));
	const cartPavilions = lineMetas.map((m) => m.originPavilion);
	const allowedLists = lineMetas.map((m) => m.meta.allowedDestinations);
	const availableCountries = getAvailableCountriesForPavilions(cartPavilions, allowedLists);
	const requiresIntlCountry = cartPavilions.some(isInternationalPavilion);
	(0, import_react.useEffect)(() => {
		if (!cartOpen || cart.length === 0) return;
		if (availableCountries.some((c) => c.code === marketCountry)) setCountry(marketCountry);
		else {
			const saved = typeof window !== "undefined" ? window.sessionStorage.getItem("hadjer-mall-selected-country") : null;
			if (saved && availableCountries.some((c) => c.code === saved)) setCountry(saved);
			else if (!requiresIntlCountry && availableCountries.some((c) => c.code === "DZ")) setCountry("DZ");
			else if (availableCountries.length > 0 && !availableCountries.some((c) => c.code === country)) setCountry(availableCountries[0].code);
		}
		const savedDz = typeof window !== "undefined" ? window.sessionStorage.getItem("hadjer-mall-dz-delivery") : null;
		if (savedDz === "shared" || savedDz === "standard") setDzDeliveryType(savedDz);
		const savedIntlPay = typeof window !== "undefined" ? window.sessionStorage.getItem("hadjer-mall-intl-payment") : null;
		if (savedIntlPay === "intl_card" || savedIntlPay === "mall_escrow") setIntlPaymentMethod(savedIntlPay);
	}, [
		cartOpen,
		cart.length,
		marketCountry
	]);
	const handleCountryChange = (nextCountry) => {
		setCountry(nextCountry);
		if (typeof window !== "undefined") window.sessionStorage.setItem("hadjer-mall-selected-country", nextCountry);
	};
	const handleDzDeliveryChange = (next) => {
		setDzDeliveryType(next);
		if (typeof window !== "undefined") window.sessionStorage.setItem("hadjer-mall-dz-delivery", next);
	};
	const handleIntlPaymentChange = (next) => {
		setIntlPaymentMethod(next);
		if (typeof window !== "undefined") window.sessionStorage.setItem("hadjer-mall-intl-payment", next);
	};
	const shipping = country ? evaluateOrderShipping(cartPavilions, country, dzDeliveryType, {
		weightByPavilion,
		totalWeightKg: roundedWeightKg,
		routes
	}) : null;
	const canProceed = Boolean(country && shipping?.available);
	const effectiveDzDelivery = shipping?.travelerDeliveryAllowed ? dzDeliveryType : "standard";
	const effectiveShipping = shipping && effectiveDzDelivery !== dzDeliveryType ? evaluateOrderShipping(cartPavilions, country, effectiveDzDelivery, {
		weightByPavilion,
		totalWeightKg: roundedWeightKg,
		routes
	}) : shipping;
	const isPureFrTrCart = cartPavilions.length > 0 && cartPavilions.every((p) => p === "fr" || p === "tr");
	const smartIntl = country === "DZ" ? getSmartIntlShippingOption(cartPavilions, country, roundedWeightKg, {
		weightByPavilion,
		routes
	}) : null;
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		if (smartIntl) window.sessionStorage.setItem("hadjer-mall-intl-method", smartIntl.tier);
		else window.sessionStorage.removeItem("hadjer-mall-intl-method");
	}, [smartIntl]);
	const useSmartOverrideCost = Boolean(smartIntl?.isLightParcel && isPureFrTrCart);
	const displayedShippingCost = effectiveShipping?.available ? useSmartOverrideCost ? smartIntl.shippingCostDzd : effectiveShipping.totalShippingCost : 0;
	const displayedCarrier = smartIntl?.carrierLabel ?? effectiveShipping?.carrier ?? "—";
	const displayedDuration = smartIntl?.estimatedDuration ?? effectiveShipping?.estimatedDuration ?? null;
	const currencySubtotal = Number(cart.reduce((sum, { product, quantity, sale_mode }) => {
		const piecePrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
		return sum + quantity * (sale_mode === "retail" ? getProductCurrencyPrice(product, getLineUnitPrice(product, sale_mode), marketCurrency) : Number((piecePrice * product.pieces_per_series).toFixed(2)));
	}, 0).toFixed(2));
	const grandTotal = Number((currencySubtotal + displayedShippingCost).toFixed(2));
	const NextArrow = dir === "rtl" ? ArrowLeft : ArrowRight;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet$1, {
		open: cartOpen,
		onOpenChange: setCartOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			side: dir === "rtl" ? "right" : "left",
			className: "flex w-[94vw] flex-col gap-0 p-0 sm:max-w-md",
			dir,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "border-b px-5 py-5 text-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetTitle, {
					className: "flex items-center gap-2 text-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5 text-gold" }),
						" ",
						t("cart")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: t("cartDesc") })]
			}), cart.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-center justify-center px-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-16 place-items-center rounded-full bg-champagne/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-7 text-gold" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-5 text-lg font-semibold",
						children: t("cartEmptyTitle")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs leading-6 text-muted-foreground",
						children: t("cartEmptySub")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-5 rounded-full",
						onClick: () => setCartOpen(false),
						children: t("browseCollection")
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 space-y-4 overflow-y-auto p-5",
				children: [cart.map(({ product, quantity, sale_mode }, idx) => {
					const lineMeta = lineMetas[idx];
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-[72px_minmax(0,1fr)] gap-3 border-b pb-4 last:border-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: product.images[0],
							alt: product.name,
							width: 72,
							height: 90,
							className: "aspect-[4/5] rounded-xl object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											dir: "ltr",
											className: "font-mono text-start text-[9px] font-semibold tracking-wider text-muted-foreground whitespace-nowrap shrink-0",
											children: product.code
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-1 text-xs font-semibold leading-snug line-clamp-2",
											children: localizeProductName(product, locale)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": product.name,
										onClick: () => removeFromCart(product.id, sale_mode),
										className: "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-[10px] text-muted-foreground",
									children: [sale_mode === "retail" ? `${quantity} ${t("pieceUnit")}` : `${quantity} ${t("seriesWord")} × ${product.pieces_per_series} ${t("piecesCountSuffix")}`, lineMeta ? ` • ${lineMeta.weight.toFixed(2)} ${t("kgUnit")}` : ""]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2 rounded-full border p-1",
										dir: "ltr",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon-xs",
												className: "rounded-full",
												"aria-label": `- ${product.name}`,
												disabled: quantity <= 1,
												onClick: () => updateQuantity(product.id, quantity - 1, sale_mode),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "w-5 text-center text-xs font-semibold",
												children: quantity
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												variant: "ghost",
												size: "icon-xs",
												className: "rounded-full",
												"aria-label": `+ ${product.name}`,
												disabled: quantity >= 99,
												onClick: () => updateQuantity(product.id, quantity + 1, sale_mode),
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold",
										children: formatMarketPrice(quantity * (sale_mode === "retail" ? getProductCurrencyPrice(product, getLineUnitPrice(product, sale_mode), marketCurrency) : Number((getProductCurrencyPrice(product, product.unit_price, marketCurrency) * product.pieces_per_series).toFixed(2))), marketCurrency, locale)
									})]
								})
							]
						})]
					}, `${product.id}:${sale_mode}`);
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2.5 rounded-2xl border border-gold/40 bg-champagne/20 p-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 text-xs font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "size-4 text-gold" }),
									" ",
									t("destinationCountryLabel")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 text-[10px] text-champagne",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-3 text-gold" }),
									" ",
									roundedWeightKg,
									" ",
									t("kgUnit")
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: country,
							onValueChange: handleCountryChange,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								"aria-label": t("selectDestinationPlaceholder"),
								className: "h-9 w-full bg-background text-xs",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("selectDestinationPlaceholder") })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: availableCountries.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
								value: c.code,
								children: [
									c.flag,
									" ",
									localizeCountryName(c.code, locale, c.name)
								]
							}, c.code)) })]
						}),
						availableCountries.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-2.5 text-[11px] font-semibold text-destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("noSharedShippingRoute") })]
						}),
						effectiveShipping?.available && effectiveShipping.travelerDeliveryAllowed && country === "DZ" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 pt-1",
							children: ["shared", "standard"].map((optionKey) => {
								const opt = ALGERIAN_DELIVERY_OPTIONS[optionKey];
								const localizedOpt = localizeAlgerianDelivery(optionKey, locale);
								const active = effectiveDzDelivery === optionKey;
								const Icon = optionKey === "shared" ? Users : Truck;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => handleDzDeliveryChange(optionKey),
									className: cn("rounded-xl border px-2.5 py-2 text-start transition-all", active ? "border-gold bg-ink text-champagne" : "border-border bg-background text-foreground hover:border-gold/55"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "flex items-center gap-1 text-[11px] font-bold",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3 text-gold" }),
											" ",
											localizedOpt.shortLabel
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: cn("mt-0.5 text-[10px]", active ? "text-gold" : "text-muted-foreground"),
										children: formatPrice(opt.priceDzd)
									})]
								}, optionKey);
							})
						}),
						effectiveShipping?.available && smartIntl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-xl border border-gold/55 bg-ink p-3 text-champagne shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-start justify-between gap-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-2",
									children: [smartIntl.isLightParcel ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plane, {
										className: "mt-0.5 size-4 shrink-0 text-gold",
										"aria-hidden": "true"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, {
										className: "mt-0.5 size-4 shrink-0 text-gold",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[11px] font-extrabold text-gold",
											children: smartIntl.isLightParcel ? `${t("smartLightParcelTitle")} (< 3 ${t("kgUnit")})` : `${t("smartHeavyParcelTitle")} (3+ ${t("kgUnit")})`
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 text-[11px] font-bold leading-5 text-champagne",
											children: smartIntl.carrierLabel
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 text-[10px] leading-4 text-champagne/80",
											children: smartIntl.description
										})
									] })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2 border-t border-gold/25 pt-2 text-[10px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "text-champagne/80",
									children: [
										t("estimatedDurationLabel"),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
											className: "text-champagne",
											children: smartIntl.estimatedDuration
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-extrabold text-gold tabular-nums",
									children: formatShippingAmount(displayedShippingCost, "DZD")
								})]
							})]
						}),
						effectiveShipping?.available && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5 rounded-xl border border-gold/30 bg-background/90 p-2.5 text-[11px]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: t("carrierLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-end font-semibold",
										children: displayedCarrier
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-muted-foreground",
										children: [
											t("shippingCostLabel"),
											" (",
											useSmartOverrideCost ? "DZD" : effectiveShipping.currency,
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-ink tabular-nums",
										children: formatShippingAmount(displayedShippingCost, useSmartOverrideCost ? "DZD" : effectiveShipping.currency)
									})]
								}),
								displayedDuration && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-muted-foreground",
										children: t("estimatedTimeLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold",
										children: displayedDuration
									})]
								})
							]
						}),
						country && effectiveShipping && !effectiveShipping.available && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-2.5 text-[11px] font-semibold text-destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("shippingUnavailableNow") })]
						}),
						effectiveShipping?.hasCrossBorder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-2 rounded-xl border border-gold/45 bg-background p-2.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "flex items-center gap-1.5 text-[11px] font-bold text-ink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, {
										className: "size-3.5 text-gold",
										"aria-hidden": "true"
									}), t("intlPaymentOptionsTitle")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "space-y-1.5",
									children: ["intl_card", "mall_escrow"].map((methodKey) => {
										const opt = getLocalizedIntlPaymentOptions(locale)[methodKey];
										const active = intlPaymentMethod === methodKey;
										const Icon = methodKey === "intl_card" ? CreditCard : ShieldCheck;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											"aria-pressed": active,
											onClick: () => handleIntlPaymentChange(methodKey),
											className: cn("flex w-full items-start gap-2 rounded-xl border p-2 text-start transition-all", active ? "border-gold bg-ink text-champagne shadow-xs" : "border-border bg-muted/25 text-foreground hover:border-gold/55"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												className: cn("mt-0.5 size-3.5 shrink-0", active ? "text-gold" : "text-muted-foreground"),
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[11px] font-bold leading-4",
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
									className: "text-[10px] leading-4 text-muted-foreground",
									children: getInternationalPaymentNotice(locale)
								})
							]
						}),
						effectiveShipping?.hasCrossBorder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-gold/35 bg-background/80 p-2.5 text-[10px] leading-4 text-foreground",
							children: [effectiveShipping.customsIncluded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 size-3.5 shrink-0 text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-3.5 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getCustomsNoticeText(effectiveShipping.customsIncluded, locale) })]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-t bg-muted/35 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-3 gap-2 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-background p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground",
									children: t("seriesPluralWord")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-sm font-bold",
									children: totals.total_series
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-background p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground",
									children: t("piecesPluralWord")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-sm font-bold",
									children: totals.total_pieces
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-background p-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[10px] text-muted-foreground",
									children: t("weightWord")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-0.5 text-sm font-bold",
									children: [
										roundedWeightKg,
										" ",
										t("kgUnit")
									]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 space-y-1 text-xs",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t("productsSubtotalLabel"),
									" (",
									marketCurrency,
									")"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatMarketPrice(currencySubtotal, marketCurrency, locale) })]
							}),
							effectiveShipping?.available && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									t("deliveryShortLabel"),
									" (",
									displayedDuration ?? "",
									")"
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground tabular-nums",
									children: formatShippingAmount(displayedShippingCost, useSmartOverrideCost ? "DZD" : effectiveShipping.currency)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between border-t pt-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: t("grandTotalLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xl font-bold",
									children: formatMarketPrice(grandTotal, marketCurrency, locale)
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						size: "lg",
						disabled: !canProceed,
						className: "mt-4 h-12 w-full rounded-full bg-ink text-ink-foreground hover:bg-ink/90",
						onClick: () => {
							setCartOpen(false);
							onCheckout();
						},
						children: canProceed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							t("proceedCheckout"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NextArrow, {})
						] }) : t("chooseAvailableCountryFirst")
					})
				]
			})] })]
		})
	});
}
//#endregion
export { CartSheet };
