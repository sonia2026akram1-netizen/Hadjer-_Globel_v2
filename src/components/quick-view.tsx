import {
  AlertTriangle,
  Check,
  ChevronDown,
  Copy,
  CreditCard,
  Globe2,
  Heart,
  Layers3,
  MessageCircle,
  Minus,
  Plus,
  Scale,
  Send,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Users,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { defaultCartMode, getLineUnitPrice, formatPrice, type Product } from "@/lib/catalog";
import {
  ALGERIAN_DELIVERY_OPTIONS,
  getAlgerianDeliveryType,
  getProductShop,
  isDemoProduct,
  isDemoShop,
  type AlgerianDeliveryType,
  type MallPavilionKey,
} from "@/lib/mall";
import {
  evaluateOrderShipping,
  formatShippingAmount,
  getAvailableCountriesForPavilions,
  getCountryInfo,
  getCustomsNoticeText,
  getInternationalPaymentNotice,
  getRouteDisplayLabel,
  isInternationalPavilion,
} from "@/lib/shipping";
import { trackStoreEvent } from "@/lib/analytics";
import {
  buildPinterestShareUrl,
  buildProductUrlWithUtm,
  getClientOrigin,
  toAbsolutePublicUrl,
} from "@/lib/pinterest";
import { formatMarketPrice } from "@/lib/pricing";
import {
  localizeAlgerianDelivery,
  localizeColor,
  localizeCountryName,
  localizeFabric,
  localizePavilion,
  localizeSeriesSizes,
  localizeShop,
  localizeStatus,
} from "@/lib/translations";
import { cn } from "@/lib/utils";
import { ensurePixelsInitialized } from "./analytics-pixels";
import { DemoBadge, DemoProductNotice } from "./demo-badge";
import { useLanguage } from "./language-provider";
import { useMarket } from "./market-provider";
import { useTranslatedProduct } from "@/hooks/use-product-translation";
import { OutfitPairingPanel } from "./outfit-pairing-panel";
import { ProductGallery } from "./product-gallery";
import { SellerChatDialog } from "./seller-chat-dialog";
import { useShippingConfig } from "./shipping-config-provider";
import { useStore } from "./store-provider";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const QUICK_VIEW_COPY = {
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
    deliveryTapHint: "اضغط للتغيير",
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
    deliveryTapHint: "Modifier",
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
    deliveryTapHint: "Change",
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
    deliveryTapHint: "Değiştir",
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
    deliveryTapHint: "更改",
  },
} as const;

export function QuickView({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const { locale, dir, t } = useLanguage();
  const copy = QUICK_VIEW_COPY[locale];
  const [quantity, setQuantity] = useState(1);
  const [destinationCountry, setDestinationCountry] = useState("");
  const [dzDeliveryType, setDzDeliveryType] = useState<AlgerianDeliveryType>("standard");
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { addToCart, setCartOpen, toggleFavorite, isFavorite } = useStore();
  const { routes, getProductMeta, getProductCurrencyPrice, getProductStock, getShopPixels } =
    useShippingConfig();
  const { marketCurrency } = useMarket();
  const productShop = product ? getProductShop(product.code) : undefined;
  const productShopId = productShop?.id;
  const shopPixels = getShopPixels(productShopId);
  const translated = useTranslatedProduct(product, locale);

  useEffect(() => {
    setQuantity(1);
    setDeliveryOpen(false);
    setShareOpen(false);
    setChatOpen(false);
    setCopied(false);
    if (!product) {
      setDestinationCountry("");
      return;
    }
    const meta = getProductMeta(product);
    const originPavilion = meta.originCountry.toLowerCase() as MallPavilionKey;
    setDzDeliveryType(getAlgerianDeliveryType(product.code));
    setDestinationCountry(originPavilion === "dz" ? "DZ" : "");
    ensurePixelsInitialized(shopPixels);
    trackStoreEvent("ViewContent", {
      contentId: product.code,
      contentName: product.name,
      value: getProductCurrencyPrice(product, product.unit_price, marketCurrency),
      currency: marketCurrency,
      metaPixelId: shopPixels.metaPixelId,
      tiktokPixelId: shopPixels.tiktokPixelId,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id, product?.code, shopPixels.metaPixelId, shopPixels.tiktokPixelId]);
  if (!product) return null;

  const stockQty = getProductStock(product.code, product.status);
  const unavailable = product.status === "out_of_stock" || stockQty <= 0;
  const isDemo = productShop ? isDemoShop(productShop) : isDemoProduct(product.code);
  const meta = getProductMeta(product);
  const originPavilion = meta.originCountry.toLowerCase() as MallPavilionKey;
  const pavilionInfo = localizePavilion(originPavilion, locale);
  const originInfo = getCountryInfo(meta.originCountry);
  const isIntl = isInternationalPavilion(originPavilion);
  const isAlgerian = originPavilion === "dz";
  const availableCountries = getAvailableCountriesForPavilions(
    [originPavilion],
    [meta.allowedDestinations],
  );
  const mode = defaultCartMode(product);
  const totalPieces = quantity * (mode === "retail" ? 1 : product.pieces_per_series);
  const totalWeightKg = Number((totalPieces * meta.weightKg).toFixed(2));
  const evaluation = destinationCountry
    ? evaluateOrderShipping([originPavilion], destinationCountry, dzDeliveryType, {
        weightByPavilion: { [originPavilion]: totalWeightKg },
        totalWeightKg,
        routes,
      })
    : null;
  const destinationAllowed =
    !destinationCountry ||
    meta.allowedDestinations.includes(
      destinationCountry.toUpperCase() as (typeof meta.allowedDestinations)[number],
    );
  const routeAvailable = Boolean(evaluation?.available && destinationAllowed);
  const routeBlocked = isIntl && (!destinationCountry || !routeAvailable);
  const showCustomsNotice = Boolean(evaluation?.hasCrossBorder);
  const travelerAllowed = Boolean(evaluation?.travelerDeliveryAllowed);
  const routeLabel =
    destinationCountry && routeAvailable
      ? getRouteDisplayLabel(originPavilion, destinationCountry, locale)
      : "";
  const baseLineUnitPrice = getLineUnitPrice(product, mode);
  const currencyPiecePrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
  const currencyLineUnitPrice =
    mode === "retail"
      ? getProductCurrencyPrice(product, baseLineUnitPrice, marketCurrency)
      : Number((currencyPiecePrice * product.pieces_per_series).toFixed(2));
  const totalAmount = Number((quantity * currencyLineUnitPrice).toFixed(2));
  const favorite = isFavorite(product.id);

  const shareOrigin = getClientOrigin();
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/p/${encodeURIComponent(product.code)}`
      : `/p/${encodeURIComponent(product.code)}`;
  const shareMessage = `${copy.shareText} — ${translated.name} (${product.code})`;
  const pinterestUrl = buildProductUrlWithUtm(shareOrigin, product.code, "pinterest");
  const pinterestHref = buildPinterestShareUrl({
    url: pinterestUrl,
    media: toAbsolutePublicUrl(product.images[0], shareOrigin),
    description: `${translated.name} — ${formatMarketPrice(currencyPiecePrice, marketCurrency, locale)} | ${shareMessage}`,
  });
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(`${shareMessage}\n${shareUrl}`)}`;
  const messengerShareHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(shareMessage)}`;

  const handleCopyLink = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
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
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(copy.copyFailedToast);
    }
  };

  const handleShareTrigger = async () => {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: translated.name,
          text: shareMessage,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
        // Fall back to share popover below when native share is blocked (e.g. iframe / desktop).
      }
    }
    setShareOpen((prev) => !prev);
  };

  // Compact single-line delivery summary text
  const selectedDestInfo = destinationCountry ? getCountryInfo(destinationCountry) : null;
  const selectedDestName = selectedDestInfo
    ? localizeCountryName(selectedDestInfo.code, locale, selectedDestInfo.name)
    : "";
  const activeDzOpt = localizeAlgerianDelivery(dzDeliveryType, locale);
  const compactDeliveryCost =
    isAlgerian && destinationCountry === "DZ" && travelerAllowed
      ? formatPrice(ALGERIAN_DELIVERY_OPTIONS[dzDeliveryType].priceDzd)
      : routeAvailable && evaluation
        ? formatShippingAmount(evaluation.totalShippingCost, evaluation.currency)
        : null;
  const compactDeliveryDuration =
    isAlgerian && destinationCountry === "DZ" && travelerAllowed
      ? activeDzOpt.duration
      : routeAvailable && evaluation
        ? evaluation.estimatedDuration
        : "";
  const deliverySummaryText =
    selectedDestInfo && compactDeliveryCost
      ? `${copy.deliveryToPrefix} ${selectedDestName} • ${compactDeliveryCost}${compactDeliveryDuration ? ` (${compactDeliveryDuration})` : ""}`
      : destinationCountry && !routeAvailable
        ? t("shippingUnavailableNow")
        : copy.deliverySummaryChoose;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="flex max-h-[92svh] w-[95vw] max-w-md mx-auto flex-col gap-0 overflow-hidden rounded-3xl p-0 md:max-w-4xl"
        dir={dir}
      >
        <DialogTitle className="sr-only">
          {t("productDetailsPrefix")} {translated.name}
        </DialogTitle>
        <DialogDescription className="sr-only">{t("quickViewIntro")}</DialogDescription>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:grid md:grid-cols-[0.92fr_1.08fr] md:overflow-hidden">
          <div className="relative shrink-0 bg-muted md:overflow-y-auto">
            <div className="absolute right-3 top-3 z-20 flex flex-col gap-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={favorite ? t("favRemoveAria") : t("favAddAria")}
                onClick={() => toggleFavorite(product)}
                className="size-9 rounded-full border border-gold/45 bg-background/90 text-foreground shadow-md backdrop-blur-sm hover:bg-background"
              >
                <Heart className={cn("size-4.5", favorite && "fill-rose text-rose")} />
              </Button>

              <Popover open={shareOpen} onOpenChange={setShareOpen}>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    data-testid="quickview-share-trigger"
                    aria-label={copy.shareAria}
                    onClick={(event) => {
                      event.preventDefault();
                      void handleShareTrigger();
                    }}
                    className="size-9 rounded-full border border-gold/45 bg-background/90 text-foreground shadow-md backdrop-blur-sm hover:bg-ink hover:text-champagne"
                  >
                    <Share2 className="size-4 text-gold" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  align="end"
                  sideOffset={8}
                  dir={dir}
                  className="w-60 rounded-2xl border border-gold/55 bg-ink p-3 text-champagne shadow-2xl"
                >
                  <p className="mb-2 text-xs font-bold text-gold">{copy.shareTitle}</p>
                  <p className="mb-3 rounded-xl bg-white/5 px-2.5 py-2 text-[11px] leading-5 text-champagne/85">
                    {copy.shareText}
                  </p>
                  <div className="flex flex-col gap-1.5">
                    <a
                      href={whatsappShareHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="share-whatsapp-link"
                      onClick={() => setShareOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-champagne transition-colors hover:bg-white/10 hover:text-gold"
                    >
                      <MessageCircle className="size-4 text-emerald-400" />
                      <span>{copy.whatsapp}</span>
                    </a>
                    <a
                      href={messengerShareHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="share-messenger-link"
                      onClick={() => setShareOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-champagne transition-colors hover:bg-white/10 hover:text-gold"
                    >
                      <Send className="size-4 text-sky-400" />
                      <span>{copy.messenger}</span>
                    </a>
                    <a
                      href={pinterestHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid="share-pinterest-link"
                      onClick={() => setShareOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-champagne transition-colors hover:bg-white/10 hover:text-gold"
                    >
                      <Share2 className="size-4 text-rose-400" />
                      <span>Pinterest</span>
                    </a>
                    <button
                      type="button"
                      data-testid="share-copy-link"
                      onClick={() => void handleCopyLink()}
                      className="flex items-center gap-2.5 rounded-xl bg-gold px-3 py-2 text-xs font-bold text-ink transition-opacity hover:opacity-90"
                    >
                      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                      <span>{copied ? copy.copied : copy.copyLink}</span>
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
            <ProductGallery images={product.images} name={translated.name} detailed />
          </div>

          <div className="flex min-h-0 flex-col md:overflow-hidden">
            <div className="flex-1 p-5 pb-4 sm:p-6 sm:pb-4 md:overflow-y-auto">
              <div className="flex items-center justify-between gap-3 md:pe-8">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[10px] font-medium",
                      unavailable ? "bg-ink text-champagne" : "bg-secondary",
                    )}
                  >
                    {unavailable ? t("outOfStock") : localizeStatus(product.status, locale)}
                  </span>
                  {!unavailable && (
                    <span className="rounded-full border border-gold/35 bg-champagne/25 px-2.5 py-1 text-[10px] font-semibold tabular-nums">
                      {t("availableStockPrefix")} {stockQty} {t("pieceUnit")}
                    </span>
                  )}
                  <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-medium">
                    {pavilionInfo.flag} {pavilionInfo.label}
                  </span>
                  {productShop && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-muted/60 px-2.5 py-0.5 text-[10px] font-semibold text-foreground">
                      <span>{localizeShop(productShop, locale).name}</span>
                      {(productShop.isVerified ||
                        productShop.isLifetimeLicense ||
                        productShop.planId === "lifetime") && (
                        <VerifiedMerchantBadge compact className="px-1.5 py-0 text-[9px]" />
                      )}
                    </span>
                  )}
                  {isDemo && <DemoBadge compact />}
                </div>
                <span
                  dir="ltr"
                  className="font-mono text-xs font-semibold tracking-wider text-muted-foreground whitespace-nowrap shrink-0"
                >
                  {product.code}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-semibold leading-snug sm:text-2xl">
                {translated.name}
              </h2>
              {translated.description ? (
                <p
                  data-testid="quickview-product-description"
                  className="mt-2 whitespace-pre-line text-xs leading-6 text-foreground/85"
                >
                  {translated.description}
                </p>
              ) : (
                <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
                  {t("quickViewIntro")}
                </p>
              )}

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl bg-muted/70 p-2.5">
                  <p className="text-[10px] text-muted-foreground">{t("fabricTypeLabel")}</p>
                  <p className="mt-0.5 text-xs font-semibold">
                    {localizeFabric(product.fabric, locale)}
                  </p>
                </div>
                <div className="rounded-xl bg-muted/70 p-2.5">
                  <p className="text-[10px] text-muted-foreground">{t("seriesPiecesLabel")}</p>
                  <p className="mt-0.5 text-xs font-semibold">
                    {product.pieces_per_series} {t("piecesCountSuffix")}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold">{t("availableColorsLabel")}</p>
                <div className="mt-2 flex flex-wrap gap-2.5">
                  {product.colors.map((color, index) => (
                    <div
                      key={color}
                      className="flex items-center gap-1.5 text-[10px] text-muted-foreground"
                    >
                      <span
                        className="size-5 rounded-full border-2 border-white shadow-sm ring-1 ring-border"
                        style={{ backgroundColor: product.color_values[index] ?? "#d4c5aa" }}
                        aria-hidden
                      />
                      {localizeColor(color, locale)}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold">{t("seriesSizesLabel")}</p>
                <div className="mt-1.5 flex items-start gap-2 rounded-xl border border-gold/25 bg-champagne/20 p-2.5 text-[11px] leading-5 text-muted-foreground">
                  <Layers3 className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span>{localizeSeriesSizes(product.series_sizes, locale)}</span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl border border-gold/30 bg-ink px-3 py-2 text-center text-[10px] text-champagne">
                <div>
                  <p className="text-champagne/65">{t("originCountryLabel")}</p>
                  <p className="mt-0.5 font-bold text-gold">
                    {originInfo.flag}{" "}
                    {localizeCountryName(meta.originCountry, locale, originInfo.name)}
                  </p>
                </div>
                <div className="border-x border-gold/20">
                  <p className="flex items-center justify-center gap-1 text-champagne/65">
                    <Scale className="size-3 text-gold" /> {t("weightPerPieceLabel")}
                  </p>
                  <p className="mt-0.5 font-bold">
                    {meta.weightKg} {t("kgUnit")} ({totalWeightKg} {t("kgUnit")})
                  </p>
                </div>
                <div>
                  <p className="text-champagne/65">{t("shippingAvailableToLabel")}</p>
                  <p className="mt-0.5 truncate font-bold">
                    {meta.allowedDestinations.map((c) => getCountryInfo(c).flag).join(" ")}
                  </p>
                </div>
              </div>

              {/* Compact Collapsible Delivery Bar (Accordion) */}
              <div className="mt-3.5 overflow-hidden rounded-2xl border border-gold/40 bg-champagne/15">
                <button
                  type="button"
                  data-testid="delivery-accordion-trigger"
                  aria-expanded={deliveryOpen}
                  onClick={() => setDeliveryOpen((open) => !open)}
                  className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-start transition-colors hover:bg-champagne/30"
                >
                  <span className="flex min-w-0 items-center gap-2 text-xs font-bold text-ink">
                    <Truck className="size-4 shrink-0 text-gold" aria-hidden="true" />
                    <span className="break-words leading-snug">{deliverySummaryText}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-muted-foreground">
                    <span className="hidden sm:inline">{copy.deliveryTapHint}</span>
                    <ChevronDown
                      className={cn(
                        "size-4 text-gold transition-transform duration-200",
                        deliveryOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                {deliveryOpen && (
                  <div
                    data-testid="delivery-accordion-panel"
                    className="space-y-3 border-t border-gold/25 bg-background/80 p-3.5"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                        <Globe2 className="size-3.5 text-gold" />
                        <span>{t("destinationCountryLabel")}</span>
                      </div>
                      <Select
                        value={destinationCountry || (isAlgerian ? "DZ" : "")}
                        onValueChange={setDestinationCountry}
                      >
                        <SelectTrigger
                          aria-label={t("destinationCountryLabel")}
                          className="h-9 w-full bg-background text-xs"
                        >
                          <SelectValue placeholder={t("selectDestinationPlaceholder")} />
                        </SelectTrigger>
                        <SelectContent>
                          {availableCountries.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {country.flag}{" "}
                              {localizeCountryName(country.code, locale, country.name)}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {isAlgerian && destinationCountry === "DZ" && travelerAllowed ? (
                      <div className="space-y-2">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-ink">
                          <Truck className="size-3.5 text-gold" />
                          {t("algeriaDeliveryMethodLabel")}
                        </p>
                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {(["shared", "standard"] as const).map((optionKey) => {
                            const option = ALGERIAN_DELIVERY_OPTIONS[optionKey];
                            const localizedOption = localizeAlgerianDelivery(optionKey, locale);
                            const active = dzDeliveryType === optionKey;
                            const Icon = optionKey === "shared" ? Users : Truck;
                            return (
                              <button
                                key={optionKey}
                                type="button"
                                data-testid={`dz-delivery-${optionKey}`}
                                aria-pressed={active}
                                onClick={() => setDzDeliveryType(optionKey)}
                                className={cn(
                                  "rounded-xl border p-2.5 text-start transition-all",
                                  active
                                    ? "border-gold bg-ink text-ink-foreground shadow-sm"
                                    : "border-border bg-card text-foreground hover:border-gold/60",
                                )}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                                    <Icon className="size-3.5 text-gold" />
                                    {localizedOption.shortLabel}
                                  </span>
                                  <span
                                    className={cn(
                                      "text-xs font-bold tabular-nums",
                                      active ? "text-gold" : "text-ink",
                                    )}
                                  >
                                    {formatPrice(option.priceDzd)}
                                  </span>
                                </div>
                                <p
                                  className={cn(
                                    "mt-1 text-[10px] leading-4",
                                    active ? "text-ink-foreground/85" : "text-muted-foreground",
                                  )}
                                >
                                  {localizedOption.description} · {localizedOption.duration}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ) : routeAvailable && evaluation ? (
                      <div className="space-y-1 rounded-xl border border-success/30 bg-success/10 p-2.5 text-[11px]">
                        <div className="flex items-center justify-between gap-2 font-semibold text-success">
                          <span className="flex items-center gap-1.5">
                            <Truck className="size-3.5" /> {routeLabel}
                          </span>
                          <span>
                            {formatShippingAmount(
                              evaluation.totalShippingCost,
                              evaluation.currency,
                            )}
                          </span>
                        </div>
                        <p className="text-muted-foreground">
                          {evaluation.carrier ? `${evaluation.carrier} • ` : ""}
                          {t("estimatedTimeLabel")}: {evaluation.estimatedDuration} •{" "}
                          {t("weightWord")}: {totalWeightKg} {t("kgUnit")}
                        </p>
                      </div>
                    ) : isIntl && !destinationCountry ? (
                      <p className="text-[11px] text-muted-foreground">
                        {t("chooseCountryForShippingCalc")} ({totalWeightKg} {t("kgUnit")})
                      </p>
                    ) : destinationCountry && !routeAvailable ? (
                      <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-2.5 text-[11px] font-semibold text-destructive">
                        <XCircle className="size-4 shrink-0" />
                        <span>{t("shippingUnavailableNow")}</span>
                      </div>
                    ) : null}

                    {evaluation?.hasCrossBorder && (
                      <div className="flex items-start gap-2 rounded-xl border border-gold/45 bg-ink p-2.5 text-[10px] leading-4 text-champagne">
                        <CreditCard className="mt-0.5 size-3.5 shrink-0 text-gold" />
                        <span>{getInternationalPaymentNotice(locale)}</span>
                      </div>
                    )}
                    {showCustomsNotice && evaluation && (
                      <div className="flex items-start gap-2 rounded-xl border border-gold/40 bg-champagne/25 p-2.5 text-[10px] leading-4 text-foreground">
                        {evaluation.customsIncluded ? (
                          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-gold" />
                        ) : (
                          <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-gold" />
                        )}
                        <span>{getCustomsNoticeText(evaluation.customsIncluded, locale)}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <OutfitPairingPanel productCode={product.code} className="mt-3.5" />
            </div>

            {/* Sticky Bottom Price, Quantity & Add-to-Cart Bar */}
            <div
              data-testid="quickview-sticky-bar"
              className="sticky bottom-0 z-10 shrink-0 border-t border-gold/35 bg-background/95 px-4 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.06)] backdrop-blur-md sm:px-6 sm:py-3.5"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium text-muted-foreground">
                    {t("productsSubtotalLabel")} • {totalPieces} {t("pieceUnit")} ({totalWeightKg}{" "}
                    {t("kgUnit")})
                  </p>
                  <p className="text-xl font-extrabold leading-tight tabular-nums text-ink sm:text-2xl">
                    {formatMarketPrice(totalAmount, marketCurrency, locale)}
                  </p>
                </div>

                <div
                  className="flex shrink-0 items-center gap-2 rounded-full border border-gold/35 bg-muted/70 p-1"
                  dir="ltr"
                >
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    className="size-8 rounded-full bg-background"
                    aria-label="-"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  >
                    <Minus className="size-3.5" />
                  </Button>
                  <span className="w-6 text-center text-sm font-bold tabular-nums">{quantity}</span>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    className="size-8 rounded-full bg-background"
                    aria-label="+"
                    disabled={quantity >= 99}
                    onClick={() => setQuantity((value) => Math.min(99, value + 1))}
                  >
                    <Plus className="size-3.5" />
                  </Button>
                </div>
              </div>

              {isDemo && <DemoProductNotice className="mt-2 py-1 text-[10.5px]" />}
              <div className="mt-2.5 flex flex-wrap items-stretch gap-2">
                <Button
                  type="button"
                  size="lg"
                  disabled={unavailable || routeBlocked}
                  className="min-h-11 h-auto flex-1 rounded-full bg-ink px-4 py-2 text-center text-sm font-bold leading-snug whitespace-normal break-words text-ink-foreground shadow-sm hover:bg-ink/90"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      if (destinationCountry) {
                        window.sessionStorage.setItem(
                          "hadjer-mall-selected-country",
                          destinationCountry,
                        );
                      }
                      if (isAlgerian && destinationCountry === "DZ" && travelerAllowed) {
                        window.sessionStorage.setItem("hadjer-mall-dz-delivery", dzDeliveryType);
                      }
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
                      tiktokPixelId: shopPixels.tiktokPixelId,
                    });
                    toast.success(t("addedModelToast"), {
                      description: `${quantity} ${mode === "retail" ? t("pieceUnit") : t("seriesWord")} • ${totalPieces} ${t("piecesCountSuffix")}`,
                    });
                    onClose();
                    setCartOpen(true);
                  }}
                >
                  {unavailable ? (
                    t("outOfStock")
                  ) : isIntl && !destinationCountry ? (
                    t("chooseCountryFirst")
                  ) : isIntl && destinationCountry && !routeAvailable ? (
                    t("shippingUnavailableNow")
                  ) : (
                    <>
                      <ShoppingBag className="size-4 shrink-0 text-gold" />{" "}
                      <span className="whitespace-normal break-words">{t("addToOrderCart")}</span>
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  size="lg"
                  variant="outline"
                  data-testid="quickview-chat-seller-btn"
                  onClick={() => setChatOpen(true)}
                  className="min-h-11 h-auto shrink-0 rounded-full border-gold/60 bg-champagne/25 px-3.5 py-2 text-xs font-bold leading-snug whitespace-normal break-words text-ink hover:bg-champagne/55"
                >
                  <MessageCircle className="size-4 shrink-0 text-gold" />
                  <span className="whitespace-normal break-words">{t("contactSeller")}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>

      <SellerChatDialog
        open={chatOpen}
        onOpenChange={setChatOpen}
        shopId={productShop?.id ?? "dar-hadjer-dz"}
        shopName={productShop ? localizeShop(productShop, locale).name : t("mallBrandName")}
        product={{
          code: product.code,
          name: translated.name,
          image: product.images[0] ?? "",
          unitPrice: product.unit_price,
        }}
      />
    </Dialog>
  );
}
