import { Info, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";

const DEMO_BANNER_DISMISS_KEY = "hadjer-mall-demo-banner-dismissed";

export const DEMO_COPY: Record<
  AppLocale,
  {
    badge: string;
    productNotice: string;
    bannerText: string;
    dismissAria: string;
  }
> = {
  ar: {
    badge: "نموذج تجريبي",
    productNotice: "هذا المنتج نموذج تجريبي للاستعراض فقط",
    bannerText:
      "نسخة تجريبية للاستعراض — المحلات والمنتجات المعروضة حالياً نماذج تجريبية وليست بضاعة حقيقية للبيع.",
    dismissAria: "إغلاق التنبيه التجريبي",
  },
  fr: {
    badge: "Démo",
    productNotice: "Ce produit est un modèle de démonstration uniquement",
    bannerText:
      "Version de démonstration — les boutiques et produits affichés actuellement sont des modèles de démo et ne sont pas en vente réelle.",
    dismissAria: "Fermer l'avis de démonstration",
  },
  en: {
    badge: "Demo",
    productNotice: "This product is a demo model for preview only",
    bannerText:
      "Demo preview — the shops and products currently shown are sample listings and are not real items for sale.",
    dismissAria: "Dismiss demo banner",
  },
  tr: {
    badge: "Demo",
    productNotice: "Bu ürün yalnızca tanıtım amaçlı demo modeldir",
    bannerText:
      "Demo önizleme — şu anda gösterilen mağaza ve ürünler örnek modellerdir, gerçek satış için değildir.",
    dismissAria: "Demo uyarısını kapat",
  },
  zh: {
    badge: "演示",
    productNotice: "此商品仅为演示样本，仅供浏览",
    bannerText: "演示预览版本 — 当前展示的店铺和商品均为演示样本，非真实在售商品。",
    dismissAria: "关闭演示提示",
  },
};

export function DemoBadge({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { locale } = useLanguage();
  return (
    <span
      data-testid="demo-badge"
      className={cn(
        "inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#C8A24A]/65 bg-[#0B132B]/90 font-bold leading-none text-[#F5D77F] shadow-sm backdrop-blur-xs",
        compact ? "px-2 py-0.5 text-[9.5px]" : "px-2.5 py-1 text-[10px]",
        className,
      )}
    >
      {DEMO_COPY[locale].badge}
    </span>
  );
}

export function DemoProductNotice({ className }: { className?: string }) {
  const { locale } = useLanguage();
  return (
    <p
      data-testid="demo-product-notice"
      role="note"
      className={cn(
        "flex items-center gap-1.5 rounded-xl border border-[#C8A24A]/45 bg-[#FAF8F5] px-3 py-1.5 text-[11px] font-semibold leading-snug text-[#0B132B]",
        className,
      )}
    >
      <Info className="size-3.5 shrink-0 text-[#B88F28]" aria-hidden="true" />
      <span className="min-w-0 break-words">{DEMO_COPY[locale].productNotice}</span>
    </p>
  );
}

export function DemoSiteBanner({ className }: { className?: string }) {
  const { locale, dir } = useLanguage();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(DEMO_BANNER_DISMISS_KEY) === "1") {
        setDismissed(true);
      }
    } catch {
      // Ignore storage access errors in restricted browsers.
    }
  }, []);

  if (dismissed) return null;

  const copy = DEMO_COPY[locale];

  return (
    <div
      data-testid="demo-site-banner"
      dir={dir}
      role="note"
      className={cn("border-b border-[#C8A24A]/40 bg-[#FAF8F5] text-[#0B132B]", className)}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="hidden shrink-0 rounded-full border border-[#C8A24A]/65 bg-[#0B132B] px-2 py-0.5 text-[9.5px] font-bold leading-none text-[#F5D77F] sm:inline-flex">
            {copy.badge}
          </span>
          <p className="min-w-0 text-[11px] font-semibold leading-relaxed text-[#0B132B]/90 sm:text-xs">
            <span className="me-1.5 inline-flex shrink-0 rounded-full border border-[#C8A24A]/65 bg-[#0B132B] px-1.5 py-0.5 text-[9px] font-bold leading-none text-[#F5D77F] align-middle sm:hidden">
              {copy.badge}
            </span>
            <span>{copy.bannerText}</span>
          </p>
        </div>
        <button
          type="button"
          data-testid="demo-site-banner-close"
          aria-label={copy.dismissAria}
          onClick={() => {
            setDismissed(true);
            try {
              window.sessionStorage.setItem(DEMO_BANNER_DISMISS_KEY, "1");
            } catch {
              // Ignore storage access errors.
            }
          }}
          className="grid size-8 shrink-0 place-items-center rounded-full text-[#0B132B]/65 transition-colors hover:bg-[#0B132B]/10 hover:text-[#0B132B]"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
