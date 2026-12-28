import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  suggestOutfitPairingsWithGemini,
  type OutfitPairingResponse,
} from "@/lib/ai-search.functions";
import { formatMarketPrice } from "@/lib/pricing";
import { useLanguage } from "./language-provider";
import { useMarket } from "./market-provider";
import { Button } from "./ui/button";

const COPY = {
  ar: {
    title: "مُنسّق الإطلالات الذكي",
    subtitle: "يقترح قطعاً متناسقة من محلات المول لإكمال إطلالتك.",
    cta: "نسّق الإطلالة ✨",
    loading: "جارٍ تنسيق القطع...",
    empty: "لا توجد اقتراحات إضافية لهذا المنتج حالياً.",
    view: "عرض القطعة",
    error: "تعذر تنسيق الإطلالة حالياً.",
  },
  fr: {
    title: "Styliste IA — Compléter le look",
    subtitle: "Suggestions assorties provenant des boutiques du mall.",
    cta: "Compléter le look ✨",
    loading: "Sélection en cours...",
    empty: "Aucune suggestion complémentaire pour le moment.",
    view: "Voir",
    error: "Impossible de suggérer des assortiments pour le moment.",
  },
  en: {
    title: "AI Stylist — Complete the Look",
    subtitle: "Matching pieces curated from shops across the mall.",
    cta: "Complete the Look ✨",
    loading: "Styling look...",
    empty: "No extra pairing suggestions for this item yet.",
    view: "View",
    error: "Could not suggest outfit pairings right now.",
  },
  tr: {
    title: "Yapay Zekâ Stilisti — Kombini Tamamla",
    subtitle: "AVM mağazalarından uyumlu parça önerileri.",
    cta: "Kombini Tamamla ✨",
    loading: "Kombin hazırlanıyor...",
    empty: "Bu ürün için henüz ek kombin önerisi yok.",
    view: "İncele",
    error: "Şu anda kombin önerileri getirilemedi.",
  },
  zh: {
    title: "AI 搭配师 — 完善整体造型",
    subtitle: "为您甄选商城各店相互呼应的搭配单品。",
    cta: "智能搭配 ✨",
    loading: "正在搭配中...",
    empty: "暂无该商品的更多搭配建议。",
    view: "查看",
    error: "暂时无法生成搭配建议。",
  },
} as const;

export function OutfitPairingPanel({
  productCode,
  className = "",
}: {
  productCode: string;
  className?: string;
}) {
  const { locale } = useLanguage();
  const { marketCurrency } = useMarket();
  const copy = COPY[locale];
  const suggestFn = useServerFn(suggestOutfitPairingsWithGemini);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OutfitPairingResponse | null>(null);

  useEffect(() => {
    setResult(null);
    setLoading(false);
  }, [productCode, locale]);

  const handleSuggest = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const res = await suggestFn({ data: { productCode, locale } });
      setResult(res);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      data-testid="outfit-pairing-panel"
      className={`rounded-2xl border border-gold/40 bg-champagne/10 p-3.5 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
            <Sparkles className="size-3.5 shrink-0 text-gold" />
            <span>{copy.title}</span>
          </p>
          <p className="mt-0.5 text-[10px] leading-4 text-muted-foreground">{copy.subtitle}</p>
        </div>
        {!result && (
          <Button
            type="button"
            size="sm"
            disabled={loading}
            data-testid="outfit-pairing-btn"
            onClick={() => void handleSuggest()}
            className="h-8 shrink-0 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90"
          >
            {loading ? (
              <>
                <LoaderCircle className="size-3.5 animate-spin text-gold" />
                <span>{copy.loading}</span>
              </>
            ) : (
              <span>{copy.cta}</span>
            )}
          </Button>
        )}
      </div>

      {result && (
        <div className="mt-3 space-y-2.5">
          {(result.styleTitle || result.styleNote) && (
            <div className="rounded-xl bg-background/85 px-3 py-2 text-[11px]">
              {result.styleTitle && <p className="font-bold text-ink">{result.styleTitle}</p>}
              {result.styleNote && (
                <p className="mt-0.5 leading-5 text-muted-foreground">{result.styleNote}</p>
              )}
            </div>
          )}

          {result.items.length === 0 ? (
            <p className="text-[11px] text-muted-foreground">{copy.empty}</p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {result.items.map((item) => (
                <a
                  key={item.code}
                  href={`/p/${encodeURIComponent(item.code)}`}
                  data-testid={`outfit-item-${item.code}`}
                  className="flex items-center gap-2.5 rounded-xl border border-gold/30 bg-card p-2 transition hover:border-gold hover:bg-champagne/20"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="size-12 shrink-0 rounded-lg border object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-bold text-foreground">{item.name}</p>
                    <p className="truncate text-[10px] text-gold">{item.shopName}</p>
                    {item.reason && (
                      <p className="mt-0.5 line-clamp-2 text-[10px] leading-3.5 text-muted-foreground">
                        {item.reason}
                      </p>
                    )}
                    <div className="mt-1 flex items-center justify-between gap-2 text-[10px]">
                      <span className="font-extrabold text-ink tabular-nums">
                        {formatMarketPrice(item.unitPrice, marketCurrency, locale)}
                      </span>
                      <span className="font-semibold text-gold">{copy.view}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
