import { o as __toESM } from "../_runtime.mjs";
import { S as getAlgerianDeliveryType, T as getProductShop, r as ALGERIAN_DELIVERY_OPTIONS } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { s as useMarket } from "./market-provider--JbHaIo7.mjs";
import { a as defaultCartMode, l as getLineUnitPrice, o as formatMarketPrice, s as formatPrice } from "./pricing-TrW4S6XA.mjs";
import { A as localizeFabric, D as localizeColor, N as localizePavilion, S as getRouteDisplayLabel, T as localizeAlgerianDelivery, U as localizeStatus, V as localizeShop, _ as getCustomsNoticeText, b as getInternationalPaymentNotice, g as getCountryInfo, h as getAvailableCountriesForPavilions, k as localizeCountryName, m as formatShippingAmount, p as evaluateOrderShipping, w as isInternationalPavilion, z as localizeSeriesSizes } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-DjIwipUS.mjs";
import { i as useShippingConfig } from "./shipping-config-provider-B4gCsfEw.mjs";
import { r as trackStoreEvent } from "./analytics-CQGYytbt.mjs";
import { t as Check } from "../_libs/lucide-react11.mjs";
import { t as ChevronDown } from "../_libs/lucide-react12.mjs";
import { t as CircleX } from "../_libs/lucide-react16.mjs";
import { n as Layers, r as Copy, t as Share2 } from "../_libs/lucide-react18.mjs";
import { n as CreditCard, t as TriangleAlert } from "../_libs/lucide-react19.mjs";
import { t as Earth } from "../_libs/lucide-react22.mjs";
import { t as Heart } from "../_libs/lucide-react25.mjs";
import { t as MessageCircle } from "../_libs/lucide-react34.mjs";
import { t as Minus } from "../_libs/lucide-react35.mjs";
import { t as Plus } from "../_libs/lucide-react39.mjs";
import { t as Scale } from "../_libs/lucide-react40.mjs";
import { t as Send } from "../_libs/lucide-react41.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as ShoppingBag } from "../_libs/lucide-react43.mjs";
import { t as Truck } from "../_libs/lucide-react47.mjs";
import { t as Users } from "../_libs/lucide-react49.mjs";
import { a as DialogTitle, n as DialogContent, r as DialogDescription, t as Dialog } from "./input-DopGhoK-.mjs";
import { t as VerifiedMerchantBadge } from "./verified-merchant-badge-DU7cWrHC.mjs";
import { n as ensurePixelsInitialized } from "./analytics-pixels-vMy0kxOT.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useTranslatedProduct, t as OutfitPairingPanel } from "./outfit-pairing-panel-CSGbnyWR.mjs";
import { SellerChatDialog } from "./seller-chat-dialog-DAQcN8vU.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./popover-BLyVF7pc.mjs";
import { n as useStore } from "./store-provider-JCkQP_wv.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CEonethB.mjs";
import { t as ProductGallery } from "./product-gallery-vub74lFs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quick-view-keDoLNXe.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var QUICK_VIEW_COPY = {
	ar: {
		shareAria: "مشاركة رابط المنتج",
		shareTitle: "مشاركة الموديل",
		shareText: "شاهد هذا الموديل في هاجر مول العالمي",
		whatsapp: "واتساب",
		messenger: "فيسبوك / ماسنجر",
		copyLink: "نسخ الرابط",
		copied: "تم النسخ!",
		copiedToast: "تم نسخ رابط المنتج بنجاح",
		copyFailedToast: "تعذر نسخ الرابط، يرجى نسخه يدوياً",
		deliveryToPrefix: "التوصيل إلى",
		deliverySummaryChoose: "اختر بلد التوصيل لعرض السعر والمدة",
		deliveryTapHint: "اضغط للتغيير"
	},
	fr: {
		shareAria: "Partager le lien du produit",
		shareTitle: "Partager ce modèle",
		shareText: "Découvrez ce modèle sur Hadjer Global Mall",
		whatsapp: "WhatsApp",
		messenger: "Facebook / Messenger",
		copyLink: "Copier le lien",
		copied: "Copié !",
		copiedToast: "Lien du produit copié",
		copyFailedToast: "Impossible de copier le lien",
		deliveryToPrefix: "Livraison vers",
		deliverySummaryChoose: "Choisir le pays de livraison",
		deliveryTapHint: "Modifier"
	},
	en: {
		shareAria: "Share product link",
		shareTitle: "Share this model",
		shareText: "Check out this model on Hadjer Global Mall",
		whatsapp: "WhatsApp",
		messenger: "Facebook / Messenger",
		copyLink: "Copy link",
		copied: "Copied!",
		copiedToast: "Product link copied",
		copyFailedToast: "Could not copy link",
		deliveryToPrefix: "Delivery to",
		deliverySummaryChoose: "Choose delivery country for pricing",
		deliveryTapHint: "Change"
	},
	tr: {
		shareAria: "Ürün bağlantısını paylaş",
		shareTitle: "Bu modeli paylaş",
		shareText: "Hadjer Global Mall'da bu modeli inceleyin",
		whatsapp: "WhatsApp",
		messenger: "Facebook / Messenger",
		copyLink: "Bağlantıyı kopyala",
		copied: "Kopyalandı!",
		copiedToast: "Ürün bağlantısı kopyalandı",
		copyFailedToast: "Bağlantı kopyalanamadı",
		deliveryToPrefix: "Teslimat:",
		deliverySummaryChoose: "Fiyat ve süre için teslimat ülkesini seçin",
		deliveryTapHint: "Değiştir"
	},
	zh: {
		shareAria: "分享商品链接",
		shareTitle: "分享此款式",
		shareText: "快来看看 Hadjer Global Mall 的这款商品",
		whatsapp: "WhatsApp",
		messenger: "Facebook / Messenger",
		copyLink: "复制链接",
		copied: "已复制！",
		copiedToast: "商品链接已复制",
		copyFailedToast: "无法复制链接，请手动复制",
		deliveryToPrefix: "配送至",
		deliverySummaryChoose: "选择配送国家以查看运费与时效",
		deliveryTapHint: "更改"
	}
};
function QuickView({ product, onClose }) {
	const { locale, dir, t } = useLanguage();
	const copy = QUICK_VIEW_COPY[locale];
	const [quantity, setQuantity] = (0, import_react.useState)(1);
	const [destinationCountry, setDestinationCountry] = (0, import_react.useState)("");
	const [dzDeliveryType, setDzDeliveryType] = (0, import_react.useState)("standard");
	const [deliveryOpen, setDeliveryOpen] = (0, import_react.useState)(false);
	const [shareOpen, setShareOpen] = (0, import_react.useState)(false);
	const [chatOpen, setChatOpen] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	const { addToCart, setCartOpen, toggleFavorite, isFavorite } = useStore();
	const { routes, getProductMeta, getProductCurrencyPrice, getProductStock, getShopPixels } = useShippingConfig();
	const { marketCurrency } = useMarket();
	const productShop = product ? getProductShop(product.code) : void 0;
	const productShopId = productShop?.id;
	const shopPixels = getShopPixels(productShopId);
	const translated = useTranslatedProduct(product, locale);
	(0, import_react.useEffect)(() => {
		setQuantity(1);
		setDeliveryOpen(false);
		setShareOpen(false);
		setChatOpen(false);
		setCopied(false);
		if (!product) {
			setDestinationCountry("");
			return;
		}
		const originPavilion = getProductMeta(product).originCountry.toLowerCase();
		setDzDeliveryType(getAlgerianDeliveryType(product.code));
		setDestinationCountry(originPavilion === "dz" ? "DZ" : "");
		ensurePixelsInitialized(shopPixels);
		trackStoreEvent("ViewContent", {
			contentId: product.code,
			contentName: product.name,
			value: getProductCurrencyPrice(product, product.unit_price, marketCurrency),
			currency: marketCurrency,
			metaPixelId: shopPixels.metaPixelId,
			tiktokPixelId: shopPixels.tiktokPixelId
		});
	}, [
		product?.id,
		product?.code,
		shopPixels.metaPixelId,
		shopPixels.tiktokPixelId
	]);
	if (!product) return null;
	const stockQty = getProductStock(product.code, product.status);
	const unavailable = product.status === "out_of_stock" || stockQty <= 0;
	const meta = getProductMeta(product);
	const originPavilion = meta.originCountry.toLowerCase();
	const pavilionInfo = localizePavilion(originPavilion, locale);
	const originInfo = getCountryInfo(meta.originCountry);
	const isIntl = isInternationalPavilion(originPavilion);
	const isAlgerian = originPavilion === "dz";
	const availableCountries = getAvailableCountriesForPavilions([originPavilion], [meta.allowedDestinations]);
	const mode = defaultCartMode(product);
	const totalPieces = quantity * (mode === "retail" ? 1 : product.pieces_per_series);
	const totalWeightKg = Number((totalPieces * meta.weightKg).toFixed(2));
	const evaluation = destinationCountry ? evaluateOrderShipping([originPavilion], destinationCountry, dzDeliveryType, {
		weightByPavilion: { [originPavilion]: totalWeightKg },
		totalWeightKg,
		routes
	}) : null;
	const destinationAllowed = !destinationCountry || meta.allowedDestinations.includes(destinationCountry.toUpperCase());
	const routeAvailable = Boolean(evaluation?.available && destinationAllowed);
	const routeBlocked = isIntl && (!destinationCountry || !routeAvailable);
	const showCustomsNotice = Boolean(evaluation?.hasCrossBorder);
	const travelerAllowed = Boolean(evaluation?.travelerDeliveryAllowed);
	const routeLabel = destinationCountry && routeAvailable ? getRouteDisplayLabel(originPavilion, destinationCountry, locale) : "";
	const baseLineUnitPrice = getLineUnitPrice(product, mode);
	const currencyPiecePrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
	const currencyLineUnitPrice = mode === "retail" ? getProductCurrencyPrice(product, baseLineUnitPrice, marketCurrency) : Number((currencyPiecePrice * product.pieces_per_series).toFixed(2));
	const totalAmount = Number((quantity * currencyLineUnitPrice).toFixed(2));
	const favorite = isFavorite(product.id);
	const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/p/${encodeURIComponent(product.code)}` : `/p/${encodeURIComponent(product.code)}`;
	const shareMessage = `${copy.shareText} — ${translated.name} (${product.code})`;
	const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(`${shareMessage}\n${shareUrl}`)}`;
	const messengerShareHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareMessage)}`;
	const handleCopyLink = async () => {
		try {
			if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) await navigator.clipboard.writeText(shareUrl);
			else {
				const input = document.createElement("textarea");
				input.value = shareUrl;
				input.style.position = "fixed";
				input.style.opacity = "0";
				document.body.appendChild(input);
				input.select();
				document.execCommand("copy");
				document.body.removeChild(input);
			}
			setCopied(true);
			toast.success(copy.copiedToast);
			window.setTimeout(() => setCopied(false), 2e3);
		} catch {
			toast.error(copy.copyFailedToast);
		}
	};
	const handleShareTrigger = async () => {
		if (typeof navigator !== "undefined" && typeof navigator.share === "function") try {
			await navigator.share({
				title: translated.name,
				text: shareMessage,
				url: shareUrl
			});
			return;
		} catch (err) {
			if (err instanceof Error && err.name === "AbortError") return;
		}
		setShareOpen((prev) => !prev);
	};
	const selectedDestInfo = destinationCountry ? getCountryInfo(destinationCountry) : null;
	const selectedDestName = selectedDestInfo ? localizeCountryName(selectedDestInfo.code, locale, selectedDestInfo.name) : "";
	const activeDzOpt = localizeAlgerianDelivery(dzDeliveryType, locale);
	const compactDeliveryCost = isAlgerian && destinationCountry === "DZ" && travelerAllowed ? formatPrice(ALGERIAN_DELIVERY_OPTIONS[dzDeliveryType].priceDzd) : routeAvailable && evaluation ? formatShippingAmount(evaluation.totalShippingCost, evaluation.currency) : null;
	const compactDeliveryDuration = isAlgerian && destinationCountry === "DZ" && travelerAllowed ? activeDzOpt.duration : routeAvailable && evaluation ? evaluation.estimatedDuration : "";
	const deliverySummaryText = selectedDestInfo && compactDeliveryCost ? `${copy.deliveryToPrefix} ${selectedDestName} • ${compactDeliveryCost}${compactDeliveryDuration ? ` (${compactDeliveryDuration})` : ""}` : destinationCountry && !routeAvailable ? t("shippingUnavailableNow") : copy.deliverySummaryChoose;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "flex max-h-[92svh] w-[95vw] max-w-md mx-auto flex-col gap-0 overflow-hidden rounded-3xl p-0 md:max-w-4xl",
			dir,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "sr-only",
					children: [
						t("productDetailsPrefix"),
						" ",
						translated.name
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "sr-only",
					children: t("quickViewIntro")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-0 flex-1 flex-col overflow-y-auto md:grid md:grid-cols-[0.92fr_1.08fr] md:overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative shrink-0 bg-muted md:overflow-y-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute right-3 top-3 z-20 flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								"aria-label": favorite ? t("favRemoveAria") : t("favAddAria"),
								onClick: () => toggleFavorite(product),
								className: "size-9 rounded-full border border-gold/45 bg-background/90 text-foreground shadow-md backdrop-blur-sm hover:bg-background",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: cn("size-4.5", favorite && "fill-rose text-rose") })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
								open: shareOpen,
								onOpenChange: setShareOpen,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "ghost",
										size: "icon",
										"data-testid": "quickview-share-trigger",
										"aria-label": copy.shareAria,
										onClick: (event) => {
											event.preventDefault();
											handleShareTrigger();
										},
										className: "size-9 rounded-full border border-gold/45 bg-background/90 text-foreground shadow-md backdrop-blur-sm hover:bg-ink hover:text-champagne",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4 text-gold" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
									align: "end",
									sideOffset: 8,
									dir,
									className: "w-60 rounded-2xl border border-gold/55 bg-ink p-3 text-champagne shadow-2xl",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mb-2 text-xs font-bold text-gold",
											children: copy.shareTitle
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mb-3 rounded-xl bg-white/5 px-2.5 py-2 text-[11px] leading-5 text-champagne/85",
											children: copy.shareText
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-col gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: whatsappShareHref,
													target: "_blank",
													rel: "noopener noreferrer",
													"data-testid": "share-whatsapp-link",
													onClick: () => setShareOpen(false),
													className: "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-champagne transition-colors hover:bg-white/10 hover:text-gold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4 text-emerald-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.whatsapp })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: messengerShareHref,
													target: "_blank",
													rel: "noopener noreferrer",
													"data-testid": "share-messenger-link",
													onClick: () => setShareOpen(false),
													className: "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-champagne transition-colors hover:bg-white/10 hover:text-gold",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "size-4 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.messenger })]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													"data-testid": "share-copy-link",
													onClick: () => void handleCopyLink(),
													className: "flex items-center gap-2.5 rounded-xl bg-gold px-3 py-2 text-xs font-bold text-ink transition-opacity hover:opacity-90",
													children: [copied ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? copy.copied : copy.copyLink })]
												})
											]
										})
									]
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductGallery, {
							images: product.images,
							name: translated.name,
							detailed: true
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-h-0 flex-col md:overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1 p-5 pb-4 sm:p-6 sm:pb-4 md:overflow-y-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3 md:pe-8",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: cn("rounded-full px-2.5 py-1 text-[10px] font-medium", unavailable ? "bg-ink text-champagne" : "bg-secondary"),
												children: unavailable ? t("outOfStock") : localizeStatus(product.status, locale)
											}),
											!unavailable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "rounded-full border border-gold/35 bg-champagne/25 px-2.5 py-1 text-[10px] font-semibold tabular-nums",
												children: [
													t("availableStockPrefix"),
													" ",
													stockQty,
													" ",
													t("pieceUnit")
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "rounded-full border border-border px-2.5 py-1 text-[10px] font-medium",
												children: [
													pavilionInfo.flag,
													" ",
													pavilionInfo.label
												]
											}),
											productShop && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-muted/60 px-2.5 py-0.5 text-[10px] font-semibold text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: localizeShop(productShop, locale).name }), (productShop.isVerified || productShop.isLifetimeLicense || productShop.planId === "lifetime") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifiedMerchantBadge, {
													compact: true,
													className: "px-1.5 py-0 text-[9px]"
												})]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										dir: "ltr",
										className: "font-mono text-xs font-semibold tracking-wider text-muted-foreground whitespace-nowrap shrink-0",
										children: product.code
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 text-xl font-semibold leading-snug sm:text-2xl",
									children: translated.name
								}),
								translated.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"data-testid": "quickview-product-description",
									className: "mt-2 whitespace-pre-line text-xs leading-6 text-foreground/85",
									children: translated.description
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs leading-5 text-muted-foreground",
									children: t("quickViewIntro")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-muted/70 p-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-muted-foreground",
											children: t("fabricTypeLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 text-xs font-semibold",
											children: localizeFabric(product.fabric, locale)
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "rounded-xl bg-muted/70 p-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-[10px] text-muted-foreground",
											children: t("seriesPiecesLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-0.5 text-xs font-semibold",
											children: [
												product.pieces_per_series,
												" ",
												t("piecesCountSuffix")
											]
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold",
										children: t("availableColorsLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-2 flex flex-wrap gap-2.5",
										children: product.colors.map((color, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5 text-[10px] text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "size-5 rounded-full border-2 border-white shadow-sm ring-1 ring-border",
												style: { backgroundColor: product.color_values[index] ?? "#d4c5aa" },
												"aria-hidden": true
											}), localizeColor(color, locale)]
										}, color))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold",
										children: t("seriesSizesLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1.5 flex items-start gap-2 rounded-xl border border-gold/25 bg-champagne/20 p-2.5 text-[11px] leading-5 text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "mt-0.5 size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: localizeSeriesSizes(product.series_sizes, locale) })]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid grid-cols-3 gap-2 rounded-xl border border-gold/30 bg-ink px-3 py-2 text-center text-[10px] text-champagne",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-champagne/65",
											children: t("originCountryLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-0.5 font-bold text-gold",
											children: [
												originInfo.flag,
												" ",
												localizeCountryName(meta.originCountry, locale, originInfo.name)
											]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "border-x border-gold/20",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "flex items-center justify-center gap-1 text-champagne/65",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scale, { className: "size-3 text-gold" }),
													" ",
													t("weightPerPieceLabel")
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-0.5 font-bold",
												children: [
													meta.weightKg,
													" ",
													t("kgUnit"),
													" (",
													totalWeightKg,
													" ",
													t("kgUnit"),
													")"
												]
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-champagne/65",
											children: t("shippingAvailableToLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 truncate font-bold",
											children: meta.allowedDestinations.map((c) => getCountryInfo(c).flag).join(" ")
										})] })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3.5 overflow-hidden rounded-2xl border border-gold/40 bg-champagne/15",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"data-testid": "delivery-accordion-trigger",
										"aria-expanded": deliveryOpen,
										onClick: () => setDeliveryOpen((open) => !open),
										className: "flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-start transition-colors hover:bg-champagne/30",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex min-w-0 items-center gap-2 text-xs font-bold text-ink",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, {
												className: "size-4 shrink-0 text-gold",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "break-words leading-snug",
												children: deliverySummaryText
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex shrink-0 items-center gap-1 text-[10px] font-semibold text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline",
												children: copy.deliveryTapHint
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
												className: cn("size-4 text-gold transition-transform duration-200", deliveryOpen && "rotate-180"),
												"aria-hidden": "true"
											})]
										})]
									}), deliveryOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										"data-testid": "delivery-accordion-panel",
										className: "space-y-3 border-t border-gold/25 bg-background/80 p-3.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1.5 text-xs font-semibold text-ink",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("destinationCountryLabel") })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
													value: destinationCountry || (isAlgerian ? "DZ" : ""),
													onValueChange: setDestinationCountry,
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
														"aria-label": t("destinationCountryLabel"),
														className: "h-9 w-full bg-background text-xs",
														children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, { placeholder: t("selectDestinationPlaceholder") })
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: availableCountries.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
														value: country.code,
														children: [
															country.flag,
															" ",
															localizeCountryName(country.code, locale, country.name)
														]
													}, country.code)) })]
												})]
											}),
											isAlgerian && destinationCountry === "DZ" && travelerAllowed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "flex items-center gap-1.5 text-xs font-bold text-ink",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-3.5 text-gold" }), t("algeriaDeliveryMethodLabel")]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
													children: ["shared", "standard"].map((optionKey) => {
														const option = ALGERIAN_DELIVERY_OPTIONS[optionKey];
														const localizedOption = localizeAlgerianDelivery(optionKey, locale);
														const active = dzDeliveryType === optionKey;
														const Icon = optionKey === "shared" ? Users : Truck;
														return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															"data-testid": `dz-delivery-${optionKey}`,
															"aria-pressed": active,
															onClick: () => setDzDeliveryType(optionKey),
															className: cn("rounded-xl border p-2.5 text-start transition-all", active ? "border-gold bg-ink text-ink-foreground shadow-sm" : "border-border bg-card text-foreground hover:border-gold/60"),
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
																className: "flex items-center justify-between gap-2",
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
																	className: "inline-flex items-center gap-1.5 text-xs font-bold",
																	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-3.5 text-gold" }), localizedOption.shortLabel]
																}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
																	className: cn("text-xs font-bold tabular-nums", active ? "text-gold" : "text-ink"),
																	children: formatPrice(option.priceDzd)
																})]
															}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
																className: cn("mt-1 text-[10px] leading-4", active ? "text-ink-foreground/85" : "text-muted-foreground"),
																children: [
																	localizedOption.description,
																	" · ",
																	localizedOption.duration
																]
															})]
														}, optionKey);
													})
												})]
											}) : routeAvailable && evaluation ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "space-y-1 rounded-xl border border-success/30 bg-success/10 p-2.5 text-[11px]",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center justify-between gap-2 font-semibold text-success",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "flex items-center gap-1.5",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-3.5" }),
															" ",
															routeLabel
														]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatShippingAmount(evaluation.totalShippingCost, evaluation.currency) })]
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "text-muted-foreground",
													children: [
														evaluation.carrier ? `${evaluation.carrier} • ` : "",
														t("estimatedTimeLabel"),
														": ",
														evaluation.estimatedDuration,
														" •",
														" ",
														t("weightWord"),
														": ",
														totalWeightKg,
														" ",
														t("kgUnit")
													]
												})]
											}) : isIntl && !destinationCountry ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-muted-foreground",
												children: [
													t("chooseCountryForShippingCalc"),
													" (",
													totalWeightKg,
													" ",
													t("kgUnit"),
													")"
												]
											}) : destinationCountry && !routeAvailable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-2.5 text-[11px] font-semibold text-destructive",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("shippingUnavailableNow") })]
											}) : null,
											evaluation?.hasCrossBorder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-2 rounded-xl border border-gold/45 bg-ink p-2.5 text-[10px] leading-4 text-champagne",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CreditCard, { className: "mt-0.5 size-3.5 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getInternationalPaymentNotice(locale) })]
											}),
											showCustomsNotice && evaluation && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-start gap-2 rounded-xl border border-gold/40 bg-champagne/25 p-2.5 text-[10px] leading-4 text-foreground",
												children: [evaluation.customsIncluded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "mt-0.5 size-3.5 shrink-0 text-gold" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-3.5 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: getCustomsNoticeText(evaluation.customsIncluded, locale) })]
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OutfitPairingPanel, {
									productCode: product.code,
									className: "mt-3.5"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							"data-testid": "quickview-sticky-bar",
							className: "sticky bottom-0 z-10 shrink-0 border-t border-gold/35 bg-background/95 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-6 sm:py-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-[10px] font-medium text-muted-foreground",
										children: [
											t("productsSubtotalLabel"),
											" • ",
											totalPieces,
											" ",
											t("pieceUnit"),
											" (",
											totalWeightKg,
											" ",
											t("kgUnit"),
											")"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xl font-extrabold leading-tight tabular-nums text-ink sm:text-2xl",
										children: formatMarketPrice(totalAmount, marketCurrency, locale)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 items-center gap-2 rounded-full border border-gold/35 bg-muted/70 p-1",
									dir: "ltr",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											size: "icon-sm",
											variant: "outline",
											className: "size-8 rounded-full bg-background",
											"aria-label": "-",
											disabled: quantity <= 1,
											onClick: () => setQuantity((value) => Math.max(1, value - 1)),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3.5" })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "w-6 text-center text-sm font-bold tabular-nums",
											children: quantity
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											type: "button",
											size: "icon-sm",
											variant: "outline",
											className: "size-8 rounded-full bg-background",
											"aria-label": "+",
											disabled: quantity >= 99,
											onClick: () => setQuantity((value) => Math.min(99, value + 1)),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-3.5" })
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-2.5 flex flex-wrap items-stretch gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "button",
									size: "lg",
									disabled: unavailable || routeBlocked,
									className: "min-h-11 h-auto flex-1 rounded-full bg-ink px-4 py-2 text-center text-sm font-bold leading-snug whitespace-normal break-words text-ink-foreground shadow-sm hover:bg-ink/90",
									onClick: () => {
										if (typeof window !== "undefined") {
											if (destinationCountry) window.sessionStorage.setItem("hadjer-mall-selected-country", destinationCountry);
											if (isAlgerian && destinationCountry === "DZ" && travelerAllowed) window.sessionStorage.setItem("hadjer-mall-dz-delivery", dzDeliveryType);
										}
										addToCart(product, quantity, mode);
										ensurePixelsInitialized(shopPixels);
										trackStoreEvent("AddToCart", {
											contentId: product.code,
											contentName: product.name,
											value: totalAmount,
											currency: marketCurrency,
											quantity: totalPieces,
											metaPixelId: shopPixels.metaPixelId,
											tiktokPixelId: shopPixels.tiktokPixelId
										});
										toast.success(t("addedModelToast"), { description: `${quantity} ${mode === "retail" ? t("pieceUnit") : t("seriesWord")} • ${totalPieces} ${t("piecesCountSuffix")}` });
										onClose();
										setCartOpen(true);
									},
									children: unavailable ? t("outOfStock") : isIntl && !destinationCountry ? t("chooseCountryFirst") : isIntl && destinationCountry && !routeAvailable ? t("shippingUnavailableNow") : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-4 shrink-0 text-gold" }),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "whitespace-normal break-words",
											children: t("addToOrderCart")
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "button",
									size: "lg",
									variant: "outline",
									"data-testid": "quickview-chat-seller-btn",
									onClick: () => setChatOpen(true),
									className: "min-h-11 h-auto shrink-0 rounded-full border-gold/60 bg-champagne/25 px-3.5 py-2 text-xs font-bold leading-snug whitespace-normal break-words text-ink hover:bg-champagne/55",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "whitespace-normal break-words",
										children: t("contactSeller")
									})]
								})]
							})]
						})]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SellerChatDialog, {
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
		})]
	});
}
//#endregion
export { QuickView };
