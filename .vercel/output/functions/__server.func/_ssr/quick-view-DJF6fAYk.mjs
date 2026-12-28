import { o as __toESM } from "../_runtime.mjs";
import { S as getAlgerianDeliveryType, T as getProductShop, r as ALGERIAN_DELIVERY_OPTIONS } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { s as useMarket } from "./market-provider-CDeYiS1F.mjs";
import { a as defaultCartMode, l as getLineUnitPrice, o as formatMarketPrice, s as formatPrice } from "./pricing-TrW4S6XA.mjs";
import { A as localizeFabric, D as localizeColor, N as localizePavilion, S as getRouteDisplayLabel, T as localizeAlgerianDelivery, U as localizeStatus, V as localizeShop, _ as getCustomsNoticeText, b as getInternationalPaymentNotice, g as getCountryInfo, h as getAvailableCountriesForPavilions, k as localizeCountryName, m as formatShippingAmount, p as evaluateOrderShipping, w as isInternationalPavilion, z as localizeSeriesSizes } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { i as useShippingConfig } from "./shipping-config-provider-Duwiwf2P.mjs";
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
import { a as DialogTitle, n as DialogContent, r as DialogDescription, t as Dialog } from "./input-De4MNM-t.mjs";
import { t as VerifiedMerchantBadge } from "./verified-merchant-badge-DGPLfCbL.mjs";
import { n as ensurePixelsInitialized } from "./analytics-pixels-Bo0t4GFb.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useTranslatedProduct, t as OutfitPairingPanel } from "./outfit-pairing-panel-CW2_Ajr_.mjs";
import { SellerChatDialog } from "./seller-chat-dialog-ifmjfKRk.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./popover-CliGhJek.mjs";
import { n as useStore } from "./store-provider-DlXEnvPR.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DwPUtp9A.mjs";
import { t as ProductGallery } from "./product-gallery-CPIAlXQd.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quick-view-DJF6fAYk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/quick-view.tsx";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		open: true,
		onOpenChange: (open) => !open && onClose(),
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
			className: "flex max-h-[92svh] w-[95vw] max-w-md mx-auto flex-col gap-0 overflow-hidden rounded-3xl p-0 md:max-w-4xl",
			dir,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
					className: "sr-only",
					children: [
						t("productDetailsPrefix"),
						" ",
						translated.name
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 313,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
					className: "sr-only",
					children: t("quickViewIntro")
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 316,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex min-h-0 flex-1 flex-col overflow-y-auto md:grid md:grid-cols-[0.92fr_1.08fr] md:overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "relative shrink-0 bg-muted md:overflow-y-auto",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "absolute right-3 top-3 z-20 flex flex-col gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "button",
								variant: "ghost",
								size: "icon",
								"aria-label": favorite ? t("favRemoveAria") : t("favAddAria"),
								onClick: () => toggleFavorite(product),
								className: "size-9 rounded-full border border-gold/45 bg-background/90 text-foreground shadow-md backdrop-blur-sm hover:bg-background",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: cn("size-4.5", favorite && "fill-rose text-rose") }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 329,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 321,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
								open: shareOpen,
								onOpenChange: setShareOpen,
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Share2, { className: "size-4 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 346,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 334,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 333,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
									align: "end",
									sideOffset: 8,
									dir,
									className: "w-60 rounded-2xl border border-gold/55 bg-ink p-3 text-champagne shadow-2xl",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mb-2 text-xs font-bold text-gold",
											children: copy.shareTitle
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 355,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mb-3 rounded-xl bg-white/5 px-2.5 py-2 text-[11px] leading-5 text-champagne/85",
											children: copy.shareText
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 356,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex flex-col gap-1.5",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
													href: whatsappShareHref,
													target: "_blank",
													rel: "noopener noreferrer",
													"data-testid": "share-whatsapp-link",
													onClick: () => setShareOpen(false),
													className: "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-champagne transition-colors hover:bg-white/10 hover:text-gold",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-4 text-emerald-400" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 368,
														columnNumber: 23
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copy.whatsapp }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 369,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 360,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
													href: messengerShareHref,
													target: "_blank",
													rel: "noopener noreferrer",
													"data-testid": "share-messenger-link",
													onClick: () => setShareOpen(false),
													className: "flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-champagne transition-colors hover:bg-white/10 hover:text-gold",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Send, { className: "size-4 text-sky-400" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 379,
														columnNumber: 23
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copy.messenger }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 380,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 371,
													columnNumber: 21
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
													type: "button",
													"data-testid": "share-copy-link",
													onClick: () => void handleCopyLink(),
													className: "flex items-center gap-2.5 rounded-xl bg-gold px-3 py-2 text-xs font-bold text-ink transition-opacity hover:opacity-90",
													children: [copied ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "size-4" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 388,
														columnNumber: 33
													}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Copy, { className: "size-4" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 388,
														columnNumber: 64
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copied ? copy.copied : copy.copyLink }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 389,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 382,
													columnNumber: 21
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 359,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 349,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 332,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 320,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductGallery, {
							images: product.images,
							name: translated.name,
							detailed: true
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 395,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 319,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex min-h-0 flex-col md:overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex-1 p-5 pb-4 sm:p-6 sm:pb-4 md:overflow-y-auto",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex items-center justify-between gap-3 md:pe-8",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: cn("rounded-full px-2.5 py-1 text-[10px] font-medium", unavailable ? "bg-ink text-champagne" : "bg-secondary"),
												children: unavailable ? t("outOfStock") : localizeStatus(product.status, locale)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 402,
												columnNumber: 19
											}, this),
											!unavailable && /* @__PURE__ */ (void 0)("span", {
												className: "rounded-full border border-gold/35 bg-champagne/25 px-2.5 py-1 text-[10px] font-semibold tabular-nums",
												children: [
													t("availableStockPrefix"),
													" ",
													stockQty,
													" ",
													t("pieceUnit")
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 411,
												columnNumber: 21
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "rounded-full border border-border px-2.5 py-1 text-[10px] font-medium",
												children: [
													pavilionInfo.flag,
													" ",
													pavilionInfo.label
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 415,
												columnNumber: 19
											}, this),
											productShop && /* @__PURE__ */ (void 0)("span", {
												className: "inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-muted/60 px-2.5 py-0.5 text-[10px] font-semibold text-foreground",
												children: [/* @__PURE__ */ (void 0)("span", { children: localizeShop(productShop, locale).name }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 420,
													columnNumber: 23
												}, this), (productShop.isVerified || productShop.isLifetimeLicense || productShop.planId === "lifetime") && /* @__PURE__ */ (void 0)(VerifiedMerchantBadge, {
													compact: true,
													className: "px-1.5 py-0 text-[9px]"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 424,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 419,
												columnNumber: 21
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 401,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										dir: "ltr",
										className: "font-mono text-xs font-semibold tracking-wider text-muted-foreground whitespace-nowrap shrink-0",
										children: product.code
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 429,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 400,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
									className: "mt-3 text-xl font-semibold leading-snug sm:text-2xl",
									children: translated.name
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 437,
									columnNumber: 15
								}, this),
								translated.description ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									"data-testid": "quickview-product-description",
									className: "mt-2 whitespace-pre-line text-xs leading-6 text-foreground/85",
									children: translated.description
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 441,
									columnNumber: 17
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-1.5 text-xs leading-5 text-muted-foreground",
									children: t("quickViewIntro")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 448,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4 grid grid-cols-2 gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "rounded-xl bg-muted/70 p-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-[10px] text-muted-foreground",
											children: t("fabricTypeLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 455,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-0.5 text-xs font-semibold",
											children: localizeFabric(product.fabric, locale)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 456,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 454,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "rounded-xl bg-muted/70 p-2.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-[10px] text-muted-foreground",
											children: t("seriesPiecesLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 461,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-0.5 text-xs font-semibold",
											children: [
												product.pieces_per_series,
												" ",
												t("piecesCountSuffix")
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 462,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 460,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 453,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-xs font-semibold",
										children: t("availableColorsLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 469,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-2 flex flex-wrap gap-2.5",
										children: product.colors.map((color, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "flex items-center gap-1.5 text-[10px] text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "size-5 rounded-full border-2 border-white shadow-sm ring-1 ring-border",
												style: { backgroundColor: product.color_values[index] ?? "#d4c5aa" },
												"aria-hidden": true
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 476,
												columnNumber: 23
											}, this), localizeColor(color, locale)]
										}, color, true, {
											fileName: _jsxFileName,
											lineNumber: 472,
											columnNumber: 21
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 470,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 468,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-xs font-semibold",
										children: t("seriesSizesLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 488,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-1.5 flex items-start gap-2 rounded-xl border border-gold/25 bg-champagne/20 p-2.5 text-[11px] leading-5 text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Layers, { className: "mt-0.5 size-4 shrink-0 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 490,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: localizeSeriesSizes(product.series_sizes, locale) }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 491,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 489,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 487,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-3 grid grid-cols-3 gap-2 rounded-xl border border-gold/30 bg-ink px-3 py-2 text-center text-[10px] text-champagne",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-champagne/65",
											children: t("originCountryLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 497,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-0.5 font-bold text-gold",
											children: [
												originInfo.flag,
												" ",
												localizeCountryName(meta.originCountry, locale, originInfo.name)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 498,
											columnNumber: 19
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 496,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "border-x border-gold/20",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "flex items-center justify-center gap-1 text-champagne/65",
												children: [
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Scale, { className: "size-3 text-gold" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 505,
														columnNumber: 21
													}, this),
													" ",
													t("weightPerPieceLabel")
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 504,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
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
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 507,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 503,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-champagne/65",
											children: t("shippingAvailableToLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 512,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "mt-0.5 truncate font-bold",
											children: meta.allowedDestinations.map((c) => getCountryInfo(c).flag).join(" ")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 513,
											columnNumber: 19
										}, this)] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 511,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 495,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-3.5 overflow-hidden rounded-2xl border border-gold/40 bg-champagne/15",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
										type: "button",
										"data-testid": "delivery-accordion-trigger",
										"aria-expanded": deliveryOpen,
										onClick: () => setDeliveryOpen((open) => !open),
										className: "flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-start transition-colors hover:bg-champagne/30",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "flex min-w-0 items-center gap-2 text-xs font-bold text-ink",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Truck, {
												className: "size-4 shrink-0 text-gold",
												"aria-hidden": "true"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 529,
												columnNumber: 21
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "break-words leading-snug",
												children: deliverySummaryText
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 530,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 528,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "flex shrink-0 items-center gap-1 text-[10px] font-semibold text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "hidden sm:inline",
												children: copy.deliveryTapHint
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 533,
												columnNumber: 21
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronDown, {
												className: cn("size-4 text-gold transition-transform duration-200", deliveryOpen && "rotate-180"),
												"aria-hidden": "true"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 534,
												columnNumber: 21
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 532,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 521,
										columnNumber: 17
									}, this), deliveryOpen && /* @__PURE__ */ (void 0)("div", {
										"data-testid": "delivery-accordion-panel",
										className: "space-y-3 border-t border-gold/25 bg-background/80 p-3.5",
										children: [
											/* @__PURE__ */ (void 0)("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ (void 0)("div", {
													className: "flex items-center gap-1.5 text-xs font-semibold text-ink",
													children: [/* @__PURE__ */ (void 0)(Earth, { className: "size-3.5 text-gold" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 551,
														columnNumber: 25
													}, this), /* @__PURE__ */ (void 0)("span", { children: t("destinationCountryLabel") }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 552,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 550,
													columnNumber: 23
												}, this), /* @__PURE__ */ (void 0)(Select, {
													value: destinationCountry || (isAlgerian ? "DZ" : ""),
													onValueChange: setDestinationCountry,
													children: [/* @__PURE__ */ (void 0)(SelectTrigger, {
														"aria-label": t("destinationCountryLabel"),
														className: "h-9 w-full bg-background text-xs",
														children: /* @__PURE__ */ (void 0)(SelectValue, { placeholder: t("selectDestinationPlaceholder") }, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 562,
															columnNumber: 27
														}, this)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 558,
														columnNumber: 25
													}, this), /* @__PURE__ */ (void 0)(SelectContent, { children: availableCountries.map((country) => /* @__PURE__ */ (void 0)(SelectItem, {
														value: country.code,
														children: [
															country.flag,
															" ",
															localizeCountryName(country.code, locale, country.name)
														]
													}, country.code, true, {
														fileName: _jsxFileName,
														lineNumber: 566,
														columnNumber: 29
													}, this)) }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 564,
														columnNumber: 25
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 554,
													columnNumber: 23
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 549,
												columnNumber: 21
											}, this),
											isAlgerian && destinationCountry === "DZ" && travelerAllowed ? /* @__PURE__ */ (void 0)("div", {
												className: "space-y-2",
												children: [/* @__PURE__ */ (void 0)("p", {
													className: "flex items-center gap-1.5 text-xs font-bold text-ink",
													children: [/* @__PURE__ */ (void 0)(Truck, { className: "size-3.5 text-gold" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 578,
														columnNumber: 27
													}, this), t("algeriaDeliveryMethodLabel")]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 577,
													columnNumber: 25
												}, this), /* @__PURE__ */ (void 0)("div", {
													className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
													children: ["shared", "standard"].map((optionKey) => {
														const option = ALGERIAN_DELIVERY_OPTIONS[optionKey];
														const localizedOption = localizeAlgerianDelivery(optionKey, locale);
														const active = dzDeliveryType === optionKey;
														const Icon = optionKey === "shared" ? Users : Truck;
														return /* @__PURE__ */ (void 0)("button", {
															type: "button",
															"data-testid": `dz-delivery-${optionKey}`,
															"aria-pressed": active,
															onClick: () => setDzDeliveryType(optionKey),
															className: cn("rounded-xl border p-2.5 text-start transition-all", active ? "border-gold bg-ink text-ink-foreground shadow-sm" : "border-border bg-card text-foreground hover:border-gold/60"),
															children: [/* @__PURE__ */ (void 0)("div", {
																className: "flex items-center justify-between gap-2",
																children: [/* @__PURE__ */ (void 0)("span", {
																	className: "inline-flex items-center gap-1.5 text-xs font-bold",
																	children: [/* @__PURE__ */ (void 0)(Icon, { className: "size-3.5 text-gold" }, void 0, false, {
																		fileName: _jsxFileName,
																		lineNumber: 603,
																		columnNumber: 37
																	}, this), localizedOption.shortLabel]
																}, void 0, true, {
																	fileName: _jsxFileName,
																	lineNumber: 602,
																	columnNumber: 35
																}, this), /* @__PURE__ */ (void 0)("span", {
																	className: cn("text-xs font-bold tabular-nums", active ? "text-gold" : "text-ink"),
																	children: formatPrice(option.priceDzd)
																}, void 0, false, {
																	fileName: _jsxFileName,
																	lineNumber: 606,
																	columnNumber: 35
																}, this)]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 601,
																columnNumber: 33
															}, this), /* @__PURE__ */ (void 0)("p", {
																className: cn("mt-1 text-[10px] leading-4", active ? "text-ink-foreground/85" : "text-muted-foreground"),
																children: [
																	localizedOption.description,
																	" · ",
																	localizedOption.duration
																]
															}, void 0, true, {
																fileName: _jsxFileName,
																lineNumber: 615,
																columnNumber: 33
															}, this)]
														}, optionKey, true, {
															fileName: _jsxFileName,
															lineNumber: 588,
															columnNumber: 31
														}, this);
													})
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 581,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 576,
												columnNumber: 23
											}, this) : routeAvailable && evaluation ? /* @__PURE__ */ (void 0)("div", {
												className: "space-y-1 rounded-xl border border-success/30 bg-success/10 p-2.5 text-[11px]",
												children: [/* @__PURE__ */ (void 0)("div", {
													className: "flex items-center justify-between gap-2 font-semibold text-success",
													children: [/* @__PURE__ */ (void 0)("span", {
														className: "flex items-center gap-1.5",
														children: [
															/* @__PURE__ */ (void 0)(Truck, { className: "size-3.5" }, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 632,
																columnNumber: 29
															}, this),
															" ",
															routeLabel
														]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 631,
														columnNumber: 27
													}, this), /* @__PURE__ */ (void 0)("span", { children: formatShippingAmount(evaluation.totalShippingCost, evaluation.currency) }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 634,
														columnNumber: 27
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 630,
													columnNumber: 25
												}, this), /* @__PURE__ */ (void 0)("p", {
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
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 641,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 629,
												columnNumber: 23
											}, this) : isIntl && !destinationCountry ? /* @__PURE__ */ (void 0)("p", {
												className: "text-[11px] text-muted-foreground",
												children: [
													t("chooseCountryForShippingCalc"),
													" (",
													totalWeightKg,
													" ",
													t("kgUnit"),
													")"
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 648,
												columnNumber: 23
											}, this) : destinationCountry && !routeAvailable ? /* @__PURE__ */ (void 0)("div", {
												className: "flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-2.5 text-[11px] font-semibold text-destructive",
												children: [/* @__PURE__ */ (void 0)(CircleX, { className: "size-4 shrink-0" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 653,
													columnNumber: 25
												}, this), /* @__PURE__ */ (void 0)("span", { children: t("shippingUnavailableNow") }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 654,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 652,
												columnNumber: 23
											}, this) : null,
											evaluation?.hasCrossBorder && /* @__PURE__ */ (void 0)("div", {
												className: "flex items-start gap-2 rounded-xl border border-gold/45 bg-ink p-2.5 text-[10px] leading-4 text-champagne",
												children: [/* @__PURE__ */ (void 0)(CreditCard, { className: "mt-0.5 size-3.5 shrink-0 text-gold" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 660,
													columnNumber: 25
												}, this), /* @__PURE__ */ (void 0)("span", { children: getInternationalPaymentNotice(locale) }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 661,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 659,
												columnNumber: 23
											}, this),
											showCustomsNotice && evaluation && /* @__PURE__ */ (void 0)("div", {
												className: "flex items-start gap-2 rounded-xl border border-gold/40 bg-champagne/25 p-2.5 text-[10px] leading-4 text-foreground",
												children: [evaluation.customsIncluded ? /* @__PURE__ */ (void 0)(ShieldCheck, { className: "mt-0.5 size-3.5 shrink-0 text-gold" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 667,
													columnNumber: 27
												}, this) : /* @__PURE__ */ (void 0)(TriangleAlert, { className: "mt-0.5 size-3.5 shrink-0 text-gold" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 669,
													columnNumber: 27
												}, this), /* @__PURE__ */ (void 0)("span", { children: getCustomsNoticeText(evaluation.customsIncluded, locale) }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 671,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 665,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 545,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 520,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OutfitPairingPanel, {
									productCode: product.code,
									className: "mt-3.5"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 678,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 399,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"data-testid": "quickview-sticky-bar",
							className: "sticky bottom-0 z-10 shrink-0 border-t border-gold/35 bg-background/95 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-6 sm:py-3.5",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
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
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 688,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-xl font-extrabold leading-tight tabular-nums text-ink sm:text-2xl",
										children: formatMarketPrice(totalAmount, marketCurrency, locale)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 692,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 687,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex shrink-0 items-center gap-2 rounded-full border border-gold/35 bg-muted/70 p-1",
									dir: "ltr",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
											type: "button",
											size: "icon-sm",
											variant: "outline",
											className: "size-8 rounded-full bg-background",
											"aria-label": "-",
											disabled: quantity <= 1,
											onClick: () => setQuantity((value) => Math.max(1, value - 1)),
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Minus, { className: "size-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 710,
												columnNumber: 21
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 701,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "w-6 text-center text-sm font-bold tabular-nums",
											children: quantity
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 712,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
											type: "button",
											size: "icon-sm",
											variant: "outline",
											className: "size-8 rounded-full bg-background",
											"aria-label": "+",
											disabled: quantity >= 99,
											onClick: () => setQuantity((value) => Math.min(99, value + 1)),
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, { className: "size-3.5" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 722,
												columnNumber: 21
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 713,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 697,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 686,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-2.5 flex flex-wrap items-stretch gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
									children: unavailable ? t("outOfStock") : isIntl && !destinationCountry ? t("chooseCountryFirst") : isIntl && destinationCountry && !routeAvailable ? t("shippingUnavailableNow") : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 771,
											columnNumber: 23
										}, this),
										" ",
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "whitespace-normal break-words",
											children: t("addToOrderCart")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 772,
											columnNumber: 23
										}, this)
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 770,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 728,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									type: "button",
									size: "lg",
									variant: "outline",
									"data-testid": "quickview-chat-seller-btn",
									onClick: () => setChatOpen(true),
									className: "min-h-11 h-auto shrink-0 rounded-full border-gold/60 bg-champagne/25 px-3.5 py-2 text-xs font-bold leading-snug whitespace-normal break-words text-ink hover:bg-champagne/55",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 784,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "whitespace-normal break-words",
										children: t("contactSeller")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 785,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 776,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 727,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 682,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 398,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 318,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 309,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SellerChatDialog, {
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
			lineNumber: 793,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 308,
		columnNumber: 5
	}, this);
}
//#endregion
export { QuickView };
