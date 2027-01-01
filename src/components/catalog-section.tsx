import { Globe2, LoaderCircle, MessageCircle, Search, Star, Store, X } from "lucide-react";
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import type { Product } from "@/lib/catalog-core";
import { getProductShop, isDemoShop, type MallShop, type PavilionId } from "@/lib/mall";
import type { ShopReviewsMap } from "@/lib/reviews-shared";
import {
  SEARCH_SUBMITTED_EVENT,
  buildProductSearchHaystacks,
  scoreSearchMatch,
} from "@/lib/smart-search-match";
import { localizePavilion, localizeProductName, localizeShop } from "@/lib/translations";
import { DemoBadge } from "./demo-badge";
import { useLanguage } from "./language-provider";
import { ProductCard } from "./product-card";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";

const QuickView = lazy(() => import("./quick-view").then((m) => ({ default: m.QuickView })));
const SellerChatDialog = lazy(() =>
  import("./seller-chat-dialog").then((m) => ({ default: m.SellerChatDialog })),
);

export function CatalogSection({
  products,
  shops,
  activePavilion = "all",
  activeShopId = "",
  shopReviews,
  onSelectProduct,
}: {
  products: Product[];
  shops: MallShop[];
  activePavilion?: PavilionId;
  activeShopId?: string;
  shopReviews?: ShopReviewsMap;
  onSelectProduct?: (product: Product) => void;
}) {
  const { locale, dir, t } = useLanguage();
  const rawSearch = useSearch({ from: "/" });
  const search = {
    q: rawSearch.q ?? "",
    category: rawSearch.category ?? "all",
    highlight: rawSearch.highlight ?? "",
    sort: rawSearch.sort ?? "featured",
    pavilion: rawSearch.pavilion ?? ("all" as PavilionId),
    shop: rawSearch.shop ?? "",
  };
  const navigate = useNavigate({ from: "/" });

  const [selected, setSelected] = useState<Product | null>(null);
  const [visibleCount, setVisibleCount] = useState(12);
  const [searchPulsing, setSearchPulsing] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const resultsAnchorRef = useRef<HTMLDivElement | null>(null);

  const trimmedQuery = search.q.trim();
  const activeShopRaw = activeShopId ? shops.find((s) => s.id === activeShopId) : undefined;
  const activeShop = activeShopRaw ? localizeShop(activeShopRaw, locale) : undefined;
  const pavilionInfo = localizePavilion(activePavilion, locale);

  const updateSearch = (values: Partial<typeof rawSearch>) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, ...values }),
      replace: true,
      resetScroll: false,
    });
  };

  useEffect(() => {
    let pulseTimer: number | null = null;
    const handleSubmitted = () => {
      setSearchPulsing(true);
      if (pulseTimer !== null) window.clearTimeout(pulseTimer);
      pulseTimer = window.setTimeout(() => {
        setSearchPulsing(false);
      }, 360);
      window.requestAnimationFrame(() => {
        const target = resultsAnchorRef.current ?? sectionRef.current;
        target?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    };
    window.addEventListener(SEARCH_SUBMITTED_EVENT, handleSubmitted);
    return () => {
      window.removeEventListener(SEARCH_SUBMITTED_EVENT, handleSubmitted);
      if (pulseTimer !== null) window.clearTimeout(pulseTimer);
    };
  }, []);

  const openProduct = (product: Product) => {
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      setSelected(product);
    }
  };

  const { filtered } = useMemo(() => {
    const scoreProduct = (product: Product): number => {
      if (!trimmedQuery) return 1;
      const rawShop = getProductShop(product.code, shops);
      return scoreSearchMatch(buildProductSearchHaystacks(product, rawShop, locale), trimmedQuery);
    };

    const matchesBaseFilters = (product: Product) => {
      const rawShop = getProductShop(product.code, shops);
      const matchesShop = !activeShopId || rawShop?.id === activeShopId;
      const matchesCategory = search.category === "all" || product.category === search.category;
      const matchesHighlight =
        !search.highlight ||
        product.tags.includes(search.highlight) ||
        (search.highlight === "new" && product.status === "new");
      return matchesShop && matchesCategory && matchesHighlight;
    };

    const sortMatches = (entries: Array<{ product: Product; score: number }>): Product[] =>
      entries
        .sort((a, b) => {
          if (trimmedQuery && b.score !== a.score) return b.score - a.score;
          const aShop = getProductShop(a.product.code, shops);
          const bShop = getProductShop(b.product.code, shops);
          const vipDiff = Number(Boolean(bShop?.isVip)) - Number(Boolean(aShop?.isVip));
          return vipDiff !== 0 ? vipDiff : a.product.sort_order - b.product.sort_order;
        })
        .map((entry) => entry.product);

    const matchedEntries: Array<{ product: Product; score: number }> = [];

    for (const product of products) {
      if (!matchesBaseFilters(product)) continue;
      const score = scoreProduct(product);
      if (score <= 0) continue;
      const rawShop = getProductShop(product.code, shops);
      // When searching by text (without locking into a single shop), search all shops across all pavilions by default.
      if (trimmedQuery || activePavilion === "all" || rawShop?.pavilion === activePavilion) {
        matchedEntries.push({ product, score });
      }
    }

    return {
      filtered: sortMatches(matchedEntries),
    };
  }, [
    products,
    shops,
    activePavilion,
    activeShopId,
    trimmedQuery,
    search.category,
    search.highlight,
    locale,
  ]);

  const emptySuggestions = useMemo(
    () =>
      locale === "fr"
        ? ["Robe", "Pyjama", "Enfant", "Tablier", "Tricot", "Satin"]
        : locale === "en"
          ? ["Dress", "Pajamas", "Kids", "Apron", "Knit", "Satin"]
          : locale === "tr"
            ? ["Elbise", "Pijama", "Çocuk", "Önlük", "Triko", "Saten"]
            : locale === "zh"
              ? ["连衣裙", "家居服", "童装", "围裙", "针织", "缎面"]
              : ["فستان", "فستان عنابي", "بيجامة", "أطفال", "مئزر", "تريكو"],
    [locale],
  );

  useEffect(
    () => setVisibleCount(12),
    [trimmedQuery, activePavilion, activeShopId, search.category, search.highlight],
  );
  const visible = filtered.slice(0, visibleCount);
  const activeShopPavilion = activeShop ? localizePavilion(activeShop.pavilion, locale) : null;
  const [chatShopOpen, setChatShopOpen] = useState(false);
  const [chatProduct, setChatProduct] = useState<Product | null>(null);
  const isSearching = Boolean(trimmedQuery);

  return (
    <section
      ref={sectionRef}
      id="catalog"
      dir={dir}
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-8 sm:px-8 sm:py-12"
    >
      <div ref={resultsAnchorRef} className="scroll-mt-20">
        {isSearching && (
          <div
            data-testid="search-results-banner"
            className="mb-4 flex items-center justify-between gap-2 rounded-2xl border border-[#C8A24A]/50 bg-[#FAF8F5] px-3.5 py-2 text-xs font-bold text-[#0B132B] shadow-xs"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              {searchPulsing ? (
                <LoaderCircle
                  className="size-4 shrink-0 animate-spin text-[#C8A24A]"
                  aria-hidden="true"
                />
              ) : (
                <Search className="size-4 shrink-0 text-[#C8A24A]" aria-hidden="true" />
              )}
              <span className="truncate">
                {searchPulsing ? (
                  locale === "fr" ? (
                    "Recherche en cours..."
                  ) : locale === "en" ? (
                    "Searching..."
                  ) : locale === "tr" ? (
                    "Aranıyor..."
                  ) : locale === "zh" ? (
                    "搜索中..."
                  ) : (
                    "جاري البحث..."
                  )
                ) : (
                  <>
                    {locale === "ar"
                      ? "نتائج البحث: "
                      : locale === "fr"
                        ? "Résultats : "
                        : locale === "tr"
                          ? "Sonuçlar: "
                          : locale === "zh"
                            ? "搜索结果："
                            : "Results: "}
                    <bdi dir="auto" className="font-extrabold">
                      «{trimmedQuery}»
                    </bdi>{" "}
                    <span className="tabular-nums text-[#8C6D1F]">({filtered.length})</span>
                  </>
                )}
              </span>
              {activePavilion !== "all" && filtered.length > 0 && (
                <span className="hidden shrink-0 items-center gap-1 rounded-full border border-[#C8A24A]/40 bg-[#F3E9D2]/60 px-2 py-0.5 text-[10px] font-bold text-[#0B132B] sm:inline-flex">
                  <Globe2 className="size-3 text-[#C8A24A]" aria-hidden="true" />
                  {locale === "fr"
                    ? "Toutes boutiques"
                    : locale === "en"
                      ? "All shops"
                      : locale === "tr"
                        ? "Tüm mağazalar"
                        : locale === "zh"
                          ? "全部店铺"
                          : "في كل المحلات"}
                </span>
              )}
            </div>
            <button
              type="button"
              data-testid="search-results-clear-btn"
              onClick={() => updateSearch({ q: "" })}
              className="shrink-0 whitespace-nowrap rounded-full border border-[#C8A24A]/60 bg-[#0B132B] px-3 py-1 text-[11px] font-extrabold text-[#F5D77F] transition hover:bg-[#162447]"
            >
              {locale === "ar"
                ? "عرض الكل"
                : locale === "fr"
                  ? "Tout voir"
                  : locale === "tr"
                    ? "Tümü"
                    : locale === "zh"
                      ? "全部"
                      : "Show all"}
            </button>
          </div>
        )}
      </div>

      {activeShop && activeShopRaw && (
        <div
          data-testid="active-shop-cover"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C8A24A]/45 bg-[#FAF8F5] px-4 py-3 text-[#0B132B] shadow-xs"
        >
          <div className="min-w-0 flex-1">
            {activeShopPavilion && (
              <span className="inline-flex items-center gap-1 rounded-full border border-[#C8A24A]/45 bg-[#0B132B] px-2.5 py-0.5 text-[11px] font-bold text-[#F5D77F]">
                <span aria-hidden="true">{activeShopPavilion.flag}</span>
                <span>{activeShopPavilion.label}</span>
              </span>
            )}
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <h2 className="text-base font-extrabold leading-tight break-words text-[#0B132B] sm:text-lg">
                {activeShop.name}
              </h2>
              {(activeShop.isVerified ||
                activeShop.isLifetimeLicense ||
                activeShop.planId === "lifetime") && <VerifiedMerchantBadge compact />}
              {isDemoShop(activeShopRaw) && <DemoBadge />}
              {filtered.length > 0 && (
                <span className="text-[11px] font-semibold text-muted-foreground tabular-nums">
                  ({filtered.length})
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            data-testid="catalog-chat-seller-btn"
            onClick={() => setChatShopOpen(true)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#C8A24A] bg-[#0B132B] px-3 py-1.5 text-xs font-bold text-[#F5D77F] transition hover:bg-[#162447]"
          >
            <MessageCircle className="size-3.5 text-[#C8A24A]" />
            <span>{t("contactSeller")}</span>
          </button>
        </div>
      )}

      {activeShopRaw &&
        (() => {
          const summary = shopReviews?.[activeShopRaw.id];
          if (!summary || summary.count === 0) return null;
          return (
            <section
              data-testid="active-shop-reviews-card"
              className="mb-6 rounded-2xl border border-[#C8A24A]/35 bg-[#FAF8F5] p-4 shadow-sm"
            >
              <div className="flex flex-wrap items-center gap-2 border-b border-[#C8A24A]/20 pb-2.5">
                <Star className="size-4 fill-[#C8A24A] text-[#C8A24A]" />
                <p className="text-sm font-extrabold text-[#0B132B] tabular-nums">
                  {summary.average.toFixed(1)} من {summary.count} تقييم
                </p>
              </div>
              {summary.recent.length > 0 && (
                <ul className="mt-3 divide-y divide-[#C8A24A]/15">
                  {summary.recent.slice(0, 3).map((review) => (
                    <li key={review.id} className="py-2.5 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0B132B]">
                          {review.customer_name}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className="inline-flex items-center gap-0.5"
                            aria-label={`${review.rating} / 5`}
                          >
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={
                                  star <= review.rating
                                    ? "size-3 fill-[#C8A24A] text-[#C8A24A]"
                                    : "size-3 text-[#C8A24A]/35"
                                }
                              />
                            ))}
                          </span>
                          <span className="text-[10px] text-muted-foreground tabular-nums">
                            {new Date(review.created_at).toLocaleDateString("ar-DZ")}
                          </span>
                        </div>
                      </div>
                      {review.comment && (
                        <p className="mt-1 text-xs leading-5 text-[#0B132B]/80 break-words">
                          {review.comment}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          );
        })()}

      {!isSearching && !activeShop && (
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold text-ink-foreground">
              <span className="section-eyebrow-dot size-2 rounded-full" aria-hidden="true" />
              <span>
                {activePavilion === "all"
                  ? t("allPavilionProducts")
                  : `${pavilionInfo.flag} ${pavilionInfo.label}`}
              </span>
            </span>
            <h2 className="section-heading-animated mt-3 flex flex-wrap items-center gap-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              <span>{t("productCollectionTitle")}</span>
            </h2>
            <div className="section-divider-luxury mt-2.5 w-24 sm:w-36" aria-hidden="true" />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {search.highlight && (
              <button
                type="button"
                onClick={() => updateSearch({ highlight: "" })}
                className="inline-flex items-center gap-1.5 rounded-full bg-champagne/50 px-3.5 py-1.5 text-xs font-medium text-ink"
              >
                {t("clearStoryFilter")} <X className="size-3.5" />
              </button>
            )}
            {filtered.length > 0 && (
              <p className="text-xs text-muted-foreground tabular-nums">
                {filtered.length} {t("availableModelsSuffix")}
              </p>
            )}
          </div>
        </div>
      )}

      {visible.length > 0 ? (
        <div
          data-testid="catalog-products-grid"
          className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:mt-7 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10"
        >
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              shop={getProductShop(product.code, shops)}
              onOpen={() => setSelected(product)}
              onChat={() => setChatProduct(product)}
            />
          ))}
        </div>
      ) : activeShop && !isSearching ? (
        <div
          data-testid="catalog-empty-state"
          className="my-4 rounded-2xl border border-[#C8A24A]/40 bg-[#FAF8F5] px-4 py-6 text-center shadow-xs"
        >
          <div className="mx-auto grid size-10 place-items-center rounded-full border border-[#C8A24A]/50 bg-[#0B132B] text-[#F5D77F]">
            <Store className="size-4" aria-hidden="true" />
          </div>
          <p className="mt-3 text-sm font-bold text-[#0B132B] break-words">
            {locale === "fr"
              ? `Aucun produit affiché actuellement dans ${activeShop.name}.`
              : locale === "en"
                ? `No products currently displayed in ${activeShop.name}.`
                : locale === "tr"
                  ? `${activeShop.name} mağazasında şu anda listelenen ürün yok.`
                  : locale === "zh"
                    ? `${activeShop.name} 当前暂无展示商品。`
                    : `لا توجد منتجات معروضة حالياً في محل ${activeShop.name}.`}
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            data-testid="catalog-empty-clear-btn"
            className="mt-3.5 rounded-full border-[#C8A24A] bg-[#0B132B] px-5 text-xs font-bold text-[#F5D77F] hover:bg-[#162447] hover:text-[#FAF8F5]"
            onClick={() => {
              void navigate({
                to: ".",
                search: (previous) => ({ ...previous, shop: "", category: "all", highlight: "" }),
                replace: true,
                resetScroll: false,
              });
              window.setTimeout(() => {
                document.getElementById("mall-shops")?.scrollIntoView({ behavior: "smooth" });
              }, 40);
            }}
          >
            {locale === "fr"
              ? "Retour à toutes les boutiques"
              : locale === "en"
                ? "Back to all shops"
                : locale === "tr"
                  ? "Tüm mağazalara dön"
                  : locale === "zh"
                    ? "返回全部店铺"
                    : "العودة إلى كل المحلات"}
          </Button>
        </div>
      ) : (
        <div
          data-testid="catalog-empty-state"
          className="my-6 rounded-3xl border border-[#C8A24A]/50 bg-gradient-to-b from-[#FAF8F5] to-[#F3E9D2]/35 px-5 py-10 text-center shadow-sm sm:my-10 sm:px-8 sm:py-12"
        >
          <div className="mx-auto grid size-14 place-items-center rounded-full border border-[#C8A24A]/60 bg-[#0B132B] text-[#F5D77F] shadow-sm">
            {isSearching ? (
              <Search className="size-6" aria-hidden="true" />
            ) : (
              <Store className="size-6" aria-hidden="true" />
            )}
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-[#0B132B] sm:text-xl">
            {isSearching
              ? locale === "fr"
                ? `Aucun produit trouvé pour « ${trimmedQuery} »`
                : locale === "en"
                  ? `No matching products for "${trimmedQuery}"`
                  : locale === "tr"
                    ? `"${trimmedQuery}" için eşleşen ürün bulunamadı`
                    : locale === "zh"
                      ? `未找到与“${trimmedQuery}”匹配的商品`
                      : `لم نجد منتجات مطابقة لـ "${trimmedQuery}"`
              : search.category !== "all" &&
                  !products.some((product) => product.category === search.category)
                ? t("emptyComingSoon")
                : locale === "fr"
                  ? "Aucun produit affiché pour le moment"
                  : locale === "en"
                    ? "No products displayed right now"
                    : locale === "tr"
                      ? "Şu anda listelenen ürün yok"
                      : locale === "zh"
                        ? "当前暂无展示商品"
                        : "لا توجد منتجات معروضة حالياً"}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#0B132B]/75">
            {isSearching
              ? locale === "fr"
                ? "Essayez une suggestion rapide ci-dessous ou affichez tous les produits."
                : locale === "en"
                  ? "Try a quick suggestion below or view all available products."
                  : locale === "tr"
                    ? "Aşağıdaki hızlı önerilerden birini deneyin veya tüm ürünleri görüntüleyin."
                    : locale === "zh"
                      ? "请尝试以下快捷建议，或点击查看全部商品。"
                      : "جرّب أحد المقترحات السريعة بالأسفل أو اعرض كل المنتجات المتوفرة."
              : locale === "fr"
                ? "Parcourez les boutiques actives des pavillons en attendant l'ajout de nouveaux produits."
                : locale === "en"
                  ? "Browse active shops across the pavilions while new products are being added."
                  : locale === "tr"
                    ? "Yeni ürünler eklenirken pavilyonlardaki aktif mağazalara göz atabilirsiniz."
                    : locale === "zh"
                      ? "新品正在上架中，欢迎先浏览各展馆的活跃店铺。"
                      : "تصفّح المحلات المفعّلة في أجنحة المول ريثما تتم إضافة المنتجات."}
          </p>
          {isSearching && (
            <div
              data-testid="catalog-empty-suggestions"
              className="mx-auto mt-4 flex max-w-lg flex-wrap items-center justify-center gap-2"
            >
              {emptySuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() =>
                    updateSearch({ q: suggestion, pavilion: "all", category: "all", highlight: "" })
                  }
                  className="rounded-full border border-[#C8A24A]/55 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0B132B] shadow-2xs transition hover:border-[#C8A24A] hover:bg-[#F3E9D2]"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
          <Button
            type="button"
            variant="outline"
            data-testid="catalog-empty-clear-btn"
            className="mt-5 rounded-full border-[#C8A24A] bg-[#0B132B] px-6 font-extrabold text-[#F5D77F] shadow-sm hover:bg-[#162447] hover:text-[#FAF8F5]"
            onClick={() => {
              if (isSearching) {
                void navigate({
                  to: ".",
                  search: {},
                  replace: true,
                  resetScroll: false,
                });
              } else {
                void navigate({
                  to: ".",
                  search: (previous) => ({ ...previous, shop: "", category: "all", highlight: "" }),
                  replace: true,
                  resetScroll: false,
                });
                window.setTimeout(() => {
                  document.getElementById("mall-shops")?.scrollIntoView({ behavior: "smooth" });
                }, 40);
              }
            }}
          >
            {isSearching
              ? locale === "fr"
                ? "Afficher tous les produits"
                : locale === "en"
                  ? "Show all products"
                  : locale === "tr"
                    ? "Tüm ürünleri göster"
                    : locale === "zh"
                      ? "查看全部商品"
                      : "عرض كل المنتجات"
              : locale === "fr"
                ? "Parcourir les boutiques"
                : locale === "en"
                  ? "Browse shops"
                  : locale === "tr"
                    ? "Mağazaları keşfet"
                    : locale === "zh"
                      ? "浏览店铺"
                      : "تصفّح المحلات"}
          </Button>
        </div>
      )}

      {visibleCount < filtered.length && (
        <div className="mt-10 text-center">
          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-gold/40 px-8 hover:bg-champagne/25"
            onClick={() => setVisibleCount((count) => count + 12)}
          >
            {t("loadMoreModels")}
            <span className="text-[10px] text-muted-foreground tabular-nums">
              ({filtered.length - visibleCount} {t("remainingSuffix")})
            </span>
          </Button>
        </div>
      )}
      {selected && (
        <Suspense fallback={null}>
          <QuickView product={selected} onClose={() => setSelected(null)} />
        </Suspense>
      )}
      {activeShop && chatShopOpen && (
        <Suspense fallback={null}>
          <SellerChatDialog
            open={chatShopOpen}
            onOpenChange={setChatShopOpen}
            shopId={activeShop.id}
            shopName={activeShop.name}
          />
        </Suspense>
      )}
      {chatProduct &&
        (() => {
          const productShopRaw = getProductShop(chatProduct.code, shops);
          const productShop = productShopRaw ? localizeShop(productShopRaw, locale) : null;
          return (
            <Suspense fallback={null}>
              <SellerChatDialog
                open={Boolean(chatProduct)}
                onOpenChange={(open) => !open && setChatProduct(null)}
                shopId={productShop?.id ?? activeShop?.id ?? "dar-hadjer-dz"}
                shopName={productShop?.name ?? activeShop?.name ?? t("mallBrandName")}
                product={{
                  code: chatProduct.code,
                  name: localizeProductName(chatProduct, locale),
                  image: chatProduct.images[0] ?? "",
                  unitPrice: chatProduct.unit_price,
                }}
              />
            </Suspense>
          );
        })()}
    </section>
  );
}
