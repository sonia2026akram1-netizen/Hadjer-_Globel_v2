import { Heart, MessageCircle, ShoppingBag, Volume2 } from "lucide-react";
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
  const displayPrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
  const productWeightKg = getProductMeta(product).weightKg;
  const isDemo = shop ? isDemoShop(shop) : isDemoProduct(product.code);

  const rawLocalePrice = formatMarketPrice(displayPrice, marketCurrency, locale);
  const mobilePriceLabel =
    marketCurrency === "DZD" && locale !== "ar"
      ? rawLocalePrice.replace(/\bDZD\b/, "DA")
      : rawLocalePrice;
  const desktopPriceLabel = formatMarketPrice(displayPrice, marketCurrency, locale);
  const metaLabel = unavailable ? t("currentlyUnavailable") : `${productWeightKg} ${t("kgUnit")}`;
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
    <article className="group flex h-full min-w-0 flex-col">
      <div className="relative overflow-hidden rounded-2xl border bg-card shadow-xs transition-shadow duration-300 hover:shadow-lg">
        <ProductGallery
          images={normalizedProduct.images}
          name={product.name}
          onImageClick={onOpen}
        />
        {/* Top-Right Corner: Status Badge */}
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
        {/* Top-Left Corner: Favorite Heart Button */}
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
        {/* Bottom-Start Corner: Compact Demo Badge Overlay */}
        {isDemo && <DemoBadge compact className="absolute bottom-2 start-2 z-10" />}
        {unavailable && <div className="pointer-events-none absolute inset-0 bg-white/20" />}
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1.5 pt-2.5">
        {/* Compact single line: Shop name + code + verified badge */}
        <div className="flex items-center gap-1.5 text-[10.5px] text-muted-foreground min-w-0">
          <span className="truncate font-medium">
            <span aria-hidden="true">{pavilion.flag}</span>{" "}
            {localizedShop ? localizedShop.name : pavilion.country}
          </span>
          <span
            dir="ltr"
            className="shrink-0 whitespace-nowrap font-mono text-[10px] font-semibold tracking-wider text-muted-foreground/85"
          >
            {product.code}
          </span>
          {shop && (shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime") && (
            <VerifiedMerchantBadge compact className="shrink-0 px-1.5 py-0 text-[8.5px]" />
          )}
        </div>

        {/* Title (max 2 lines) + small circular icon-only listen button */}
        <div className="mt-1.5 flex items-start justify-between gap-1.5">
          <h3 className="min-h-[2.6em] min-w-0 flex-1 text-[13px] font-semibold leading-snug line-clamp-2 sm:text-sm">
            {productTitle}
          </h3>
          <button
            type="button"
            data-testid={`product-listen-btn-${product.code}`}
            aria-label={listenLabel}
            title={listenLabel}
            onClick={(event) => {
              event.stopPropagation();
              speak(spokenSummary, locale);
            }}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[#C8A24A]/45 bg-[#FAF8F5] text-[#0B132B] transition hover:border-[#C8A24A] hover:bg-[#F3E9D2] active:scale-95"
          >
            <Volume2 className="size-4 text-[#C8A24A]" aria-hidden="true" />
          </button>
        </div>

        {/* Single fixed row: Prominent Price + Weight or Unavailable */}
        <div className="mt-auto flex min-h-6 items-baseline justify-between gap-2 pt-2">
          <p
            data-testid="product-card-price"
            className="whitespace-nowrap text-sm font-extrabold tabular-nums text-ink sm:text-[15px]"
          >
            <span className="sm:hidden">{mobilePriceLabel}</span>
            <span className="hidden sm:inline">{desktopPriceLabel}</span>
          </p>
          <span className="truncate text-[10.5px] font-medium text-muted-foreground tabular-nums">
            {metaLabel}
          </span>
        </div>

        {/* Bottom row: Primary Add button (flex-1) + Circular Chat button (40px) */}
        <div className="mt-2 flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onOpen}
            disabled={unavailable}
            aria-label={`${t("addToCartAriaPrefix")} ${product.name} ${t("addToCartAriaSuffix")}`}
            className="h-10 min-w-0 flex-1 rounded-full border-gold/45 bg-ink px-3 text-xs font-bold text-champagne shadow-xs transition-colors hover:bg-ink/90"
          >
            <ShoppingBag className="size-4 shrink-0 text-gold" />
            <span className="truncate">{unavailable ? t("soldOutShort") : t("addShort")}</span>
          </Button>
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
              aria-label={`${t("contactSeller")}: ${productTitle}`}
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold/60 bg-champagne/30 p-0 text-ink shadow-xs transition hover:border-gold hover:bg-champagne/60 active:scale-95"
            >
              <MessageCircle className="size-4 shrink-0 text-gold" />
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
