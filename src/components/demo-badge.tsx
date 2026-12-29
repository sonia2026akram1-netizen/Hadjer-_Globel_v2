import type { AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";

const DEMO_COPY: Record<AppLocale, { badge: string }> = {
  ar: {
    badge: "نموذج تجريبي",
  },
  fr: {
    badge: "Démo",
  },
  en: {
    badge: "Demo",
  },
  tr: {
    badge: "Demo",
  },
  zh: {
    badge: "演示",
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
