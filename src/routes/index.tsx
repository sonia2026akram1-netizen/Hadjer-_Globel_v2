import { Suspense, lazy, useEffect, useMemo, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { createFileRoute, useNavigate, type ErrorComponentProps } from "@tanstack/react-router";
import type { Product } from "@/lib/catalog-core";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { getPublicActiveShops, getPublicShopFlags } from "@/lib/public-store.functions";
import { getShopReviewsSummaries } from "@/lib/reviews.functions";
import type { PublicShopFlag } from "@/lib/commerce-shared";
import type { ShopReviewsMap } from "@/lib/reviews-shared";
import { loadCachedShopFlags, saveCachedCatalog, saveCachedShopFlags } from "@/lib/offline-cache";
import {
  INITIAL_MALL_SHOPS,
  loadCustomShops,
  saveCustomShops,
  type MallPavilionKey,
  type MallShop,
  type PavilionId,
} from "@/lib/mall";
import {
  getMerchantVerification,
  subscribeMerchantVerification,
} from "@/lib/merchant-verification";
import { SiteHeader } from "@/components/site-header";
import { StoreHero } from "@/components/store-hero";
import { PavilionShopsSection } from "@/components/pavilion-shops-section";
import { ValueStrip, HowItWorks, SiteFooter } from "@/components/store-sections";
import { CatalogSection } from "@/components/catalog-section";
import { CommercePanels } from "@/components/commerce-panels";
import { FloatingActions } from "@/components/floating-actions";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";

const OpenShopDialog = lazy(() =>
  import("@/components/open-shop-dialog").then((m) => ({ default: m.OpenShopDialog })),
);
const QuickView = lazy(() =>
  import("@/components/quick-view").then((m) => ({ default: m.QuickView })),
);

const VALID_PAVILIONS = new Set<PavilionId>(["all", "dz", "cn", "tr", "fr", "tn"]);

function optStr(val: unknown): string | undefined {
  return typeof val === "string" ? val : undefined;
}

function validateStoreSearch(raw: Record<string, unknown>): {
  q?: string | undefined;
  category?: string | undefined;
  highlight?: string | undefined;
  sort?: string | undefined;
  pavilion?: PavilionId | undefined;
  shop?: string | undefined;
} {
  const pav = raw["pavilion"];
  return {
    q: optStr(raw["q"]),
    category: optStr(raw["category"]),
    highlight: optStr(raw["highlight"]),
    sort: optStr(raw["sort"]),
    pavilion:
      typeof pav === "string" && VALID_PAVILIONS.has(pav as PavilionId)
        ? (pav as PavilionId)
        : undefined,
    shop: optStr(raw["shop"]),
  };
}

export const Route = createFileRoute("/")({
  validateSearch: validateStoreSearch,
  loaderDeps: ({ search }) => ({ shop: search.shop }),
  loader: async ({ context, deps }) => {
    const [products, serverShops] = await Promise.all([
      context.queryClient.ensureQueryData(catalogQueryOptions),
      getPublicActiveShops().catch(() => [] as MallShop[]),
    ]);
    const shop = deps.shop
      ? (serverShops.find((s) => s.id === deps.shop) ??
        INITIAL_MALL_SHOPS.find((s) => s.id === deps.shop) ??
        null)
      : null;
    const envOrigin =
      typeof process !== "undefined"
        ? (process.env["APP_URL"] ?? "").trim().replace(/\/+$/, "")
        : "";
    const origin =
      envOrigin ||
      (typeof window !== "undefined" && window.location?.origin ? window.location.origin : "");
    return { productsCount: products.length, shop, origin, serverShops };
  },
  head: ({ loaderData }) => {
    const shop = loaderData?.shop;
    const origin = loaderData?.origin ?? "";
    const title = shop
      ? `${shop.name} | هاجر مول العالمي`
      : "هاجر مول العالمي | تأجير المحلات وأجنحة التسوق الدولية";
    const description = shop
      ? `${shop.specialty} — ${shop.city}. تسوّق مباشرة من محل ${shop.name} داخل هاجر مول العالمي.`
      : "تسوّق من محلات الجزائر، الصين، تركيا، فرنسا وتونس أو افتح محلك في المول.";
    const rawImg = shop?.image || "/assets/aistudio/hadjer-mall-header_e44629df.png";
    const ogImage = rawImg.startsWith("http")
      ? rawImg
      : origin
        ? `${origin}${rawImg.startsWith("/") ? rawImg : `/${rawImg}`}`
        : rawImg;
    const ogUrl = shop ? `${origin}/?shop=${encodeURIComponent(shop.id)}` : origin || "/";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: ogUrl },
        { property: "og:image", content: ogImage },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: ogImage },
      ],
    };
  },
  component: StorefrontPage,
  pendingComponent: StorefrontPending,
  errorComponent: StorefrontError,
  notFoundComponent: StorefrontNotFound,
});

function StorefrontNotFound() {
  const { dir, t } = useLanguage();
  return (
    <div dir={dir} className="p-12 text-center">
      {t("notFoundTitle")}
    </div>
  );
}

function StorefrontPage() {
  const { locale, dir } = useLanguage();
  const { data: products } = useSuspenseQuery(catalogQueryOptions);
  const loaderData = Route.useLoaderData();
  const navigate = useNavigate({ from: "/" });
  const rawSearch = Route.useSearch();
  const search = {
    q: rawSearch.q ?? "",
    category: rawSearch.category ?? "all",
    highlight: rawSearch.highlight ?? "",
    sort: rawSearch.sort ?? "featured",
    pavilion: rawSearch.pavilion ?? ("all" as PavilionId),
    shop: rawSearch.shop ?? "",
  };
  const fetchFlagsFn = useServerFn(getPublicShopFlags);
  const fetchActiveShopsFn = useServerFn(getPublicActiveShops);
  const fetchReviewsFn = useServerFn(getShopReviewsSummaries);

  const [serverShops, setServerShops] = useState<MallShop[]>(() => loaderData.serverShops ?? []);
  const [customShops, setCustomShops] = useState<MallShop[]>([]);
  const [shopFlags, setShopFlags] = useState<PublicShopFlag[]>([]);
  const [shopReviews, setShopReviews] = useState<ShopReviewsMap>({});
  const [verificationTick, setVerificationTick] = useState(0);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [rentDialogOpen, setRentDialogOpen] = useState(false);
  const [rentDefaultPavilion, setRentDefaultPavilion] = useState<MallPavilionKey>("dz");

  useEffect(() => {
    let active = true;
    void fetchReviewsFn()
      .then((map) => {
        if (active && map && typeof map === "object") {
          setShopReviews(map);
        }
      })
      .catch(() => {
        // Silently hide reviews if table or backend is unavailable
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return subscribeMerchantVerification(() => setVerificationTick((n) => n + 1));
  }, []);

  useEffect(() => {
    saveCachedCatalog(products);
  }, [products]);

  useEffect(() => {
    let active = true;
    setCustomShops(loadCustomShops());

    const syncFlags = () => {
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        const cachedFlags = loadCachedShopFlags();
        if (active && cachedFlags.length > 0) {
          setShopFlags(cachedFlags);
        }
        return;
      }

      void fetchFlagsFn()
        .then((flags) => {
          saveCachedShopFlags(flags);
          if (active) setShopFlags(flags);
        })
        .catch(() => {
          const cachedFlags = loadCachedShopFlags();
          if (active && cachedFlags.length > 0) {
            setShopFlags(cachedFlags);
          }
        });

      void fetchActiveShopsFn()
        .then((shopsList) => {
          if (active && Array.isArray(shopsList)) {
            setServerShops(shopsList);
          }
        })
        .catch(() => {
          // Keep SSR loader shops or fallback list on transient network error
        });
    };

    syncFlags();
    window.addEventListener("online", syncFlags);
    return () => {
      active = false;
      window.removeEventListener("online", syncFlags);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const allShops = useMemo(() => {
    void verificationTick;
    const flagMap = new Map(shopFlags.map((f) => [f.id, f]));
    const deduped = new Map<string, MallShop>();
    for (const shop of [...serverShops, ...customShops, ...INITIAL_MALL_SHOPS]) {
      if (!deduped.has(shop.id)) {
        deduped.set(shop.id, shop);
      }
    }
    return [...deduped.values()]
      .filter((shop) => flagMap.get(shop.id)?.isActive !== false)
      .map((shop) => {
        const flag = flagMap.get(shop.id);
        const verification = getMerchantVerification(shop.id);
        const isVerified = verification
          ? verification.isVerified
          : Boolean(shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime");
        return {
          ...shop,
          ...(flag ? { isVip: flag.isVip } : {}),
          isVerified,
        };
      });
  }, [serverShops, customShops, shopFlags, verificationTick]);

  const selectPavilion = (pavilion: PavilionId) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, pavilion, shop: "" }),
      replace: true,
      resetScroll: false,
    });
    window.setTimeout(() => {
      document.getElementById("mall-shops")?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  };

  const selectShop = (shopId: string) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, shop: shopId }),
      replace: true,
      resetScroll: false,
    });
  };

  const updateQuery = (q: string) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, q }),
      replace: true,
      resetScroll: false,
    });
  };

  const selectShopFromSearch = (shopId: string) => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, shop: shopId, q: "" }),
      replace: true,
      resetScroll: false,
    });
    window.setTimeout(() => {
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  };

  const openRentShop = (pavilion?: MallPavilionKey) => {
    setRentDefaultPavilion(pavilion ?? (search.pavilion === "all" ? "dz" : search.pavilion));
    setRentDialogOpen(true);
  };

  const handleShopCreated = (shop: MallShop) => {
    setCustomShops((current) => {
      const next = [shop, ...current];
      saveCustomShops(next);
      return next;
    });
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, pavilion: shop.pavilion, shop: "" }),
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <div dir={dir} lang={locale} className="storefront min-h-screen overflow-x-clip">
      <SiteHeader
        activePavilion={search.pavilion}
        onSelectPavilion={selectPavilion}
        onOpenRentShop={() => openRentShop()}
        searchProps={{
          shops: allShops,
          products,
          queryValue: search.q,
          onQueryChange: updateQuery,
          onSelectShop: selectShopFromSearch,
          onSelectProduct: (product) => setQuickViewProduct(product),
        }}
      />
      <main>
        <StoreHero
          shops={allShops}
          products={products}
          activePavilion={search.pavilion}
          searchQuery={search.q}
          onQueryChange={updateQuery}
          onSelectPavilion={selectPavilion}
          onSelectShop={selectShopFromSearch}
          onSelectProduct={(product) => setQuickViewProduct(product)}
          onOpenRentShop={() => openRentShop()}
        />
        <PavilionShopsSection
          pavilion={search.pavilion}
          shops={allShops}
          products={products}
          activeShopId={search.shop}
          searchQuery={search.q}
          shopReviews={shopReviews}
          onSelectShop={selectShop}
          onOpenRentShop={openRentShop}
        />
        <CatalogSection
          products={products}
          shops={allShops}
          activePavilion={search.pavilion}
          activeShopId={search.shop}
          shopReviews={shopReviews}
          onSelectProduct={(product) => setQuickViewProduct(product)}
        />
        <ValueStrip />
        <HowItWorks onOpenRentShop={() => openRentShop()} />
      </main>
      <SiteFooter />
      <FloatingActions />
      <CommercePanels />
      {quickViewProduct && (
        <Suspense fallback={null}>
          <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
        </Suspense>
      )}
      {rentDialogOpen && (
        <Suspense fallback={null}>
          <OpenShopDialog
            open={rentDialogOpen}
            defaultPavilion={rentDefaultPavilion}
            onOpenChange={setRentDialogOpen}
            onShopCreated={handleShopCreated}
          />
        </Suspense>
      )}
    </div>
  );
}

function StorefrontPending() {
  const { dir, t } = useLanguage();
  return (
    <div
      dir={dir}
      className="min-h-screen animate-pulse bg-background"
      aria-label={t("mallBrandName")}
    >
      <div className="h-9 bg-ink" />
      <div className="mx-auto h-16 max-w-7xl border-b" />
      <div className="mx-auto grid max-w-7xl gap-10 px-8 py-16 lg:grid-cols-2">
        <div className="space-y-5 py-12">
          <div className="h-5 w-40 rounded bg-muted" />
          <div className="h-14 w-full rounded bg-muted" />
          <div className="h-14 w-4/5 rounded bg-muted" />
          <div className="h-12 w-44 rounded-full bg-muted" />
        </div>
        <div className="mx-auto aspect-[4/3] w-full rounded-3xl bg-champagne/50" />
      </div>
    </div>
  );
}

function StorefrontError({ error, reset }: ErrorComponentProps) {
  const { dir, t } = useLanguage();
  console.error(error);
  return (
    <div dir={dir} className="flex min-h-screen items-center justify-center px-5 text-center">
      <div>
        <h1 className="text-xl font-semibold">{t("errorPageTitle")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t("errorPageDesc")}</p>
        <Button className="mt-5 rounded-full" onClick={reset}>
          {t("retryBtn")}
        </Button>
      </div>
    </div>
  );
}
