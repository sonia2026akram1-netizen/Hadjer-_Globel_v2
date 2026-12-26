import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";

export function Brand({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  const { t } = useLanguage();

  if (compact) {
    return (
      <span
        className={cn(
          "whitespace-nowrap text-xl font-bold tracking-tight sm:text-2xl",
          light ? "text-ink-foreground" : "text-foreground",
        )}
      >
        {t("brandPart1")} <span className="brand-gold-shimmer">{t("brandPart2")}</span>{" "}
        {t("brandPart3")}
      </span>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex flex-col items-center",
        light ? "text-ink-foreground" : "text-foreground",
      )}
    >
      <span className="text-3xl font-bold tracking-tight sm:text-4xl">
        {t("brandPart1")} <span className="brand-gold-shimmer">{t("brandPart2")}</span>{" "}
        {t("brandPart3")}
      </span>
      <span
        dir="ltr"
        className="brand-gold-shimmer mt-1 font-display text-lg font-medium tracking-wide"
      >
        Hadjer Global Mall
      </span>
    </div>
  );
}
