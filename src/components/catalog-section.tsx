import { Globe2, LoaderCircle, MessageCircle, Search, X } from "lucide-react";
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import type { Product } from "@/lib/catalog-core";
import { getProductShop, isDemoShop, type MallShop, type PavilionId } from "@/lib/mall";
import {
  SEARCH_SUBMITTED_EVENT,
  buildProductSearchHaystacks,
  scoreSearchMatch,
} from "@/lib/smart-search-match";
import { localizePavilion, localizeProductName, localizeShop } from "@/lib/translations";
import { DemoBadge } from "./demo-badge";
import { useLanguage } from "./language-provider";
import { ProductCard } from "./product-card";
import { SmartMallSearchBar } from "./smart-mall-search";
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
  onSelectProduct,
}: {
  products: Product[];
  shops: MallShop[];
  activePavilion?: PavilionId;
  activeShopId?: string;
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

  const { filtered, usedPavilionFallback, fallbackAvailableCount } = useMemo(() => {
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

    const inPavilion: Array<{ product: Product; score: number }> = [];
    const inAllPavilions: Array<{ product: Product; score: number }> = [];

    for (const product of products) {
      if (!matchesBaseFilters(product)) continue;
      const score = scoreProduct(product);
      if (score <= 0) continue;
      inAllPavilions.push({ product, score });
      const rawShop = getProductShop(product.code, shops);
      if (activePavilion === "all" || rawShop?.pavilion === activePavilion) {
        inPavilion.push({ product, score });
      }
    }

    const shouldFallback =
      activePavilion !== "all" &&
      Boolean(trimmedQuery) &&
      inPavilion.length === 0 &&
      inAllPavilions.length > 0;

    return {
      filtered: shouldFallback ? sortMatches(inAllPavilions) : sortMatches(inPavilion),
      usedPavilionFallback: shouldFallback,
      fallbackAvailableCount: inAllPavilions.length,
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

  useEffect(
    () => setVisibleCount(12),
    [trimmedQuery, activePavilion, activeShopId, search.category, search.highlight],
  );
  const visible = filtered.slice(0, visibleCount);
  const activeShopPavilion = activeShop ? localizePavilion(activeShop.pavilion, locale) : null;
  const [chatShopOpen, setChatShopOpen] = useState(false);
  const [chatProduct, setChatProduct] = useState<Product | null>(null);

  return (
    <section
      ref={sectionRef}
      id="catalog"
      dir={dir}
      className="mx-auto max-w-7xl scroll-mt-20 px-4 py-8 sm:px-8 sm:py-12"
    >
      <SmartMallSearchBar
        shops={shops}
        products={products}
        queryValue={search.q}
        onQueryChange={(q) => updateSearch({ q })}
        onSelectShop={(shopId) => updateSearch({ shop: shopId, q: "" })}
        onSelectProduct={(product) => {
          openProduct(product);
          updateSearch({ q: "" });
        }}
        className="mb-6"
      />

      <div ref={resultsAnchorRef} className="scroll-mt-20">
        {search.q && (
          <div
            data-testid="search-results-banner"
            className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-gold/40 bg-champagne/25 px-4 py-3 text-xs font-bold text-ink shadow-sm"
          >
            <div className="flex items-center gap-2">
              {searchPulsing ? (
                <LoaderCircle className="size-4 animate-spin text-gold" aria-hidden="true" />
              ) : (
                <Search className="size-4 text-gold" aria-hidden="true" />
              )}
              <span>
                {searchPulsing
                  ? locale === "fr"
                    ? "Recherche en cours..."
                    : locale === "en"
                      ? "Searching..."
                      : locale === "tr"
                        ? "Aranıyor..."
                        : locale === "zh"
                          ? "搜索中..."
                          : "جاري البحث..."
                  : locale === "ar"
                    ? `نتائج البحث عن: "${search.q}"`
                    : locale === "fr"
                      ? `Résultats de recherche pour: "${search.q}"`
                      : locale === "tr"
                        ? `Arama sonuçları: "${search.q}"`
                        : locale === "zh"
                          ? `“${search.q}”的搜索结果`
                          : `Search results for: "${search.q}"`}{" "}
                ({filtered.length})
              </span>
            </div>
            <button
              type="button"
              data-testid="search-results-clear-btn"
              onClick={() => updateSearch({ q: "" })}
              className="rounded-full bg-ink px-3 py-1 text-[11px] text-champagne hover:bg-ink/90"
            >
              {locale === "ar"
                ? "مسح البحث"
                : locale === "fr"
                  ? "Effacer"
                  : locale === "tr"
                    ? "Temizle"
                    : locale === "zh"
                      ? "清除"
                      : "Clear"}
            </button>
          </div>
        )}

        {usedPavilionFallback && (
          <div
            data-testid="search-pavilion-fallback-banner"
            role="status"
            className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-[#C8A24A]/65 bg-[#0B132B] px-4 py-3 text-xs text-[#FAF8F5] shadow-md sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-2.5 sm:items-center">
              <Globe2
                className="mt-0.5 size-4 shrink-0 text-[#F5D77F] sm:mt-0"
                aria-hidden="true"
              />
              <p className="font-bold leading-relaxed">
                {locale === "fr"
                  ? `Aucun résultat dans ${pavilionInfo.label} — affichage de ${fallbackAvailableCount} résultats d'autres pavillons`
                  : locale === "en"
                    ? `No results in ${pavilionInfo.label} — showing ${fallbackAvailableCount} results from other pavilions`
                    : locale === "tr"
                      ? `${pavilionInfo.label} içinde sonuç yok — diğer bölümlerden ${fallbackAvailableCount} sonuç gösteriliyor`
                      : locale === "zh"
                        ? `${pavilionInfo.label} 暂无结果 — 正在显示其他展馆的 ${fallbackAvailableCount} 件商品`
                        : `لا توجد نتائج في ${pavilionInfo.label} — نعرض نتائج من أجنحة أخرى (${fallbackAvailableCount})`}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                data-testid="search-fallback-return-pavilion-btn"
                onClick={() => updateSearch({ q: "" })}
                className="shrink-0 rounded-full border border-[#F5D77F]/60 bg-[#FAF8F5] px-3 py-1.5 text-[11px] font-extrabold text-[#0B132B] transition hover:bg-[#F3E9D2]"
              >
                {locale === "fr"
                  ? `Retour à ${pavilionInfo.label}`
                  : locale === "en"
                    ? `Back to ${pavilionInfo.label}`
                    : locale === "tr"
                      ? `${pavilionInfo.label} bölümüne dön`
                      : locale === "zh"
                        ? `返回 ${pavilionInfo.label}`
                        : `الرجوع إلى ${pavilionInfo.label}`}
              </button>
              <button
                type="button"
                data-testid="search-fallback-all-pavilions-btn"
                onClick={() => updateSearch({ pavilion: "all" })}
                className="shrink-0 rounded-full border border-[#C8A24A] bg-[#C8A24A] px-3 py-1.5 text-[11px] font-extrabold text-[#0B132B] transition hover:bg-[#F5D77F]"
              >
                {locale === "fr"
                  ? "Tous les pavillons"
                  : locale === "en"
                    ? "All pavilions"
                    : locale === "tr"
                      ? "Tüm bölümler"
                      : locale === "zh"
                        ? "全部展馆"
                        : "كل الأجنحة"}
              </button>
            </div>
          </div>
        )}
      </div>

      {activeShop && activeShopRaw && (
        <div
          data-testid="active-shop-cover"
          className="relative mb-6 aspect-[21/9] max-h-48 w-full overflow-hidden rounded-2xl border border-[#C8A24A]/40 bg-muted shadow-sm sm:rounded-3xl"
        >
          <img
            src={activeShop.image}
            alt={activeShop.name}
            referrerPolicy="no-referrer"
            className="size-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B132B]/85 via-[#0B132B]/30 to-transparent" />
          {isDemoShop(activeShopRaw) && (
            <DemoBadge className="absolute start-3 top-3 z-10 sm:start-4 sm:top-4" />
          )}
          <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-end justify-between gap-2 text-[#FAF8F5] sm:inset-x-6 sm:bottom-4">
            <div className="min-w-0">
              {activeShopPavilion && (
                <p className="text-[11px] font-semibold text-[#F5D77F]">
                  <span aria-hidden="true">{activeShopPavilion.flag}</span>{" "}
                  {activeShopPavilion.label}
                </p>
              )}
              <p className="mt-0.5 text-lg font-extrabold leading-tight break-words sm:text-2xl">
                {activeShop.name}
              </p>
              <p className="mt-0.5 text-[11px] text-[#FAF8F5]/85">{activeShop.specialty}</p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold text-ink-foreground">
            <span className="section-eyebrow-dot size-2 rounded-full" aria-hidden="true" />
            <span>
              {activeShopPavilion
                ? `${activeShopPavilion.flag} ${activeShopPavilion.label}`
                : activePavilion === "all" || usedPavilionFallback
                  ? t("allPavilionProducts")
                  : `${pavilionInfo.flag} ${pavilionInfo.label}`}
            </span>
          </span>
          <h2 className="section-heading-animated mt-3 flex flex-wrap items-center gap-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
            <span>
              {activeShop
                ? `${t("productsOfShop")} ${activeShop.name}`
                : t("productCollectionTitle")}
            </span>
            {activeShop &&
              (activeShop.isVerified ||
                activeShop.isLifetimeLicense ||
                activeShop.planId === "lifetime") && <VerifiedMerchantBadge />}
            {activeShopRaw && isDemoShop(activeShopRaw) && <DemoBadge />}
          </h2>
          <div className="section-divider-luxury mt-2.5 w-24 sm:w-36" aria-hidden="true" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {activeShop && (
            <>
              <button
                type="button"
                data-testid="catalog-chat-seller-btn"
                onClick={() => setChatShopOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold bg-ink px-3.5 py-1.5 text-xs font-bold text-champagne transition hover:bg-ink/90"
              >
                <MessageCircle className="size-3.5 text-gold" />
                <span>{t("contactSeller")}</span>
              </button>
              <button
                type="button"
                onClick={() => updateSearch({ shop: "" })}
                className="inline-flex items-center gap-1.5 rounded-full bg-champagne/50 px-3.5 py-1.5 text-xs font-medium text-ink"
              >
                {t("clearShopFilter")} <X className="size-3.5" />
              </button>
            </>
          )}
          {search.highlight && (
            <button
              type="button"
              onClick={() => updateSearch({ highlight: "" })}
              className="inline-flex items-center gap-1.5 rounded-full bg-champagne/50 px-3.5 py-1.5 text-xs font-medium text-ink"
            >
              {t("clearStoryFilter")} <X className="size-3.5" />
            </button>
          )}
          <p className="text-xs text-muted-foreground tabular-nums">
            {filtered.length} {t("availableModelsSuffix")}
          </p>
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10">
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
      ) : (
        <div
          data-testid="catalog-empty-state"
          className="my-12 rounded-3xl border border-dashed border-[#C8A24A]/50 bg-[#FAF8F5] px-6 py-14 text-center shadow-xs"
        >
          <div className="mx-auto grid size-14 place-items-center rounded-full border border-[#C8A24A]/45 bg-[#0B132B] text-[#F5D77F] shadow-sm">
            <Search className="size-6" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-[#0B132B]">
            {trimmedQuery
              ? locale === "fr"
                ? "Aucun produit correspondant trouvé"
                : locale === "en"
                  ? "No matching products found"
                  : locale === "tr"
                    ? "Eşleşen ürün bulunamadı"
                    : locale === "zh"
                      ? "未找到匹配商品"
                      : "لم نجد منتجات مطابقة"
              : activeShop?.isUserCreated
                ? t("emptyNewShopTitle")
                : search.category !== "all" &&
                    !products.some((product) => product.category === search.category)
                  ? t("emptyComingSoon")
                  : t("emptyNotFoundTitle")}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#0B132B]/70">
            {trimmedQuery
              ? locale === "fr"
                ? "Essayez un mot plus court ou effacez la recherche pour afficher toute la collection."
                : locale === "en"
                  ? "Try a shorter keyword or clear the search to view all available products."
                  : locale === "tr"
                    ? "Daha kısa bir kelime deneyin veya tüm ürünleri görmek için aramayı temizleyin."
                    : locale === "zh"
                      ? "请尝试更简短的关键词，或清除搜索以查看全部商品。"
                      : "جرّب كلمة أقصر أو اضغط على مسح البحث لعرض جميع المنتجات المتوفرة."
              : t("emptyNotFoundSub")}
          </p>
          <Button
            type="button"
            variant="outline"
            data-testid="catalog-empty-clear-btn"
            className="mt-5 rounded-full border-[#C8A24A] bg-[#0B132B] px-6 font-bold text-[#F5D77F] hover:bg-[#162447] hover:text-[#FAF8F5]"
            onClick={() => {
              if (trimmedQuery) {
                updateSearch({ q: "" });
              } else {
                void navigate({ to: ".", search: {} });
              }
            }}
          >
            {trimmedQuery
              ? locale === "fr"
                ? "Effacer la recherche"
                : locale === "en"
                  ? "Clear search"
                  : locale === "tr"
                    ? "Aramayı temizle"
                    : locale === "zh"
                      ? "清除搜索"
                      : "مسح البحث"
              : t("showAllProductsAndPavilions")}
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
