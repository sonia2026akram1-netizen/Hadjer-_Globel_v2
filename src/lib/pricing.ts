import type { MarketCurrency } from "./locations";

export type ProductCountryPrices = Partial<Record<MarketCurrency, number | undefined>>;

export const MARKET_CURRENCY_META: Record<
  MarketCurrency,
  { code: MarketCurrency; symbol: string; label: string; decimals: number }
> = {
  DZD: { code: "DZD", symbol: "دج", label: "دينار جزائري", decimals: 0 },
  TRY: { code: "TRY", symbol: "₺", label: "ليرة تركية", decimals: 0 },
  USD: { code: "USD", symbol: "$", label: "دولار أمريكي", decimals: 2 },
  EUR: { code: "EUR", symbol: "€", label: "يورو", decimals: 2 },
  TND: { code: "TND", symbol: "د.ت", label: "دينار تونسي", decimals: 2 },
};

// Initial suggested prices when admin hasn't saved a manual price override for a specific currency yet.
export function getDefaultCountryPrices(baseDzdPrice: number): Record<MarketCurrency, number> {
  const safe = Math.max(0, baseDzdPrice);
  return {
    DZD: Math.round(safe),
    TRY: Math.max(1, Math.round(safe * 0.25)),
    USD: Number(Math.max(0.5, safe / 135).toFixed(2)),
    EUR: Number(Math.max(0.5, safe / 145).toFixed(2)),
    TND: Number(Math.max(0.5, safe / 43).toFixed(2)),
  };
}

export function resolveProductCurrencyPrice(
  baseDzdPrice: number,
  currency: MarketCurrency,
  manualPrices?: ProductCountryPrices | null,
): number {
  const manual = manualPrices?.[currency];
  if (typeof manual === "number" && Number.isFinite(manual) && manual > 0) {
    return manual;
  }
  if (currency === "DZD") return Math.round(baseDzdPrice);
  return getDefaultCountryPrices(baseDzdPrice)[currency];
}

export function formatMarketPrice(
  amount: number,
  currency: MarketCurrency,
  locale: "ar" | "fr" | "en" | "tr" | "zh" = "ar",
): string {
  const meta = MARKET_CURRENCY_META[currency];
  const numberLocale =
    locale === "en"
      ? "en-US"
      : locale === "fr"
        ? "fr-FR"
        : locale === "tr"
          ? "tr-TR"
          : locale === "zh"
            ? "zh-CN"
            : "ar-DZ";
  const formatted = new Intl.NumberFormat(numberLocale, {
    minimumFractionDigits: meta.decimals === 2 && !Number.isInteger(amount) ? 2 : 0,
    maximumFractionDigits: meta.decimals,
  }).format(amount);
  const symbol =
    locale !== "ar" && (currency === "DZD" || currency === "TND") ? currency : meta.symbol;
  return `${formatted} ${symbol}`;
}
