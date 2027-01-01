import {
  ArrowUpLeft,
  ArrowUpRight,
  Crown,
  MapPin,
  MessageCircle,
  Plus,
  Star,
  Store,
  Truck,
  Users,
} from "lucide-react";
import { Suspense, lazy, useState } from "react";
import type { Product } from "@/lib/catalog";
import type { ShopReviewsMap } from "@/lib/reviews-shared";
import {
  isDemoShop,
  sortShopsVipFirst,
  type MallPavilionKey,
  type MallShop,
  type PavilionId,
} from "@/lib/mall";
import {
  buildProductSearchHaystacks,
  buildShopSearchHaystacks,
  matchesSearchQuery,
} from "@/lib/smart-search-match";
import { localizeAlgerianDelivery, localizePavilion, localizeShop } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { DemoBadge } from "./demo-badge";
import { useLanguage } from "./language-provider";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";

const SellerChatDialog = lazy(() =>
  import("./seller-chat-dialog").then((m) => ({ default: m.SellerChatDialog })),
);

export function PavilionShopsSection({
  pavilion,
  shops,
  products,
  activeShopId,
  searchQuery = "",
  shopReviews,
  onSelectShop,
  onOpenRentShop,
}: {
  pavilion: PavilionId;
  shops: MallShop[];
  products: Product[];
  activeShopId: string;
  searchQuery?: string;
  shopReviews?: ShopReviewsMap;
  onSelectShop: (shopId: string) => void;
  onOpenRentShop: (pavilion: MallPavilionKey) => void;
}) {
  const { locale, dir, t } = useLanguage();
  const [chatShop, setChatShop] = useState<MallShop | null>(null);
  const info = localizePavilion(pavilion, locale);
  const trimmedQuery = searchQuery.trim();
  const visibleShops = sortShopsVipFirst(
    (pavilion === "all" || Boolean(trimmedQuery)
      ? shops
      : shops.filter((shop) => shop.pavilion === pavilion)
    ).filter((rawShop) => {
      if (!trimmedQuery) return true;
      if (matchesSearchQuery(buildShopSearchHaystacks(rawShop, locale), trimmedQuery)) {
        return true;
      }
      return products.some(
        (product) =>
          rawShop.productCodes.includes(product.code) &&
          matchesSearchQuery(buildProductSearchHaystacks(product, rawShop, locale), trimmedQuery),
      );
    }),
  );
  const defaultRentPavilion: MallPavilionKey = pavilion === "all" ? "dz" : pavilion;
  const DirectionArrow = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  // Hide the redundant empty-shops section when searching so only CatalogSection renders the single unified empty state
  if (trimmedQuery && visibleShops.length === 0) {
    return null;
  }

  return (
    <section id="mall-shops" dir={dir} className="border-b bg-card/50">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-2 sm:px-8 sm:pb-12 sm:pt-3">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold text-ink-foreground">
              <span className="section-eyebrow-dot size-2 rounded-full" aria-hidden="true" />
              <span>{info.flag}</span>
              <span>
                {info.country} · {info.accentLabel}
              </span>
            </span>
            <h2 className="section-heading-animated mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {pavilion === "all" || Boolean(trimmedQuery)
                ? t("rentedShopsTitle")
                : `${t("pavilionShopsPrefix")} ${info.label}`}
            </h2>
            <div className="section-divider-luxury mt-2.5 w-28 sm:w-40" aria-hidden="true" />
            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
              {info.description}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {activeShopId && (
              <Button
                variant="outline"
                size="sm"
                className="min-h-11 rounded-full border-[#C8A24A]/55 bg-[#FAF8F5] px-4 text-[#0B132B] hover:border-[#C8A24A] hover:bg-[#F3E9D2]"
                onClick={() => onSelectShop("")}
              >
                <Store className="size-4 shrink-0 text-[#C8A24A]" aria-hidden="true" />
                <span>{t("showAllPavilionShops")}</span>
              </Button>
            )}
            <Button
              size="sm"
              className="rounded-full border border-[#C8A24A]/60 bg-[#0B132B] text-[#FAF8F5] shadow-sm hover:bg-[#162447]"
              onClick={() => onOpenRentShop(defaultRentPavilion)}
            >
              <Plus className="size-4" />
              {pavilion === "all" ? t("openShopInMall") : `${t("rentShopIn")} ${info.label}`}
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleShops.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-gold/40 bg-card/80 px-6 py-10 text-center">
              <Store className="mx-auto size-7 text-gold" />
              <p className="mt-3 text-sm font-bold text-ink">
                {trimmedQuery
                  ? locale === "fr"
                    ? "Aucune boutique trouvée pour cette recherche"
                    : locale === "en"
                      ? "No matching shops found for this search"
                      : locale === "tr"
                        ? "Bu arama için eşleşen mağaza bulunamadı"
                        : locale === "zh"
                          ? "未找到符合该搜索条件的店铺"
                          : "لا توجد محلات مطابقة لبحثك حالياً"
                  : locale === "fr"
                    ? "Aucune boutique active dans ce pavillon pour le moment"
                    : locale === "en"
                      ? "No active shops in this pavilion yet"
                      : locale === "tr"
                        ? "Bu pavilyonda henüz aktif mağaza yok"
                        : locale === "zh"
                          ? "该展馆暂无营业中的店铺"
                          : "لا توجد محلات مفعّلة في هذا الجناح حالياً"}
              </p>
            </div>
          )}
          {visibleShops.map((rawShop) => {
            const shop = localizeShop(rawShop, locale);
            const shopPavilion = localizePavilion(shop.pavilion, locale);
            const productCount = products.filter((product) =>
              shop.productCodes.includes(product.code),
            ).length;
            const isSelected = activeShopId === shop.id;

            return (
              <article
                key={shop.id}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg",
                  isSelected ? "border-gold ring-2 ring-gold/40" : "border-border",
                )}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#0B132B] via-[#162447] to-[#2B2012]">
                  {shop.image ? (
                    <img
                      src={shop.image}
                      alt={shop.name}
                      width={640}
                      height={400}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <Store className="size-10 text-[#C8A24A]/65" aria-hidden="true" />
                    </div>
                  )}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-[#0B132B]/84 via-[#0B132B]/34 to-transparent" />
                  {isDemoShop(rawShop) && <DemoBadge className="absolute start-3 top-3 z-10" />}
                  {shop.isVip && (
                    <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full border border-[#F5E2AC]/80 bg-[#C8A24A] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B132B] shadow-md">
                      <Crown className="size-3" /> {t("vipShopBadge")}
                    </span>
                  )}
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-[#FAF8F5]">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-xs font-medium text-[#FAF8F5]/95 [text-shadow:0_1px_6px_rgba(11,19,43,0.9)]">
                        <span aria-hidden="true">{shopPavilion.flag}</span>
                        <span>{shopPavilion.label}</span>
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                        <h3 className="text-lg font-bold leading-tight break-words [text-shadow:0_1px_8px_rgba(11,19,43,0.95)]">
                          {shop.name}
                        </h3>
                        {(() => {
                          const reviewSummary = shopReviews?.[shop.id];
                          if (!reviewSummary || reviewSummary.count < 3) return null;
                          return (
                            <span
                              data-testid={`shop-card-rating-${shop.id}`}
                              className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C8A24A]/70 bg-[#0B132B]/85 px-2 py-0.5 text-[11px] font-bold text-[#F5D77F] backdrop-blur-sm tabular-nums"
                            >
                              <Star className="size-3 fill-[#F5D77F] text-[#F5D77F]" />
                              <span>{reviewSummary.average.toFixed(1)}</span>
                              <span className="text-[#FAF8F5]/80">({reviewSummary.count})</span>
                            </span>
                          );
                        })()}
                        {(shop.isVerified ||
                          shop.isLifetimeLicense ||
                          shop.planId === "lifetime") && (
                          <VerifiedMerchantBadge
                            compact
                            className="border-[#C8A24A]/90 bg-[#0B132B]/88 text-[#FAF8F5] backdrop-blur-sm"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5 text-gold" />
                      {shop.city}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {productCount > 0
                        ? `${productCount} ${t("modelsCountSuffix")}`
                        : t("addingProductsSoon")}
                    </span>
                    {shop.isUserCreated && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-success">{t("newShopTag")}</span>
                      </>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm font-semibold text-foreground">{shop.specialty}</p>
                  <p className="mt-1.5 line-clamp-3 text-xs leading-5 text-muted-foreground break-words">
                    {shop.description}
                  </p>
                  {shop.pavilion === "dz" &&
                    (() => {
                      const deliveryType = shop.deliveryType ?? "standard";
                      const delivery = localizeAlgerianDelivery(deliveryType, locale);
                      const Icon = deliveryType === "shared" ? Users : Truck;
                      return (
                        <div className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-gold/55 bg-ink px-3.5 py-1 text-xs font-bold tracking-wide text-champagne shadow-sm">
                          <Icon className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
                          <span className="break-words">
                            {delivery.label} /{" "}
                            {deliveryType === "shared"
                              ? t("ordinaryDeliveryAlt")
                              : t("sharedDeliveryAlt")}
                          </span>
                        </div>
                      );
                    })()}

                  <div className="mt-auto space-y-2 border-t pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs text-muted-foreground">
                        {t("merchantLabel")} {shop.owner}
                      </span>
                      <button
                        type="button"
                        data-testid={`shop-chat-btn-${shop.id}`}
                        onClick={() => setChatShop(rawShop)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/55 bg-champagne/25 px-3 py-1 text-[11px] font-bold text-ink transition hover:bg-champagne/55"
                      >
                        <MessageCircle className="size-3.5 text-gold" />
                        <span>{t("contactSeller")}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      data-testid={`enter-shop-btn-${shop.id}`}
                      onClick={() => {
                        onSelectShop(isSelected ? "" : shop.id);
                        document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={cn(
                        "inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gold bg-ink px-4 py-2 text-sm font-bold whitespace-nowrap text-gold shadow-[0_6px_16px_-6px_rgba(11,19,43,0.45)] transition-all duration-200 hover:scale-105 hover:border-champagne hover:bg-[#162447] hover:text-champagne active:scale-95",
                        isSelected && "border-champagne text-champagne ring-2 ring-gold/45",
                      )}
                    >
                      <Store className="size-4 shrink-0" strokeWidth={2.2} />
                      <span>{isSelected ? t("showAll") : t("enterShop")}</span>
                      <DirectionArrow className="size-3.5 shrink-0 opacity-90" strokeWidth={2.2} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      {chatShop && (
        <Suspense fallback={null}>
          <SellerChatDialog
            open={Boolean(chatShop)}
            onOpenChange={(open) => !open && setChatShop(null)}
            shopId={chatShop.id}
            shopName={localizeShop(chatShop, locale).name}
          />
        </Suspense>
      )}
    </section>
  );
}
