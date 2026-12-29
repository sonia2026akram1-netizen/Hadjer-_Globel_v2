import { useMutation, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  Check,
  LoaderCircle,
  MessageCircle,
  Printer,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ensurePixelsInitialized } from "@/components/analytics-pixels";
import { DemoBadge, DemoProductNotice } from "@/components/demo-badge";
import { useLanguage } from "@/components/language-provider";
import { useMarket } from "@/components/market-provider";
import { MarketSwitcherBar } from "@/components/market-switcher-bar";
import { OutfitPairingPanel } from "@/components/outfit-pairing-panel";
import { PrintableInvoiceDialog } from "@/components/printable-invoice-dialog";
import { SellerChatDialog } from "@/components/seller-chat-dialog";
import { useShippingConfig } from "@/components/shipping-config-provider";
import { VerifiedMerchantBadge } from "@/components/verified-merchant-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trackStoreEvent } from "@/lib/analytics";
import { captureAndReadOrderSource, type OrderSource } from "@/lib/attribution";
import {
  getLineUnitPrice,
  supportsRetail,
  supportsWholesale,
  type CartSaleMode,
  type OrderReceipt,
} from "@/lib/catalog";
import { createOrder } from "@/lib/catalog.functions";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { ALGERIA_69_WILAYAS, TUNISIA_24_GOVERNORATES, getCommunesForWilaya } from "@/lib/locations";
import { getProductShop, isDemoProduct, isDemoShop } from "@/lib/mall";
import { isShopMerchantVerified, subscribeMerchantVerification } from "@/lib/merchant-verification";
import { validatePhoneForCountry } from "@/lib/phone";
import { formatMarketPrice } from "@/lib/pricing";
import { useTranslatedProduct } from "@/hooks/use-product-translation";
import { INVOICE_COPY, buildOfficialInvoiceFromReceipt } from "@/lib/official-invoice";
import {
  localizeFabric,
  localizeOrderSource,
  localizeSeriesSizes,
  localizeShop,
} from "@/lib/translations";
import { cn } from "@/lib/utils";
import {
  buildPinterestShareUrl,
  buildProductUrlWithUtm,
  getClientOrigin,
  toAbsolutePublicUrl,
} from "@/lib/pinterest";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/p/$code")({
  loader: async ({ context, params }) => {
    const products = await context.queryClient.ensureQueryData(catalogQueryOptions);
    const product =
      products.find((p) => p.code.toUpperCase() === params.code.toUpperCase()) ?? null;
    const shop = product ? (getProductShop(product.code) ?? null) : null;
    const envOrigin =
      typeof process !== "undefined"
        ? (process.env["APP_URL"] ?? "").trim().replace(/\/+$/, "")
        : "";
    const origin = envOrigin || getClientOrigin();
    return { product, shop, origin };
  },
  head: ({ loaderData, params }) => {
    const product = loaderData?.product;
    const shop = loaderData?.shop;
    const origin = loaderData?.origin ?? "";
    const code = params.code.toUpperCase();
    const title = product
      ? `${product.name}${shop ? ` | ${shop.name}` : ""} — Hadjer Global Mall`
      : `${code} | Hadjer Global Mall`;
    const productDetails = product
      ? [product.fabric, product.series_sizes].filter(Boolean).join(" · ")
      : "";
    const description = product
      ? (productDetails
          ? `${product.name} — ${productDetails} · ${product.unit_price} DZD`
          : `${product.name} — ${product.unit_price} DZD`
        ).slice(0, 160)
      : "اكتشف هذا المنتج داخل هاجر مول العالمي.";
    const ogImage = product?.images?.[0] ? toAbsolutePublicUrl(product.images[0], origin) : "";
    const ogUrl = buildProductUrlWithUtm(origin, product?.code ?? code, "pinterest");
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "index,follow" },
        { property: "og:type", content: "product" },
        { property: "og:site_name", content: "Hadjer Global Mall" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(ogImage ? [{ property: "og:image", content: ogImage }] : []),
        { property: "og:url", content: ogUrl },
        ...(product
          ? [
              { property: "product:price:amount", content: String(product.unit_price) },
              { property: "product:price:currency", content: "DZD" },
            ]
          : []),
        { name: "twitter:card", content: ogImage ? "summary_large_image" : "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        ...(ogImage ? [{ name: "twitter:image", content: ogImage }] : []),
      ],
    };
  },
  component: ProductLandingPage,
});

function ProductLandingPage() {
  const { code } = Route.useParams();
  const { dir, locale, t } = useLanguage();
  const { data: products } = useSuspenseQuery(catalogQueryOptions);
  const { marketCountry, marketCurrency } = useMarket();
  const { getProductCurrencyPrice, getShopPixels } = useShippingConfig();

  const product = useMemo(
    () => products.find((p) => p.code.toUpperCase() === code.toUpperCase()),
    [products, code],
  );
  const productShop = product ? getProductShop(product.code) : undefined;
  const productShopId = productShop?.id;
  const shopPixels = useMemo(() => getShopPixels(productShopId), [getShopPixels, productShopId]);
  const translated = useTranslatedProduct(product, locale);

  const [activeImage, setActiveImage] = useState(0);
  const [chatOpen, setChatOpen] = useState(false);
  const [shopVerifiedTick, setShopVerifiedTick] = useState(0);

  useEffect(() => {
    return subscribeMerchantVerification(() => setShopVerifiedTick((n) => n + 1));
  }, []);

  const isProductShopVerified = useMemo(() => {
    void shopVerifiedTick;
    return isShopMerchantVerified(productShop);
  }, [productShop, shopVerifiedTick]);
  const [saleMode, setSaleMode] = useState<CartSaleMode>("retail");
  const [quantity, setQuantity] = useState(1);
  const [shopName, setShopName] = useState("");
  const [phone, setPhone] = useState("");
  const [wilaya, setWilaya] = useState<string>(ALGERIA_69_WILAYAS[15] ?? "16 — الجزائر");
  const [commune, setCommune] = useState("");
  const [source, setSource] = useState<OrderSource>("direct");
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [invoiceOpen, setInvoiceOpen] = useState(false);

  const sendOrderFn = useServerFn(createOrder);

  useEffect(() => {
    setSource(captureAndReadOrderSource());
    if (product) {
      setSaleMode(supportsRetail(product) ? "retail" : "wholesale");
      ensurePixelsInitialized(shopPixels);
      trackStoreEvent("ViewContent", {
        contentId: product.code,
        value: getProductCurrencyPrice(product, product.unit_price, marketCurrency),
        currency: marketCurrency,
        metaPixelId: shopPixels.metaPixelId,
        tiktokPixelId: shopPixels.tiktokPixelId,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.code, shopPixels.metaPixelId, shopPixels.tiktokPixelId]);

  const mutation = useMutation({
    mutationFn: sendOrderFn,
    onSuccess: (created) => {
      ensurePixelsInitialized(shopPixels);
      trackStoreEvent("Purchase", {
        contentId: created.order_number,
        value: created.grand_total ?? created.total_amount,
        currency: created.currency ?? marketCurrency,
        quantity: created.total_pieces,
        metaPixelId: shopPixels.metaPixelId,
        tiktokPixelId: shopPixels.tiktokPixelId,
      });
      setReceipt(created);
    },
  });

  if (!product) {
    return (
      <main
        className="flex min-h-screen items-center justify-center bg-background px-5 text-center"
        dir={dir}
      >
        <div>
          <h1 className="text-xl font-bold">{t("landingNotFoundTitle")}</h1>
          <p className="mt-2 text-xs text-muted-foreground">{t("landingNotFoundDesc")}</p>
          <Button asChild className="mt-5 rounded-full bg-ink text-champagne">
            <a href="/">{t("backToStoreBtn")}</a>
          </Button>
        </div>
      </main>
    );
  }

  const unitPriceDzd = getLineUnitPrice(product, saleMode);
  const unitPrice = getProductCurrencyPrice(product, unitPriceDzd, marketCurrency);
  const estTotal = Number((unitPrice * quantity).toFixed(2));
  const communes = marketCountry === "DZ" ? getCommunesForWilaya(wilaya) : [];
  const phoneCheck = phone.trim() ? validatePhoneForCountry(phone, marketCountry, locale) : null;
  const outOfStock = product.status === "out_of_stock";
  const isDemo = productShop ? isDemoShop(productShop) : isDemoProduct(product.code);

  const scrollToForm = () => {
    document
      .getElementById("landing-order-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (outOfStock || (phoneCheck && !phoneCheck.valid)) return;
    ensurePixelsInitialized(shopPixels);
    trackStoreEvent("InitiateCheckout", {
      contentId: product.code,
      value: estTotal,
      currency: marketCurrency,
      quantity,
      metaPixelId: shopPixels.metaPixelId,
      tiktokPixelId: shopPixels.tiktokPixelId,
    });
    mutation.mutate({
      data: {
        shop_name: shopName.trim(),
        phone: phone.trim(),
        country: marketCountry,
        currency: marketCurrency,
        wilaya,
        ...(commune.trim() ? { commune: commune.trim() } : {}),
        ...(marketCountry === "FR" || marketCountry === "TR"
          ? { city: wilaya, district: commune || "Centre", postal_code: "00000" }
          : {}),
        source,
        items: [{ product_id: product.id, quantity, sale_mode: saleMode }],
      },
    });
  };

  if (receipt) {
    return (
      <main className="min-h-screen bg-background px-4 py-10" dir={dir}>
        <div className="mx-auto max-w-md rounded-3xl border border-gold/45 bg-card p-6 text-center shadow-lg">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-success text-success-foreground">
            <Check className="size-6" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold">{t("landingOrderRecorded")}</h1>
          <p dir="ltr" className="mt-2 text-base font-bold tracking-wider text-gold">
            {receipt.order_number}
          </p>
          {receipt.tracking_number && (
            <p className="mt-1 text-xs text-muted-foreground">
              {t("trackingNumberLabel")}:{" "}
              <span dir="ltr" className="font-bold text-foreground">
                {receipt.tracking_number}
              </span>
            </p>
          )}
          <div className="mt-5 space-y-2 border-y py-4 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("grandTotalLabel")}</span>
              <span className="font-extrabold">
                {formatMarketPrice(
                  receipt.grand_total ?? receipt.total_amount,
                  marketCurrency,
                  locale,
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t("sourcePrefix")}</span>
              <span className="font-semibold">
                {localizeOrderSource(receipt.source ?? source, locale)}
              </span>
            </div>
          </div>
          {isDemo && <DemoProductNotice className="mt-4 text-start" />}
          <Button
            asChild
            size="lg"
            className="mt-3 h-12 w-full rounded-full bg-success text-success-foreground"
          >
            <a href={getWhatsAppUrl(receipt)} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-4" /> {t("sendWhatsappOrder")}
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            data-testid="landing-open-invoice-btn"
            onClick={() => setInvoiceOpen(true)}
            className="mt-2.5 h-11 w-full rounded-full border-gold/60 bg-champagne/25 text-xs font-extrabold text-ink hover:bg-champagne/55"
          >
            <Printer className="size-4 text-gold" /> {INVOICE_COPY[locale].triggerBtn}
          </Button>
          <Button
            variant="ghost"
            className="mt-2 w-full rounded-full text-xs"
            onClick={() => setReceipt(null)}
          >
            {t("landingSubmitAnother")}
          </Button>
        </div>
        <PrintableInvoiceDialog
          open={invoiceOpen}
          invoice={buildOfficialInvoiceFromReceipt(receipt, locale)}
          onOpenChange={setInvoiceOpen}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background pb-24" dir={dir}>
      <MarketSwitcherBar className="sticky top-0 z-30" />
      <div className="mx-auto max-w-2xl px-4 py-5 sm:py-8">
        <p className="text-center text-xs font-bold tracking-widest text-gold">
          {t("mallBrandName")} · {product.code}
        </p>

        <div className="mt-3 overflow-hidden rounded-3xl border border-gold/25 bg-card">
          <div className="relative aspect-[4/5] max-h-[520px] w-full overflow-hidden bg-muted">
            <img
              src={product.images[activeImage] ?? product.images[0]}
              alt={translated.name}
              referrerPolicy="no-referrer"
              className="size-full object-cover"
            />
            {isDemo && <DemoBadge className="absolute start-3 top-3 z-10" />}
          </div>
          {product.images.length > 1 && (
            <div className="scrollbar-none flex gap-2 overflow-x-auto p-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={cn(
                    "size-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                    activeImage === idx ? "border-gold" : "border-transparent opacity-70",
                  )}
                >
                  <img
                    src={img}
                    alt={`${translated.name} ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5">
          {productShop && (
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-muted-foreground">
                {localizeShop(productShop, locale).name}
              </span>
              {isProductShopVerified && <VerifiedMerchantBadge compact />}
            </div>
          )}
          <h1 className="text-2xl font-extrabold leading-snug sm:text-3xl">{translated.name}</h1>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-2xl font-extrabold text-ink tabular-nums">
              {formatMarketPrice(unitPrice, marketCurrency, locale)}
              <span className="ms-1.5 text-xs font-medium text-muted-foreground">
                /{" "}
                {saleMode === "retail"
                  ? t("perPiece")
                  : `${t("perSeriesLabel")} (${product.pieces_per_series} ${t("piecesCount")})`}
              </span>
            </p>
            <span className="text-xs font-semibold text-gold">
              {outOfStock ? t("statusOutOfStock") : t("landingAvailableFast")}
            </span>
          </div>
          {product.fabric && (
            <p className="mt-2 text-xs text-muted-foreground">
              {localizeFabric(product.fabric, locale)} ·{" "}
              {localizeSeriesSizes(product.series_sizes, locale)}
            </p>
          )}
          {isDemo && <DemoProductNotice className="mt-3" />}
          {translated.description && (
            <p
              data-testid="landing-product-description"
              className="mt-3 whitespace-pre-line rounded-2xl border border-gold/25 bg-champagne/10 px-3.5 py-3 text-xs leading-6 text-foreground/90"
            >
              {translated.description}
            </p>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-gold/25 bg-champagne/15 p-3.5 text-xs">
          <div className="flex items-center gap-2 font-semibold">
            <Truck className="size-4 shrink-0 text-gold" />
            <span>{t("landingFastDelivery")}</span>
          </div>
          <div className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="size-4 shrink-0 text-gold" />
            <span>{t("landingCodBadge")}</span>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => setChatOpen(true)}
          className="mt-3 h-11 w-full rounded-full border-gold bg-ink text-xs font-bold text-champagne hover:bg-ink/90"
        >
          <MessageCircle className="size-4 text-gold" />
          <span>{t("contactSeller")}</span>
        </Button>

        {(() => {
          const origin = getClientOrigin();
          const pinProductUrl = buildProductUrlWithUtm(origin, product.code, "pinterest");
          const pinImage = toAbsolutePublicUrl(
            product.images[activeImage] ?? product.images[0],
            origin,
          );
          const shopLabel = productShop
            ? localizeShop(productShop, locale).name
            : t("mallBrandName");
          const priceLabel = formatMarketPrice(unitPrice, marketCurrency, locale);
          const pinHref = buildPinterestShareUrl({
            url: pinProductUrl,
            media: pinImage,
            description: `${translated.name} — ${priceLabel} | ${shopLabel} — ${t("mallBrandName")}`,
          });
          const pinLabel =
            locale === "fr"
              ? "Partager sur Pinterest"
              : locale === "en"
                ? "Share on Pinterest"
                : locale === "tr"
                  ? "Pinterest'te paylaş"
                  : locale === "zh"
                    ? "分享到 Pinterest"
                    : "شارك على Pinterest";
          return (
            <Button
              asChild
              variant="outline"
              className="mt-2.5 h-11 w-full rounded-full border-[#C8A24A]/60 bg-[#FAF8F5] text-xs font-extrabold text-[#0B132B] hover:border-[#C8A24A] hover:bg-[#F3E9D2]"
            >
              <a
                href={pinHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="product-pinterest-share-btn"
              >
                <Share2 className="size-4 text-[#B80028]" aria-hidden="true" />
                <span>{pinLabel}</span>
              </a>
            </Button>
          );
        })()}

        <OutfitPairingPanel productCode={product.code} className="mt-4" />

        <SellerChatDialog
          open={chatOpen}
          onOpenChange={setChatOpen}
          shopId={productShop?.id ?? "dar-hadjer-dz"}
          shopName={productShop ? localizeShop(productShop, locale).name : t("mallBrandName")}
          product={{
            code: product.code,
            name: translated.name,
            image: product.images[0] ?? "",
            unitPrice: product.unit_price,
          }}
        />

        <form
          id="landing-order-form"
          onSubmit={handleSubmit}
          className="mt-6 space-y-4 rounded-3xl border border-gold/45 bg-card p-5 shadow-md"
        >
          <h2 className="text-lg font-extrabold">{t("landingOrderNowTitle")}</h2>
          {isDemo && <DemoProductNotice />}

          {supportsRetail(product) && supportsWholesale(product) && (
            <div className="grid grid-cols-2 gap-2">
              {(["retail", "wholesale"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setSaleMode(mode)}
                  className={cn(
                    "h-10 rounded-xl border text-xs font-bold transition-colors",
                    saleMode === mode
                      ? "border-gold bg-ink text-champagne"
                      : "border-border bg-background text-foreground",
                  )}
                >
                  {mode === "retail" ? t("buyRetail") : t("buyWholesale")}
                </button>
              ))}
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="lp-name">{t("fullName")}</Label>
            <Input
              id="lp-name"
              required
              minLength={2}
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
              placeholder={t("customerNamePlaceholder")}
              className="h-11"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="lp-phone">{t("phoneNumber")}</Label>
            <Input
              id="lp-phone"
              type="tel"
              required
              dir="ltr"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={marketCountry === "DZ" ? "0555 12 34 56" : "+216 / +33 / +90 ..."}
              className="h-11 text-start tabular-nums"
            />
            {phoneCheck && !phoneCheck.valid && (
              <p className="text-[11px] text-destructive">{phoneCheck.message}</p>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="lp-wilaya">
                {marketCountry === "DZ"
                  ? t("wilaya")
                  : marketCountry === "TN"
                    ? t("governorate")
                    : t("city")}
              </Label>
              {marketCountry === "DZ" ? (
                <select
                  id="lp-wilaya"
                  value={wilaya}
                  onChange={(e) => {
                    setWilaya(e.target.value);
                    setCommune("");
                  }}
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-xs"
                >
                  {ALGERIA_69_WILAYAS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              ) : marketCountry === "TN" ? (
                <select
                  id="lp-wilaya"
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-xs"
                >
                  {TUNISIA_24_GOVERNORATES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  id="lp-wilaya"
                  required
                  value={wilaya}
                  onChange={(e) => setWilaya(e.target.value)}
                  className="h-11"
                />
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="lp-commune">
                {marketCountry === "DZ" ? t("commune") : t("districtOrAddress")}
              </Label>
              {marketCountry === "DZ" && communes.length > 0 ? (
                <select
                  id="lp-commune"
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="h-11 w-full rounded-md border border-input bg-background px-3 text-xs"
                >
                  <option value="">{t("chooseCommune")}</option>
                  {communes.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              ) : (
                <Input
                  id="lp-commune"
                  value={commune}
                  onChange={(e) => setCommune(e.target.value)}
                  className="h-11"
                />
              )}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl bg-muted/50 px-4 py-3">
            <span className="text-xs font-bold">{t("quantityLabel")}</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="grid size-8 place-items-center rounded-full border bg-background font-bold"
              >
                −
              </button>
              <span className="min-w-6 text-center text-sm font-extrabold tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                className="grid size-8 place-items-center rounded-full border bg-background font-bold"
              >
                +
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-t pt-3">
            <span className="text-sm font-bold">{t("estimatedSubtotal")}</span>
            <span className="text-xl font-extrabold tabular-nums">
              {formatMarketPrice(estTotal, marketCurrency, locale)}
            </span>
          </div>

          {mutation.isError && (
            <p role="alert" className="rounded-xl bg-destructive/10 p-3 text-xs text-destructive">
              {mutation.error instanceof Error ? mutation.error.message : t("landingOrderNowTitle")}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            disabled={outOfStock || mutation.isPending || Boolean(phoneCheck && !phoneCheck.valid)}
            className="h-12 w-full rounded-full border border-gold/60 bg-ink text-sm font-extrabold text-champagne hover:bg-ink/90"
          >
            {mutation.isPending ? (
              <>
                <LoaderCircle className="size-4 animate-spin text-gold" />{" "}
                {t("landingConfirmingBtn")}
              </>
            ) : (
              <>
                <ShoppingBag className="size-4 text-gold" /> {t("landingConfirmOrderBtn")}
              </>
            )}
          </Button>
        </form>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gold/40 bg-ink/95 px-4 py-2.5 backdrop-blur sm:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div className="text-champagne">
            <p className="text-[10px] opacity-80">{t("totalLabel")}</p>
            <p className="text-base font-extrabold text-gold tabular-nums">
              {formatMarketPrice(estTotal, marketCurrency, locale)}
            </p>
          </div>
          <Button
            type="button"
            disabled={outOfStock}
            onClick={scrollToForm}
            className="h-10 flex-1 rounded-full bg-gold text-sm font-extrabold text-ink hover:bg-champagne"
          >
            {t("landingOrderNowMobileBtn")}
          </Button>
        </div>
      </div>
    </main>
  );
}
