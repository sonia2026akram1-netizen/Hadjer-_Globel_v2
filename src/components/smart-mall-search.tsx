import { useServerFn } from "@tanstack/react-start";
import { Camera, Crown, LoaderCircle, Mic, Search, Sparkles, Square, Store, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useVoiceRecorder } from "@/hooks/use-voice-recorder";
import {
  normalizeVoiceQueryWithGemini,
  smartSearchWithGemini,
  voiceSearchWithGemini,
  type SmartSearchResponse,
} from "@/lib/ai-search.functions";
import { clothingSubcategoryOptions, getCategoryLabel, type Product } from "@/lib/catalog-core";
import { compressImageFile } from "@/lib/image-compress";
import { getProductShop, type MallShop } from "@/lib/mall";
import { formatMarketPrice } from "@/lib/pricing";
import { isSpeechRecognitionSupported, listen, localizedVoiceError } from "@/lib/voice";
import {
  normalizeVoiceQueryLocally,
  scoreHaystackWithVoiceQuery,
  type VoiceNormalizedQuery,
} from "@/lib/voice-query-normalizer";
import {
  localizeCategory,
  localizeColor,
  localizeFabric,
  localizeProductName,
  localizeShop,
  type AppLocale,
} from "@/lib/translations";

function formatShopsCount(count: number, locale: AppLocale): string {
  if (locale === "fr") return `${count} boutique${count > 1 ? "s" : ""}`;
  if (locale === "en") return `${count} shop${count > 1 ? "s" : ""}`;
  if (locale === "tr") return `${count} mağaza`;
  if (locale === "zh") return `${count} 家店铺`;
  if (count === 1) return "محل واحد";
  if (count === 2) return "محلان";
  if (count >= 3 && count <= 10) return `${count} محلات`;
  return `${count} محلاً`;
}

function formatPiecesCount(count: number, locale: AppLocale): string {
  if (locale === "fr")
    return `${count} pièce${count > 1 ? "s" : ""} correspondante${count > 1 ? "s" : ""}`;
  if (locale === "en") return `${count} matching item${count > 1 ? "s" : ""}`;
  if (locale === "tr") return `${count} eşleşen ürün`;
  if (locale === "zh") return `${count} 件匹配商品`;
  if (count === 1) return "قطعة واحدة مطابقة";
  if (count === 2) return "قطعتان مطابقتان";
  if (count >= 3 && count <= 10) return `${count} قطع مطابقة`;
  return `${count} قطعة مطابقة`;
}

function formatPiecesShort(count: number, locale: AppLocale): string {
  if (locale === "fr") return `${count} article${count > 1 ? "s" : ""}`;
  if (locale === "en") return `${count} item${count > 1 ? "s" : ""}`;
  if (locale === "tr") return `${count} ürün`;
  if (locale === "zh") return `${count} 件`;
  if (count === 1) return "قطعة واحدة";
  if (count === 2) return "قطعتان";
  if (count >= 3 && count <= 10) return `${count} قطع`;
  return `${count} قطعة`;
}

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
  const normalizeVoiceFn = useServerFn(normalizeVoiceQueryWithGemini);

  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFileName, setImageFileName] = useState("");
  const [autoImageSearched, setAutoImageSearched] = useState(false);
  const [debouncedQuery, setDebouncedQuery] = useState(queryValue);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiErrorVersion, setAiErrorVersion] = useState(0);
  const [aiResult, setAiResult] = useState<SmartSearchResponse | null>(null);
  const [voiceTranscript, setVoiceTranscript] = useState("");
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [voiceNormalized, setVoiceNormalized] = useState<VoiceNormalizedQuery | null>(null);
  const [voiceNormalizing, setVoiceNormalizing] = useState(false);
  const [speechListening, setSpeechListening] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const aiRequestIdRef = useRef(0);
  const voiceNormIdRef = useRef(0);
  const debounceTimerRef = useRef<number | null>(null);
  const speechStopRef = useRef<(() => void) | null>(null);

  const dismissKeyboard = () => {
    inputRef.current?.blur();
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      containerRef.current?.contains(active) &&
      active.tagName === "INPUT"
    ) {
      active.blur();
    }
  };

  const flushDebouncedQuery = (next: string) => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    setDebouncedQuery(next);
  };

  useEffect(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    if (!queryValue.trim()) {
      setDebouncedQuery(queryValue);
      return;
    }
    debounceTimerRef.current = window.setTimeout(() => {
      setDebouncedQuery(queryValue);
      debounceTimerRef.current = null;
    }, 300);
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [queryValue]);

  useEffect(() => {
    return () => {
      speechStopRef.current?.();
      speechStopRef.current = null;
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, []);

  const normalizedQuery = debouncedQuery.trim().toLocaleLowerCase(locale);
  const normalizedImageHint = imageFileName.trim().toLocaleLowerCase(locale);
  const isDebouncing = queryValue.trim() !== debouncedQuery.trim();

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
    voiceNormIdRef.current += 1;
    setAiLoading(false);
    setAiError(null);
    setAiResult(null);
    setVoiceTranscript("");
    setVoiceNormalized(null);
    setVoiceNormalizing(false);
  };

  const runSmartVoiceNormalize = async (transcript: string) => {
    const cleaned = transcript.trim();
    if (!cleaned) return;
    const reqId = ++voiceNormIdRef.current;

    // 1. Instant free local cleanup & synonym expansion (zero latency, works offline)
    const localResult = normalizeVoiceQueryLocally(cleaned, locale);
    flushDebouncedQuery(cleaned);
    setVoiceNormalized(localResult);
    setDropdownOpen(true);

    // 2. Optional server-side Gemini enrichment (falls back quietly to local mode if unavailable)
    setVoiceNormalizing(true);
    try {
      const serverResult = await normalizeVoiceFn({
        data: { transcript: cleaned, locale },
      });
      if (reqId !== voiceNormIdRef.current) return;
      setVoiceNormalized(serverResult);
    } catch {
      if (reqId !== voiceNormIdRef.current) return;
      // Keep the instant local result without showing any raw technical error
      setVoiceNormalized(localResult);
    } finally {
      if (reqId === voiceNormIdRef.current) {
        setVoiceNormalizing(false);
      }
    }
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
        flushDebouncedQuery(result.transcript);
      }
      setAiResult({
        summary: result.summary,
        detectedAttributes: result.detectedAttributes,
        matchedProductCodes: result.matchedProductCodes,
        matchedShopIds: result.matchedShopIds,
      });
    } catch (err) {
      if (reqId !== aiRequestIdRef.current) return;
      const rawMsg = err instanceof Error ? err.message : "";
      const isTechnicalErr = /httpMeta|API error|\{"/i.test(rawMsg);
      showAiError(
        rawMsg && !isTechnicalErr
          ? rawMsg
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
    onRecorded: (dataUrl) => {
      setVoiceError(null);
      void runVoiceSearch(dataUrl);
    },
    onError: (msg) => {
      setVoiceError(msg);
    },
  });

  const handleVoiceToggle = () => {
    dismissKeyboard();
    if (speechListening) {
      speechStopRef.current?.();
      speechStopRef.current = null;
      setSpeechListening(false);
      return;
    }
    if (voice.recording) {
      voice.stop();
      return;
    }

    // Starting a new listening attempt: clear previous voice error & keep suggestions closed
    setVoiceError(null);
    setAiError(null);
    setDropdownOpen(false);

    if (isSpeechRecognitionSupported()) {
      setSpeechListening(true);
      const handle = listen(
        locale,
        (transcript, isFinal) => {
          setVoiceError(null);
          onQueryChange(transcript);
          setVoiceTranscript(transcript);
          if (aiResult || aiError) clearAiState();
          if (isFinal) {
            setSpeechListening(false);
            speechStopRef.current = null;
            dismissKeyboard();
            flushDebouncedQuery(transcript);
            void runSmartVoiceNormalize(transcript);
          }
        },
        (msg) => {
          setSpeechListening(false);
          speechStopRef.current = null;
          // Persist error until user dismisses it, retries, or succeeds.
          setVoiceError(msg);
        },
        () => {
          setSpeechListening(false);
          speechStopRef.current = null;
        },
      );
      if (handle.supported) {
        speechStopRef.current = handle.stop;
        return;
      }
      setSpeechListening(false);
      return;
    }

    if (voice.supported) {
      void voice.start();
      return;
    }

    setVoiceError(localizedVoiceError(locale, "unsupported"));
  };

  const isAnyVoiceActive = speechListening || voice.recording;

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
      const rawMsg = err instanceof Error ? err.message : "";
      const isTechnicalErr = /httpMeta|API error|\{"/i.test(rawMsg);
      showAiError(
        rawMsg && !isTechnicalErr
          ? rawMsg
          : locale === "fr"
            ? "Analyse IA indisponible — affichage des résultats correspondants."
            : locale === "en"
              ? "AI analysis unavailable — showing matching catalog results."
              : locale === "tr"
                ? "Yapay zekâ analizi kullanılamıyor — eşleşen sonuçlar gösteriliyor."
                : locale === "zh"
                  ? "AI 分析暂不可用，已为您显示匹配结果。"
                  : "التحليل الذكي غير متاح حالياً — نعرض لك النتائج المطابقة من المول.",
      );
    } finally {
      if (reqId === aiRequestIdRef.current) {
        setAiLoading(false);
      }
    }
  };

  const handleImageSelected = async (file: File | undefined) => {
    if (!file) return;
    dismissKeyboard();
    setImageFileName(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
    setAutoImageSearched(true);
    setDropdownOpen(true);
    setAiError(null);
    setAiResult(null);

    const compressed = await compressImageFile(file, { maxDimension: 960, quality: 0.8 });
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = typeof e.target?.result === "string" ? e.target.result : null;
      if (dataUrl) {
        const trimmedText = queryValue.trim();
        flushDebouncedQuery(trimmedText);
        setImagePreview(dataUrl);
        setAutoImageSearched(true);
        setDropdownOpen(true);
        dismissKeyboard();
        void runGeminiSearch({
          imageDataUrl: dataUrl,
          ...(trimmedText ? { query: trimmedText } : {}),
        });
      }
    };
    reader.readAsDataURL(compressed.file);
  };

  const handleExecuteSearch = () => {
    dismissKeyboard();
    const trimmed = queryValue.trim();
    flushDebouncedQuery(trimmed);

    if (imagePreview) {
      setDropdownOpen(true);
      void runGeminiSearch({
        imageDataUrl: imagePreview,
        ...(trimmed ? { query: trimmed } : {}),
      });
      return;
    }

    if (trimmed.split(/\s+/).length >= 2 && dropdownResults.matchingProducts.length === 0) {
      const localNorm = normalizeVoiceQueryLocally(trimmed, locale);
      const localHasHits = products.some((product) => {
        const rawShop = getProductShop(product.code, shops);
        const haystacks = [
          product.name,
          product.name_fr ?? "",
          product.name_en ?? "",
          localizeProductName(product, locale),
          product.fabric,
          product.subcategory,
          getSubcategoryLabelAr(product.subcategory),
          getCategoryLabel(product.category),
          ...product.colors,
          ...product.tags,
          rawShop?.name ?? "",
          rawShop?.specialty ?? "",
        ];
        return scoreHaystackWithVoiceQuery(haystacks, localNorm) > 0;
      });
      void runSmartVoiceNormalize(trimmed);
      if (!localHasHits) {
        void runGeminiSearch({ query: trimmed });
      }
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

    const normQuery = normalizeSearchText(debouncedQuery, locale);

    // Prioritize real Gemini visual/semantic matches when available; if text is also present, refine with it
    if (aiResult) {
      const aiShopOrder = new Map(aiResult.matchedShopIds.map((id, idx) => [id, idx]));
      const aiProductOrder = new Map(aiResult.matchedProductCodes.map((code, idx) => [code, idx]));

      const rawAiProducts = products
        .filter((p) => aiProductOrder.has(p.code))
        .sort((a, b) => (aiProductOrder.get(a.code) ?? 99) - (aiProductOrder.get(b.code) ?? 99));

      const matchedAiProducts = normQuery
        ? rawAiProducts.filter((product) => {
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
              localizedShop?.name ?? "",
            ];
            return haystacks.some((entry) =>
              normalizeSearchText(entry, locale).includes(normQuery),
            );
          })
        : rawAiProducts;

      const aiShopCounts = new Map<string, number>();
      for (const p of matchedAiProducts) {
        const owner = getProductShop(p.code, shops);
        if (owner) {
          aiShopCounts.set(owner.id, (aiShopCounts.get(owner.id) ?? 0) + 1);
        }
      }

      const matchedAiShops = shops
        .filter((s) =>
          normQuery
            ? (aiShopCounts.get(s.id) ?? 0) > 0
            : aiShopOrder.has(s.id) || (aiShopCounts.get(s.id) ?? 0) > 0,
        )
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
    const hintTokens = normalizedImageHint.split(/\s+/).filter((tok) => tok.length >= 2);
    const voiceScoreById = new Map<string, number>();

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
      if (haystacks.some((entry) => normalizeSearchText(entry, locale).includes(normQuery))) {
        return true;
      }
      if (voiceNormalized) {
        const vScore = scoreHaystackWithVoiceQuery(haystacks, voiceNormalized);
        if (vScore > 0) {
          voiceScoreById.set(product.id, vScore);
          return true;
        }
      }
      return false;
    });

    const matchingProducts = [...filteredProducts].sort((a, b) => {
      const voiceDiff = (voiceScoreById.get(b.id) ?? 0) - (voiceScoreById.get(a.id) ?? 0);
      if (voiceDiff !== 0) return voiceDiff;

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
      const shopHaystacks = [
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
      ];
      if (shopHaystacks.some((entry) => normalizeSearchText(entry, locale).includes(normQuery))) {
        return true;
      }
      if (voiceNormalized) {
        return scoreHaystackWithVoiceQuery(shopHaystacks, voiceNormalized) > 0;
      }
      return false;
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
    debouncedQuery,
    imagePreview,
    normalizedImageHint,
    shops,
    products,
    locale,
    aiResult,
    voiceNormalized,
  ]);

  const hasTyped = Boolean(normalizedQuery || imagePreview);
  const totalMatches =
    dropdownResults.matchingShops.length + dropdownResults.matchingProducts.length;
  const showDropdown = dropdownOpen;

  return (
    <div ref={containerRef} dir={dir} className={cn("relative", className)}>
      <div className="mx-auto flex max-w-3xl flex-col gap-2">
        <div
          data-testid="search-bar-container"
          className="flex h-13 items-center gap-1 rounded-2xl border-2 border-[#C8A24A]/55 bg-[#FAF8F5]/95 px-1.5 shadow-md transition-colors focus-within:border-[#C8A24A] focus-within:ring-2 focus-within:ring-[#C8A24A]/40 sm:h-14 sm:gap-1.5 sm:px-2"
        >
          {imagePreview && (
            <img
              src={imagePreview}
              alt={t("searchImagePreviewAlt")}
              data-testid="search-image-thumbnail"
              className="size-8 shrink-0 rounded-full border border-[#C8A24A] object-cover shadow-xs"
            />
          )}
          <Input
            ref={inputRef}
            value={queryValue}
            enterKeyHint="search"
            inputMode="search"
            onFocus={() => setDropdownOpen(true)}
            onChange={(event) => {
              const nextVal = event.target.value;
              onQueryChange(nextVal);
              if (!imagePreview && (aiResult || aiError)) {
                clearAiState();
              }
              setDropdownOpen(true);
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleExecuteSearch();
              }
            }}
            placeholder={imagePreview ? "" : t("searchPlaceholder")}
            aria-label={t("searchInputAria")}
            className="h-full min-w-0 flex-1 border-0 bg-transparent px-1.5 text-base font-medium text-[#0B132B] shadow-none placeholder:text-[#0B132B]/50 focus-visible:border-0 focus-visible:ring-0"
          />
          {(queryValue || imagePreview) && (
            <button
              type="button"
              data-testid="search-bar-clear-btn"
              aria-label={t("searchClear")}
              onClick={() => {
                onQueryChange("");
                flushDebouncedQuery("");
                setImagePreview(null);
                setImageFileName("");
                setAutoImageSearched(false);
                clearAiState();
                setDropdownOpen(false);
                dismissKeyboard();
              }}
              className="grid size-8 shrink-0 place-items-center rounded-full text-[#0B132B]/65 transition-colors hover:bg-[#0B132B]/10 hover:text-[#0B132B]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            aria-label={t("searchCameraAria")}
            title={t("searchCameraTitle")}
            onClick={() => {
              dismissKeyboard();
              fileInputRef.current?.click();
            }}
            className="grid size-9 shrink-0 place-items-center rounded-xl border border-[#C8A24A]/60 bg-[#0B132B] text-[#F5D77F] shadow-sm transition-colors hover:bg-[#C8A24A] hover:text-[#0B132B] sm:size-10"
          >
            <Camera className="size-4" />
          </button>
          <button
            type="button"
            data-testid="search-voice-btn"
            aria-pressed={isAnyVoiceActive}
            aria-label={
              isAnyVoiceActive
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
                        : "البحث الصوتي"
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
                      : "تحدث للبحث بالصوت"
            }
            onClick={handleVoiceToggle}
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-xl border shadow-sm transition-colors sm:size-10",
              isAnyVoiceActive
                ? "animate-pulse border-destructive bg-destructive text-white"
                : "border-[#C8A24A]/50 bg-[#FFFFFF] text-[#0B132B] hover:border-[#C8A24A] hover:bg-[#C8A24A] hover:text-[#0B132B]",
            )}
          >
            {isAnyVoiceActive ? (
              <Square className="size-3.5 fill-current" />
            ) : (
              <Mic className="size-4" />
            )}
          </button>
          <button
            type="button"
            data-testid="search-execute-btn"
            onClick={handleExecuteSearch}
            aria-label={
              locale === "fr"
                ? "Rechercher"
                : locale === "en"
                  ? "Search"
                  : locale === "tr"
                    ? "Ara"
                    : locale === "zh"
                      ? "搜索"
                      : "ابحث"
            }
            title={
              locale === "fr"
                ? "Rechercher"
                : locale === "en"
                  ? "Search"
                  : locale === "tr"
                    ? "Ara"
                    : locale === "zh"
                      ? "搜索"
                      : "ابحث"
            }
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1 rounded-xl border border-[#C8A24A]/70 bg-[#0B132B] px-2 text-[11px] font-extrabold text-[#F5D77F] shadow-sm transition hover:bg-[#C8A24A] hover:text-[#0B132B] sm:h-10 sm:px-3 sm:text-xs"
          >
            <Search className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">
              {locale === "fr"
                ? "OK"
                : locale === "en"
                  ? "Go"
                  : locale === "tr"
                    ? "Ara"
                    : locale === "zh"
                      ? "搜索"
                      : "ابحث"}
            </span>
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

        {/* Dedicated live listening status directly below search bar (separate from quick suggestions) */}
        {isAnyVoiceActive && (
          <div
            data-testid="search-voice-recording-banner"
            role="status"
            aria-live="polite"
            className="flex items-center justify-between gap-2 rounded-2xl border border-[#C8A24A]/60 bg-[#0B132B] px-3.5 py-2.5 text-xs font-bold text-[#FAF8F5] shadow-md"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="relative flex size-2.5 shrink-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-rose-400 opacity-80" />
                <span className="relative inline-flex size-2.5 rounded-full bg-rose-500" />
              </span>
              <span className="truncate">
                {locale === "fr"
                  ? `Écoute en cours... parlez maintenant${voice.recording ? ` (${voice.seconds}s)` : ""}`
                  : locale === "en"
                    ? `Listening... speak now${voice.recording ? ` (${voice.seconds}s)` : ""}`
                    : locale === "tr"
                      ? `Dinleniyor... şimdi konuşun${voice.recording ? ` (${voice.seconds} sn)` : ""}`
                      : locale === "zh"
                        ? `正在聆听... 请现在说话${voice.recording ? ` (${voice.seconds}秒)` : ""}`
                        : `جاري الاستماع... تحدث الآن${voice.recording ? ` (${voice.seconds} ث)` : ""}`}
              </span>
            </span>
            <button
              type="button"
              data-testid="search-voice-stop-btn"
              onClick={handleVoiceToggle}
              className="shrink-0 rounded-full border border-[#F5D77F]/70 bg-rose-600 px-3 py-1 text-[11px] font-extrabold text-white transition hover:bg-rose-700"
            >
              {locale === "fr"
                ? "Arrêter"
                : locale === "en"
                  ? "Stop"
                  : locale === "tr"
                    ? "Durdur"
                    : locale === "zh"
                      ? "停止"
                      : "إيقاف"}
            </button>
          </div>
        )}

        {/* Persistent voice error alert directly below search bar (never auto-hidden) */}
        {voiceError && (
          <div
            data-testid="search-voice-error-banner"
            role="alert"
            className="flex items-start justify-between gap-2 rounded-2xl border border-destructive/40 bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[#991B1B] shadow-sm"
          >
            <span className="min-w-0 flex-1 whitespace-pre-line">{voiceError}</span>
            <button
              type="button"
              data-testid="search-voice-error-close"
              aria-label={
                locale === "fr"
                  ? "Fermer l'alerte vocale"
                  : locale === "en"
                    ? "Dismiss voice error"
                    : locale === "tr"
                      ? "Sesli arama uyarısını kapat"
                      : locale === "zh"
                        ? "关闭语音提示"
                        : "إغلاق تنبيه الميكروفون"
              }
              onClick={() => setVoiceError(null)}
              className="grid size-8 shrink-0 place-items-center rounded-full text-[#991B1B]/80 transition-colors hover:bg-destructive/15 hover:text-[#991B1B]"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Instant Dropdown Results or No Matches message */}
        {showDropdown && (
          <div
            data-testid="search-results-dropdown"
            className="absolute inset-x-0 top-full z-50 mt-1.5 flex max-h-[min(65dvh,460px)] flex-col overflow-hidden rounded-2xl border border-[#C8A24A]/50 bg-[#FAF8F5] shadow-xl shadow-[#0B132B]/14 sm:mt-2 sm:max-h-[min(65dvh,500px)]"
            role="region"
            aria-label={t("searchResultsAria")}
          >
            {/* Unified fixed panel header with balanced smart-search/VIP controls + corner 44x44 close button */}
            <div
              data-testid="search-dropdown-header"
              className="flex shrink-0 items-center justify-between gap-2 border-b border-[#C8A24A]/25 bg-[#FAF8F5] px-3 py-2"
            >
              <div className="flex min-w-0 flex-1 items-center gap-1.5">
                {!hasTyped ? (
                  <p className="truncate text-xs font-extrabold text-[#0B132B]">
                    {locale === "fr"
                      ? "Suggestions rapides"
                      : locale === "en"
                        ? "Quick suggestions"
                        : locale === "tr"
                          ? "Hızlı arama önerileri"
                          : locale === "zh"
                            ? "快速搜索建议"
                            : "اقتراحات بحث سريعة"}
                  </p>
                ) : aiLoading ? (
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-bold text-[#0B132B]">
                    <LoaderCircle className="size-3.5 shrink-0 animate-spin text-[#C8A24A]" />
                    <span className="truncate">
                      {locale === "fr"
                        ? "Recherche intelligente..."
                        : locale === "en"
                          ? "Searching with AI..."
                          : locale === "tr"
                            ? "Akıllı arama..."
                            : locale === "zh"
                              ? "智能搜索中..."
                              : "جارٍ البحث الذكي..."}
                    </span>
                  </span>
                ) : aiResult ? (
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex min-w-0 items-center gap-1.5 text-xs font-bold text-[#0B132B]">
                      <Sparkles className="size-3.5 shrink-0 text-[#C8A24A]" aria-hidden="true" />
                      <span className="truncate">{aiResult.summary}</span>
                    </span>
                    <button
                      type="button"
                      data-testid="smart-search-ai-btn"
                      onClick={() =>
                        void runGeminiSearch({
                          ...(queryValue.trim() ? { query: queryValue.trim() } : {}),
                          ...(imagePreview ? { imageDataUrl: imagePreview } : {}),
                        })
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C8A24A]/55 bg-[#0B132B] px-2.5 py-1 text-[10px] font-bold text-[#F5D77F] transition hover:bg-[#162447]"
                    >
                      {locale === "fr"
                        ? "Actualiser"
                        : locale === "en"
                          ? "Refresh"
                          : locale === "tr"
                            ? "Yenile"
                            : locale === "zh"
                              ? "刷新"
                              : "تحديث"}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    data-testid="smart-search-ai-btn"
                    onClick={() =>
                      void runGeminiSearch({
                        ...(queryValue.trim() ? { query: queryValue.trim() } : {}),
                        ...(imagePreview ? { imageDataUrl: imagePreview } : {}),
                      })
                    }
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#C8A24A]/55 bg-white px-3 py-1.5 text-xs font-bold text-[#0B132B] shadow-2xs transition hover:border-[#C8A24A] hover:bg-[#F3E9D2]"
                  >
                    <Sparkles className="size-3.5 shrink-0 text-[#C8A24A]" aria-hidden="true" />
                    <span>
                      {locale === "fr"
                        ? "Recherche IA"
                        : locale === "en"
                          ? "Smart Search"
                          : locale === "tr"
                            ? "Akıllı Arama"
                            : locale === "zh"
                              ? "智能搜索"
                              : "بحث ذكي"}
                    </span>
                  </button>
                )}
              </div>
              <button
                type="button"
                data-testid="search-dropdown-close-btn"
                aria-label={t("searchClose")}
                title={t("searchClose")}
                onClick={() => {
                  setDropdownOpen(false);
                  setAiError(null);
                }}
                className="grid size-11 shrink-0 place-items-center rounded-full border border-[#C8A24A]/35 bg-white text-[#0B132B]/75 transition-colors hover:border-[#C8A24A] hover:bg-[#F3E9D2] hover:text-[#0B132B]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            {/* Smooth scrollable body with generous bottom padding; dismisses soft keyboard on touch/scroll */}
            <div
              data-testid="search-results-scroll-body"
              onTouchStart={dismissKeyboard}
              onWheel={dismissKeyboard}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pt-2.5 pb-4"
            >
              {(voiceTranscript || voiceNormalized) && !aiLoading && !speechListening && (
                <div
                  data-testid="search-voice-normalized-banner"
                  className="mb-2 flex flex-col gap-1.5 rounded-xl border border-[#C8A24A]/35 bg-white px-3 py-2 text-[11px] text-[#0B132B]"
                >
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-1.5">
                      {voiceNormalizing ? (
                        <LoaderCircle className="size-3.5 shrink-0 animate-spin text-[#C8A24A]" />
                      ) : (
                        <Mic className="size-3.5 shrink-0 text-[#C8A24A]" />
                      )}
                      <span className="truncate font-semibold">
                        {voiceNormalized?.summary || `«${voiceTranscript}»`}
                      </span>
                    </span>
                    {voiceNormalized && (
                      <span className="shrink-0 rounded-full border border-[#C8A24A]/40 bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-bold text-[#0B132B]">
                        {voiceNormalized.source === "gemini"
                          ? "Gemini"
                          : locale === "fr"
                            ? "Local"
                            : locale === "en"
                              ? "Local"
                              : locale === "tr"
                                ? "Yerel"
                                : locale === "zh"
                                  ? "本地"
                                  : "محلي"}
                      </span>
                    )}
                  </div>
                  {voiceNormalized &&
                    (voiceNormalized.keywords.length > 0 ||
                      voiceNormalized.synonyms.length > 0) && (
                      <div
                        data-testid="search-voice-synonyms"
                        className="flex flex-wrap items-center gap-1"
                      >
                        {voiceNormalized.keywords.slice(0, 3).map((kw) => (
                          <button
                            key={`kw-${kw}`}
                            type="button"
                            onClick={() => {
                              onQueryChange(kw);
                              setDropdownOpen(true);
                            }}
                            className="rounded-full bg-[#0B132B] px-2 py-0.5 text-[10px] font-bold text-[#F5D77F]"
                          >
                            {kw}
                          </button>
                        ))}
                        {voiceNormalized.synonyms.slice(0, 4).map((syn) => (
                          <button
                            key={`syn-${syn}`}
                            type="button"
                            onClick={() => {
                              onQueryChange(syn);
                              setDropdownOpen(true);
                            }}
                            className="rounded-full border border-[#C8A24A]/40 bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-semibold text-[#0B132B] transition hover:border-[#C8A24A] hover:bg-[#F3E9D2]"
                          >
                            {syn}
                          </button>
                        ))}
                      </div>
                    )}
                  {voiceNormalized?.notice && (
                    <p className="text-[10px] text-[#0B132B]/65">{voiceNormalized.notice}</p>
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
                <div className="space-y-2 px-0.5 py-0.5">
                  <div className="flex flex-wrap gap-1.5">
                    {quickSuggestions.map((keyword) => (
                      <button
                        key={keyword}
                        type="button"
                        onClick={() => {
                          onQueryChange(keyword);
                          flushDebouncedQuery(keyword);
                          clearAiState();
                          setDropdownOpen(true);
                          dismissKeyboard();
                        }}
                        className="rounded-full border border-gold/40 bg-champagne/25 px-3 py-1 text-xs font-bold text-ink transition hover:border-gold hover:bg-gold/25"
                      >
                        {keyword}
                      </button>
                    ))}
                  </div>
                </div>
              ) : totalMatches === 0 ? (
                <div className="py-3">
                  <div className="pb-3 text-center">
                    <p className="text-xs font-bold text-[#0B132B]">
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
                          flushDebouncedQuery("");
                          setImagePreview(null);
                          setImageFileName("");
                          setAutoImageSearched(false);
                          clearAiState();
                          setDropdownOpen(false);
                          dismissKeyboard();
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
                </div>
              ) : (
                <>
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1.5 border-b border-[#C8A24A]/20 px-0.5 pb-2">
                    <div className="min-w-0 flex-1 space-y-1">
                      {imagePreview && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-extrabold text-[#0B132B]">
                            {locale === "fr"
                              ? "Résultats pour votre image"
                              : locale === "en"
                                ? "Matching image results"
                                : locale === "tr"
                                  ? "Görsel eşleşme sonuçları"
                                  : locale === "zh"
                                    ? "图片匹配结果"
                                    : "نتائج مطابقة للصورة"}
                          </span>
                          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-[#C8A24A]/50 bg-[#C8A24A]/20 px-2 py-0.5 text-[9.5px] font-bold text-[#0B132B]">
                            <Crown className="size-2.5 text-[#B88F28]" aria-hidden="true" />
                            {locale === "fr"
                              ? "Priorité VIP"
                              : locale === "en"
                                ? "VIP priority"
                                : locale === "tr"
                                  ? "VIP önceliği"
                                  : locale === "zh"
                                    ? "VIP 优先"
                                    : "أولوية لمحلات VIP"}
                          </span>
                        </div>
                      )}
                      <p
                        data-testid="search-results-count-summary"
                        className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#0B132B]/70 tabular-nums"
                      >
                        <span>
                          {formatShopsCount(dropdownResults.matchingShops.length, locale)} •{" "}
                          {formatPiecesCount(dropdownResults.matchingProducts.length, locale)}
                        </span>
                        {isDebouncing && (
                          <LoaderCircle
                            className="size-3 animate-spin text-[#C8A24A]"
                            aria-hidden="true"
                          />
                        )}
                      </p>
                      {imagePreview && autoImageSearched && (
                        <p
                          data-testid="search-auto-image-hint"
                          className="text-[10.5px] font-medium text-[#8C6D1F]"
                        >
                          {debouncedQuery.trim()
                            ? locale === "fr"
                              ? `Recherche automatique par image • filtrée par « ${debouncedQuery.trim()} »`
                              : locale === "en"
                                ? `Auto-searched by image • filtered by "${debouncedQuery.trim()}"`
                                : locale === "tr"
                                  ? `Görselle otomatik arandı • "${debouncedQuery.trim()}" ile filtrelendi`
                                  : locale === "zh"
                                    ? `已自动按图搜索 • 已按“${debouncedQuery.trim()}”筛选`
                                    : `تم البحث تلقائياً بالصورة • تصفية حسب «${debouncedQuery.trim()}»`
                            : locale === "fr"
                              ? "Recherche automatique par image"
                              : locale === "en"
                                ? "Auto-searched by image"
                                : locale === "tr"
                                  ? "Görselle otomatik arandı"
                                  : locale === "zh"
                                    ? "已自动按图搜索"
                                    : "تم البحث تلقائياً بالصورة"}
                        </p>
                      )}
                    </div>
                  </div>

                  {dropdownResults.matchingShops.length > 0 && (
                    <div className="mb-3" data-testid="search-matching-shops-section">
                      <p className="px-1.5 pb-1.5 text-[11px] font-extrabold text-[#B88F28]">
                        {locale === "fr"
                          ? "Boutiques correspondantes"
                          : locale === "en"
                            ? "Matching shops"
                            : locale === "tr"
                              ? "Eşleşen mağazalar"
                              : locale === "zh"
                                ? "匹配店铺"
                                : "المحلات المطابقة"}
                      </p>
                      <div className="space-y-1.5">
                        {dropdownResults.matchingShops.map((shop) => {
                          const rawShop = shops.find((s) => s.id === shop.id);
                          const localizedShopInfo = localizeShop(shop, locale);
                          const matchCount = dropdownResults.shopMatchCounts.get(shop.id) ?? 0;
                          const firstMatchedProduct = dropdownResults.matchingProducts.find((p) =>
                            rawShop?.productCodes.includes(p.code),
                          );
                          const thumbnailSrc = firstMatchedProduct?.images[0] ?? shop.image;
                          const matchedPrice = firstMatchedProduct
                            ? formatMarketPrice(
                                getProductCurrencyPrice(
                                  firstMatchedProduct,
                                  firstMatchedProduct.unit_price,
                                  marketCurrency,
                                ),
                                marketCurrency,
                                locale,
                              )
                            : null;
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
                              className="flex w-full items-center justify-between gap-2.5 rounded-xl border border-[#E5DEC9] bg-white p-2 text-start transition-colors hover:border-[#C8A24A]/60 hover:bg-[#FCF8EE]"
                            >
                              <div className="flex min-w-0 flex-1 items-center gap-2">
                                <img
                                  src={thumbnailSrc}
                                  alt={
                                    firstMatchedProduct
                                      ? localizeProductName(firstMatchedProduct, locale)
                                      : localizedShopInfo.name
                                  }
                                  className="size-11 shrink-0 rounded-xl border border-[#E5DEC9] object-cover"
                                />
                                <div className="min-w-0 flex-1 space-y-0.5">
                                  <p className="truncate text-xs font-bold text-[#0B132B]">
                                    {localizedShopInfo.name}
                                  </p>
                                  {(shop.isVip ||
                                    shop.isVerified ||
                                    shop.isLifetimeLicense ||
                                    shop.planId === "lifetime" ||
                                    matchCount > 0) && (
                                    <div className="flex flex-wrap items-center gap-1">
                                      {shop.isVip && (
                                        <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#C8A24A] px-1.5 py-0.5 text-[9px] font-extrabold text-[#0B132B]">
                                          <Crown className="size-2.5" aria-hidden="true" />{" "}
                                          {t("vipBadge")}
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
                                        <span className="text-[9.5px] font-semibold text-[#0B132B]/65 whitespace-nowrap tabular-nums">
                                          {formatPiecesShort(matchCount, locale)}
                                        </span>
                                      )}
                                    </div>
                                  )}
                                  <p className="flex min-w-0 items-center gap-1 text-[10px] text-[#0B132B]/75">
                                    {firstMatchedProduct ? (
                                      <>
                                        <span className="truncate">
                                          {localizeProductName(firstMatchedProduct, locale)}
                                        </span>
                                        {matchedPrice && (
                                          <span className="shrink-0 font-bold text-[#0B132B] whitespace-nowrap tabular-nums">
                                            • {matchedPrice}
                                          </span>
                                        )}
                                      </>
                                    ) : (
                                      <span className="truncate">
                                        {localizedShopInfo.specialty} • {localizedShopInfo.city}
                                      </span>
                                    )}
                                  </p>
                                </div>
                              </div>
                              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#C8A24A]/50 bg-[#0B132B] px-2.5 py-1 text-[10px] font-bold text-[#F5D77F] whitespace-nowrap">
                                <Store
                                  className="hidden size-3 text-[#C8A24A] sm:inline"
                                  aria-hidden="true"
                                />
                                <span>{t("enterShop")}</span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {dropdownResults.matchingProducts.length > 0 && (
                    <div data-testid="search-matching-products-section">
                      <p className="px-1.5 pb-1.5 text-[11px] font-extrabold text-[#B88F28]">
                        {locale === "fr"
                          ? "Pièces & modèles disponibles"
                          : locale === "en"
                            ? "Available pieces"
                            : locale === "tr"
                              ? "Mevcut ürünler ve modeller"
                              : locale === "zh"
                                ? "现货款式"
                                : "القطع المتوفرة"}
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
                              className="flex w-full items-center justify-between gap-3 rounded-xl border border-transparent p-2 text-start transition-colors hover:border-[#E5DEC9] hover:bg-white"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <img
                                  src={product.images[0]}
                                  alt={localizeProductName(product, locale)}
                                  className="size-10 shrink-0 rounded-lg border border-[#E5DEC9] object-cover"
                                />
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <p className="truncate text-xs font-bold text-[#0B132B]">
                                      {localizeProductName(product, locale)}
                                    </p>
                                    {shop?.isVip && (
                                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#C8A24A] px-1.5 py-0.5 text-[9px] font-extrabold text-[#0B132B]">
                                        <Crown className="size-2.5" aria-hidden="true" />{" "}
                                        {t("vipBadge")}
                                      </span>
                                    )}
                                  </div>
                                  <p className="truncate text-[10px] text-[#0B132B]/65">
                                    {shop ? localizeShop(shop, locale).name : t("heroSlide1Label")}{" "}
                                    •{" "}
                                    <span
                                      dir="ltr"
                                      className="font-mono whitespace-nowrap shrink-0"
                                    >
                                      {product.code}
                                    </span>
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 text-xs font-extrabold text-[#0B132B] tabular-nums whitespace-nowrap">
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
          </div>
        )}
      </div>
    </div>
  );
}
