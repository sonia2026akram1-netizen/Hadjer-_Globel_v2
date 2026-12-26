import { Camera, Crown, Search, Store, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getCategoryLabel, type Product } from "@/lib/catalog-core";
import { getProductShop, sortShopsVipFirst, type MallShop } from "@/lib/mall";
import { formatMarketPrice } from "@/lib/pricing";
import { localizeCategory, localizeProductName, localizeShop } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { useMarket } from "./market-provider";
import { useShippingConfig } from "./shipping-config-provider";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function SmartMallSearchBar({
  shops,
  products,
  queryValue,
  onQueryChange,
  onSelectShop,
  onSelectProduct,
  className,
}: {
  shops: MallShop[];
  products: Product[];
  queryValue: string;
  onQueryChange: (nextQuery: string) => void;
  onSelectShop: (shopId: string) => void;
  onSelectProduct: (product: Product) => void;
  className?: string;
}) {
  const { locale, t } = useLanguage();
  const { marketCurrency } = useMarket();
  const { getProductCurrencyPrice } = useShippingConfig();

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFileName, setImageFileName] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const normalizedQuery = queryValue.trim().toLocaleLowerCase(locale);
  const normalizedImageHint = imageFileName.trim().toLocaleLowerCase(locale);

  useEffect(() => {
    const handleOutside = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleImageSelected = (file: File | undefined) => {
    if (!file) return;
    setImageFileName(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = typeof e.target?.result === "string" ? e.target.result : null;
      if (dataUrl) {
        setImagePreview(dataUrl);
        setDropdownOpen(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExecuteSearch = () => {
    setDropdownOpen(false);
    if (dropdownResults.matchingShops.length > 0 && dropdownResults.matchingProducts.length === 0) {
      document.getElementById("mall-shops")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const catalogEl = document.getElementById("catalog") ?? document.getElementById("mall-shops");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const quickSuggestions =
    locale === "fr"
      ? ["Robe", "Pyjama", "Enfant", "Tablier", "Istanbul", "Paris"]
      : locale === "en"
        ? ["Dress", "Pajamas", "Kids", "Apron", "Istanbul", "Paris"]
        : ["فستان", "بيجامة", "أطفال", "مئزر", "إسطنبول", "باريس"];

  const dropdownResults = useMemo(() => {
    if (!normalizedQuery && !imagePreview) {
      return { matchingShops: [] as MallShop[], matchingProducts: [] as Product[] };
    }

    const filteredShops = shops.filter((rawShop) => {
      if (!normalizedQuery) return Boolean(imagePreview);
      const shop = localizeShop(rawShop, locale);
      return (
        rawShop.name.toLocaleLowerCase("ar").includes(normalizedQuery) ||
        shop.name.toLocaleLowerCase(locale).includes(normalizedQuery) ||
        rawShop.specialty.toLocaleLowerCase("ar").includes(normalizedQuery) ||
        shop.specialty.toLocaleLowerCase(locale).includes(normalizedQuery) ||
        rawShop.city.toLocaleLowerCase("ar").includes(normalizedQuery) ||
        shop.city.toLocaleLowerCase(locale).includes(normalizedQuery)
      );
    });
    const matchingShops = sortShopsVipFirst(filteredShops).map((s) => localizeShop(s, locale));

    const hintTokens = normalizedImageHint.split(/\s+/).filter((tok) => tok.length >= 2);
    const filteredProducts = products.filter((product) => {
      const rawShop = getProductShop(product.code, shops);
      const localizedShop = rawShop ? localizeShop(rawShop, locale) : undefined;
      if (!normalizedQuery) return Boolean(imagePreview);
      return (
        product.name.toLocaleLowerCase("ar").includes(normalizedQuery) ||
        product.code.toLocaleLowerCase().includes(normalizedQuery) ||
        product.fabric.toLocaleLowerCase("ar").includes(normalizedQuery) ||
        getCategoryLabel(product.category).toLocaleLowerCase("ar").includes(normalizedQuery) ||
        localizeCategory(product.category, locale)
          .toLocaleLowerCase(locale)
          .includes(normalizedQuery) ||
        (rawShop?.name.toLocaleLowerCase("ar").includes(normalizedQuery) ?? false) ||
        (localizedShop?.name.toLocaleLowerCase(locale).includes(normalizedQuery) ?? false)
      );
    });

    const matchingProducts = [...filteredProducts].sort((a, b) => {
      const aShop = getProductShop(a.code, shops);
      const bShop = getProductShop(b.code, shops);
      const vipDiff = Number(Boolean(bShop?.isVip)) - Number(Boolean(aShop?.isVip));
      if (vipDiff !== 0) return vipDiff;

      if (hintTokens.length > 0) {
        const aHay = `${a.name} ${a.code} ${a.fabric}`.toLocaleLowerCase("ar");
        const bHay = `${b.name} ${b.code} ${b.fabric}`.toLocaleLowerCase("ar");
        const aScore = hintTokens.reduce((s, tok) => s + (aHay.includes(tok) ? 1 : 0), 0);
        const bScore = hintTokens.reduce((s, tok) => s + (bHay.includes(tok) ? 1 : 0), 0);
        if (bScore !== aScore) return bScore - aScore;
      }

      return a.sort_order - b.sort_order;
    });

    return { matchingShops, matchingProducts };
  }, [normalizedQuery, imagePreview, normalizedImageHint, shops, products, locale]);

  const hasTyped = Boolean(normalizedQuery || imagePreview);
  const totalMatches =
    dropdownResults.matchingShops.length + dropdownResults.matchingProducts.length;
  const showDropdown = dropdownOpen;

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div className="mx-auto flex max-w-3xl flex-col gap-2">
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={handleExecuteSearch}
            aria-label={t("searchExecuteBtn") || "تنفيذ البحث"}
            title={t("searchExecuteTitle") || "ابحث"}
            className="absolute start-3 z-10 grid size-9 place-items-center rounded-full text-gold transition hover:bg-gold/20 sm:start-3.5"
          >
            <Search className="size-5" />
          </button>
          <Input
            value={queryValue}
            onFocus={() => setDropdownOpen(true)}
            onChange={(event) => {
              onQueryChange(event.target.value);
              setDropdownOpen(true);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleExecuteSearch();
              }
            }}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchInputAria")}
            className={cn(
              "h-13 rounded-2xl border-2 border-gold/45 bg-card ps-12 text-base font-medium shadow-md focus-visible:ring-gold sm:h-14 sm:ps-13",
              imagePreview ? "pe-28 sm:pe-32" : queryValue ? "pe-24 sm:pe-26" : "pe-14 sm:pe-16",
            )}
          />
          <div className="absolute end-2 flex items-center gap-1.5 sm:end-2.5">
            {imagePreview && (
              <div className="relative flex items-center">
                <img
                  src={imagePreview}
                  alt={t("searchImagePreviewAlt")}
                  className="size-9 rounded-xl border border-gold object-cover shadow-xs"
                />
                <button
                  type="button"
                  aria-label={t("searchRemoveImage")}
                  onClick={() => {
                    setImagePreview(null);
                    setImageFileName("");
                  }}
                  className="absolute -end-1 -top-1 grid size-4 place-items-center rounded-full bg-ink text-ink-foreground shadow-xs"
                >
                  <X className="size-2.5" />
                </button>
              </div>
            )}
            {queryValue && (
              <button
                type="button"
                aria-label={t("searchClear")}
                onClick={() => {
                  onQueryChange("");
                  if (!imagePreview) setDropdownOpen(false);
                }}
                className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            )}
            <button
              type="button"
              aria-label={t("searchCameraAria")}
              title={t("searchCameraTitle")}
              onClick={() => fileInputRef.current?.click()}
              className="grid size-10 place-items-center rounded-xl border border-gold/45 bg-ink text-gold shadow-sm transition-colors hover:bg-gold hover:text-ink"
            >
              <Camera className="size-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                handleImageSelected(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>
        </div>

        {/* Instant Dropdown Results or No Matches message */}
        {showDropdown && (
          <div
            data-testid="search-results-dropdown"
            className="absolute inset-x-0 top-full z-50 mt-1.5 max-h-72 overflow-y-auto rounded-2xl border border-gold/45 bg-card p-3 shadow-2xl backdrop-blur-md sm:mt-2 sm:max-h-96"
            role="region"
            aria-label={t("searchResultsAria")}
          >
            {imagePreview && (
              <div className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-gold/40 bg-ink px-3 py-2 text-[11px] font-bold text-champagne">
                <div className="flex min-w-0 items-center gap-2">
                  <img
                    src={imagePreview}
                    alt={t("searchImagePreviewAlt")}
                    className="size-7 shrink-0 rounded-md border border-gold/60 object-cover"
                  />
                  <span className="truncate">
                    {t("searchImageMatchHeader")}
                    {imageFileName ? ` — ${imageFileName}` : ""}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(null);
                    setImageFileName("");
                    setDropdownOpen(false);
                  }}
                  className="shrink-0 text-gold hover:underline"
                >
                  {t("searchClose")}
                </button>
              </div>
            )}

            {!hasTyped ? (
              <div className="space-y-2 px-1 py-1">
                <p className="text-[11px] font-extrabold text-gold">
                  {locale === "fr"
                    ? "Suggestions rapides"
                    : locale === "en"
                      ? "Quick suggestions"
                      : "اقتراحات بحث سريعة:"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {quickSuggestions.map((keyword) => (
                    <button
                      key={keyword}
                      type="button"
                      onClick={() => {
                        onQueryChange(keyword);
                        setDropdownOpen(true);
                      }}
                      className="rounded-full border border-gold/40 bg-champagne/25 px-3 py-1 text-xs font-bold text-ink transition hover:border-gold hover:bg-gold/25"
                    >
                      {keyword}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 rounded-full border border-gold/55 bg-ink px-3 py-1 text-xs font-bold text-champagne transition hover:bg-ink/90"
                  >
                    <Camera className="size-3.5 text-gold" />
                    <span>
                      {locale === "fr"
                        ? "Chercher par photo"
                        : locale === "en"
                          ? "Search by image"
                          : "ابحث بصورة"}
                    </span>
                  </button>
                </div>
              </div>
            ) : totalMatches === 0 ? (
              <div className="py-6 text-center">
                <p className="text-xs font-bold text-foreground">
                  {locale === "ar"
                    ? "عذراً، لم يتم العثور على منتجات مطابقة، جرب كلمات أخرى"
                    : locale === "fr"
                      ? "Désolé, aucun produit correspondant trouvé, essayez d'autres mots"
                      : "Sorry, no matching products found, try other keywords"}
                </p>
                <Button
                  type="button"
                  onClick={() => {
                    onQueryChange("");
                    setImagePreview(null);
                    setImageFileName("");
                    setDropdownOpen(false);
                  }}
                  className="mt-3 rounded-full border border-gold bg-ink px-4 py-1.5 text-xs font-bold text-champagne hover:bg-ink/90"
                >
                  {locale === "ar"
                    ? "عرض كل المنتجات"
                    : locale === "fr"
                      ? "Voir tous les produits"
                      : "View all products"}
                </Button>
              </div>
            ) : (
              <>
                {dropdownResults.matchingShops.length > 0 && (
                  <div className="mb-3">
                    <p className="px-2 pb-1.5 text-[11px] font-extrabold text-gold">
                      {t("searchMatchingShops")}
                    </p>
                    <div className="space-y-1">
                      {dropdownResults.matchingShops.slice(0, 6).map((shop) => (
                        <button
                          key={shop.id}
                          type="button"
                          onClick={() => {
                            onSelectShop(shop.id);
                            setImagePreview(null);
                            setImageFileName("");
                            setDropdownOpen(false);
                          }}
                          className="flex w-full items-center justify-between gap-3 rounded-xl p-2 text-start transition-colors hover:bg-champagne/20"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <img
                              src={shop.image}
                              alt={shop.name}
                              className="size-9 shrink-0 rounded-lg border object-cover"
                            />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <p className="truncate text-xs font-bold text-foreground">
                                  {localizeShop(shop, locale).name}
                                </p>
                                {shop.isVip && (
                                  <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-extrabold text-ink">
                                    <Crown className="size-2.5" /> {t("vipBadge")}
                                  </span>
                                )}
                                {(shop.isVerified ||
                                  shop.isLifetimeLicense ||
                                  shop.planId === "lifetime") && (
                                  <VerifiedMerchantBadge
                                    compact
                                    className="px-1.5 py-0 text-[8.5px]"
                                  />
                                )}
                              </div>
                              <p className="truncate text-[10px] text-muted-foreground">
                                {localizeShop(shop, locale).specialty}
                              </p>
                            </div>
                          </div>
                          <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-ink">
                            <Store className="size-3 text-gold" /> {t("enterShop")}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {dropdownResults.matchingProducts.length > 0 && (
                  <div>
                    <p className="px-2 pb-1.5 text-[11px] font-extrabold text-gold">
                      {t("searchMatchingProducts")}
                    </p>
                    <div className="space-y-1">
                      {dropdownResults.matchingProducts.slice(0, 8).map((product) => {
                        const rawShop = getProductShop(product.code, shops);
                        const shop = rawShop ? localizeShop(rawShop, locale) : undefined;
                        const displayPrice = getProductCurrencyPrice(
                          product,
                          product.unit_price,
                          marketCurrency,
                        );
                        return (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => {
                              onSelectProduct(product);
                              setImagePreview(null);
                              setImageFileName("");
                              setDropdownOpen(false);
                            }}
                            className="flex w-full items-center justify-between gap-3 rounded-xl p-2 text-start transition-colors hover:bg-champagne/20"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="size-10 shrink-0 rounded-lg border object-cover"
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <p className="truncate text-xs font-bold text-foreground">
                                    {localizeProductName(product, locale)}
                                  </p>
                                  {shop?.isVip && (
                                    <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-gold/90 px-1.5 py-0.5 text-[9px] font-extrabold text-ink">
                                      <Crown className="size-2.5" /> {t("vipBadge")}
                                    </span>
                                  )}
                                </div>
                                <p className="truncate text-[10px] text-muted-foreground">
                                  {shop ? localizeShop(shop, locale).name : t("heroSlide1Label")} •{" "}
                                  <span dir="ltr" className="font-mono whitespace-nowrap shrink-0">
                                    {product.code}
                                  </span>
                                </p>
                              </div>
                            </div>
                            <span className="shrink-0 text-xs font-extrabold text-ink tabular-nums">
                              {formatMarketPrice(displayPrice, marketCurrency)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
