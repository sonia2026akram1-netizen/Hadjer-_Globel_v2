import { Heart, MessageCircle, ShoppingBag, Truck, Users, Volume2 } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { speak } from "@/lib/voice";
import {
  getProductPavilion,
  isDemoProduct,
  isDemoShop,
  normalizeProductImages,
  type MallShop,
} from "@/lib/mall";
import { formatMarketPrice } from "@/lib/pricing";
import {
  localizeAlgerianDelivery,
  localizePavilion,
  localizeProductName,
  localizeShop,
  localizeStatus,
} from "@/lib/translations";
import { cn } from "@/lib/utils";
import { DemoBadge } from "./demo-badge";
import { useLanguage } from "./language-provider";
import { useMarket } from "./market-provider";
import { ProductGallery } from "./product-gallery";
import { useShippingConfig } from "./shipping-config-provider";
import { useStore } from "./store-provider";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";

export function ProductCard({
  product,
  shop,
  onOpen,
  onChat,
}: {
  product: Product;
  shop?: MallShop | undefined;
  onOpen: () => void;
  onChat?: (() => void) | undefined;
}) {
  const { locale, t } = useLanguage();
  const { isFavorite, toggleFavorite } = useStore();
  const { marketCurrency } = useMarket();
  const { getProductCurrencyPrice, getProductMeta, getProductStock } = useShippingConfig();
  const normalizedProduct = normalizeProductImages(product);
  const favorite = isFavorite(product.id);
  const stockQty = getProductStock(product.code, product.status);
  const unavailable = product.status === "out_of_stock" || stockQty <= 0;
  const pavilionKey = shop?.pavilion ?? getProductPavilion(product.code);
  const pavilion = localizePavilion(pavilionKey, locale);
  const localizedShop = shop ? localizeShop(shop, locale) : undefined;
  const isAlgerian = pavilionKey === "dz";
  const dzDelivery = isAlgerian
    ? localizeAlgerianDelivery(shop?.deliveryType ?? "standard", locale)
    : null;
  const dzDeliveryType = shop?.deliveryType ?? "standard";
  const displayPrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
  const productWeightKg = getProductMeta(product).weightKg;
  const isDemo = shop ? isDemoShop(shop) : isDemoProduct(product.code);

  const rawLocalePrice = formatMarketPrice(displayPrice, marketCurrency, locale);
  const mobilePriceLabel =
    marketCurrency === "DZD" && locale !== "ar"
      ? rawLocalePrice.replace(/\bDZD\b/, "DA")
      : rawLocalePrice;
  const desktopPriceLabel = formatMarketPrice(displayPrice, marketCurrency, locale);
  const mobileMetaLabel = unavailable
    ? t("currentlyUnavailable")
    : stockQty <= 6
      ? `${t("remainingPiecesPrefix")} ${stockQty} ${t("pieceUnit")} • ${productWeightKg} ${t("kgUnit")}`
      : `${productWeightKg} ${t("kgUnit")}`;
  const desktopMetaLabel = unavailable
    ? t("currentlyUnavailable")
    : stockQty <= 6
      ? `${t("remainingPiecesPrefix")} ${stockQty} ${t("pieceUnit")} • ${productWeightKg} ${t("kgUnit")}`
      : `${productWeightKg} ${t("kgUnit")} • ${marketCurrency}`;
  const listenLabel =
    locale === "fr"
      ? "Écouter"
      : locale === "en"
        ? "Listen"
        : locale === "tr"
          ? "Dinle"
          : locale === "zh"
            ? "朗读"
            : "استمع";
  const productTitle = localizeProductName(product, locale);
  const shopSpokenName = localizedShop ? localizedShop.name : pavilion.country;
  const spokenSummary =
    locale === "fr"
      ? `${productTitle}. Prix ${desktopPriceLabel}. Boutique ${shopSpokenName}.`
      : locale === "en"
        ? `${productTitle}. Price ${desktopPriceLabel}. Shop ${shopSpokenName}.`
        : locale === "tr"
          ? `${productTitle}. Fiyat ${desktopPriceLabel}. Mağaza ${shopSpokenName}.`
          : locale === "zh"
            ? `${productTitle}，价格 ${desktopPriceLabel}，店铺 ${shopSpokenName}。`
            : `${productTitle}. السعر ${desktopPriceLabel}. من محل ${shopSpokenName}.`;

  return (
    <article className="group min-w-0">
      <div className="relative overflow-hidden rounded-2xl border bg-card shadow-xs transition-shadow duration-300 hover:shadow-lg">
        <ProductGallery
          images={normalizedProduct.images}
          name={product.name}
          onImageClick={onOpen}
        />
        {/* Top-Right Corner: Status Badge ONLY */}
        <span
          className={cn(
            "pointer-events-none absolute right-2.5 top-2.5 z-10 rounded-full px-2.5 py-1 text-[9px] font-semibold shadow-sm backdrop-blur sm:right-3 sm:top-3 sm:text-[10px]",
            unavailable && "border border-gold/40 bg-ink/90 text-champagne",
            !unavailable && product.status === "new" && "bg-gold text-gold-foreground",
            !unavailable && product.status !== "new" && "bg-white/90 text-foreground",
          )}
        >
          {unavailable ? t("outOfStock") : localizeStatus(product.status, locale)}
        </span>
        {/* Top-Left Corner: Favorite Heart Button ONLY */}
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={
            favorite
              ? `${t("favRemoveAria")}: ${product.name}`
              : `${t("favAddAria")}: ${product.name}`
          }
          aria-pressed={favorite}
          onClick={() => toggleFavorite(product)}
          className="absolute left-2.5 top-2.5 z-10 size-8 rounded-full bg-white/95 text-ink shadow-sm hover:bg-white sm:left-3 sm:top-3"
        >
          <Heart className={cn("size-4", favorite && "fill-ink text-gold")} />
        </Button>
        {unavailable && <div className="pointer-events-none absolute inset-0 bg-white/20" />}
      </div>
      <div className="px-1 pb-2 pt-3">
        <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span
            dir="ltr"
            className="font-mono text-xs font-semibold tracking-wider whitespace-nowrap shrink-0"
          >
            {product.code}
          </span>
          <span className="flex max-w-[70%] flex-wrap items-center justify-end gap-1 text-end font-medium leading-tight break-words">
            <span>
              <span aria-hidden="true">{pavilion.flag}</span>{" "}
              {localizedShop ? localizedShop.name : pavilion.country}
            </span>
            {shop && (shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime") && (
              <VerifiedMerchantBadge compact className="px-1.5 py-0 text-[8.5px]" />
            )}
          </span>
        </div>
        <h3 className="mt-1.5 w-full text-[13px] font-semibold leading-snug line-clamp-2 sm:text-sm">
          {productTitle}
        </h3>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            data-testid={`product-listen-btn-${product.code}`}
            aria-label={`${listenLabel}: ${productTitle}`}
            title={listenLabel}
            onClick={(event) => {
              event.stopPropagation();
              speak(spokenSummary, locale);
            }}
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-[#C8A24A]/45 bg-[#FAF8F5] px-2.5 text-[10px] font-bold text-[#0B132B] transition hover:border-[#C8A24A] hover:bg-[#F3E9D2] active:scale-95"
          >
            <Volume2 className="size-3 shrink-0 text-[#C8A24A]" aria-hidden="true" />
            <span>{listenLabel}</span>
          </button>
          {isDemo && <DemoBadge compact />}
        </div>
        {dzDelivery && (
          <div className="mt-1.5 flex items-center gap-1.5 rounded-md border border-gold/55 bg-ink px-2 py-1 text-[10px] font-bold tracking-wide text-champagne shadow-sm sm:mt-2 sm:gap-2 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-xs">
            {dzDeliveryType === "shared" ? (
              <Users className="size-3 shrink-0 text-gold sm:size-3.5" aria-hidden="true" />
            ) : (
              <Truck className="size-3 shrink-0 text-gold sm:size-3.5" aria-hidden="true" />
            )}
            <span className="text-[9.5px] leading-tight break-words sm:text-[11px] sm:leading-snug">
              {t("deliveryLabel")} {dzDelivery.label}
            </span>
          </div>
        )}
        <div className="mt-2.5 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 min-h-11">
            <div className="min-w-0 flex-1">
              <p
                data-testid="product-card-price"
                className="inline-flex max-w-full items-baseline gap-1 whitespace-nowrap text-sm font-bold tabular-nums text-ink sm:text-base"
              >
                <span className="sm:hidden">{mobilePriceLabel}</span>
                <span className="hidden sm:inline">{desktopPriceLabel}</span>
              </p>
              <p className="mt-0.5 break-words text-[10px] leading-snug text-muted-foreground tabular-nums">
                <span className="sm:hidden">{mobileMetaLabel}</span>
                <span className="hidden sm:inline">{desktopMetaLabel}</span>
              </p>
            </div>
            {onChat && (
              <Button
                type="button"
                variant="outline"
                data-testid={`product-chat-btn-${product.code}`}
                onClick={(event) => {
                  event.stopPropagation();
                  onChat();
                }}
                title={t("contactSeller")}
                aria-label={`${t("contactSeller")}: ${localizeProductName(product, locale)}`}
                className="size-11 shrink-0 rounded-full border border-gold/60 bg-champagne/30 text-ink shadow-xs transition hover:border-gold hover:bg-champagne/60 p-0 flex items-center justify-center active:scale-95"
              >
                <MessageCircle className="size-5 text-gold shrink-0" />
              </Button>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onOpen}
            disabled={unavailable}
            aria-label={`${t("addToCartAriaPrefix")} ${product.name} ${t("addToCartAriaSuffix")}`}
            className="h-10 w-full rounded-full border-gold/45 bg-ink px-3 text-xs font-bold text-champagne hover:bg-ink/90 transition-colors shadow-xs"
          >
            <ShoppingBag className="size-4 shrink-0 text-gold" />{" "}
            <span className="truncate">{unavailable ? t("soldOutShort") : t("addShort")}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
