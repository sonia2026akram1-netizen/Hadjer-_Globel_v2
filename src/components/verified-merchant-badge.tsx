import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";

export function VerifiedMerchantBadge({
  variant = "gold",
  compact = false,
  className,
}: {
  variant?: "gold" | "blue";
  compact?: boolean;
  className?: string;
}) {
  const { locale } = useLanguage();
  const label =
    locale === "fr"
      ? "Marchand vérifié ✓"
      : locale === "en"
        ? "Verified Merchant ✓"
        : locale === "tr"
          ? "Onaylı Satıcı ✓"
          : locale === "zh"
            ? "认证商家 ✓"
            : "تاجر موثق ✓";

  return (
    <span
      data-testid="verified-merchant-badge"
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full font-extrabold whitespace-nowrap shadow-xs",
        compact
          ? "px-2 py-0.5 text-[9.5px] leading-tight"
          : "px-2.5 py-0.5 text-[10.5px] leading-tight",
        variant === "blue"
          ? "border border-sky-400/70 bg-sky-500/15 text-sky-700 dark:text-sky-300"
          : "border border-gold/80 bg-gradient-to-r from-gold/25 via-champagne/40 to-gold/25 text-ink dark:text-champagne",
        className,
      )}
    >
      <BadgeCheck
        className={cn(
          compact ? "size-3 shrink-0" : "size-3.5 shrink-0",
          variant === "blue" ? "text-sky-500" : "text-gold",
        )}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
