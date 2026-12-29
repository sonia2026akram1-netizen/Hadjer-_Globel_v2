import { MessageCircle, Search, X } from "lucide-react";
import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { getCategoryLabel, type Product } from "@/lib/catalog-core";
import { getProductShop, isDemoShop, type MallShop, type PavilionId } from "@/lib/mall";
import {
  localizeCategory,
  localizeFabric,
  localizePavilion,
  localizeProductName,
  localizeShop,
} from "@/lib/translations";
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

  const query = search.q.trim().toLocaleLowerCase(locale);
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

  const openProduct = (product: Product) => {
    if (onSelectProduct) {
      onSelectProduct(product);
    } else {
      setSelected(product);
    }
  };

  const filtered = useMemo(() => {
    const result = products.filter((product) => {
      const rawShop = getProductShop(product.code, shops);
      const localizedShop = rawShop ? localizeShop(rawShop, locale) : undefined;
      const matchesPavilion = activePavilion === "all" || rawShop?.pavilion === activePavilion;
      const matchesShop = !activeShopId || rawShop?.id === activeShopId;
      const matchesCategory = search.category === "all" || product.category === search.category;
      const matchesHighlight =
        !search.highlight ||
        product.tags.includes(search.highlight) ||
        (search.highlight === "new" && product.status === "new");
      const matchesQuery =
        !query ||
        product.name.toLocaleLowerCase("ar").includes(query) ||
        localizeProductName(product, locale).toLocaleLowerCase(locale).includes(query) ||
        product.code.toLocaleLowerCase().includes(query) ||
        product.fabric.toLocaleLowerCase("ar").includes(query) ||
        localizeFabric(product.fabric, locale).toLocaleLowerCase(locale).includes(query) ||
        getCategoryLabel(product.category).toLocaleLowerCase("ar").includes(query) ||
        localizeCategory(product.category, locale).toLocaleLowerCase(locale).includes(query) ||
        (rawShop?.name.toLocaleLowerCase("ar").includes(query) ?? false) ||
        (localizedShop?.name.toLocaleLowerCase(locale).includes(query) ?? false);
      return matchesPavilion && matchesShop && matchesCategory && matchesHighlight && matchesQuery;
    });
    return [...result].sort((a, b) => {
      const aShop = getProductShop(a.code, shops);
      const bShop = getProductShop(b.code, shops);
      const vipDiff = Number(Boolean(bShop?.isVip)) - Number(Boolean(aShop?.isVip));
      return vipDiff !== 0 ? vipDiff : a.sort_order - b.sort_order;
    });
  }, [
    products,
    shops,
    activePavilion,
    activeShopId,
    query,
    search.category,
    search.highlight,
    locale,
  ]);

  useEffect(
    () => setVisibleCount(12),
    [query, activePavilion, activeShopId, search.category, search.highlight],
  );
  const visible = filtered.slice(0, visibleCount);
  const activeShopPavilion = activeShop ? localizePavilion(activeShop.pavilion, locale) : null;
  const [chatShopOpen, setChatShopOpen] = useState(false);
  const [chatProduct, setChatProduct] = useState<Product | null>(null);

  return (
    <section id="catalog" dir={dir} className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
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

      {search.q && (
        <div
          data-testid="search-results-banner"
          className="mb-8 flex items-center justify-between rounded-2xl border border-gold/40 bg-champagne/25 px-4 py-3 text-xs font-bold text-ink shadow-sm"
        >
          <div className="flex items-center gap-2">
            <Search className="size-4 text-gold" />
            <span>
              {locale === "ar"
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
            onClick={() => updateSearch({ q: "" })}
            className="rounded-full bg-ink px-3 py-1 text-[11px] text-champagne hover:bg-ink/90"
          >
            {locale === "ar"
              ? "إلغاء البحث"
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
                : activePavilion === "all"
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
        <div className="my-14 rounded-3xl border border-dashed bg-card px-6 py-14 text-center">
          <Search className="mx-auto size-7 text-gold" />
          <h3 className="mt-4 text-lg font-semibold">
            {activeShop?.isUserCreated
              ? t("emptyNewShopTitle")
              : search.category !== "all" &&
                  !products.some((product) => product.category === search.category)
                ? t("emptyComingSoon")
                : t("emptyNotFoundTitle")}
          </h3>
          <p className="mt-2 text-xs text-muted-foreground">{t("emptyNotFoundSub")}</p>
          <Button
            variant="outline"
            className="mt-5 rounded-full"
            onClick={() =>
              void navigate({
                to: ".",
                search: {},
              })
            }
          >
            {t("showAllProductsAndPavilions")}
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
