import { useState } from "react";
import { STORE_MARKET_COUNTRIES, type MarketCountry } from "@/lib/locations";
import { MARKET_CURRENCY_META } from "@/lib/pricing";
import { localizeCountryName } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { useMarket } from "./market-provider";

const BAR_LABELS = {
  ar: "الدولة والعملة:",
  fr: "Pays et devise :",
  en: "Country & currency:",
  tr: "Ülke ve para birimi:",
  zh: "国家与货币：",
} as const;

const HALF_TRACK_REPEAT_INDICES = [0, 1, 2] as const;

export function MarketSwitcherBar({ className }: { className?: string }) {
  const { locale, dir } = useLanguage();
  const { marketCountry, marketCurrency, setMarketCountry, setMarketCurrency } = useMarket();
  const [isPaused, setIsPaused] = useState(false);

  const activeMeta =
    STORE_MARKET_COUNTRIES.find((item) => item.code === marketCountry) ??
    STORE_MARKET_COUNTRIES[0]!;

  const renderCountryGroup = (keyPrefix: string, isPrimary: boolean) => (
    <div
      key={keyPrefix}
      aria-hidden={isPrimary ? undefined : true}
      className="flex shrink-0 items-center gap-2 pe-2"
    >
      {STORE_MARKET_COUNTRIES.map((country) => {
        const isSelected = marketCountry === country.code;
        const countryLabel = localizeCountryName(country.code, locale, country.name);
        const currencyHint =
          country.currencies.length > 1
            ? `${country.currencies[0]}/${country.currencies[1]}`
            : country.defaultCurrency;

        return (
          <button
            key={`${keyPrefix}-${country.code}`}
            type="button"
            tabIndex={isPrimary ? undefined : -1}
            aria-pressed={isPrimary ? isSelected : undefined}
            data-testid={isPrimary ? `market-country-${country.code}` : undefined}
            onClick={() => setMarketCountry(country.code as MarketCountry)}
            className={cn(
              "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap transition-all sm:px-3 sm:text-xs",
              isSelected
                ? "border-gold bg-ink text-champagne shadow-xs"
                : "border-gold/30 bg-background/90 text-foreground hover:border-gold hover:bg-champagne/30",
            )}
          >
            <span aria-hidden="true" className="text-sm leading-none">
              {country.flag}
            </span>
            <span>{countryLabel}</span>
            <span
              dir="ltr"
              className={cn(
                "text-[10px] font-extrabold",
                isSelected ? "text-gold" : "text-muted-foreground",
              )}
            >
              {isSelected ? marketCurrency : currencyHint}
            </span>
          </button>
        );
      })}
      <span aria-hidden="true" className="px-1 text-[10px] text-gold/60 select-none">
        ✦
      </span>
    </div>
  );

  return (
    <div
      data-testid="market-switcher-bar"
      role="group"
      aria-label={BAR_LABELS[locale]}
      dir={dir}
      className={cn(
        "border-b border-gold/20 bg-secondary/45 px-3 py-1.5 backdrop-blur-sm",
        className,
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-2">
        <span className="hidden shrink-0 text-[11px] font-bold whitespace-nowrap text-muted-foreground sm:inline">
          {BAR_LABELS[locale]}
        </span>

        <div
          data-testid="market-marquee-viewport"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onTouchCancel={() => setIsPaused(false)}
          onPointerDown={() => setIsPaused(true)}
          onPointerUp={() => setIsPaused(false)}
          onPointerCancel={() => setIsPaused(false)}
          className="market-marquee-viewport pavilion-scroll-mask min-w-0 flex-1 overflow-hidden touch-pan-x"
        >
          <div
            data-testid="market-marquee-track"
            data-paused={isPaused ? "true" : "false"}
            className="market-marquee-track"
          >
            <div className="flex shrink-0 items-center">
              {HALF_TRACK_REPEAT_INDICES.map((idx) =>
                renderCountryGroup(`primary-${idx}`, idx === 0),
              )}
            </div>
            <div className="flex shrink-0 items-center" aria-hidden="true">
              {HALF_TRACK_REPEAT_INDICES.map((idx) => renderCountryGroup(`dup-${idx}`, false))}
            </div>
          </div>
        </div>

        {activeMeta.currencies.length > 1 && (
          <div
            className="flex shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-background/90 p-0.5"
            role="group"
            aria-label={activeMeta.name}
          >
            {activeMeta.currencies.map((code) => {
              const active = marketCurrency === code;
              const meta = MARKET_CURRENCY_META[code];
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  data-testid={`market-currency-${code}`}
                  onClick={() => setMarketCurrency(code)}
                  dir="ltr"
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap transition-colors sm:text-[11px]",
                    active
                      ? "bg-gold text-ink shadow-xs"
                      : "text-foreground/80 hover:bg-champagne/40",
                  )}
                >
                  {code} ({meta.symbol})
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
