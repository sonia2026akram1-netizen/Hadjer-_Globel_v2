import { useServerFn } from "@tanstack/react-start";
import {
  Check,
  Copy,
  Download,
  Film,
  ImagePlus,
  LayoutTemplate,
  LoaderCircle,
  Share2,
  Sparkles,
  Type,
  Volume2,
  Wand2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  generateMarketingStudioCopyWithGemini,
  generateProductBackgroundsWithGemini,
  getMarketingStudioAiStatus,
} from "@/lib/ai-marketing.functions";
import type { Product } from "@/lib/catalog";
import { compressImageFile } from "@/lib/image-compress";
import {
  STUDIO_BACKDROPS,
  exportCanvasBlob,
  generatePromoVideo,
  isMediaRecorderSupported,
  loadImageElement,
  renderPinterestPin,
  renderStudioComposite,
  type StudioBackdropId,
} from "@/lib/marketing-canvas";
import {
  buildLocalMarketingCopy,
  buildPinterestShareUrl,
  buildProductUrlWithUtm,
  formatCopyBlockForPinterest,
  getClientOrigin,
  toAbsolutePublicUrl,
  type FiveLanguageMarketingCopy,
} from "@/lib/pinterest";
import { formatMarketPrice } from "@/lib/pricing";
import { localizeProductName, type AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { speak } from "@/lib/voice";
import { useLanguage } from "./language-provider";
import { useMarket } from "./market-provider";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

type StudioSubTab = "backgrounds" | "pin" | "video" | "copy";

const LANG_OPTIONS: Array<{ id: AppLocale; label: string }> = [
  { id: "ar", label: "AR" },
  { id: "fr", label: "FR" },
  { id: "en", label: "EN" },
  { id: "tr", label: "TR" },
  { id: "zh", label: "ZH" },
];

function getBackdropLabel(meta: (typeof STUDIO_BACKDROPS)[number], locale: AppLocale): string {
  if (locale === "fr") return meta.labelFr;
  if (locale === "en") return meta.labelEn;
  if (locale === "tr") return meta.labelTr;
  if (locale === "zh") return meta.labelZh;
  return meta.labelAr;
}

function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("READ_FAILED"));
    };
    reader.onerror = () => reject(new Error("READ_FAILED"));
    reader.readAsDataURL(file);
  });
}

export function MarketingStudioPanel({
  products,
  token,
  shopName,
  shopLogoDataUrl,
}: {
  products: Product[];
  token: string;
  shopName: string;
  shopLogoDataUrl?: string | null;
}) {
  const { locale, dir } = useLanguage();
  const { marketCurrency } = useMarket();

  const getAiStatusFn = useServerFn(getMarketingStudioAiStatus);
  const generateCopyFn = useServerFn(generateMarketingStudioCopyWithGemini);
  const generateBgFn = useServerFn(generateProductBackgroundsWithGemini);

  const [subTab, setSubTab] = useState<StudioSubTab>("backgrounds");
  const [geminiConfigured, setGeminiConfigured] = useState<boolean>(false);
  const [statusChecked, setStatusChecked] = useState(false);

  const [selectedProductCode, setSelectedProductCode] = useState<string>(products[0]?.code ?? "");
  const selectedProduct = useMemo(
    () => products.find((p) => p.code === selectedProductCode) ?? products[0] ?? null,
    [products, selectedProductCode],
  );

  // Check optional server Gemini availability (never exposes API key)
  useEffect(() => {
    let active = true;
    void getAiStatusFn({ data: { token } })
      .then((res) => {
        if (active) {
          setGeminiConfigured(Boolean(res.geminiConfigured));
          setStatusChecked(true);
        }
      })
      .catch(() => {
        if (active) {
          setGeminiConfigured(false);
          setStatusChecked(true);
        }
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const origin = getClientOrigin();
  const activeProductName = selectedProduct
    ? localizeProductName(selectedProduct, locale)
    : "منتج من محلي";
  const activePriceLabel = selectedProduct
    ? formatMarketPrice(selectedProduct.unit_price, marketCurrency, locale)
    : "";
  const activeProductUtmUrl = selectedProduct
    ? buildProductUrlWithUtm(origin, selectedProduct.code, "pinterest")
    : origin || "/";

  // --- Shared copy/link state ---
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyText = async (text: string, key: string, toastMsg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      toast.success(toastMsg);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      toast.info(text);
    }
  };

  // --- Sub-tab 1: Background Studio ---
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgFileRef = useRef<HTMLInputElement | null>(null);
  const [bgSourceDataUrl, setBgSourceDataUrl] = useState<string | null>(null);
  const [bgBackdrop, setBgBackdrop] = useState<StudioBackdropId>("marble");
  const [bgRemove, setBgRemove] = useState(true);
  const [bgTolerance, setBgTolerance] = useState(34);
  const [bgScale, setBgScale] = useState(0.92);
  const [bgShadow, setBgShadow] = useState(55);
  const [bgGoldFrame, setBgGoldFrame] = useState(true);
  const [bgTainted, setBgTainted] = useState(false);
  const [bgPromptAr, setBgPromptAr] = useState("طاولة رخامية فاخرة مع إضاءة ناعمة صباحية وظل خفيف");
  const [bgAiCount, setBgAiCount] = useState(2);
  const [bgAiLoading, setBgAiLoading] = useState(false);
  const [bgAiImages, setBgAiImages] = useState<string[]>([]);
  const [bgAiNotice, setBgAiNotice] = useState<string | null>(null);

  const effectiveBgSource = bgSourceDataUrl || selectedProduct?.images?.[0] || null;

  useEffect(() => {
    if (subTab !== "backgrounds" || !effectiveBgSource || !bgCanvasRef.current) return;
    let cancelled = false;
    const canvas = bgCanvasRef.current;
    canvas.width = 900;
    canvas.height = 1200;

    void loadImageElement(effectiveBgSource, true)
      .then((img) => {
        if (cancelled || !bgCanvasRef.current) return;
        const result = renderStudioComposite(canvas, img, {
          backdrop: bgBackdrop,
          removeBg: bgRemove,
          tolerance: bgTolerance,
          scale: bgScale,
          shadowIntensity: bgShadow,
          goldFrame: bgGoldFrame,
        });
        setBgTainted(result.tainted);
      })
      .catch(() => {
        if (cancelled || !bgCanvasRef.current) return;
        void loadImageElement(effectiveBgSource, false)
          .then((img) => {
            if (cancelled || !bgCanvasRef.current) return;
            renderStudioComposite(canvas, img, {
              backdrop: bgBackdrop,
              removeBg: false,
              tolerance: bgTolerance,
              scale: bgScale,
              shadowIntensity: bgShadow,
              goldFrame: bgGoldFrame,
            });
            setBgTainted(true);
          })
          .catch(() => {
            setBgTainted(true);
          });
      });

    return () => {
      cancelled = true;
    };
  }, [
    subTab,
    effectiveBgSource,
    bgBackdrop,
    bgRemove,
    bgTolerance,
    bgScale,
    bgShadow,
    bgGoldFrame,
  ]);

  const handleBgUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, { maxDimension: 1200, quality: 0.9 });
      const dataUrl = await fileToDataUrl(compressed.file);
      setBgSourceDataUrl(dataUrl);
      setBgTainted(false);
      toast.success("تم تحميل الصورة في الاستوديو بنجاح");
    } catch {
      toast.error("تعذر قراءة ملف الصورة");
    }
  };

  const handleExportBg = async (format: "image/png" | "image/jpeg") => {
    if (!bgCanvasRef.current) return;
    try {
      const blob = await exportCanvasBlob(bgCanvasRef.current, format);
      const ext = format === "image/png" ? "png" : "jpg";
      downloadBlob(blob, `hadjer-studio-${selectedProduct?.code ?? "item"}.${ext}`);
      toast.success(`تم تنزيل الصورة بصيغة ${ext.toUpperCase()}`);
    } catch {
      toast.error("الصورة الخارجية محمية ضد التصدير — ارفع صورة من جهازك أولاً.");
    }
  };

  const handleGenerateAiBackgrounds = async () => {
    if (!effectiveBgSource) {
      toast.error("ارفع صورة منتج أو اختر منتجاً أولاً");
      return;
    }
    setBgAiLoading(true);
    setBgAiNotice(null);
    try {
      let dataUrl = bgSourceDataUrl;
      if (!dataUrl) {
        try {
          const img = await loadImageElement(effectiveBgSource, true);
          const off = document.createElement("canvas");
          const s = Math.min(1, 960 / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
          off.width = Math.max(1, Math.round((img.naturalWidth || 1) * s));
          off.height = Math.max(1, Math.round((img.naturalHeight || 1) * s));
          off.getContext("2d")?.drawImage(img, 0, 0, off.width, off.height);
          dataUrl = off.toDataURL("image/jpeg", 0.88);
        } catch {
          setBgAiNotice(
            "الصورة الحالية من رابط خارجي محمي؛ ارفع صورة المنتج من جهازك لتوليد نسخ جديدة.",
          );
          return;
        }
      }
      const res = await generateBgFn({
        data: {
          token,
          imageDataUrl: dataUrl,
          promptAr: bgPromptAr,
          count: bgAiCount,
          ...(selectedProduct ? { productCode: selectedProduct.code } : {}),
        },
      });
      if (res.images.length > 0) {
        setBgAiImages(res.images);
        toast.success(`تم توليد ${res.images.length} نسخة جديدة`);
      }
      if (res.notice) setBgAiNotice(res.notice);
    } catch (err) {
      setBgAiNotice(
        err instanceof Error
          ? err.message
          : "تعذر التوليد الذكي حالياً — يمكنك الاستمرار بالوضع المجاني بالمتصفح.",
      );
    } finally {
      setBgAiLoading(false);
    }
  };

  // --- Sub-tab 2: Pinterest Pin Maker (1000x1500) ---
  const pinCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [pinTitle, setPinTitle] = useState(activeProductName);
  const [pinPrice, setPinPrice] = useState(activePriceLabel);
  const [pinCta, setPinCta] = useState("تسوّق الآن");
  const [pinBadge, setPinBadge] = useState("جديد في المول");
  const [pinShowQr, setPinShowQr] = useState(true);
  const [pinCustomImgUrl, setPinCustomImgUrl] = useState<string | null>(null);
  const [pinRendering, setPinRendering] = useState(false);

  useEffect(() => {
    setPinTitle(activeProductName);
    setPinPrice(activePriceLabel);
    setPinCustomImgUrl(null);
  }, [selectedProduct?.code, activeProductName, activePriceLabel]);

  const effectivePinImg =
    pinCustomImgUrl || bgSourceDataUrl || selectedProduct?.images?.[0] || null;

  useEffect(() => {
    if (subTab !== "pin" || !pinCanvasRef.current) return;
    let cancelled = false;
    setPinRendering(true);

    const draw = async () => {
      let imgEl: HTMLImageElement | null = null;
      if (effectivePinImg) {
        try {
          imgEl = await loadImageElement(effectivePinImg, true);
        } catch {
          try {
            imgEl = await loadImageElement(effectivePinImg, false);
          } catch {
            imgEl = null;
          }
        }
      }
      if (cancelled || !pinCanvasRef.current) return;
      await renderPinterestPin(pinCanvasRef.current, {
        productImg: imgEl,
        productName: pinTitle,
        priceLabel: pinPrice,
        shopName,
        shopLogoDataUrl: shopLogoDataUrl ?? null,
        ctaText: pinCta,
        badgeText: pinBadge,
        productUrl: activeProductUtmUrl,
        showQr: pinShowQr,
        dir,
      });
      if (!cancelled) setPinRendering(false);
    };

    void draw();
    return () => {
      cancelled = true;
    };
  }, [
    subTab,
    effectivePinImg,
    pinTitle,
    pinPrice,
    pinCta,
    pinBadge,
    pinShowQr,
    shopName,
    shopLogoDataUrl,
    activeProductUtmUrl,
    dir,
  ]);

  const handleExportPin = async (format: "image/png" | "image/jpeg") => {
    if (!pinCanvasRef.current) return;
    try {
      const blob = await exportCanvasBlob(pinCanvasRef.current, format);
      const ext = format === "image/png" ? "png" : "jpg";
      downloadBlob(blob, `pinterest-pin-${selectedProduct?.code ?? "hadjer"}.${ext}`);
      toast.success(`تم تنزيل صورة Pinterest (1000×1500) بصيغة ${ext.toUpperCase()}`);
    } catch {
      toast.error("الصورة الخارجية محمية ضد التصدير — ارفع صورة من جهازك أو من الاستوديو.");
    }
  };

  // --- Sub-tab 3: Short Promo Video (Canvas + MediaRecorder) ---
  const [videoSelectedImages, setVideoSelectedImages] = useState<string[]>(() =>
    products
      .flatMap((p) => p.images.slice(0, 1))
      .filter(Boolean)
      .slice(0, 3),
  );
  const [videoDuration, setVideoDuration] = useState<number>(10);
  const [videoTitle, setVideoTitle] = useState(activeProductName);
  const [videoPrice, setVideoPrice] = useState(activePriceLabel);
  const [videoCta, setVideoCta] = useState("تسوّق الآن");
  const [videoGenerating, setVideoGenerating] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoPreviewUrl, setVideoPreviewUrl] = useState<string | null>(null);
  const [videoExt, setVideoExt] = useState<"webm" | "mp4">("webm");
  const [videoError, setVideoError] = useState<string | null>(null);
  const mediaRecorderOk = isMediaRecorderSupported();

  const toggleVideoImage = (src: string) => {
    setVideoSelectedImages((prev) => {
      if (prev.includes(src)) return prev.filter((item) => item !== src);
      if (prev.length >= 5) {
        toast.info("يمكن اختيار 5 صور كحد أقصى للفيديو القصير");
        return prev;
      }
      return [...prev, src];
    });
  };

  const handleVideoFileUpload = async (file: File | undefined) => {
    if (!file) return;
    try {
      const compressed = await compressImageFile(file, { maxDimension: 1080, quality: 0.88 });
      const dataUrl = await fileToDataUrl(compressed.file);
      setVideoSelectedImages((prev) => [...prev.slice(0, 4), dataUrl]);
      toast.success("تمت إضافة الصورة إلى قائمة الفيديو");
    } catch {
      toast.error("تعذر إضافة الصورة");
    }
  };

  const handleGenerateVideo = async () => {
    setVideoError(null);
    if (!mediaRecorderOk) {
      setVideoError(
        "متصفحك الحالي لا يدعم تسجيل الفيديو عبر MediaRecorder. جرّب Chrome أو Safari حديث.",
      );
      return;
    }
    if (videoSelectedImages.length < 2) {
      setVideoError("اختر صورتين على الأقل (حتى 5 صور) لإنشاء فيديو ترويجي.");
      return;
    }
    setVideoGenerating(true);
    setVideoProgress(0);
    if (videoPreviewUrl) {
      URL.revokeObjectURL(videoPreviewUrl);
      setVideoPreviewUrl(null);
    }
    try {
      const loadedImgs = await Promise.all(
        videoSelectedImages.map((src) => loadImageElement(src, true)),
      );
      const result = await generatePromoVideo({
        images: loadedImgs,
        title: videoTitle,
        priceLabel: videoPrice,
        shopName,
        shopLogoDataUrl: shopLogoDataUrl ?? null,
        ctaText: videoCta,
        durationSec: videoDuration,
        dir,
        onProgress: setVideoProgress,
      });
      const url = URL.createObjectURL(result.blob);
      setVideoPreviewUrl(url);
      setVideoExt(result.extension);
      toast.success("تم إنشاء الفيديو القصير بنجاح!");
    } catch {
      setVideoError("تعذر تصدير الفيديو (تأكد أن الصور مرفوعة من جهازك وليست من رابط خارجي محمي).");
    } finally {
      setVideoGenerating(false);
    }
  };

  // --- Sub-tab 4: 5-Language Copy & SEO ---
  const [copyProductName, setCopyProductName] = useState(activeProductName);
  const buildProductShortDesc = (p: Product | undefined) =>
    p ? [p.fabric, p.series_sizes].filter(Boolean).join(" · ") : "";
  const [copyShortDesc, setCopyShortDesc] = useState(() => buildProductShortDesc(selectedProduct));
  const [copyLang, setCopyLang] = useState<AppLocale>("ar");
  const [copyMode, setCopyMode] = useState<"gemini" | "free">("free");
  const [copyNotice, setCopyNotice] = useState<string | null>(null);
  const [copyLoading, setCopyLoading] = useState(false);
  const [copyResults, setCopyResults] = useState<FiveLanguageMarketingCopy>(() =>
    buildLocalMarketingCopy({
      productName: activeProductName,
      shortDesc: buildProductShortDesc(selectedProduct),
      shopName,
      priceLabel: activePriceLabel,
      productUrl: activeProductUtmUrl,
    }),
  );

  const handleGenerateCopy = async () => {
    setCopyLoading(true);
    setCopyNotice(null);
    try {
      const res = await generateCopyFn({
        data: {
          token,
          productName: copyProductName.trim() || activeProductName,
          ...(copyShortDesc.trim() ? { shortDesc: copyShortDesc.trim() } : {}),
          shopName,
          ...(activePriceLabel ? { priceLabel: activePriceLabel } : {}),
          ...(activeProductUtmUrl.startsWith("http") ? { productUrl: activeProductUtmUrl } : {}),
        },
      });
      setCopyResults(res.copy);
      setCopyMode(res.mode);
      if (res.notice) setCopyNotice(res.notice);
      toast.success(
        res.mode === "gemini"
          ? "تم توليد النصوص باللغات الخمس عبر Gemini"
          : "تم توليد النصوص باللغات الخمس في الوضع المجاني",
      );
    } catch {
      const fallback = buildLocalMarketingCopy({
        productName: copyProductName.trim() || activeProductName,
        shortDesc: copyShortDesc.trim(),
        shopName,
        priceLabel: activePriceLabel,
        productUrl: activeProductUtmUrl,
      });
      setCopyResults(fallback);
      setCopyMode("free");
      setCopyNotice("تم استخدام القالب المحلي المجاني للغات الخمس.");
    } finally {
      setCopyLoading(false);
    }
  };

  const activeCopy = copyResults[copyLang];
  const pinterestShareHref = buildPinterestShareUrl({
    url: activeProductUtmUrl,
    media: toAbsolutePublicUrl(effectiveBgSource, origin),
    description: `${activeCopy.title}\n${activeCopy.hashtags.join(" ")}`,
  });

  const subTabs: Array<{ id: StudioSubTab; label: string; icon: typeof Sparkles }> = [
    { id: "backgrounds", label: "استوديو الخلفيات", icon: Wand2 },
    { id: "pin", label: "مصمم Pinterest", icon: LayoutTemplate },
    { id: "video", label: "فيديو قصير", icon: Film },
    { id: "copy", label: "نصوص و SEO", icon: Type },
  ];

  const allProductImages = useMemo(() => {
    const out: string[] = [];
    for (const p of products) {
      for (const img of p.images) {
        if (img && !out.includes(img)) out.push(img);
      }
    }
    return out.slice(0, 12);
  }, [products]);

  return (
    <section
      dir={dir}
      data-testid="marketing-studio-panel"
      className="mt-4 space-y-4 rounded-3xl border border-[#C8A24A]/40 bg-[#FAF8F5] p-3.5 shadow-sm sm:p-5"
    >
      {/* Header */}
      <div className="flex flex-col gap-2.5 border-b border-[#C8A24A]/25 pb-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-[#0B132B] sm:text-lg">
              <Sparkles className="size-4 text-[#C8A24A]" aria-hidden="true" />
              <span>استوديو تسويق التاجر</span>
            </h2>
            <span
              data-testid="marketing-studio-mode-badge"
              className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold whitespace-nowrap",
                geminiConfigured
                  ? "border-[#C8A24A] bg-[#0B132B] text-[#F5D77F]"
                  : "border-emerald-600/30 bg-emerald-50 text-emerald-800",
              )}
            >
              {!statusChecked
                ? "جارٍ الفحص..."
                : geminiConfigured
                  ? "مجاني + ذكاء Gemini متاح"
                  : "الوضع المجاني نشط (بدون مفتاح)"}
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-5 text-[#0B132B]/70">
            أنشئ صوراً وفيديوهات ونصوصاً خاصة بمحلك <strong>{shopName}</strong> للنشر على Pinterest
            وباقي المنصات مباشرة من هاتفك.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            data-testid="marketing-copy-utm-btn"
            onClick={() =>
              void copyText(
                activeProductUtmUrl,
                "utm",
                "تم نسخ رابط Pinterest (?utm_source=pinterest)",
              )
            }
            className="h-11 rounded-full border-[#C8A24A]/60 bg-white px-3.5 text-xs font-bold text-[#0B132B] hover:bg-[#F3E9D2]"
          >
            {copiedKey === "utm" ? (
              <Check className="size-4 text-emerald-600" />
            ) : (
              <Copy className="size-4 text-[#C8A24A]" />
            )}
            <span>نسخ رابط Pinterest</span>
          </Button>
          <Button
            asChild
            className="h-11 rounded-full border border-[#C8A24A]/60 bg-[#0B132B] px-3.5 text-xs font-bold text-[#F5D77F] hover:bg-[#162447]"
          >
            <a
              href={pinterestShareHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="marketing-share-pinterest-btn"
            >
              <Share2 className="size-4 text-[#C8A24A]" aria-hidden="true" />
              <span>شارك على Pinterest</span>
            </a>
          </Button>
        </div>
      </div>

      {/* Product Selector (Merchant's own products only) */}
      {products.length > 0 && (
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center">
          <Label htmlFor="ms-product-select" className="shrink-0 text-xs font-bold text-[#0B132B]">
            اختر منتجاً من محلك:
          </Label>
          <select
            id="ms-product-select"
            value={selectedProduct?.code ?? ""}
            onChange={(e) => {
              const nextCode = e.target.value;
              setSelectedProductCode(nextCode);
              setBgSourceDataUrl(null);
              const found = products.find((p) => p.code === nextCode);
              if (found) {
                const nm = localizeProductName(found, locale);
                setCopyProductName(nm);
                setCopyShortDesc(buildProductShortDesc(found));
                setVideoTitle(nm);
                setVideoPrice(formatMarketPrice(found.unit_price, marketCurrency, locale));
              }
            }}
            className="h-11 w-full rounded-xl border border-[#C8A24A]/45 bg-white px-3 text-xs font-semibold text-[#0B132B] sm:max-w-sm"
          >
            {products.map((p) => (
              <option key={p.id} value={p.code}>
                {localizeProductName(p, locale)} ({p.code})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Sub-tabs */}
      <div
        role="tablist"
        aria-label="أقسام استوديو التسويق"
        className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
      >
        {subTabs.map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              data-testid={`marketing-subtab-${tab.id}`}
              onClick={() => setSubTab(tab.id)}
              className={cn(
                "flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border px-3 text-xs font-bold transition-all sm:rounded-full sm:px-4",
                active
                  ? "border-[#C8A24A] bg-[#0B132B] text-[#F5D77F] shadow-sm"
                  : "border-[#E5DEC9] bg-white text-[#0B132B]/80 hover:border-[#C8A24A]/60",
              )}
            >
              <Icon
                className={cn("size-4 shrink-0", active ? "text-[#C8A24A]" : "text-[#0B132B]/60")}
                aria-hidden="true"
              />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* === SUB-TAB A: BACKGROUND STUDIO === */}
      {subTab === "backgrounds" && (
        <div
          data-testid="marketing-bg-studio"
          className="grid gap-4 rounded-2xl border border-[#E5DEC9] bg-white p-3.5 sm:grid-cols-[minmax(0,320px)_1fr] sm:p-4"
        >
          <div className="space-y-2.5">
            <div className="relative overflow-hidden rounded-2xl border border-[#C8A24A]/40 bg-[#FAF8F5] aspect-[3/4]">
              <canvas
                ref={bgCanvasRef}
                data-testid="marketing-bg-canvas"
                className="size-full object-contain"
              />
              {!effectiveBgSource && (
                <div className="absolute inset-0 grid place-items-center p-4 text-center text-xs text-[#0B132B]/60">
                  ارفع صورة منتج للبدء بالاستوديو المجاني
                </div>
              )}
            </div>
            {bgTainted && (
              <p className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-[11px] leading-5 text-amber-900">
                هذه الصورة من رابط خارجي محمي — اضغط «رفع صورة من الجهاز» لتفعيل إزالة الخلفية
                والتصدير الكامل.
              </p>
            )}
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                onClick={() => void handleExportBg("image/png")}
                className="h-11 rounded-full bg-[#0B132B] text-xs font-bold text-[#F5D77F] hover:bg-[#162447]"
              >
                <Download className="size-4 text-[#C8A24A]" /> PNG
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => void handleExportBg("image/jpeg")}
                className="h-11 rounded-full border-[#C8A24A]/60 text-xs font-bold text-[#0B132B] hover:bg-[#F3E9D2]"
              >
                <Download className="size-4 text-[#C8A24A]" /> JPEG
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => bgFileRef.current?.click()}
                className="h-11 rounded-full border-[#C8A24A] bg-[#FAF8F5] px-4 text-xs font-bold text-[#0B132B] hover:bg-[#F3E9D2]"
              >
                <ImagePlus className="size-4 text-[#C8A24A]" /> رفع صورة من الجهاز
              </Button>
              <input
                ref={bgFileRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  void handleBgUpload(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => setBgRemove((prev) => !prev)}
                className={cn(
                  "h-11 rounded-full px-4 text-xs font-bold",
                  bgRemove
                    ? "border-[#C8A24A] bg-[#0B132B] text-[#F5D77F]"
                    : "border-[#E5DEC9] bg-white text-[#0B132B]",
                )}
              >
                إزالة الخلفية (مجاني): {bgRemove ? "مفعّل" : "متوقف"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => setBgGoldFrame((prev) => !prev)}
                className={cn(
                  "h-11 rounded-full px-4 text-xs font-bold",
                  bgGoldFrame
                    ? "border-[#C8A24A] bg-[#F3E9D2] text-[#0B132B]"
                    : "border-[#E5DEC9] bg-white text-[#0B132B]",
                )}
              >
                إطار ذهبي
              </Button>
            </div>

            <div>
              <p className="mb-2 text-xs font-bold text-[#0B132B]">
                قوالب الخلفيات المجانية بالمتصفح:
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {STUDIO_BACKDROPS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    data-testid={`bg-preset-${item.id}`}
                    onClick={() => setBgBackdrop(item.id)}
                    className={cn(
                      "flex min-h-11 items-center gap-2 rounded-xl border px-2.5 py-2 text-start text-xs font-bold transition-all",
                      bgBackdrop === item.id
                        ? "border-[#C8A24A] bg-[#0B132B] text-[#F5D77F] ring-2 ring-[#C8A24A]/30"
                        : "border-[#E5DEC9] bg-[#FAF8F5] text-[#0B132B] hover:border-[#C8A24A]/60",
                    )}
                  >
                    <span
                      className="size-6 shrink-0 rounded-full border border-[#C8A24A]/40"
                      style={{ background: item.swatch }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{getBackdropLabel(item, locale)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <label className="space-y-1 text-[11px] font-bold text-[#0B132B]">
                <span>حساسية الإزالة ({bgTolerance})</span>
                <input
                  type="range"
                  min={14}
                  max={72}
                  value={bgTolerance}
                  onChange={(e) => setBgTolerance(Number(e.target.value))}
                  className="w-full accent-[#C8A24A]"
                />
              </label>
              <label className="space-y-1 text-[11px] font-bold text-[#0B132B]">
                <span>الظل ({bgShadow}%)</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={bgShadow}
                  onChange={(e) => setBgShadow(Number(e.target.value))}
                  className="w-full accent-[#C8A24A]"
                />
              </label>
              <label className="space-y-1 text-[11px] font-bold text-[#0B132B]">
                <span>الحجم ({Math.round(bgScale * 100)}%)</span>
                <input
                  type="range"
                  min={65}
                  max={105}
                  value={Math.round(bgScale * 100)}
                  onChange={(e) => setBgScale(Number(e.target.value) / 100)}
                  className="w-full accent-[#C8A24A]"
                />
              </label>
            </div>

            {/* Optional Gemini AI Background Generator */}
            <div className="space-y-2.5 rounded-2xl border border-[#C8A24A]/35 bg-[#FAF8F5] p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B132B]">
                  <Sparkles className="size-4 text-[#C8A24A]" aria-hidden="true" />
                  <span>الوضع الذكي الاختياري (Gemini على الخادم)</span>
                </p>
                <span className="text-[10px] font-semibold text-[#0B132B]/65">
                  {geminiConfigured ? "جاهز لتوليد خلفيات جديدة" : "تلقائياً يعمل الوضع المجاني"}
                </span>
              </div>
              <Input
                value={bgPromptAr}
                onChange={(e) => setBgPromptAr(e.target.value)}
                placeholder="صف الخلفية بالعربية، مثال: غرفة أطفال مشرقة مع إضاءة دافئة..."
                className="h-11 bg-white text-xs"
              />
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="عدد النسخ"
                  value={bgAiCount}
                  onChange={(e) => setBgAiCount(Number(e.target.value))}
                  className="h-11 rounded-xl border border-[#E5DEC9] bg-white px-3 text-xs font-bold text-[#0B132B]"
                >
                  <option value={2}>2 نسخ</option>
                  <option value={3}>3 نسخ</option>
                  <option value={4}>4 نسخ</option>
                </select>
                <Button
                  type="button"
                  disabled={bgAiLoading}
                  onClick={() => void handleGenerateAiBackgrounds()}
                  className="h-11 flex-1 rounded-full bg-[#0B132B] text-xs font-bold text-[#F5D77F] hover:bg-[#162447]"
                >
                  {bgAiLoading ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin text-[#C8A24A]" /> جارٍ التوليد...
                    </>
                  ) : (
                    <>
                      <Sparkles className="size-4 text-[#C8A24A]" /> توليد نسخ جديدة بـ Gemini
                    </>
                  )}
                </Button>
              </div>
              {bgAiNotice && (
                <p className="rounded-xl border border-[#C8A24A]/35 bg-white px-3 py-2 text-[11px] leading-5 text-[#0B132B]/80">
                  {bgAiNotice}
                </p>
              )}
              {bgAiImages.length > 0 && (
                <div className="grid grid-cols-2 gap-2 pt-1 sm:grid-cols-4">
                  {bgAiImages.map((src, idx) => (
                    <div
                      key={`ai-bg-${idx}`}
                      className="overflow-hidden rounded-xl border bg-white"
                    >
                      <img
                        src={src}
                        alt={`نسخة ${idx + 1}`}
                        className="aspect-[2/3] w-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setPinCustomImgUrl(src);
                          setSubTab("pin");
                          toast.success("تم نقل الصورة إلى مصمم Pinterest");
                        }}
                        className="min-h-11 w-full bg-[#0B132B] text-[10px] font-bold text-[#F5D77F]"
                      >
                        استخدم في Pin
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* === SUB-TAB B: PINTEREST PIN MAKER (1000×1500) === */}
      {subTab === "pin" && (
        <div
          data-testid="marketing-pin-maker"
          className="grid gap-4 rounded-2xl border border-[#E5DEC9] bg-white p-3.5 sm:grid-cols-[minmax(0,300px)_1fr] sm:p-4"
        >
          <div className="space-y-2.5">
            <div className="relative overflow-hidden rounded-2xl border border-[#C8A24A]/45 bg-[#FAF8F5] aspect-[2/3]">
              <canvas
                ref={pinCanvasRef}
                data-testid="marketing-pin-canvas"
                className="size-full object-contain"
              />
              {pinRendering && (
                <div className="absolute inset-0 grid place-items-center bg-[#FAF8F5]/70">
                  <LoaderCircle className="size-6 animate-spin text-[#C8A24A]" />
                </div>
              )}
            </div>
            <p className="text-center text-[10px] font-semibold text-[#0B132B]/65">
              المقاس الرسمي لـ Pinterest: 1000×1500 (2:3)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <Button
                type="button"
                data-testid="marketing-pin-export-png"
                onClick={() => void handleExportPin("image/png")}
                className="h-11 rounded-full bg-[#0B132B] text-xs font-bold text-[#F5D77F] hover:bg-[#162447]"
              >
                <Download className="size-4 text-[#C8A24A]" /> تنزيل PNG
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => void handleExportPin("image/jpeg")}
                className="h-11 rounded-full border-[#C8A24A]/60 text-xs font-bold text-[#0B132B] hover:bg-[#F3E9D2]"
              >
                <Download className="size-4 text-[#C8A24A]" /> تنزيل JPEG
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="pin-title">عنوان المنتج على الصورة</Label>
              <Input
                id="pin-title"
                value={pinTitle}
                onChange={(e) => setPinTitle(e.target.value)}
                className="h-11 text-xs"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="pin-price">السعر</Label>
                <Input
                  id="pin-price"
                  value={pinPrice}
                  onChange={(e) => setPinPrice(e.target.value)}
                  className="h-11 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="pin-badge">شارة صغيرة أعلى الصورة</Label>
                <Input
                  id="pin-badge"
                  value={pinBadge}
                  onChange={(e) => setPinBadge(e.target.value)}
                  className="h-11 text-xs"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="pin-cta">عبارة الدعوة للشراء</Label>
              <Input
                id="pin-cta"
                value={pinCta}
                onChange={(e) => setPinCta(e.target.value)}
                className="h-11 text-xs"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                onClick={() => setPinShowQr((v) => !v)}
                className={cn(
                  "h-11 rounded-full px-4 text-xs font-bold",
                  pinShowQr
                    ? "border-[#C8A24A] bg-[#0B132B] text-[#F5D77F]"
                    : "border-[#E5DEC9] bg-white text-[#0B132B]",
                )}
              >
                رمز QR + رابط: {pinShowQr ? "ظاهر" : "مخفي"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  void copyText(activeProductUtmUrl, "pin-link", "تم نسخ رابط Pinterest الجاهز")
                }
                className="h-11 rounded-full border-[#C8A24A]/60 px-4 text-xs font-bold text-[#0B132B]"
              >
                <Copy className="size-4 text-[#C8A24A]" /> نسخ الرابط
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* === SUB-TAB C: SHORT PROMO VIDEO === */}
      {subTab === "video" && (
        <div
          data-testid="marketing-video-maker"
          className="space-y-4 rounded-2xl border border-[#E5DEC9] bg-white p-3.5 sm:p-4"
        >
          {!mediaRecorderOk && (
            <p className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs leading-5 text-amber-900">
              متصفحك الحالي لا يدعم MediaRecorder لتسجيل الفيديو مباشرة في المتصفح. جرّب فتح الصفحة
              من Chrome أو Safari حديث.
            </p>
          )}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#0B132B]">
                اختر 2 إلى 5 صور لمنتجاتك ({videoSelectedImages.length}/5):
              </p>
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A24A] bg-[#FAF8F5] px-3.5 text-xs font-bold text-[#0B132B]">
                <ImagePlus className="size-4 text-[#C8A24A]" /> إضافة صورة من الجهاز
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    void handleVideoFileUpload(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
              {allProductImages.map((img, i) => {
                const picked = videoSelectedImages.includes(img);
                return (
                  <button
                    key={`vid-img-${i}`}
                    type="button"
                    onClick={() => toggleVideoImage(img)}
                    className={cn(
                      "relative aspect-square overflow-hidden rounded-xl border-2 transition",
                      picked ? "border-[#C8A24A] ring-2 ring-[#C8A24A]/35" : "border-[#E5DEC9]",
                    )}
                  >
                    <img src={img} alt="" className="size-full object-cover" />
                    {picked && (
                      <span className="absolute end-1 top-1 grid size-6 place-items-center rounded-full bg-[#0B132B] text-[10px] font-extrabold text-[#F5D77F]">
                        {videoSelectedImages.indexOf(img) + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <Label htmlFor="vid-title">عنوان الفيديو</Label>
              <Input
                id="vid-title"
                value={videoTitle}
                onChange={(e) => setVideoTitle(e.target.value)}
                className="h-11 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="vid-price">السعر الظاهر</Label>
              <Input
                id="vid-price"
                value={videoPrice}
                onChange={(e) => setVideoPrice(e.target.value)}
                className="h-11 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="vid-duration">المدة</Label>
              <select
                id="vid-duration"
                value={videoDuration}
                onChange={(e) => setVideoDuration(Number(e.target.value))}
                className="h-11 w-full rounded-xl border border-[#E5DEC9] bg-white px-3 text-xs font-bold text-[#0B132B]"
              >
                <option value={6}>6 ثوانٍ</option>
                <option value={10}>10 ثوانٍ</option>
                <option value={15}>15 ثانية</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              disabled={videoGenerating}
              onClick={() => void handleGenerateVideo()}
              className="h-11 rounded-full bg-[#0B132B] px-5 text-xs font-bold text-[#F5D77F] hover:bg-[#162447]"
            >
              {videoGenerating ? (
                <>
                  <LoaderCircle className="size-4 animate-spin text-[#C8A24A]" /> جارٍ الإنشاء (
                  {videoProgress}%)
                </>
              ) : (
                <>
                  <Film className="size-4 text-[#C8A24A]" /> إنشاء فيديو عمودي (9:16)
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => speak(`${videoTitle}. ${videoPrice}. ${videoCta}`, locale)}
              className="h-11 rounded-full border-[#C8A24A]/60 px-4 text-xs font-bold text-[#0B132B]"
            >
              <Volume2 className="size-4 text-[#C8A24A]" /> استمع للتعليق الصوتي
            </Button>
          </div>

          {videoError && (
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive"
            >
              {videoError}
            </p>
          )}

          {videoPreviewUrl && (
            <div className="space-y-2.5 rounded-2xl border border-[#C8A24A]/40 bg-[#FAF8F5] p-3">
              <video
                src={videoPreviewUrl}
                controls
                playsInline
                className="mx-auto max-h-[380px] rounded-xl bg-black"
              />
              <Button
                asChild
                className="h-11 w-full rounded-full bg-[#0B132B] text-xs font-bold text-[#F5D77F]"
              >
                <a
                  href={videoPreviewUrl}
                  download={`hadjer-promo-${selectedProduct?.code ?? "video"}.${videoExt}`}
                >
                  <Download className="size-4 text-[#C8A24A]" /> تنزيل الفيديو (
                  {videoExt.toUpperCase()})
                </a>
              </Button>
            </div>
          )}
        </div>
      )}

      {/* === SUB-TAB D: 5-LANGUAGE COPY & SEO === */}
      {subTab === "copy" && (
        <div
          data-testid="marketing-copy-generator"
          className="space-y-4 rounded-2xl border border-[#E5DEC9] bg-white p-3.5 sm:p-4"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="copy-name">اسم المنتج</Label>
              <Input
                id="copy-name"
                value={copyProductName}
                onChange={(e) => setCopyProductName(e.target.value)}
                className="h-11 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="copy-desc">وصف مختصر (اختياري)</Label>
              <Input
                id="copy-desc"
                value={copyShortDesc}
                onChange={(e) => setCopyShortDesc(e.target.value)}
                placeholder="مثال: قماش كريب فاخر، مناسب للسهرات..."
                className="h-11 text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              disabled={copyLoading}
              data-testid="marketing-generate-copy-btn"
              onClick={() => void handleGenerateCopy()}
              className="h-11 rounded-full bg-[#0B132B] px-5 text-xs font-bold text-[#F5D77F] hover:bg-[#162447]"
            >
              {copyLoading ? (
                <>
                  <LoaderCircle className="size-4 animate-spin text-[#C8A24A]" /> جارٍ التوليد...
                </>
              ) : (
                <>
                  <Sparkles className="size-4 text-[#C8A24A]" /> توليد نصوص Pinterest باللغات الـ5
                </>
              )}
            </Button>
            <span className="text-[11px] font-semibold text-[#0B132B]/70">
              {copyMode === "gemini" ? "المصدر: Gemini" : "المصدر: قالب محلي مجاني"}
            </span>
          </div>

          {copyNotice && (
            <p className="rounded-xl border border-[#C8A24A]/35 bg-[#FAF8F5] px-3 py-2 text-[11px] text-[#0B132B]/80">
              {copyNotice}
            </p>
          )}

          {/* Language pills */}
          <div className="flex flex-wrap gap-1.5">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCopyLang(opt.id)}
                className={cn(
                  "min-h-11 min-w-12 rounded-full border px-3 text-xs font-extrabold transition",
                  copyLang === opt.id
                    ? "border-[#C8A24A] bg-[#0B132B] text-[#F5D77F]"
                    : "border-[#E5DEC9] bg-[#FAF8F5] text-[#0B132B]",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div
            dir={copyLang === "ar" ? "rtl" : "ltr"}
            className="space-y-3 rounded-2xl border border-[#C8A24A]/35 bg-[#FAF8F5] p-3.5 text-xs"
          >
            <div>
              <p className="font-extrabold text-[#B88F28]">عنوان Pinterest</p>
              <p className="mt-1 font-bold text-[#0B132B]">{activeCopy.title}</p>
            </div>
            <div>
              <p className="font-extrabold text-[#B88F28]">الوصف (2–3 أسطر)</p>
              <p className="mt-1 whitespace-pre-line leading-6 text-[#0B132B]/90">
                {activeCopy.description}
              </p>
            </div>
            <div>
              <p className="font-extrabold text-[#B88F28]">الهاشتاغات</p>
              <p className="mt-1 break-words font-semibold text-[#0B132B]/85">
                {activeCopy.hashtags.join(" ")}
              </p>
            </div>
            <div>
              <p className="font-extrabold text-[#B88F28]">نص بديل للصورة (Alt Text)</p>
              <p className="mt-1 text-[#0B132B]/80">{activeCopy.altText}</p>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button
                type="button"
                onClick={() =>
                  void copyText(
                    formatCopyBlockForPinterest(activeCopy, activeProductUtmUrl),
                    "pinterest-block",
                    "تم نسخ المنشور الجاهز للصق في Pinterest",
                  )
                }
                className="h-11 rounded-full bg-[#0B132B] px-4 text-xs font-bold text-[#F5D77F]"
              >
                {copiedKey === "pinterest-block" ? (
                  <Check className="size-4 text-emerald-400" />
                ) : (
                  <Copy className="size-4 text-[#C8A24A]" />
                )}
                <span>نسخ المنشور الجاهز للصق</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => void copyText(activeCopy.altText, "alt", "تم نسخ نص Alt")}
                className="h-11 rounded-full border-[#C8A24A]/60 bg-white px-4 text-xs font-bold text-[#0B132B]"
              >
                نسخ Alt
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
