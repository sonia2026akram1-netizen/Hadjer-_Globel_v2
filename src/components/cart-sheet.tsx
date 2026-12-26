import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Globe2,
  Minus,
  Package,
  Plane,
  Plus,
  Scale,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  Users,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { formatPrice, getLineUnitPrice } from "@/lib/catalog";
import { type AlgerianDeliveryType, type MallPavilionKey } from "@/lib/mall";
import { ALGERIAN_DELIVERY_OPTIONS } from "@/lib/mall";
import {
  CUSTOMS_INCLUDED_TEXT,
  CUSTOMS_NOTICE_TEXT,
  INTERNATIONAL_PAYMENT_NOTICE,
  INTL_LIGHT_PARCEL_THRESHOLD_KG,
  INTL_PAYMENT_OPTIONS,
  evaluateOrderShipping,
  formatShippingAmount,
  getAvailableCountriesForPavilions,
  getSmartIntlShippingOption,
  isInternationalPavilion,
  type CountryCode,
  type IntlPaymentMethod,
} from "@/lib/shipping";
import { formatMarketPrice } from "@/lib/pricing";
import {
  localizeAlgerianDelivery,
  localizeCountryName,
  localizeProductName,
} from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { useMarket } from "./market-provider";
import { useShippingConfig } from "./shipping-config-provider";
import { useStore } from "./store-provider";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";

export function CartSheet({ onCheckout }: { onCheckout: () => void }) {
  const { locale, dir, t } = useLanguage();
  const { cart, cartOpen, setCartOpen, updateQuantity, removeFromCart, totals } = useStore();
  const { routes, getProductMeta, getProductCurrencyPrice } = useShippingConfig();
  const { marketCountry, marketCurrency } = useMarket();
  const [country, setCountry] = useState("");
  const [dzDeliveryType, setDzDeliveryType] = useState<AlgerianDeliveryType>("standard");
  const [intlPaymentMethod, setIntlPaymentMethod] = useState<IntlPaymentMethod>("mall_escrow");

  const weightByPavilion: Partial<Record<MallPavilionKey, number>> = {};
  let totalWeightKg = 0;
  const lineMetas = cart.map((line) => {
    const meta = getProductMeta(line.product);
    const originPavilion = meta.originCountry.toLowerCase() as MallPavilionKey;
    const pieces =
      line.quantity * (line.sale_mode === "retail" ? 1 : line.product.pieces_per_series);
    const weight = pieces * meta.weightKg;
    weightByPavilion[originPavilion] = (weightByPavilion[originPavilion] ?? 0) + weight;
    totalWeightKg += weight;
    return { meta, originPavilion, weight };
  });
  const roundedWeightKg = Number(totalWeightKg.toFixed(2));
  const cartPavilions = lineMetas.map((m) => m.originPavilion);
  const allowedLists: CountryCode[][] = lineMetas.map((m) => m.meta.allowedDestinations);
  const availableCountries = getAvailableCountriesForPavilions(cartPavilions, allowedLists);
  const requiresIntlCountry = cartPavilions.some(isInternationalPavilion);

  useEffect(() => {
    if (!cartOpen || cart.length === 0) return;
    if (availableCountries.some((c) => c.code === marketCountry)) {
      setCountry(marketCountry);
    } else {
      const saved =
        typeof window !== "undefined"
          ? window.sessionStorage.getItem("hadjer-mall-selected-country")
          : null;
      if (saved && availableCountries.some((c) => c.code === saved)) {
        setCountry(saved);
      } else if (!requiresIntlCountry && availableCountries.some((c) => c.code === "DZ")) {
        setCountry("DZ");
      } else if (
        availableCountries.length > 0 &&
        !availableCountries.some((c) => c.code === country)
      ) {
        setCountry(availableCountries[0]!.code);
      }
    }
    const savedDz =
      typeof window !== "undefined"
        ? window.sessionStorage.getItem("hadjer-mall-dz-delivery")
        : null;
    if (savedDz === "shared" || savedDz === "standard") {
      setDzDeliveryType(savedDz);
    }
    const savedIntlPay =
      typeof window !== "undefined"
        ? window.sessionStorage.getItem("hadjer-mall-intl-payment")
        : null;
    if (savedIntlPay === "intl_card" || savedIntlPay === "mall_escrow") {
      setIntlPaymentMethod(savedIntlPay);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartOpen, cart.length, marketCountry]);

  const handleCountryChange = (nextCountry: string) => {
    setCountry(nextCountry);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("hadjer-mall-selected-country", nextCountry);
    }
  };

  const handleDzDeliveryChange = (next: AlgerianDeliveryType) => {
    setDzDeliveryType(next);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("hadjer-mall-dz-delivery", next);
    }
  };

  const handleIntlPaymentChange = (next: IntlPaymentMethod) => {
    setIntlPaymentMethod(next);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("hadjer-mall-intl-payment", next);
    }
  };

  const shipping = country
    ? evaluateOrderShipping(cartPavilions, country, dzDeliveryType, {
        weightByPavilion,
        totalWeightKg: roundedWeightKg,
        routes,
      })
    : null;

  const canProceed = Boolean(country && shipping?.available);
  const effectiveDzDelivery = shipping?.travelerDeliveryAllowed ? dzDeliveryType : "standard";
  const effectiveShipping =
    shipping && effectiveDzDelivery !== dzDeliveryType
      ? evaluateOrderShipping(cartPavilions, country, effectiveDzDelivery, {
          weightByPavilion,
          totalWeightKg: roundedWeightKg,
          routes,
        })
      : shipping;

  const isPureFrTrCart =
    cartPavilions.length > 0 && cartPavilions.every((p) => p === "fr" || p === "tr");
  const smartIntl =
    country === "DZ"
      ? getSmartIntlShippingOption(cartPavilions, country, roundedWeightKg, {
          weightByPavilion,
          routes,
        })
      : null;

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (smartIntl) {
      window.sessionStorage.setItem("hadjer-mall-intl-method", smartIntl.tier);
    } else {
      window.sessionStorage.removeItem("hadjer-mall-intl-method");
    }
  }, [smartIntl]);

  const useSmartOverrideCost = Boolean(smartIntl?.isLightParcel && isPureFrTrCart);
  const displayedShippingCost = effectiveShipping?.available
    ? useSmartOverrideCost
      ? smartIntl!.shippingCostDzd
      : effectiveShipping.totalShippingCost
    : 0;
  const displayedCarrier = smartIntl?.carrierLabel ?? effectiveShipping?.carrier ?? "—";
  const displayedDuration =
    smartIntl?.estimatedDuration ?? effectiveShipping?.estimatedDuration ?? null;

  const currencySubtotal = Number(
    cart
      .reduce((sum, { product, quantity, sale_mode }) => {
        const piecePrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
        const lineUnit =
          sale_mode === "retail"
            ? getProductCurrencyPrice(product, getLineUnitPrice(product, sale_mode), marketCurrency)
            : Number((piecePrice * product.pieces_per_series).toFixed(2));
        return sum + quantity * lineUnit;
      }, 0)
      .toFixed(2),
  );
  const grandTotal = Number((currencySubtotal + displayedShippingCost).toFixed(2));
  const NextArrow = dir === "rtl" ? ArrowLeft : ArrowRight;

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side={dir === "rtl" ? "right" : "left"}
        className="flex w-[94vw] flex-col gap-0 p-0 sm:max-w-md"
        dir={dir}
      >
        <SheetHeader className="border-b px-5 py-5 text-start">
          <SheetTitle className="flex items-center gap-2 text-lg">
            <ShoppingBag className="size-5 text-gold" /> {t("cart")}
          </SheetTitle>
          <SheetDescription>{t("cartDesc")}</SheetDescription>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-champagne/30">
              <ShoppingBag className="size-7 text-gold" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{t("cartEmptyTitle")}</h3>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">{t("cartEmptySub")}</p>
            <Button className="mt-5 rounded-full" onClick={() => setCartOpen(false)}>
              {t("browseCollection")}
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {cart.map(({ product, quantity, sale_mode }, idx) => {
                const lineMeta = lineMetas[idx];
                return (
                  <div
                    key={`${product.id}:${sale_mode}`}
                    className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 border-b pb-4 last:border-0"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      width={72}
                      height={90}
                      className="aspect-[4/5] rounded-xl object-cover"
                    />
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p
                            dir="ltr"
                            className="font-mono text-start text-[9px] font-semibold tracking-wider text-muted-foreground whitespace-nowrap shrink-0"
                          >
                            {product.code}
                          </p>
                          <h3 className="mt-1 text-xs font-semibold leading-snug line-clamp-2">
                            {localizeProductName(product, locale)}
                          </h3>
                        </div>
                        <button
                          type="button"
                          aria-label={product.name}
                          onClick={() => removeFromCart(product.id, sale_mode)}
                          className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      </div>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {sale_mode === "retail"
                          ? `${quantity} ${t("pieceUnit")}`
                          : `${quantity} ${t("seriesWord")} × ${product.pieces_per_series} ${t("piecesCountSuffix")}`}
                        {lineMeta ? ` • ${lineMeta.weight.toFixed(2)} ${t("kgUnit")}` : ""}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 rounded-full border p-1" dir="ltr">
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="rounded-full"
                            aria-label={`- ${product.name}`}
                            disabled={quantity <= 1}
                            onClick={() => updateQuantity(product.id, quantity - 1, sale_mode)}
                          >
                            <Minus />
                          </Button>
                          <span className="w-5 text-center text-xs font-semibold">{quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            className="rounded-full"
                            aria-label={`+ ${product.name}`}
                            disabled={quantity >= 99}
                            onClick={() => updateQuantity(product.id, quantity + 1, sale_mode)}
                          >
                            <Plus />
                          </Button>
                        </div>
                        <p className="text-xs font-bold">
                          {formatMarketPrice(
                            quantity *
                              (sale_mode === "retail"
                                ? getProductCurrencyPrice(
                                    product,
                                    getLineUnitPrice(product, sale_mode),
                                    marketCurrency,
                                  )
                                : Number(
                                    (
                                      getProductCurrencyPrice(
                                        product,
                                        product.unit_price,
                                        marketCurrency,
                                      ) * product.pieces_per_series
                                    ).toFixed(2),
                                  )),
                            marketCurrency,
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="space-y-2.5 rounded-2xl border border-gold/40 bg-champagne/20 p-3.5">
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <Globe2 className="size-4 text-gold" /> {t("destinationCountryLabel")}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-0.5 text-[10px] text-champagne">
                    <Scale className="size-3 text-gold" /> {roundedWeightKg} {t("kgUnit")}
                  </span>
                </div>
                <Select value={country} onValueChange={handleCountryChange}>
                  <SelectTrigger
                    aria-label={t("selectDestinationPlaceholder")}
                    className="h-9 w-full bg-background text-xs"
                  >
                    <SelectValue placeholder={t("selectDestinationPlaceholder")} />
                  </SelectTrigger>
                  <SelectContent>
                    {availableCountries.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.flag} {localizeCountryName(c.code, locale, c.name)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {availableCountries.length === 0 && (
                  <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-2.5 text-[11px] font-semibold text-destructive">
                    <XCircle className="size-4 shrink-0" />
                    <span>{t("noSharedShippingRoute")}</span>
                  </div>
                )}

                {effectiveShipping?.available &&
                  effectiveShipping.travelerDeliveryAllowed &&
                  country === "DZ" && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {(["shared", "standard"] as const).map((optionKey) => {
                        const opt = ALGERIAN_DELIVERY_OPTIONS[optionKey];
                        const localizedOpt = localizeAlgerianDelivery(optionKey, locale);
                        const active = effectiveDzDelivery === optionKey;
                        const Icon = optionKey === "shared" ? Users : Truck;
                        return (
                          <button
                            key={optionKey}
                            type="button"
                            onClick={() => handleDzDeliveryChange(optionKey)}
                            className={cn(
                              "rounded-xl border px-2.5 py-2 text-start transition-all",
                              active
                                ? "border-gold bg-ink text-champagne"
                                : "border-border bg-background text-foreground hover:border-gold/55",
                            )}
                          >
                            <p className="flex items-center gap-1 text-[11px] font-bold">
                              <Icon className="size-3 text-gold" /> {localizedOpt.shortLabel}
                            </p>
                            <p
                              className={cn(
                                "mt-0.5 text-[10px]",
                                active ? "text-gold" : "text-muted-foreground",
                              )}
                            >
                              {formatPrice(opt.priceDzd)}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  )}

                {effectiveShipping?.available && smartIntl && (
                  <div className="space-y-2 rounded-xl border border-gold/55 bg-ink p-3 text-champagne shadow-sm">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2">
                        {smartIntl.isLightParcel ? (
                          <Plane className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                        ) : (
                          <Package
                            className="mt-0.5 size-4 shrink-0 text-gold"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p className="text-[11px] font-extrabold text-gold">
                            {smartIntl.isLightParcel
                              ? `${t("smartLightParcelTitle")} (< ${INTL_LIGHT_PARCEL_THRESHOLD_KG} ${t("kgUnit")})`
                              : `${t("smartHeavyParcelTitle")} (${INTL_LIGHT_PARCEL_THRESHOLD_KG}+ ${t("kgUnit")})`}
                          </p>
                          <p className="mt-0.5 text-[11px] font-bold leading-5 text-champagne">
                            {smartIntl.carrierLabel}
                          </p>
                          <p className="mt-0.5 text-[10px] leading-4 text-champagne/80">
                            {smartIntl.description}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/25 pt-2 text-[10px]">
                      <span className="text-champagne/80">
                        {t("estimatedDurationLabel")}{" "}
                        <strong className="text-champagne">{smartIntl.estimatedDuration}</strong>
                      </span>
                      <span className="font-extrabold text-gold tabular-nums">
                        {formatShippingAmount(displayedShippingCost, "DZD")}
                      </span>
                    </div>
                  </div>
                )}

                {effectiveShipping?.available && (
                  <div className="space-y-1.5 rounded-xl border border-gold/30 bg-background/90 p-2.5 text-[11px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">{t("carrierLabel")}</span>
                      <span className="text-end font-semibold">{displayedCarrier}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">
                        {t("shippingCostLabel")} (
                        {useSmartOverrideCost ? "DZD" : effectiveShipping.currency})
                      </span>
                      <span className="font-bold text-ink tabular-nums">
                        {formatShippingAmount(
                          displayedShippingCost,
                          useSmartOverrideCost ? "DZD" : effectiveShipping.currency,
                        )}
                      </span>
                    </div>
                    {displayedDuration && (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-muted-foreground">{t("estimatedTimeLabel")}</span>
                        <span className="font-semibold">{displayedDuration}</span>
                      </div>
                    )}
                  </div>
                )}

                {country && effectiveShipping && !effectiveShipping.available && (
                  <div className="flex items-center gap-2 rounded-xl border border-destructive/30 bg-destructive/10 p-2.5 text-[11px] font-semibold text-destructive">
                    <XCircle className="size-4 shrink-0" />
                    <span>{t("shippingUnavailableNow")}</span>
                  </div>
                )}

                {effectiveShipping?.hasCrossBorder && (
                  <div className="space-y-2 rounded-xl border border-gold/45 bg-background p-2.5">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold text-ink">
                      <CreditCard className="size-3.5 text-gold" aria-hidden="true" />
                      {t("intlPaymentOptionsTitle")}
                    </p>
                    <div className="space-y-1.5">
                      {(["intl_card", "mall_escrow"] as const).map((methodKey) => {
                        const opt = INTL_PAYMENT_OPTIONS[methodKey];
                        const active = intlPaymentMethod === methodKey;
                        const Icon = methodKey === "intl_card" ? CreditCard : ShieldCheck;
                        return (
                          <button
                            key={methodKey}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleIntlPaymentChange(methodKey)}
                            className={cn(
                              "flex w-full items-start gap-2 rounded-xl border p-2 text-start transition-all",
                              active
                                ? "border-gold bg-ink text-champagne shadow-xs"
                                : "border-border bg-muted/25 text-foreground hover:border-gold/55",
                            )}
                          >
                            <Icon
                              className={cn(
                                "mt-0.5 size-3.5 shrink-0",
                                active ? "text-gold" : "text-muted-foreground",
                              )}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="text-[11px] font-bold leading-4">{opt.label}</p>
                              <p
                                className={cn(
                                  "mt-0.5 text-[10px] leading-4",
                                  active ? "text-champagne/80" : "text-muted-foreground",
                                )}
                              >
                                {opt.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[10px] leading-4 text-muted-foreground">
                      {INTERNATIONAL_PAYMENT_NOTICE}
                    </p>
                  </div>
                )}

                {effectiveShipping?.hasCrossBorder && (
                  <div className="flex items-start gap-2 rounded-xl border border-gold/35 bg-background/80 p-2.5 text-[10px] leading-4 text-foreground">
                    {effectiveShipping.customsIncluded ? (
                      <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-gold" />
                    ) : (
                      <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-gold" />
                    )}
                    <span>
                      {effectiveShipping.customsIncluded
                        ? CUSTOMS_INCLUDED_TEXT
                        : CUSTOMS_NOTICE_TEXT}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="border-t bg-muted/35 p-5">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-background p-2.5">
                  <p className="text-[10px] text-muted-foreground">{t("seriesPluralWord")}</p>
                  <p className="mt-0.5 text-sm font-bold">{totals.total_series}</p>
                </div>
                <div className="rounded-xl bg-background p-2.5">
                  <p className="text-[10px] text-muted-foreground">{t("piecesPluralWord")}</p>
                  <p className="mt-0.5 text-sm font-bold">{totals.total_pieces}</p>
                </div>
                <div className="rounded-xl bg-background p-2.5">
                  <p className="text-[10px] text-muted-foreground">{t("weightWord")}</p>
                  <p className="mt-0.5 text-sm font-bold">
                    {roundedWeightKg} {t("kgUnit")}
                  </p>
                </div>
              </div>
              <div className="mt-3 space-y-1 text-xs">
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>
                    {t("productsSubtotalLabel")} ({marketCurrency})
                  </span>
                  <span>{formatMarketPrice(currencySubtotal, marketCurrency)}</span>
                </div>
                {effectiveShipping?.available && (
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>
                      {t("deliveryShortLabel")} ({displayedDuration ?? ""})
                    </span>
                    <span className="font-semibold text-foreground tabular-nums">
                      {formatShippingAmount(
                        displayedShippingCost,
                        useSmartOverrideCost ? "DZD" : effectiveShipping.currency,
                      )}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between border-t pt-2">
                  <span className="font-semibold">{t("grandTotalLabel")}</span>
                  <span className="text-xl font-bold">
                    {formatMarketPrice(grandTotal, marketCurrency)}
                  </span>
                </div>
              </div>
              <Button
                size="lg"
                disabled={!canProceed}
                className="mt-4 h-12 w-full rounded-full bg-ink text-ink-foreground hover:bg-ink/90"
                onClick={() => {
                  setCartOpen(false);
                  onCheckout();
                }}
              >
                {canProceed ? (
                  <>
                    {t("proceedCheckout")} <NextArrow />
                  </>
                ) : (
                  t("chooseAvailableCountryFirst")
                )}
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
