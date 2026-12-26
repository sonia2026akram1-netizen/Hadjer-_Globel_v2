import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertTriangle,
  Ban,
  Check,
  Globe,
  Package,
  RefreshCw,
  Save,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  blockAdminPhone,
  getAdminShippingData,
  publishOrderToSharedTransport,
  saveAdminProductShipping,
  saveAdminShippingRoute,
  updateAdminShipmentTracking,
} from "@/lib/admin.functions";
import type { Product } from "@/lib/catalog";
import type { TrackingRecord } from "@/lib/commerce-shared";
import { getProductPavilion } from "@/lib/mall";
import {
  DEFAULT_ROUTE_TABLE,
  SHIPMENT_STATUSES,
  SHIPPING_CURRENCIES,
  getCountryInfo,
  getDefaultProductShippingMeta,
  type CountryCode,
  type ProductShippingMeta,
  type ShipmentStatus,
  type ShippingCurrency,
  type ShippingRouteConfig,
} from "@/lib/shipping";
import { localizeCountryName, localizeShipmentStatus } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { useShippingConfig } from "./shipping-config-provider";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const ALLOWED_DEST_CHOICES: CountryCode[] = ["DZ", "FR", "TR", "TN", "CN"];

export function AdminShippingPanel({
  mode,
  products,
  token,
}: {
  mode: "routes" | "orders";
  products: Product[];
  token: string;
}) {
  const { locale, t } = useLanguage();
  const queryClient = useQueryClient();
  const { refreshConfig } = useShippingConfig();
  const loadFn = useServerFn(getAdminShippingData);
  const saveRouteFn = useServerFn(saveAdminShippingRoute);
  const saveProductMetaFn = useServerFn(saveAdminProductShipping);
  const saveTrackingFn = useServerFn(updateAdminShipmentTracking);
  const publishSharedFn = useServerFn(publishOrderToSharedTransport);
  const blockPhoneFn = useServerFn(blockAdminPhone);

  const [routes, setRoutes] = useState<ShippingRouteConfig[]>(() =>
    DEFAULT_ROUTE_TABLE.map((r) => ({ ...r })),
  );
  const [metaMap, setMetaMap] = useState<Record<string, ProductShippingMeta>>({});
  const [orders, setOrders] = useState<TrackingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingRouteId, setSavingRouteId] = useState<string | null>(null);
  const [savingCode, setSavingCode] = useState<string | null>(null);
  const [savingOrder, setSavingOrder] = useState<string | null>(null);
  const [publishingOrder, setPublishingOrder] = useState<string | null>(null);
  const [productSearch, setProductSearch] = useState("");

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await loadFn({ data: { token } });
      setRoutes(data.routes);
      setMetaMap(data.productMeta);
      setOrders(data.orders);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("loadingOrders"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, mode]);

  const routeMutation = useMutation({
    mutationFn: saveRouteFn,
    onSuccess: async (saved) => {
      setRoutes((prev) => prev.map((r) => (r.id === saved.id ? saved : r)));
      await refreshConfig();
      await queryClient.invalidateQueries({ queryKey: ["shipping-config"] });
      toast.success(`${saved.origin} → ${saved.destination} ✓`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("saveRouteBtn"));
    },
    onSettled: () => setSavingRouteId(null),
  });

  const metaMutation = useMutation({
    mutationFn: saveProductMetaFn,
    onSuccess: async (saved) => {
      setMetaMap((prev) => ({ ...prev, [saved.code]: saved }));
      await refreshConfig();
      toast.success(`${saved.code} ✓`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("saveBtn"));
    },
    onSettled: () => setSavingCode(null),
  });

  const trackingMutation = useMutation({
    mutationFn: saveTrackingFn,
    onSuccess: async (saved) => {
      setOrders((prev) => prev.map((o) => (o.order_number === saved.order_number ? saved : o)));
      await refreshConfig();
      toast.success(`${saved.order_number} ✓`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("saveUpdateBtn"));
    },
    onSettled: () => setSavingOrder(null),
  });

  const publishSharedMutation = useMutation({
    mutationFn: publishSharedFn,
    onSuccess: async (saved) => {
      setOrders((prev) => prev.map((o) => (o.order_number === saved.order_number ? saved : o)));
      await refreshConfig();
      toast.success(t("publishedSharedBtn"));
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("publishSharedBtn"));
    },
    onSettled: () => setPublishingOrder(null),
  });

  const blockMutation = useMutation({
    mutationFn: blockPhoneFn,
    onSuccess: (saved) => {
      toast.success(`${t("blockPhoneBtn")}: ${saved.displayPhone}`);
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("blockPhoneBtn"));
    },
  });

  const updateRouteField = <K extends keyof ShippingRouteConfig>(
    id: string,
    key: K,
    value: ShippingRouteConfig[K],
  ) => {
    setRoutes((prev) => prev.map((r) => (r.id === id ? { ...r, [key]: value } : r)));
  };

  const getDraftMeta = (product: Product): ProductShippingMeta => {
    const code = product.code.toUpperCase();
    return (
      metaMap[code] ??
      getDefaultProductShippingMeta(
        product.code,
        getProductPavilion(product.code),
        product.category,
        product.subcategory,
      )
    );
  };

  const updateProductDraft = (product: Product, next: Partial<ProductShippingMeta>) => {
    const code = product.code.toUpperCase();
    const base = getDraftMeta(product);
    setMetaMap((prev) => ({ ...prev, [code]: { ...base, ...next, code } }));
  };

  const toggleAllowedDest = (product: Product, dest: CountryCode) => {
    const current = getDraftMeta(product);
    const exists = current.allowedDestinations.includes(dest);
    const updated = exists
      ? current.allowedDestinations.filter((d) => d !== dest)
      : [...current.allowedDestinations, dest];
    if (updated.length === 0) {
      toast.error(t("allowedCountriesLabel"));
      return;
    }
    updateProductDraft(product, { allowedDestinations: updated });
  };

  const updateOrderField = <K extends keyof TrackingRecord>(
    orderNumber: string,
    key: K,
    value: TrackingRecord[K],
  ) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.order_number === orderNumber ? { ...order, [key]: value } : order,
      ),
    );
  };

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) => p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q),
    );
  }, [products, productSearch]);

  if (mode === "orders") {
    return (
      <div className="mt-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold">{t("intlOrdersTrackingTitle")}</h2>
            <p className="text-xs text-muted-foreground">{t("intlOrdersTrackingDesc")}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => void loadData()}
            disabled={loading}
          >
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} />{" "}
            {t("refreshListBtn")}
          </Button>
        </div>

        {loading ? (
          <div className="rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground">
            {t("loadingOrders")}
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center">
            <Truck className="mx-auto size-8 text-gold" />
            <p className="mt-3 text-sm font-semibold">{t("noIntlOrdersYet")}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t("noIntlOrdersSub")}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.order_number}
                className="rounded-2xl border border-gold/30 bg-card p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        dir="ltr"
                        className="rounded-full bg-ink px-2.5 py-0.5 text-xs font-bold text-champagne"
                      >
                        {order.order_number}
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                          order.payment_mode === "manual_admin_confirmation"
                            ? "border border-gold/50 bg-gold/10 text-foreground"
                            : "bg-success/10 text-success",
                        )}
                      >
                        {order.payment_mode === "manual_admin_confirmation"
                          ? t("intlManualBadge")
                          : t("domesticCodBadge")}
                      </span>
                      {order.duplicate_warning && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-destructive/40 bg-destructive/10 px-2.5 py-0.5 text-[10px] font-bold text-destructive">
                          <AlertTriangle className="size-3" /> {t("duplicate24hBadge")}
                        </span>
                      )}
                      {order.stock_deducted && (
                        <span className="rounded-full border border-gold/40 bg-champagne/30 px-2 py-0.5 text-[10px] font-semibold text-ink">
                          {t("stockDeductedBadge")}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm font-bold">
                      {order.shop_name} — <span dir="ltr">{order.phone}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {order.country} • {order.wilaya} • {t("weightLabel")}: {order.total_weight_kg}{" "}
                      {t("kgUnit")} • {order.grand_total.toLocaleString("fr-DZ")} {order.currency}
                    </p>
                  </div>
                  <span className="rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-semibold text-gold">
                    {localizeShipmentStatus(order.shipment_status, locale)}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <Label className="text-[11px]">{t("trackingNumberFieldLabel")}</Label>
                    <Input
                      dir="ltr"
                      value={order.tracking_number}
                      onChange={(e) =>
                        updateOrderField(order.order_number, "tracking_number", e.target.value)
                      }
                      className="mt-1 h-9 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px]">{t("carrierFieldLabel")}</Label>
                    <Input
                      value={order.carrier}
                      onChange={(e) =>
                        updateOrderField(order.order_number, "carrier", e.target.value)
                      }
                      className="mt-1 h-9 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px]">{t("shipmentStatusFieldLabel")}</Label>
                    <select
                      value={order.shipment_status}
                      onChange={(e) =>
                        updateOrderField(
                          order.order_number,
                          "shipment_status",
                          e.target.value as ShipmentStatus,
                        )
                      }
                      className="mt-1 h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs"
                    >
                      {SHIPMENT_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {localizeShipmentStatus(status, locale)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label className="text-[11px]">{t("paymentMethodNoteLabel")}</Label>
                    <Input
                      value={order.payment_method_note}
                      onChange={(e) =>
                        updateOrderField(order.order_number, "payment_method_note", e.target.value)
                      }
                      placeholder={t("paymentMethodPlaceholder")}
                      className="mt-1 h-9 text-xs"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={blockMutation.isPending}
                      onClick={() =>
                        blockMutation.mutate({
                          data: {
                            token,
                            entry: {
                              phone: order.phone,
                              country: order.phone.startsWith("+33")
                                ? "FR"
                                : order.phone.startsWith("+90")
                                  ? "TR"
                                  : order.phone.startsWith("+216")
                                    ? "TN"
                                    : "DZ",
                              reason: `${order.order_number}`,
                            },
                          },
                        })
                      }
                      className="rounded-full border-destructive/40 text-xs text-destructive hover:bg-destructive/10"
                    >
                      <Ban className="size-3.5" /> {t("blockPhoneBtn")}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={
                        order.shipment_status === "awaiting_traveler" ||
                        publishingOrder === order.order_number
                      }
                      onClick={() => {
                        setPublishingOrder(order.order_number);
                        publishSharedMutation.mutate({
                          data: {
                            token,
                            order_number: order.order_number,
                          },
                        });
                      }}
                      className={cn(
                        "rounded-full border-gold/60 text-xs font-semibold",
                        order.shipment_status === "awaiting_traveler"
                          ? "bg-gold/15 text-ink opacity-90"
                          : "bg-ink text-gold hover:bg-ink/90 hover:text-champagne",
                      )}
                    >
                      <Users className="size-3.5 text-gold" />
                      {order.shipment_status === "awaiting_traveler"
                        ? t("publishedSharedBtn")
                        : t("publishSharedBtn")}
                    </Button>
                  </div>
                  <Button
                    size="sm"
                    disabled={savingOrder === order.order_number}
                    onClick={() => {
                      setSavingOrder(order.order_number);
                      trackingMutation.mutate({
                        data: {
                          token,
                          tracking: {
                            order_number: order.order_number,
                            tracking_number: order.tracking_number,
                            carrier: order.carrier,
                            shipment_status: order.shipment_status,
                            payment_method_note: order.payment_method_note,
                          },
                        },
                      });
                    }}
                    className="rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90"
                  >
                    <Save className="size-3.5 text-gold" /> {t("saveUpdateBtn")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-7 space-y-8">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Globe className="size-5 text-gold" /> {t("shippingRoutesTitle")}
            </h2>
            <p className="text-xs text-muted-foreground">{t("shippingRoutesDesc")}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => void loadData()}
            disabled={loading}
          >
            <RefreshCw className={cn("size-3.5", loading && "animate-spin")} /> {t("refreshBtn")}
          </Button>
        </div>

        <div className="grid gap-4">
          {routes.map((route) => {
            const origin = getCountryInfo(route.origin);
            const dest = getCountryInfo(route.destination);
            const originName = localizeCountryName(route.origin, locale, origin.name);
            const destName = localizeCountryName(route.destination, locale, dest.name);
            const isCrossBorder = route.origin !== route.destination;
            return (
              <div
                key={route.id}
                className={cn(
                  "rounded-2xl border bg-card p-4 transition-opacity",
                  route.enabled ? "border-gold/35" : "border-border opacity-70",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span className="rounded-full border border-gold/45 bg-ink px-3 py-1 text-champagne">
                      {origin.flag} {originName} → {dest.flag} {destName}
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {isCrossBorder ? t("intlRouteTag") : t("domesticDeliveryTag")}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateRouteField(route.id, "enabled", !route.enabled)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors",
                        route.enabled
                          ? "border-success/40 bg-success/10 text-success"
                          : "border-destructive/40 bg-destructive/10 text-destructive",
                      )}
                    >
                      {route.enabled ? <Check className="size-3" /> : null}
                      {route.enabled ? t("enabledBadge") : t("disabledBadge")}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateRouteField(route.id, "customsIncluded", !route.customsIncluded)
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors",
                        route.customsIncluded
                          ? "border-gold/60 bg-ink text-champagne"
                          : "border-border bg-muted text-muted-foreground",
                      )}
                    >
                      <ShieldCheck className="size-3 text-gold" />
                      {route.customsIncluded
                        ? t("customsIncludedBadge")
                        : t("customsExcludedBadge")}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateRouteField(
                          route.id,
                          "travelerDeliveryEnabled",
                          !route.travelerDeliveryEnabled,
                        )
                      }
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors",
                        route.travelerDeliveryEnabled
                          ? "border-gold/60 bg-gold/15 text-foreground"
                          : "border-border bg-muted text-muted-foreground",
                      )}
                    >
                      <Truck className="size-3" />
                      {route.travelerDeliveryEnabled
                        ? t("travelerEnabledBadge")
                        : t("travelerDisabledBadge")}
                    </button>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  <div className="lg:col-span-2">
                    <Label className="text-[11px]">{t("carrierFieldLabel")}</Label>
                    <Input
                      value={route.carrier}
                      onChange={(e) => updateRouteField(route.id, "carrier", e.target.value)}
                      className="mt-1 h-9 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px]">{t("basePriceLabel")}</Label>
                    <Input
                      type="number"
                      min={0}
                      value={route.basePriceDzd}
                      onChange={(e) =>
                        updateRouteField(
                          route.id,
                          "basePriceDzd",
                          Math.max(0, Number(e.target.value) || 0),
                        )
                      }
                      className="mt-1 h-9 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px]">{t("pricePerKgLabel")}</Label>
                    <Input
                      type="number"
                      min={0}
                      value={route.pricePerKgDzd}
                      onChange={(e) =>
                        updateRouteField(
                          route.id,
                          "pricePerKgDzd",
                          Math.max(0, Number(e.target.value) || 0),
                        )
                      }
                      className="mt-1 h-9 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-[11px]">{t("currencyLabel")}</Label>
                    <select
                      value={route.currency}
                      onChange={(e) =>
                        updateRouteField(route.id, "currency", e.target.value as ShippingCurrency)
                      }
                      className="mt-1 h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs"
                    >
                      {SHIPPING_CURRENCIES.map((currency) => (
                        <option key={currency} value={currency}>
                          {currency}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
                  <div className="w-full sm:w-72">
                    <Label className="text-[11px]">{t("estimatedDeliveryDurationLabel")}</Label>
                    <Input
                      value={route.duration}
                      onChange={(e) => updateRouteField(route.id, "duration", e.target.value)}
                      className="mt-1 h-9 text-xs"
                    />
                  </div>
                  <Button
                    size="sm"
                    disabled={savingRouteId === route.id}
                    onClick={() => {
                      setSavingRouteId(route.id);
                      routeMutation.mutate({ data: { token, route } });
                    }}
                    className="rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90"
                  >
                    <Save className="size-3.5 text-gold" /> {t("saveRouteBtn")}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4 border-t pt-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Package className="size-5 text-gold" /> {t("productShippingSettingsTitle")}
            </h2>
            <p className="text-xs text-muted-foreground">{t("productShippingSettingsDesc")}</p>
          </div>
          <Input
            value={productSearch}
            onChange={(e) => setProductSearch(e.target.value)}
            placeholder={t("searchCodeNamePlaceholder")}
            className="h-9 w-full rounded-full text-xs sm:w-64"
          />
        </div>

        <div className="space-y-3">
          {filteredProducts.slice(0, 30).map((product) => {
            const draft = getDraftMeta(product);
            const manualPrices = draft.manualPrices ?? {};
            const setManualPrice = (
              currency: "DZD" | "TRY" | "USD" | "EUR" | "TND",
              raw: string,
            ) => {
              const num = Number(raw);
              const nextPrices = { ...manualPrices };
              if (raw.trim() === "" || !Number.isFinite(num) || num <= 0) {
                delete nextPrices[currency];
              } else {
                nextPrices[currency] = num;
              }
              updateProductDraft(product, { manualPrices: nextPrices });
            };
            return (
              <div
                key={product.id}
                className="space-y-3 rounded-2xl border border-gold/25 bg-card p-4"
              >
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex min-w-0 items-center gap-3 lg:w-60">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="size-12 shrink-0 rounded-xl object-cover"
                      loading="lazy"
                    />
                    <div className="min-w-0">
                      <span dir="ltr" className="text-[10px] font-bold text-gold">
                        {product.code}
                      </span>
                      <p className="truncate text-xs font-semibold">{product.name}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div>
                      <Label className="text-[10px]">{t("productOriginLabel")}</Label>
                      <select
                        value={draft.originCountry}
                        onChange={(e) =>
                          updateProductDraft(product, {
                            originCountry: e.target.value as CountryCode,
                          })
                        }
                        className="mt-0.5 h-8 rounded-md border border-input bg-background px-2 text-xs"
                      >
                        {ALLOWED_DEST_CHOICES.map((code) => {
                          const c = getCountryInfo(code);
                          return (
                            <option key={code} value={code}>
                              {c.flag} {localizeCountryName(code, locale, c.name)}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div>
                      <Label className="text-[10px]">{t("weightPerPieceLabel")}</Label>
                      <Input
                        type="number"
                        min={0.05}
                        max={50}
                        step={0.05}
                        value={draft.weightKg}
                        onChange={(e) =>
                          updateProductDraft(product, {
                            weightKg: Math.max(0.05, Number(e.target.value) || 0.05),
                          })
                        }
                        className="mt-0.5 h-8 w-20 text-xs"
                      />
                    </div>

                    <div>
                      <Label className="block text-[10px]">{t("allowedCountriesLabel")}</Label>
                      <div className="mt-0.5 flex flex-wrap gap-1.5">
                        {ALLOWED_DEST_CHOICES.map((dest) => {
                          const info = getCountryInfo(dest);
                          const checked = draft.allowedDestinations.includes(dest);
                          return (
                            <button
                              key={dest}
                              type="button"
                              onClick={() => toggleAllowedDest(product, dest)}
                              className={cn(
                                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold transition-colors",
                                checked
                                  ? "border-gold/60 bg-ink text-champagne"
                                  : "border-border bg-muted/50 text-muted-foreground",
                              )}
                            >
                              <span>{info.flag}</span>
                              <span>{localizeCountryName(dest, locale, info.name)}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    disabled={savingCode === product.code}
                    onClick={() => {
                      setSavingCode(product.code);
                      metaMutation.mutate({ data: { token, meta: draft } });
                    }}
                    className="shrink-0 rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90"
                  >
                    <Save className="size-3.5 text-gold" /> {t("saveBtn")}
                  </Button>
                </div>

                <div className="grid grid-cols-2 gap-2 border-t pt-3 sm:grid-cols-5">
                  {[
                    {
                      code: "DZD" as const,
                      label: `🇩🇿 ${localizeCountryName("DZ", locale)} (DZD)`,
                    },
                    {
                      code: "TRY" as const,
                      label: `🇹🇷 ${localizeCountryName("TR", locale)} (TRY)`,
                    },
                    { code: "USD" as const, label: `🇹🇷 USD (USD)` },
                    {
                      code: "EUR" as const,
                      label: `🇫🇷 ${localizeCountryName("FR", locale)} (EUR)`,
                    },
                    {
                      code: "TND" as const,
                      label: `🇹🇳 ${localizeCountryName("TN", locale)} (TND)`,
                    },
                  ].map((cur) => (
                    <div key={cur.code}>
                      <Label className="text-[10px] text-muted-foreground">{cur.label}</Label>
                      <Input
                        type="number"
                        min={0}
                        step={cur.code === "DZD" || cur.code === "TRY" ? "1" : "0.01"}
                        placeholder={
                          cur.code === "DZD" ? String(product.unit_price) : t("autoPlaceholder")
                        }
                        value={manualPrices[cur.code] ?? ""}
                        onChange={(e) => setManualPrice(cur.code, e.target.value)}
                        className="mt-1 h-8 text-xs"
                        dir="ltr"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {filteredProducts.length > 30 && (
            <p className="text-center text-xs text-muted-foreground">{t("showingFirst30Note")}</p>
          )}
        </div>
      </section>
    </div>
  );
}
