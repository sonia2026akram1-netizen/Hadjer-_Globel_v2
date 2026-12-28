import { o as __toESM } from "./_runtime.mjs";
import { $ as validatePhoneForCountry, T as getProductShop } from "./_ssr/ssr.mjs";
import { n as require_react } from "./_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "./_libs/react.mjs";
import { a as getCommunesForWilaya, i as TUNISIA_24_GOVERNORATES, s as useMarket, t as ALGERIA_69_WILAYAS } from "./_ssr/market-provider-CDeYiS1F.mjs";
import { g as supportsWholesale, h as supportsRetail, l as getLineUnitPrice, o as formatMarketPrice } from "./_ssr/pricing-TrW4S6XA.mjs";
import { A as localizeFabric, M as localizeOrderSource, V as localizeShop, z as localizeSeriesSizes } from "./_ssr/shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./_ssr/button-CI5K_LGF.mjs";
import { n as useServerFn } from "./_ssr/createSsrRpc-Wk1qECDc.mjs";
import { i as useShippingConfig } from "./_ssr/shipping-config-provider-Duwiwf2P.mjs";
import { n as createOrder, t as captureAndReadOrderSource } from "./_ssr/attribution-BBAtF85F.mjs";
import { r as trackStoreEvent } from "./_ssr/analytics-CQGYytbt.mjs";
import { t as Check } from "./_libs/lucide-react11.mjs";
import { n as Printer } from "./_libs/lucide-react26.mjs";
import { t as LoaderCircle } from "./_libs/lucide-react29.mjs";
import { t as MessageCircle } from "./_libs/lucide-react34.mjs";
import { t as ShieldCheck } from "./_libs/lucide-react42.mjs";
import { t as ShoppingBag } from "./_libs/lucide-react43.mjs";
import { t as Truck } from "./_libs/lucide-react47.mjs";
import { o as Input } from "./_ssr/input-De4MNM-t.mjs";
import { t as Label } from "./_ssr/label-BIPKV-Kd.mjs";
import { n as getWhatsAppUrl } from "./_ssr/whatsapp-C3nqNNac.mjs";
import { t as VerifiedMerchantBadge } from "./_ssr/verified-merchant-badge-DGPLfCbL.mjs";
import { n as ensurePixelsInitialized } from "./_ssr/analytics-pixels-Bo0t4GFb.mjs";
import { n as useTranslatedProduct, t as OutfitPairingPanel } from "./_ssr/outfit-pairing-panel-CW2_Ajr_.mjs";
import { t as useSuspenseQuery } from "./_libs/tanstack__react-query4.mjs";
import { t as useMutation } from "./_libs/tanstack__react-query6.mjs";
import { SellerChatDialog } from "./_ssr/seller-chat-dialog-ifmjfKRk.mjs";
import { n as PrintableInvoiceDialog, r as buildOfficialInvoiceFromReceipt, t as INVOICE_COPY } from "./_ssr/printable-invoice-dialog-GelVAFb4.mjs";
import { c as subscribeMerchantVerification, r as isShopMerchantVerified, t as catalogQueryOptions } from "./_ssr/merchant-verification-Cl9r_60y.mjs";
import { t as MarketSwitcherBar } from "./_ssr/market-switcher-bar-DfggNPFZ.mjs";
import { t as Route } from "./_code-CHDYmDY5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_code-Dag81-MN.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/p/$code.tsx?tsr-split=component";
function ProductLandingPage() {
	const { code } = Route.useParams();
	const { dir, locale, t } = useLanguage();
	const { data: products } = useSuspenseQuery(catalogQueryOptions);
	const { marketCountry, marketCurrency } = useMarket();
	const { getProductCurrencyPrice, getShopPixels } = useShippingConfig();
	const product = (0, import_react.useMemo)(() => products.find((p) => p.code.toUpperCase() === code.toUpperCase()), [products, code]);
	const productShop = product ? getProductShop(product.code) : void 0;
	const productShopId = productShop?.id;
	const shopPixels = (0, import_react.useMemo)(() => getShopPixels(productShopId), [getShopPixels, productShopId]);
	const translated = useTranslatedProduct(product, locale);
	const [activeImage, setActiveImage] = (0, import_react.useState)(0);
	const [chatOpen, setChatOpen] = (0, import_react.useState)(false);
	const [shopVerifiedTick, setShopVerifiedTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		return subscribeMerchantVerification(() => setShopVerifiedTick((n) => n + 1));
	}, []);
	const isProductShopVerified = (0, import_react.useMemo)(() => {
		return isShopMerchantVerified(productShop);
	}, [productShop, shopVerifiedTick]);
	const [saleMode, setSaleMode] = (0, import_react.useState)("retail");
	const [quantity, setQuantity] = (0, import_react.useState)(1);
	const [shopName, setShopName] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [wilaya, setWilaya] = (0, import_react.useState)(ALGERIA_69_WILAYAS[15] ?? "16 — الجزائر");
	const [commune, setCommune] = (0, import_react.useState)("");
	const [source, setSource] = (0, import_react.useState)("direct");
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	const [invoiceOpen, setInvoiceOpen] = (0, import_react.useState)(false);
	const sendOrderFn = useServerFn(createOrder);
	(0, import_react.useEffect)(() => {
		setSource(captureAndReadOrderSource());
		if (product) {
			setSaleMode(supportsRetail(product) ? "retail" : "wholesale");
			ensurePixelsInitialized(shopPixels);
			trackStoreEvent("ViewContent", {
				contentId: product.code,
				value: getProductCurrencyPrice(product, product.unit_price, marketCurrency),
				currency: marketCurrency,
				metaPixelId: shopPixels.metaPixelId,
				tiktokPixelId: shopPixels.tiktokPixelId
			});
		}
	}, [
		product?.code,
		shopPixels.metaPixelId,
		shopPixels.tiktokPixelId
	]);
	const mutation = useMutation({
		mutationFn: sendOrderFn,
		onSuccess: (created) => {
			ensurePixelsInitialized(shopPixels);
			trackStoreEvent("Purchase", {
				contentId: created.order_number,
				value: created.grand_total ?? created.total_amount,
				currency: created.currency ?? marketCurrency,
				quantity: created.total_pieces,
				metaPixelId: shopPixels.metaPixelId,
				tiktokPixelId: shopPixels.tiktokPixelId
			});
			setReceipt(created);
		}
	});
	if (!product) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
		className: "flex min-h-screen items-center justify-center bg-background px-5 text-center",
		dir,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "text-xl font-bold",
				children: t("landingNotFoundTitle")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 111,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-2 text-xs text-muted-foreground",
				children: t("landingNotFoundDesc")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 112,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
				asChild: true,
				className: "mt-5 rounded-full bg-ink text-champagne",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
					href: "/",
					children: t("backToStoreBtn")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 114,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 113,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 110,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 109,
		columnNumber: 12
	}, this);
	const unitPrice = getProductCurrencyPrice(product, getLineUnitPrice(product, saleMode), marketCurrency);
	const estTotal = Number((unitPrice * quantity).toFixed(2));
	const communes = marketCountry === "DZ" ? getCommunesForWilaya(wilaya) : [];
	const phoneCheck = phone.trim() ? validatePhoneForCountry(phone, marketCountry, locale) : null;
	const outOfStock = product.status === "out_of_stock";
	const scrollToForm = () => {
		document.getElementById("landing-order-form")?.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	const handleSubmit = (event) => {
		event.preventDefault();
		if (outOfStock || phoneCheck && !phoneCheck.valid) return;
		ensurePixelsInitialized(shopPixels);
		trackStoreEvent("InitiateCheckout", {
			contentId: product.code,
			value: estTotal,
			currency: marketCurrency,
			quantity,
			metaPixelId: shopPixels.metaPixelId,
			tiktokPixelId: shopPixels.tiktokPixelId
		});
		mutation.mutate({ data: {
			shop_name: shopName.trim(),
			phone: phone.trim(),
			country: marketCountry,
			currency: marketCurrency,
			wilaya,
			...commune.trim() ? { commune: commune.trim() } : {},
			...marketCountry === "FR" || marketCountry === "TR" ? {
				city: wilaya,
				district: commune || "Centre",
				postal_code: "00000"
			} : {},
			source,
			items: [{
				product_id: product.id,
				quantity,
				sale_mode: saleMode
			}]
		} });
	};
	if (receipt) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
		className: "min-h-screen bg-background px-4 py-10",
		dir,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-md rounded-3xl border border-gold/45 bg-card p-6 text-center shadow-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "mx-auto grid size-12 place-items-center rounded-full bg-success text-success-foreground",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "size-6" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 171,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 170,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "mt-4 text-xl font-extrabold",
					children: t("landingOrderRecorded")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 173,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					dir: "ltr",
					className: "mt-2 text-base font-bold tracking-wider text-gold",
					children: receipt.order_number
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 174,
					columnNumber: 11
				}, this),
				receipt.tracking_number && /* @__PURE__ */ (void 0)("p", {
					className: "mt-1 text-xs text-muted-foreground",
					children: [
						t("trackingNumberLabel"),
						":",
						" ",
						/* @__PURE__ */ (void 0)("span", {
							dir: "ltr",
							className: "font-bold text-foreground",
							children: receipt.tracking_number
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 179,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 177,
					columnNumber: 39
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-5 space-y-2 border-y py-4 text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-muted-foreground",
							children: t("grandTotalLabel")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 185,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-extrabold",
							children: formatMarketPrice(receipt.grand_total ?? receipt.total_amount, marketCurrency, locale)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 186,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 184,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-muted-foreground",
							children: t("sourcePrefix")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 191,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-semibold",
							children: localizeOrderSource(receipt.source ?? source, locale)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 192,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 190,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 183,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					asChild: true,
					size: "lg",
					className: "mt-5 h-12 w-full rounded-full bg-success text-success-foreground",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: getWhatsAppUrl(receipt),
						target: "_blank",
						rel: "noopener noreferrer",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-4" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 199,
								columnNumber: 15
							}, this),
							" ",
							t("sendWhatsappOrder")
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 198,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 197,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					type: "button",
					variant: "outline",
					"data-testid": "landing-open-invoice-btn",
					onClick: () => setInvoiceOpen(true),
					className: "mt-2.5 h-11 w-full rounded-full border-gold/60 bg-champagne/25 text-xs font-extrabold text-ink hover:bg-champagne/55",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Printer, { className: "size-4 text-gold" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 203,
							columnNumber: 13
						}, this),
						" ",
						INVOICE_COPY[locale].triggerBtn
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 202,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					variant: "ghost",
					className: "mt-2 w-full rounded-full text-xs",
					onClick: () => setReceipt(null),
					children: t("landingSubmitAnother")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 205,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 169,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PrintableInvoiceDialog, {
			open: invoiceOpen,
			invoice: buildOfficialInvoiceFromReceipt(receipt, locale),
			onOpenChange: setInvoiceOpen
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 209,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 168,
		columnNumber: 12
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
		className: "min-h-screen bg-background pb-24",
		dir,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MarketSwitcherBar, { className: "sticky top-0 z-30" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 213,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto max-w-2xl px-4 py-5 sm:py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-center text-xs font-bold tracking-widest text-gold",
						children: [
							t("mallBrandName"),
							" · ",
							product.code
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 215,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-3 overflow-hidden rounded-3xl border border-gold/25 bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "aspect-[4/5] max-h-[520px] w-full overflow-hidden bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
								src: product.images[activeImage] ?? product.images[0],
								alt: translated.name,
								referrerPolicy: "no-referrer",
								className: "size-full object-cover"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 221,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 220,
							columnNumber: 11
						}, this), product.images.length > 1 && /* @__PURE__ */ (void 0)("div", {
							className: "scrollbar-none flex gap-2 overflow-x-auto p-3",
							children: product.images.map((img, idx) => /* @__PURE__ */ (void 0)("button", {
								type: "button",
								onClick: () => setActiveImage(idx),
								className: cn("size-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all", activeImage === idx ? "border-gold" : "border-transparent opacity-70"),
								children: /* @__PURE__ */ (void 0)("img", {
									src: img,
									alt: `${translated.name} ${idx + 1}`,
									referrerPolicy: "no-referrer",
									className: "size-full object-cover"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 225,
									columnNumber: 19
								}, this)
							}, `${img}-${idx}`, false, {
								fileName: _jsxFileName,
								lineNumber: 224,
								columnNumber: 49
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 223,
							columnNumber: 41
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 219,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-5",
						children: [
							productShop && /* @__PURE__ */ (void 0)("div", {
								className: "mb-2 flex flex-wrap items-center gap-2",
								children: [/* @__PURE__ */ (void 0)("span", {
									className: "text-xs font-bold text-muted-foreground",
									children: localizeShop(productShop, locale).name
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 232,
									columnNumber: 15
								}, this), isProductShopVerified && /* @__PURE__ */ (void 0)(VerifiedMerchantBadge, { compact: true }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 235,
									columnNumber: 41
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 231,
								columnNumber: 27
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "text-2xl font-extrabold leading-snug sm:text-3xl",
								children: translated.name
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 237,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-2 flex flex-wrap items-baseline justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-2xl font-extrabold text-ink tabular-nums",
									children: [formatMarketPrice(unitPrice, marketCurrency, locale), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "ms-1.5 text-xs font-medium text-muted-foreground",
										children: [
											"/",
											" ",
											saleMode === "retail" ? t("perPiece") : `${t("perSeriesLabel")} (${product.pieces_per_series} ${t("piecesCount")})`
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 241,
										columnNumber: 15
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 239,
									columnNumber: 13
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-xs font-semibold text-gold",
									children: outOfStock ? t("statusOutOfStock") : t("landingAvailableFast")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 246,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 238,
								columnNumber: 11
							}, this),
							product.fabric && /* @__PURE__ */ (void 0)("p", {
								className: "mt-2 text-xs text-muted-foreground",
								children: [
									localizeFabric(product.fabric, locale),
									" ·",
									" ",
									localizeSeriesSizes(product.series_sizes, locale)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 250,
								columnNumber: 30
							}, this),
							translated.description && /* @__PURE__ */ (void 0)("p", {
								"data-testid": "landing-product-description",
								className: "mt-3 whitespace-pre-line rounded-2xl border border-gold/25 bg-champagne/10 px-3.5 py-3 text-xs leading-6 text-foreground/90",
								children: translated.description
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 254,
								columnNumber: 38
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 230,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-gold/25 bg-champagne/15 p-3.5 text-xs",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center gap-2 font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Truck, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 261,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("landingFastDelivery") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 262,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 260,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center gap-2 font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 265,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("landingCodBadge") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 266,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 264,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 259,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						type: "button",
						variant: "outline",
						onClick: () => setChatOpen(true),
						className: "mt-3 h-11 w-full rounded-full border-gold bg-ink text-xs font-bold text-champagne hover:bg-ink/90",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-4 text-gold" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 271,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("contactSeller") }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 272,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 270,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OutfitPairingPanel, {
						productCode: product.code,
						className: "mt-4"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 275,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SellerChatDialog, {
						open: chatOpen,
						onOpenChange: setChatOpen,
						shopId: productShop?.id ?? "dar-hadjer-dz",
						shopName: productShop ? localizeShop(productShop, locale).name : t("mallBrandName"),
						product: {
							code: product.code,
							name: translated.name,
							image: product.images[0] ?? "",
							unitPrice: product.unit_price
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 277,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
						id: "landing-order-form",
						onSubmit: handleSubmit,
						className: "mt-6 space-y-4 rounded-3xl border border-gold/45 bg-card p-5 shadow-md",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "text-lg font-extrabold",
								children: t("landingOrderNowTitle")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 285,
								columnNumber: 11
							}, this),
							supportsRetail(product) && supportsWholesale(product) && /* @__PURE__ */ (void 0)("div", {
								className: "grid grid-cols-2 gap-2",
								children: ["retail", "wholesale"].map((mode) => /* @__PURE__ */ (void 0)("button", {
									type: "button",
									onClick: () => setSaleMode(mode),
									className: cn("h-10 rounded-xl border text-xs font-bold transition-colors", saleMode === mode ? "border-gold bg-ink text-champagne" : "border-border bg-background text-foreground"),
									children: mode === "retail" ? t("buyRetail") : t("buyWholesale")
								}, mode, false, {
									fileName: _jsxFileName,
									lineNumber: 288,
									columnNumber: 63
								}, this))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 287,
								columnNumber: 69
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									htmlFor: "lp-name",
									children: t("fullName")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 294,
									columnNumber: 13
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									id: "lp-name",
									required: true,
									minLength: 2,
									value: shopName,
									onChange: (e) => setShopName(e.target.value),
									placeholder: t("customerNamePlaceholder"),
									className: "h-11"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 295,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 293,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "lp-phone",
										children: t("phoneNumber")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 299,
										columnNumber: 13
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "lp-phone",
										type: "tel",
										required: true,
										dir: "ltr",
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: marketCountry === "DZ" ? "0555 12 34 56" : "+216 / +33 / +90 ...",
										className: "h-11 text-start tabular-nums"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 300,
										columnNumber: 13
									}, this),
									phoneCheck && !phoneCheck.valid && /* @__PURE__ */ (void 0)("p", {
										className: "text-[11px] text-destructive",
										children: phoneCheck.message
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 301,
										columnNumber: 49
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 298,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "lp-wilaya",
										children: marketCountry === "DZ" ? t("wilaya") : marketCountry === "TN" ? t("governorate") : t("city")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 306,
										columnNumber: 15
									}, this), marketCountry === "DZ" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
										id: "lp-wilaya",
										value: wilaya,
										onChange: (e) => {
											setWilaya(e.target.value);
											setCommune("");
										},
										className: "h-11 w-full rounded-md border border-input bg-background px-3 text-xs",
										children: ALGERIA_69_WILAYAS.map((w) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
											value: w,
											children: w
										}, w, false, {
											fileName: _jsxFileName,
											lineNumber: 313,
											columnNumber: 48
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 309,
										columnNumber: 41
									}, this) : marketCountry === "TN" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
										id: "lp-wilaya",
										value: wilaya,
										onChange: (e) => setWilaya(e.target.value),
										className: "h-11 w-full rounded-md border border-input bg-background px-3 text-xs",
										children: TUNISIA_24_GOVERNORATES.map((g) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
											value: g,
											children: g
										}, g, false, {
											fileName: _jsxFileName,
											lineNumber: 317,
											columnNumber: 53
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 316,
										columnNumber: 54
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "lp-wilaya",
										required: true,
										value: wilaya,
										onChange: (e) => setWilaya(e.target.value),
										className: "h-11"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 320,
										columnNumber: 29
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 305,
									columnNumber: 13
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "lp-commune",
										children: marketCountry === "DZ" ? t("commune") : t("districtOrAddress")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 324,
										columnNumber: 15
									}, this), marketCountry === "DZ" && communes.length > 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
										id: "lp-commune",
										value: commune,
										onChange: (e) => setCommune(e.target.value),
										className: "h-11 w-full rounded-md border border-input bg-background px-3 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
											value: "",
											children: t("chooseCommune")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 328,
											columnNumber: 19
										}, this), communes.map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
											value: c,
											children: c
										}, c, false, {
											fileName: _jsxFileName,
											lineNumber: 329,
											columnNumber: 38
										}, this))]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 327,
										columnNumber: 64
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "lp-commune",
										value: commune,
										onChange: (e) => setCommune(e.target.value),
										className: "h-11"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 332,
										columnNumber: 29
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 323,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 304,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center justify-between rounded-2xl bg-muted/50 px-4 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-xs font-bold",
									children: t("quantityLabel")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 337,
									columnNumber: 13
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex items-center gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
											type: "button",
											onClick: () => setQuantity((q) => Math.max(1, q - 1)),
											className: "grid size-8 place-items-center rounded-full border bg-background font-bold",
											children: "−"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 339,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "min-w-6 text-center text-sm font-extrabold tabular-nums",
											children: quantity
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 342,
											columnNumber: 15
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
											type: "button",
											onClick: () => setQuantity((q) => Math.min(99, q + 1)),
											className: "grid size-8 place-items-center rounded-full border bg-background font-bold",
											children: "+"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 345,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 338,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 336,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center justify-between border-t pt-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-sm font-bold",
									children: t("estimatedSubtotal")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 352,
									columnNumber: 13
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "text-xl font-extrabold tabular-nums",
									children: formatMarketPrice(estTotal, marketCurrency, locale)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 353,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 351,
								columnNumber: 11
							}, this),
							mutation.isError && /* @__PURE__ */ (void 0)("p", {
								role: "alert",
								className: "rounded-xl bg-destructive/10 p-3 text-xs text-destructive",
								children: mutation.error instanceof Error ? mutation.error.message : t("landingOrderNowTitle")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 358,
								columnNumber: 32
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "submit",
								size: "lg",
								disabled: outOfStock || mutation.isPending || Boolean(phoneCheck && !phoneCheck.valid),
								className: "h-12 w-full rounded-full border border-gold/60 bg-ink text-sm font-extrabold text-champagne hover:bg-ink/90",
								children: mutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 364,
										columnNumber: 17
									}, this),
									" ",
									t("landingConfirmingBtn")
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 363,
									columnNumber: 35
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, { className: "size-4 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 367,
										columnNumber: 17
									}, this),
									" ",
									t("landingConfirmOrderBtn")
								] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 366,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 362,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 284,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 214,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 border-t border-gold/40 bg-ink/95 px-4 py-2.5 backdrop-blur sm:hidden",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto flex max-w-md items-center justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "text-champagne",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-[10px] opacity-80",
							children: t("totalLabel")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 376,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-base font-extrabold text-gold tabular-nums",
							children: formatMarketPrice(estTotal, marketCurrency, locale)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 377,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 375,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						type: "button",
						disabled: outOfStock,
						onClick: scrollToForm,
						className: "h-10 flex-1 rounded-full bg-gold text-sm font-extrabold text-ink hover:bg-champagne",
						children: t("landingOrderNowMobileBtn")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 381,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 374,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 373,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 212,
		columnNumber: 10
	}, this);
}
//#endregion
export { ProductLandingPage as component };
