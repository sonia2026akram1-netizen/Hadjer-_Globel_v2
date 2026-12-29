import { useServerFn } from "@tanstack/react-start";
import { Camera, Crown, LoaderCircle, Mic, Search, Sparkles, Square, Store, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useVoiceRecorder } from "@/hooks/use-voice-recorder";
import {
  smartSearchWithGemini,
  voiceSearchWithGemini,
  type SmartSearchResponse,
} from "@/lib/ai-search.functions";
import { clothingSubcategoryOptions, getCategoryLabel, type Product } from "@/lib/catalog-core";
import { compressImageFile } from "@/lib/image-compress";
import { getProductShop, type MallShop } from "@/lib/mall";
import { formatMarketPrice } from "@/lib/pricing";
import {
  localizeCategory,
  localizeColor,
  localizeFabric,
  localizeProductName,
  localizeShop,
  type AppLocale,
} from "@/lib/translations";

function normalizeSearchText(value: string, locale: AppLocale): string {
  return value
    .trim()
    .toLocaleLowerCase(locale)
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/[ةه](?=$|\s)/g, "ا");
}

function getSubcategoryLabelAr(subcategory: string): string {
  return clothingSubcategoryOptions.find((opt) => opt.value === subcategory)?.label ?? subcategory;
}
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
  const { locale, dir, t } = useLanguage();
  const { marketCurrency } = useMarket();
  const { getProductCurrencyPrice } = useShippingConfig();

  const smartSearchFn = useServerFn(smartSearchWithGemini);
  const voiceSearchFn = useServerFn(voiceSearchWithGemini);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFileName, setImageFileName] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiErrorVersion, setAiErrorVersion] = useState(0);
  const [aiResult, setAiResult] = useState<SmartSearchResponse | null>(null);
  const [voiceTranscript, setVoiceTranscript] = useState("");

  const containerRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const aiRequestIdRef = useRef(0);

  const normalizedQuery = queryValue.trim().toLocaleLowerCase(locale);
  const normalizedImageHint = imageFileName.trim().toLocaleLowerCase(locale);

  const showAiError = (msg: string) => {
    setAiError(msg);
    setAiErrorVersion((v) => v + 1);
  };

  useEffect(() => {
    const handleOutside = (event: Event) => {
      const target = event.target as Node | null;
      if (
        containerRef.current &&
        target &&
        target.isConnected &&
        !containerRef.current.contains(target)
      ) {
        setDropdownOpen(false);
        setAiError(null);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setAiError(null);
      }
    };
    document.addEventListener("pointerdown", handleOutside, true);
    document.addEventListener("mousedown", handleOutside, true);
    document.addEventListener("touchstart", handleOutside, { capture: true, passive: true });
    document.addEventListener("click", handleOutside, true);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutside, true);
      document.removeEventListener("mousedown", handleOutside, true);
      document.removeEventListener("touchstart", handleOutside, true);
      document.removeEventListener("click", handleOutside, true);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    if (!dropdownOpen) {
      setAiError(null);
    }
  }, [dropdownOpen]);

  useEffect(() => {
    if (!aiError) return;
    const timer = window.setTimeout(() => {
      setAiError(null);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [aiError, aiErrorVersion]);

  const clearAiState = () => {
    aiRequestIdRef.current += 1;
    setAiLoading(false);
    setAiError(null);
    setAiResult(null);
    setVoiceTranscript("");
  };

  const runVoiceSearch = async (audioDataUrl: string) => {
    const reqId = ++aiRequestIdRef.current;
    setDropdownOpen(true);
    setAiLoading(true);
    setAiError(null);
    setAiResult(null);
    setVoiceTranscript("");

    try {
      const result = await voiceSearchFn({ data: { audioDataUrl, locale } });
      if (reqId !== aiRequestIdRef.current) return;
      if (result.transcript) {
        setVoiceTranscript(result.transcript);
        onQueryChange(result.transcript);
      }
      setAiResult({
        summary: result.summary,
        detectedAttributes: result.detectedAttributes,
        matchedProductCodes: result.matchedProductCodes,
        matchedShopIds: result.matchedShopIds,
      });
    } catch (err) {
      if (reqId !== aiRequestIdRef.current) return;
      showAiError(
        err instanceof Error
          ? err.message
          : locale === "fr"
            ? "Impossible d'analyser votre recherche vocale."
            : locale === "en"
              ? "Unable to process your voice search right now."
              : locale === "tr"
                ? "Sesli aramanız şu anda işlenemedi."
                : locale === "zh"
                  ? "暂时无法处理您的语音搜索，请重试。"
                  : "تعذر فهم البحث الصوتي حالياً، يرجى إعادة المحاولة.",
      );
    } finally {
      if (reqId === aiRequestIdRef.current) {
        setAiLoading(false);
      }
    }
  };

  const voice = useVoiceRecorder({
    maxDurationMs: 18_000,
    locale,
    onRecorded: (dataUrl) => void runVoiceSearch(dataUrl),
    onError: (msg) => {
      setDropdownOpen(true);
      showAiError(msg);
    },
  });

  const runGeminiSearch = async (params: { query?: string; imageDataUrl?: string }) => {
    const q = params.query?.trim();
    const img = params.imageDataUrl?.trim();
    if (!q && !img) return;

    const reqId = ++aiRequestIdRef.current;
    setDropdownOpen(true);
    setAiLoading(true);
    setAiError(null);
    setAiResult(null);

    try {
      const result = await smartSearchFn({
        data: {
          ...(q ? { query: q } : {}),
          ...(img ? { imageDataUrl: img } : {}),
          locale,
        },
      });
      if (reqId !== aiRequestIdRef.current) return;
      setAiResult(result);
    } catch (err) {
      if (reqId !== aiRequestIdRef.current) return;
      showAiError(
        err instanceof Error
          ? err.message
          : locale === "fr"
            ? "Impossible d'analyser la recherche intelligente pour le moment."
            : locale === "en"
              ? "Unable to run smart AI search right now."
              : locale === "tr"
                ? "Akıllı arama şu anda çalıştırılamıyor."
                : locale === "zh"
                  ? "暂时无法运行 AI 智能搜索，请重试。"
                  : "تعذر تنفيذ البحث الذكي حالياً، يرجى المحاولة مجدداً.",
      );
    } finally {
      if (reqId === aiRequestIdRef.current) {
        setAiLoading(false);
      }
    }
  };

  const handleImageSelected = async (file: File | undefined) => {
    if (!file) return;
    setImageFileName(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
    setDropdownOpen(true);
    setAiError(null);
    setAiResult(null);

    const compressed = await compressImageFile(file, { maxDimension: 960, quality: 0.8 });
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = typeof e.target?.result === "string" ? e.target.result : null;
      if (dataUrl) {
        setImagePreview(dataUrl);
        setDropdownOpen(true);
        void runGeminiSearch({
          imageDataUrl: dataUrl,
          ...(queryValue.trim() ? { query: queryValue.trim() } : {}),
        });
      }
    };
    reader.readAsDataURL(compressed.file);
  };

  const handleExecuteSearch = () => {
    if (
      queryValue.trim().split(/\s+/).length >= 2 &&
      dropdownResults.matchingProducts.length === 0
    ) {
      void runGeminiSearch({
        query: queryValue.trim(),
        ...(imagePreview ? { imageDataUrl: imagePreview } : {}),
      });
      return;
    }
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
        : locale === "tr"
          ? ["Elbise", "Pijama", "Çocuk", "Önlük", "İstanbul", "Paris"]
          : locale === "zh"
            ? ["连衣裙", "家居服", "童装", "围裙", "伊斯坦布尔", "巴黎"]
            : ["فستان", "بيجامة", "أطفال", "مئزر", "إسطنبول", "باريس"];

  const dropdownResults = useMemo(() => {
    const emptyCounts = new Map<string, number>();
    if (!normalizedQuery && !imagePreview && !aiResult) {
      return {
        matchingShops: [] as MallShop[],
        matchingProducts: [] as Product[],
        shopMatchCounts: emptyCounts,
      };
    }

    // Prioritize real Gemini visual/semantic matches when available
    if (aiResult) {
      const aiShopOrder = new Map(aiResult.matchedShopIds.map((id, idx) => [id, idx]));
      const aiProductOrder = new Map(aiResult.matchedProductCodes.map((code, idx) => [code, idx]));

      const matchedAiProducts = products
        .filter((p) => aiProductOrder.has(p.code))
        .sort((a, b) => (aiProductOrder.get(a.code) ?? 99) - (aiProductOrder.get(b.code) ?? 99));

      const aiShopCounts = new Map<string, number>();
      for (const p of matchedAiProducts) {
        const owner = getProductShop(p.code, shops);
        if (owner) {
          aiShopCounts.set(owner.id, (aiShopCounts.get(owner.id) ?? 0) + 1);
        }
      }

      const matchedAiShops = shops
        .filter((s) => aiShopOrder.has(s.id) || (aiShopCounts.get(s.id) ?? 0) > 0)
        .sort((a, b) => {
          const orderDiff = (aiShopOrder.get(a.id) ?? 999) - (aiShopOrder.get(b.id) ?? 999);
          if (orderDiff !== 0) return orderDiff;
          const vipDiff = Number(Boolean(b.isVip)) - Number(Boolean(a.isVip));
          if (vipDiff !== 0) return vipDiff;
          return (aiShopCounts.get(b.id) ?? 0) - (aiShopCounts.get(a.id) ?? 0);
        })
        .map((s) => localizeShop(s, locale));

      if (matchedAiShops.length > 0 || matchedAiProducts.length > 0) {
        return {
          matchingShops: matchedAiShops,
          matchingProducts: matchedAiProducts,
          shopMatchCounts: aiShopCounts,
        };
      }
    }

    const normQuery = normalizeSearchText(queryValue, locale);
    const hintTokens = normalizedImageHint.split(/\s+/).filter((tok) => tok.length >= 2);

    const filteredProducts = products.filter((product) => {
      if (!normQuery) return Boolean(imagePreview);
      const rawShop = getProductShop(product.code, shops);
      const localizedShop = rawShop ? localizeShop(rawShop, locale) : undefined;
      const haystacks = [
        product.name,
        product.name_fr ?? "",
        product.name_en ?? "",
        localizeProductName(product, locale),
        product.code,
        product.fabric,
        localizeFabric(product.fabric, locale),
        product.subcategory,
        getSubcategoryLabelAr(product.subcategory),
        getCategoryLabel(product.category),
        localizeCategory(product.category, locale),
        ...product.colors,
        ...product.colors.map((c) => localizeColor(c, locale)),
        ...product.tags,
        rawShop?.name ?? "",
        rawShop?.owner ?? "",
        rawShop?.specialty ?? "",
        rawShop?.city ?? "",
        localizedShop?.name ?? "",
        localizedShop?.owner ?? "",
        localizedShop?.specialty ?? "",
        localizedShop?.city ?? "",
      ];
      return haystacks.some((entry) => normalizeSearchText(entry, locale).includes(normQuery));
    });

    const matchingProducts = [...filteredProducts].sort((a, b) => {
      const aShop = getProductShop(a.code, shops);
      const bShop = getProductShop(b.code, shops);
      const vipDiff = Number(Boolean(bShop?.isVip)) - Number(Boolean(aShop?.isVip));
      if (vipDiff !== 0) return vipDiff;

      if (hintTokens.length > 0) {
        const aHay = `${a.name} ${a.code} ${a.fabric}`.toLocaleLowerCase(locale);
        const bHay = `${b.name} ${b.code} ${b.fabric}`.toLocaleLowerCase(locale);
        const aScore = hintTokens.reduce((s, tok) => s + (aHay.includes(tok) ? 1 : 0), 0);
        const bScore = hintTokens.reduce((s, tok) => s + (bHay.includes(tok) ? 1 : 0), 0);
        if (bScore !== aScore) return bScore - aScore;
      }

      return a.sort_order - b.sort_order;
    });

    const shopMatchCounts = new Map<string, number>();
    for (const product of matchingProducts) {
      const owner = getProductShop(product.code, shops);
      if (owner) {
        shopMatchCounts.set(owner.id, (shopMatchCounts.get(owner.id) ?? 0) + 1);
      }
    }

    const filteredShops = shops.filter((rawShop) => {
      if ((shopMatchCounts.get(rawShop.id) ?? 0) > 0) return true;
      if (!normQuery) return Boolean(imagePreview);
      const shop = localizeShop(rawShop, locale);
      return [
        rawShop.name,
        shop.name,
        rawShop.owner,
        shop.owner,
        rawShop.specialty,
        shop.specialty,
        rawShop.city,
        shop.city,
        rawShop.description,
        shop.description,
      ].some((entry) => normalizeSearchText(entry, locale).includes(normQuery));
    });

    const matchingShops = [...filteredShops]
      .sort((a, b) => {
        const vipDiff = Number(Boolean(b.isVip)) - Number(Boolean(a.isVip));
        if (vipDiff !== 0) return vipDiff;
        const countDiff = (shopMatchCounts.get(b.id) ?? 0) - (shopMatchCounts.get(a.id) ?? 0);
        if (countDiff !== 0) return countDiff;
        return Number(Boolean(b.isVerified)) - Number(Boolean(a.isVerified));
      })
      .map((s) => localizeShop(s, locale));

    return { matchingShops, matchingProducts, shopMatchCounts };
  }, [
    normalizedQuery,
    queryValue,
    imagePreview,
    normalizedImageHint,
    shops,
    products,
    locale,
    aiResult,
  ]);

  const hasTyped = Boolean(normalizedQuery || imagePreview);
  const totalMatches =
    dropdownResults.matchingShops.length + dropdownResults.matchingProducts.length;
  const showDropdown = dropdownOpen;

  return (
    <div ref={containerRef} dir={dir} className={cn("relative", className)}>
      <div className="mx-auto flex max-w-3xl flex-col gap-2">
        <div className="relative flex items-center">
          <button
            type="button"
            onClick={handleExecuteSearch}
            aria-label={t("searchExecuteBtn") || "تنفيذ البحث"}
            title={t("searchExecuteTitle") || "ابحث"}
            className="absolute start-3 z-10 grid size-9 place-items-center rounded-full text-[#C8A24A] transition hover:bg-[#C8A24A]/15 sm:start-3.5"
          >
            <Search className="size-5" />
          </button>
          <Input
            value={queryValue}
            onFocus={() => setDropdownOpen(true)}
            onChange={(event) => {
              onQueryChange(event.target.value);
              if (aiResult || aiError) clearAiState();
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
              "h-13 rounded-2xl border-2 border-[#C8A24A]/55 bg-[#FAF8F5]/95 ps-12 text-base font-medium text-[#0B132B] shadow-md placeholder:text-[#0B132B]/50 focus-visible:border-[#C8A24A] focus-visible:ring-[#C8A24A]/40 sm:h-14 sm:ps-13",
              imagePreview ? "pe-36 sm:pe-42" : queryValue ? "pe-32 sm:pe-36" : "pe-24 sm:pe-28",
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
                    clearAiState();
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
                  clearAiState();
                  if (!imagePreview) setDropdownOpen(false);
                }}
                className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted"
              >
                <X className="size-4" />
              </button>
            )}
            <button
              type="button"
              data-testid="search-voice-btn"
              aria-pressed={voice.recording}
              aria-label={
                voice.recording
                  ? locale === "fr"
                    ? "Arrêter l'enregistrement vocal"
                    : locale === "en"
                      ? "Stop voice search recording"
                      : locale === "tr"
                        ? "Sesli aramayı durdur"
                        : locale === "zh"
                          ? "停止语音搜索录音"
                          : "إيقاف التسجيل الصوتي"
                  : locale === "fr"
                    ? "Recherche vocale"
                    : locale === "en"
                      ? "Voice search"
                      : locale === "tr"
                        ? "Sesli arama"
                        : locale === "zh"
                          ? "语音搜索"
                          : "البحث الصوتي بالذكاء الاصطناعي"
              }
              title={
                locale === "fr"
                  ? "Parler pour chercher"
                  : locale === "en"
                    ? "Speak to search"
                    : locale === "tr"
                      ? "Aramak için konuşun"
                      : locale === "zh"
                        ? "语音搜索"
                        : "تحدث للبحث بالدارجة أو العربية أو الفرنسية"
              }
              onClick={() => void voice.start()}
              className={cn(
                "grid size-10 place-items-center rounded-xl border shadow-sm transition-colors",
                voice.recording
                  ? "animate-pulse border-destructive bg-destructive text-white"
                  : "border-[#C8A24A]/50 bg-[#FFFFFF] text-[#0B132B] hover:border-[#C8A24A] hover:bg-[#C8A24A] hover:text-[#0B132B]",
              )}
            >
              {voice.recording ? (
                <Square className="size-3.5 fill-current" />
              ) : (
                <Mic className="size-4" />
              )}
            </button>
            <button
              type="button"
              aria-label={t("searchCameraAria")}
              title={t("searchCameraTitle")}
              onClick={() => fileInputRef.current?.click()}
              className="grid size-10 place-items-center rounded-xl border border-[#C8A24A]/60 bg-[#0B132B] text-[#F5D77F] shadow-sm transition-colors hover:bg-[#C8A24A] hover:text-[#0B132B]"
            >
              <Camera className="size-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => {
                void handleImageSelected(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </div>
        </div>

        {/* Instant Dropdown Results or No Matches message */}
        {showDropdown && (
          <div
            data-testid="search-results-dropdown"
            className="absolute inset-x-0 top-full z-50 mt-1.5 max-h-80 overflow-y-auto rounded-2xl border border-gold/45 bg-card p-3 shadow-2xl backdrop-blur-md sm:mt-2 sm:max-h-[420px]"
            role="region"
            aria-label={t("searchResultsAria")}
          >
            {voice.recording && (
              <div
                data-testid="search-voice-recording-banner"
                className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-[11px] font-bold text-destructive"
              >
                <span className="flex items-center gap-2">
                  <span className="size-2 animate-ping rounded-full bg-destructive" />
                  <span>
                    {locale === "fr"
                      ? `Écoute en cours... (${voice.seconds}s)`
                      : locale === "en"
                        ? `Listening... (${voice.seconds}s)`
                        : locale === "tr"
                          ? `Dinleniyor... (${voice.seconds} sn)`
                          : locale === "zh"
                            ? `正在聆听... (${voice.seconds}秒)`
                            : `جارٍ الاستماع لصوتك... (${voice.seconds} ث)`}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={voice.stop}
                  className="rounded-full bg-destructive px-2.5 py-0.5 text-[10px] font-extrabold text-white"
                >
                  {locale === "fr"
                    ? "Rechercher"
                    : locale === "en"
                      ? "Search"
                      : locale === "tr"
                        ? "Ara"
                        : locale === "zh"
                          ? "立即搜索"
                          : "ابحث الآن"}
                </button>
              </div>
            )}

            {voiceTranscript && !aiLoading && (
              <div className="mb-2 flex items-center gap-1.5 rounded-xl border border-gold/30 bg-background px-3 py-1.5 text-[11px] text-foreground">
                <Mic className="size-3.5 shrink-0 text-gold" />
                <span className="truncate font-semibold">«{voiceTranscript}»</span>
              </div>
            )}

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
                    clearAiState();
                    setDropdownOpen(false);
                  }}
                  className="shrink-0 text-gold hover:underline"
                >
                  {t("searchClose")}
                </button>
              </div>
            )}

            {/* Gemini Visual / Semantic Search Bar */}
            {(queryValue.trim() || imagePreview) && (
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold/35 bg-champagne/20 px-3 py-2">
                <div className="flex min-w-0 flex-1 items-center gap-2 text-[11px] font-bold text-ink">
                  {aiLoading ? (
                    <>
                      <LoaderCircle className="size-3.5 shrink-0 animate-spin text-gold" />
                      <span className="truncate">
                        {locale === "fr"
                          ? "Analyse intelligente par Gemini..."
                          : locale === "en"
                            ? "Analyzing with Gemini AI..."
                            : locale === "tr"
                              ? "Akıllı yapay zekâ analizi yapılıyor..."
                              : locale === "zh"
                                ? "正在通过 AI 智能分析..."
                                : "جارٍ التحليل الذكي بالذكاء الاصطناعي..."}
                      </span>
                    </>
                  ) : aiResult ? (
                    <div className="min-w-0 space-y-1">
                      <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-ink">
                        <Sparkles className="size-3.5 shrink-0 text-gold" />
                        <span className="truncate">{aiResult.summary}</span>
                      </p>
                      {aiResult.detectedAttributes.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {aiResult.detectedAttributes.map((attr) => (
                            <span
                              key={attr}
                              className="rounded-full border border-gold/40 bg-background px-2 py-0.5 text-[10px] font-bold text-ink"
                            >
                              {attr}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <span className="flex items-center gap-1.5 truncate text-ink/85">
                      <Sparkles className="size-3.5 shrink-0 text-gold" />
                      <span>
                        {locale === "fr"
                          ? "Recherche sémantique & visuelle Gemini"
                          : locale === "en"
                            ? "Smart visual & semantic search"
                            : locale === "tr"
                              ? "Akıllı görsel ve anlamsal arama"
                              : locale === "zh"
                                ? "智能视觉与语义搜索"
                                : "جرّب البحث الدلالي والبصري بالذكاء الاصطناعي"}
                      </span>
                    </span>
                  )}
                </div>
                {!aiLoading && (
                  <button
                    type="button"
                    data-testid="smart-search-ai-btn"
                    onClick={() =>
                      void runGeminiSearch({
                        ...(queryValue.trim() ? { query: queryValue.trim() } : {}),
                        ...(imagePreview ? { imageDataUrl: imagePreview } : {}),
                      })
                    }
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold bg-ink px-3 py-1 text-[10px] font-extrabold text-champagne transition hover:bg-ink/90"
                  >
                    <Sparkles className="size-3 text-gold" />
                    <span>
                      {locale === "fr"
                        ? "Recherche IA"
                        : locale === "en"
                          ? "AI Search"
                          : locale === "tr"
                            ? "Yapay Zekâ Ara"
                            : locale === "zh"
                              ? "AI 搜索"
                              : aiResult
                                ? "تحديث التحليل"
                                : "بحث ذكي"}
                    </span>
                  </button>
                )}
              </div>
            )}

            {aiError && (
              <div
                role="alert"
                data-testid="smart-search-ai-error"
                className="mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-[11px] font-semibold text-destructive"
              >
                <span className="min-w-0 flex-1 leading-relaxed">{aiError}</span>
                <button
                  type="button"
                  data-testid="smart-search-ai-error-close"
                  aria-label={
                    locale === "fr"
                      ? "Fermer l'alerte"
                      : locale === "en"
                        ? "Dismiss alert"
                        : locale === "tr"
                          ? "Uyarıyı kapat"
                          : locale === "zh"
                            ? "关闭提示"
                            : "إغلاق التنبيه"
                  }
                  onClick={() => setAiError(null)}
                  className="grid size-5 shrink-0 place-items-center rounded-full text-destructive/80 transition-colors hover:bg-destructive/15 hover:text-destructive"
                >
                  <X className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {!hasTyped ? (
              <div className="space-y-2 px-1 py-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-extrabold text-gold">
                    {locale === "fr"
                      ? "Suggestions rapides"
                      : locale === "en"
                        ? "Quick suggestions"
                        : locale === "tr"
                          ? "Hızlı arama önerileri"
                          : locale === "zh"
                            ? "快速搜索建议："
                            : "اقتراحات بحث سريعة:"}
                  </p>
                  <button
                    type="button"
                    data-testid="search-dropdown-close-btn"
                    aria-label={t("searchClose")}
                    title={t("searchClose")}
                    onClick={() => {
                      setDropdownOpen(false);
                      setAiError(null);
                    }}
                    className="grid size-6 shrink-0 place-items-center rounded-full border border-gold/30 bg-background/80 text-muted-foreground transition-colors hover:border-gold hover:bg-muted hover:text-foreground"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {quickSuggestions.map((keyword) => (
                    <button
                      key={keyword}
                      type="button"
                      onClick={() => {
                        onQueryChange(keyword);
                        clearAiState();
                        setDropdownOpen(true);
                      }}
                      className="rounded-full border border-gold/40 bg-champagne/25 px-3 py-1 text-xs font-bold text-ink transition hover:border-gold hover:bg-gold/25"
                    >
                      {keyword}
                    </button>
                  ))}
                </div>
              </div>
            ) : totalMatches === 0 ? (
              <div className="py-6 text-center">
                <p className="text-xs font-bold text-foreground">
                  {locale === "ar"
                    ? "عذراً، لم يتم العثور على منتجات مطابقة، جرب كلمات أخرى"
                    : locale === "fr"
                      ? "Désolé, aucun produit correspondant trouvé, essayez d'autres mots"
                      : locale === "tr"
                        ? "Üzgünüz, eşleşen ürün bulunamadı, başka kelimeler deneyin"
                        : locale === "zh"
                          ? "抱歉，未找到匹配商品，请尝试其他关键词"
                          : "Sorry, no matching products found, try other keywords"}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
                  {!aiLoading && (
                    <Button
                      type="button"
                      onClick={() =>
                        void runGeminiSearch({
                          ...(queryValue.trim() ? { query: queryValue.trim() } : {}),
                          ...(imagePreview ? { imageDataUrl: imagePreview } : {}),
                        })
                      }
                      className="rounded-full border border-gold bg-gold px-4 py-1.5 text-xs font-extrabold text-ink hover:bg-champagne"
                    >
                      <Sparkles className="size-3.5" />
                      {locale === "ar"
                        ? "بحث ذكي بـ Gemini"
                        : locale === "fr"
                          ? "Essayer la recherche IA"
                          : locale === "tr"
                            ? "Yapay Zekâ ile Ara"
                            : locale === "zh"
                              ? "尝试 AI 智能搜索"
                              : "Try AI Search"}
                    </Button>
                  )}
                  <Button
                    type="button"
                    onClick={() => {
                      onQueryChange("");
                      setImagePreview(null);
                      setImageFileName("");
                      clearAiState();
                      setDropdownOpen(false);
                    }}
                    className="rounded-full border border-gold bg-ink px-4 py-1.5 text-xs font-bold text-champagne hover:bg-ink/90"
                  >
                    {locale === "ar"
                      ? "عرض كل المنتجات"
                      : locale === "fr"
                        ? "Voir tous les produits"
                        : locale === "tr"
                          ? "Tüm ürünleri gör"
                          : locale === "zh"
                            ? "查看全部商品"
                            : "View all products"}
                  </Button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-2 flex items-center justify-between gap-2 px-1">
                  <p className="text-[11px] font-bold text-muted-foreground">
                    {locale === "fr"
                      ? `${dropdownResults.matchingShops.length} boutique(s) • ${dropdownResults.matchingProducts.length} article(s)`
                      : locale === "en"
                        ? `${dropdownResults.matchingShops.length} shop(s) • ${dropdownResults.matchingProducts.length} item(s)`
                        : locale === "tr"
                          ? `${dropdownResults.matchingShops.length} mağaza • ${dropdownResults.matchingProducts.length} ürün`
                          : locale === "zh"
                            ? `${dropdownResults.matchingShops.length} 家店铺 • ${dropdownResults.matchingProducts.length} 件商品`
                            : `${dropdownResults.matchingShops.length} محل متوفر • ${dropdownResults.matchingProducts.length} قطعة مطابقة`}
                  </p>
                  <button
                    type="button"
                    data-testid="search-dropdown-close-btn"
                    aria-label={t("searchClose")}
                    title={t("searchClose")}
                    onClick={() => {
                      setDropdownOpen(false);
                      setAiError(null);
                    }}
                    className="grid size-6 shrink-0 place-items-center rounded-full border border-gold/30 bg-background/80 text-muted-foreground transition-colors hover:border-gold hover:bg-muted hover:text-foreground"
                  >
                    <X className="size-3.5" aria-hidden="true" />
                  </button>
                </div>

                {dropdownResults.matchingShops.length > 0 && (
                  <div className="mb-3" data-testid="search-matching-shops-section">
                    <p className="px-2 pb-1.5 text-[11px] font-extrabold text-gold">
                      {locale === "fr"
                        ? `Boutiques proposant cet article (${dropdownResults.matchingShops.length})`
                        : locale === "en"
                          ? `Shops selling matching items (${dropdownResults.matchingShops.length})`
                          : locale === "tr"
                            ? `Bu ürünü satan mağazalar (${dropdownResults.matchingShops.length})`
                            : locale === "zh"
                              ? `销售匹配商品的店铺（${dropdownResults.matchingShops.length}）`
                              : `المحلات التي تبيع هذه السلعة (${dropdownResults.matchingShops.length})`}
                    </p>
                    <div className="space-y-1">
                      {dropdownResults.matchingShops.map((shop) => {
                        const matchCount = dropdownResults.shopMatchCounts.get(shop.id) ?? 0;
                        return (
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
                                  {matchCount > 0 && (
                                    <span className="inline-flex shrink-0 items-center rounded-full border border-gold/45 bg-champagne/40 px-1.5 py-0.5 text-[9px] font-extrabold text-ink tabular-nums">
                                      {locale === "fr"
                                        ? `${matchCount} article${matchCount > 1 ? "s" : ""}`
                                        : locale === "en"
                                          ? `${matchCount} item${matchCount > 1 ? "s" : ""}`
                                          : locale === "tr"
                                            ? `${matchCount} ürün`
                                            : locale === "zh"
                                              ? `${matchCount} 件`
                                              : `${matchCount} ${matchCount === 1 ? "قطعة" : matchCount === 2 ? "قطعتان" : matchCount <= 10 ? "قطع" : "قطعة"}`}
                                    </span>
                                  )}
                                </div>
                                <p className="truncate text-[10px] text-muted-foreground">
                                  {localizeShop(shop, locale).specialty} •{" "}
                                  {localizeShop(shop, locale).city}
                                </p>
                              </div>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-ink">
                              <Store className="size-3 text-gold" /> {t("enterShop")}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {dropdownResults.matchingProducts.length > 0 && (
                  <div data-testid="search-matching-products-section">
                    <p className="px-2 pb-1.5 text-[11px] font-extrabold text-gold">
                      {locale === "fr"
                        ? `Pièces & modèles disponibles (${dropdownResults.matchingProducts.length})`
                        : locale === "en"
                          ? `Available pieces (${dropdownResults.matchingProducts.length})`
                          : locale === "tr"
                            ? `Mevcut ürünler ve modeller (${dropdownResults.matchingProducts.length})`
                            : locale === "zh"
                              ? `现货款式（${dropdownResults.matchingProducts.length}）`
                              : `القطع المتوفرة (${dropdownResults.matchingProducts.length})`}
                    </p>
                    <div className="space-y-1">
                      {dropdownResults.matchingProducts.map((product) => {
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
                              {formatMarketPrice(displayPrice, marketCurrency, locale)}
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
