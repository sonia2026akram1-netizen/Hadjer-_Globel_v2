import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Ban,
  BarChart3,
  Download,
  RefreshCw,
  Save,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  blockAdminPhone,
  getAdminOperationsData,
  removeAdminAbandonedCart,
  saveAdminInventoryItem,
  saveAdminPixels,
  unblockAdminPhone,
} from "@/lib/admin.functions";
import { buildArabicCsv, downloadCsvFile } from "@/lib/csv";
import { formatMarketPrice } from "@/lib/pricing";
import { localizeCategory, localizeShipmentStatus } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { useShippingConfig } from "./shipping-config-provider";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

type OperationsData = Awaited<ReturnType<typeof getAdminOperationsData>>;

export function AdminOperationsPanel({
  mode,
  token,
}: {
  mode: "reports" | "security" | "pixels";
  token: string;
}) {
  const { locale, t } = useLanguage();
  const { refreshConfig } = useShippingConfig();
  const loadFn = useServerFn(getAdminOperationsData);
  const saveInvFn = useServerFn(saveAdminInventoryItem);
  const blockFn = useServerFn(blockAdminPhone);
  const unblockFn = useServerFn(unblockAdminPhone);
  const deleteCartFn = useServerFn(removeAdminAbandonedCart);
  const savePixelsFn = useServerFn(saveAdminPixels);

  const [data, setData] = useState<OperationsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [invDrafts, setInvDrafts] = useState<
    Record<string, { stockQty: number; purchaseCostDzd: number }>
  >({});
  const [savingCode, setSavingCode] = useState<string | null>(null);
  const [manualBlockPhone, setManualBlockPhone] = useState("");
  const [manualBlockReason, setManualBlockReason] = useState("");
  const [metaPixelId, setMetaPixelId] = useState("");
  const [tiktokPixelId, setTiktokPixelId] = useState("");
  const [searchInv, setSearchInv] = useState("");

  const fmtDzdPrice = (val: number) => formatMarketPrice(val, "DZD", locale);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await loadFn({ data: { token } });
      setData(res);
      setMetaPixelId(res.pixels.metaPixelId);
      setTiktokPixelId(res.pixels.tiktokPixelId);
      const drafts: Record<string, { stockQty: number; purchaseCostDzd: number }> = {};
      for (const row of res.report.inventoryRows) {
        drafts[row.code] = { stockQty: row.stockQty, purchaseCostDzd: row.purchaseCostDzd };
      }
      setInvDrafts(drafts);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("loadingGeneric"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, mode]);

  const invMutation = useMutation({
    mutationFn: saveInvFn,
    onSuccess: async (saved) => {
      await refreshConfig();
      await loadData();
      toast.success(`${saved.code} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("saveBtn")),
    onSettled: () => setSavingCode(null),
  });

  const blockMutation = useMutation({
    mutationFn: blockFn,
    onSuccess: async () => {
      setManualBlockPhone("");
      setManualBlockReason("");
      await loadData();
      toast.success(`${t("blockPhoneBtn")} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("blockPhoneBtn")),
  });

  const unblockMutation = useMutation({
    mutationFn: unblockFn,
    onSuccess: async () => {
      await loadData();
      toast.success(`${t("unblockBtn")} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("unblockBtn")),
  });

  const deleteCartMutation = useMutation({
    mutationFn: deleteCartFn,
    onSuccess: async () => {
      await loadData();
      toast.success(`${t("removeItem")} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("loadingGeneric")),
  });

  const pixelsMutation = useMutation({
    mutationFn: savePixelsFn,
    onSuccess: async () => {
      await refreshConfig();
      await loadData();
      toast.success(`${t("saveSettingsBtn")} ✓`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : t("saveSettingsBtn")),
  });

  const exportOrdersCsv = () => {
    if (!data) return;
    const csv = buildArabicCsv(
      [
        t("orderNumberLabel"),
        t("trackingNumberLabel"),
        t("fullNameOrShop"),
        t("phoneNumber"),
        t("shippingCountry"),
        t("wilaya"),
        t("currencyCol"),
        t("grandTotalLabel"),
        t("carrierLabel"),
        t("statusLabel"),
        t("duplicate24hBadge"),
        t("dateLabel"),
      ],
      data.orders.map((o) => [
        o.order_number,
        o.tracking_number,
        o.shop_name,
        o.phone,
        o.country,
        o.wilaya,
        o.currency,
        o.grand_total,
        o.carrier,
        localizeShipmentStatus(o.shipment_status, locale),
        o.duplicate_warning ? "1" : "0",
        o.created_at,
      ]),
    );
    downloadCsvFile(`orders-hadjer-mall-${new Date().toISOString().slice(0, 10)}.csv`, csv);
    toast.success(`${t("exportOrdersCsvBtn")} ✓`);
  };

  const exportProfitCsv = () => {
    if (!data) return;
    const csv = buildArabicCsv(
      [
        t("productCodeField"),
        t("productNameField"),
        t("categoryCol"),
        t("statusLabel"),
        t("stockQtyCol"),
        t("purchaseCostLabel"),
        t("salePriceLabel"),
        t("profitCol"),
      ],
      data.report.inventoryRows.map((r) => [
        r.code,
        r.name,
        localizeCategory(r.category, locale),
        r.stockQty <= 0 || r.status === "out_of_stock"
          ? t("statusOutOfStock")
          : t("statusAvailable"),
        r.stockQty,
        r.purchaseCostDzd,
        r.unitPriceDzd,
        r.marginPerPieceDzd,
      ]),
    );
    downloadCsvFile(
      `inventory-profit-hadjer-mall-${new Date().toISOString().slice(0, 10)}.csv`,
      csv,
    );
    toast.success(`${t("exportInventoryCsvBtn")} ✓`);
  };

  if (loading && !data) {
    return (
      <div className="mt-7 rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground">
        {t("loadingGeneric")}
      </div>
    );
  }

  if (!data) return null;

  if (mode === "pixels") {
    return (
      <div className="mt-7 space-y-6">
        <div className="rounded-2xl border border-gold/40 bg-card p-5 shadow-sm sm:p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <TrendingUp className="size-5 text-gold" /> {t("pixelsTitle")}
          </h2>
          <p className="mt-1 text-xs leading-6 text-muted-foreground">{t("pixelsDesc")}</p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="meta-pixel-id">{t("metaPixelIdLabel")}</Label>
              <Input
                id="meta-pixel-id"
                dir="ltr"
                value={metaPixelId}
                onChange={(e) => setMetaPixelId(e.target.value)}
                placeholder="123456789012345"
                className="mt-1.5 h-10 text-start text-xs"
              />
            </div>
            <div>
              <Label htmlFor="tiktok-pixel-id">{t("tiktokPixelIdLabel")}</Label>
              <Input
                id="tiktok-pixel-id"
                dir="ltr"
                value={tiktokPixelId}
                onChange={(e) => setTiktokPixelId(e.target.value.toUpperCase())}
                placeholder="C8A1B2C3D4E5F6G7"
                className="mt-1.5 h-10 text-start text-xs"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <ShieldCheck className="size-4 text-gold" /> {t("pixelsSecurityNote")}
            </p>
            <Button
              size="sm"
              disabled={pixelsMutation.isPending}
              onClick={() =>
                pixelsMutation.mutate({
                  data: { token, pixels: { metaPixelId, tiktokPixelId } },
                })
              }
              className="rounded-full border border-gold/55 bg-ink px-5 text-champagne hover:bg-ink/90"
            >
              <Save className="size-3.5 text-gold" /> {t("saveSettingsBtn")}
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "security") {
    return (
      <div className="mt-7 space-y-6">
        <section className="rounded-2xl border border-gold/35 bg-card p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Ban className="size-5 text-gold" /> {t("blockedPhonesTitle")} (
                {data.blockedPhones.length})
              </h2>
              <p className="text-xs text-muted-foreground">{t("blockedPhonesDesc")}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={() => void loadData()}
            >
              <RefreshCw className="size-3.5" /> {t("refreshBtn")}
            </Button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
            <Input
              dir="ltr"
              value={manualBlockPhone}
              onChange={(e) => setManualBlockPhone(e.target.value)}
              placeholder="+213555000000"
              className="h-10 text-start text-xs"
            />
            <Input
              value={manualBlockReason}
              onChange={(e) => setManualBlockReason(e.target.value)}
              placeholder={t("blockReasonPlaceholder")}
              className="h-10 text-xs"
            />
            <Button
              size="sm"
              disabled={blockMutation.isPending || manualBlockPhone.trim().length < 6}
              onClick={() =>
                blockMutation.mutate({
                  data: {
                    token,
                    entry: {
                      phone: manualBlockPhone,
                      country: manualBlockPhone.startsWith("+33")
                        ? "FR"
                        : manualBlockPhone.startsWith("+90")
                          ? "TR"
                          : manualBlockPhone.startsWith("+216")
                            ? "TN"
                            : "DZ",
                      reason: manualBlockReason || t("blockedPhonesTitle"),
                    },
                  },
                })
              }
              className="h-10 rounded-full border border-destructive/40 bg-destructive px-5 text-xs text-destructive-foreground"
            >
              <Ban className="size-3.5" /> {t("blockPhoneBtn")}
            </Button>
          </div>

          {data.blockedPhones.length === 0 ? (
            <p className="mt-5 rounded-xl border border-dashed p-5 text-center text-xs text-muted-foreground">
              {t("noBlockedPhones")}
            </p>
          ) : (
            <div className="mt-4 space-y-2.5">
              {data.blockedPhones.map((entry) => (
                <div
                  key={entry.phoneKey}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-destructive/25 bg-destructive/5 px-4 py-3 text-xs"
                >
                  <div>
                    <p dir="ltr" className="text-start font-bold">
                      {entry.displayPhone}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{entry.reason}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={unblockMutation.isPending}
                    onClick={() =>
                      unblockMutation.mutate({ data: { token, phoneKey: entry.phoneKey } })
                    }
                    className="rounded-full text-[11px]"
                  >
                    {t("unblockBtn")}
                  </Button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-gold/35 bg-card p-5 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <ShoppingCart className="size-5 text-gold" /> {t("abandonedCartsTitle")} (
            {data.abandonedCarts.length})
          </h2>
          <p className="text-xs text-muted-foreground">{t("abandonedCartsDesc")}</p>

          {data.abandonedCarts.length === 0 ? (
            <p className="mt-5 rounded-xl border border-dashed p-5 text-center text-xs text-muted-foreground">
              {t("noAbandonedCarts")}
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {data.abandonedCarts.map((cart) => (
                <div
                  key={cart.id}
                  className="rounded-xl border border-gold/25 bg-muted/25 p-4 text-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-bold">
                        {cart.shopName} — <span dir="ltr">{cart.phone}</span>
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {cart.country} {cart.wilaya ? `• ${cart.wilaya}` : ""} •{" "}
                        {t("estimatedValueLabel")}: {cart.estimatedTotal} {cart.currency}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => deleteCartMutation.mutate({ data: { token, id: cart.id } })}
                      aria-label={t("removeItem")}
                    >
                      <Trash2 className="size-4 text-destructive" />
                    </Button>
                  </div>
                  <p className="mt-2 text-[11px] text-foreground">
                    {cart.items
                      .map((item) => `${item.name} (${item.total_pieces} ${t("pieceUnitWord")})`)
                      .join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  const filteredInventory = data.report.inventoryRows.filter((row) => {
    const q = searchInv.trim().toLowerCase();
    if (!q) return true;
    return row.code.toLowerCase().includes(q) || row.name.toLowerCase().includes(q);
  });

  return (
    <div className="mt-7 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <BarChart3 className="size-5 text-gold" /> {t("reportsTitle")}
          </h2>
          <p className="text-xs text-muted-foreground">{t("reportsDesc")}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="rounded-full" onClick={exportOrdersCsv}>
            <Download className="size-3.5 text-gold" /> {t("exportOrdersCsvBtn")}
          </Button>
          <Button
            size="sm"
            onClick={exportProfitCsv}
            className="rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90"
          >
            <Download className="size-3.5 text-gold" /> {t("exportInventoryCsvBtn")}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-2xl border border-gold/30 bg-card p-4">
          <p className="text-[11px] text-muted-foreground">{t("activeOrdersKpi")}</p>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {data.report.summary.activeOrdersCount}
          </p>
        </div>
        <div className="rounded-2xl border border-gold/30 bg-card p-4">
          <p className="text-[11px] text-muted-foreground">{t("netProfitKpi")}</p>
          <p className="mt-2 text-xl font-bold text-success tabular-nums">
            {fmtDzdPrice(data.report.summary.totalProfitDzd)}
          </p>
        </div>
        <div className="rounded-2xl border border-gold/30 bg-card p-4">
          <p className="text-[11px] text-muted-foreground">{t("outOfStockKpi")}</p>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {data.report.summary.outOfStockProductsCount}
          </p>
        </div>
        <div className="rounded-2xl border border-gold/30 bg-card p-4">
          <p className="text-[11px] text-muted-foreground">{t("abandonedBlockedKpi")}</p>
          <p className="mt-2 text-2xl font-bold tabular-nums">
            {data.report.summary.abandonedCartsCount} / {data.report.summary.blockedPhonesCount}
          </p>
        </div>
      </div>

      {Object.keys(data.report.summary.revenueByCurrency).length > 0 && (
        <div className="rounded-2xl border border-gold/35 bg-ink p-4 text-champagne">
          <p className="text-xs font-bold text-gold">{t("salesByCurrencyTitle")}</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {Object.entries(data.report.summary.revenueByCurrency).map(([currency, amount]) => (
              <div
                key={currency}
                className="rounded-xl border border-gold/30 bg-black/50 px-4 py-2 text-xs"
              >
                <span className="text-champagne/75">{currency}: </span>
                <strong className="text-gold tabular-nums">{amount.toLocaleString("fr-DZ")}</strong>
              </div>
            ))}
          </div>
        </div>
      )}

      <section className="overflow-hidden rounded-2xl border bg-card">
        <div className="border-b px-4 py-3">
          <h3 className="text-sm font-bold">{t("salesByCategoryTitle")}</h3>
        </div>
        {data.report.salesByCategoryAndCurrency.length === 0 ? (
          <p className="p-6 text-center text-xs text-muted-foreground">{t("noSalesYet")}</p>
        ) : (
          <>
            <div className="divide-y sm:hidden">
              {data.report.salesByCategoryAndCurrency.map((row) => (
                <div
                  key={`${row.category}-${row.currency}-m`}
                  className="space-y-1.5 p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">{localizeCategory(row.category, locale)}</span>
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold">
                      {row.currency}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] text-muted-foreground tabular-nums">
                    <span>
                      {t("ordersCol")}:{" "}
                      <strong className="text-foreground">{row.ordersCount}</strong>
                    </span>
                    <span>
                      {t("piecesShortCol")}:{" "}
                      <strong className="text-foreground">{row.unitsSold}</strong>
                    </span>
                    <span>
                      {t("salesCol")}:{" "}
                      <strong className="text-foreground">
                        {row.salesAmount.toLocaleString("fr-DZ")}
                      </strong>
                    </span>
                    <span>
                      {t("profitCol")}:{" "}
                      <strong className="text-success">
                        {fmtDzdPrice(row.estimatedProfitDzd)}
                      </strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden overflow-x-auto sm:block">
              <table className="w-full text-start text-xs">
                <thead className="bg-muted/60 text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2.5 text-start">{t("categoryCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("currencyCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("ordersCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("unitsCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("salesCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("estCostCol")}</th>
                    <th className="px-4 py-2.5 text-start">{t("netProfitCol")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {data.report.salesByCategoryAndCurrency.map((row) => (
                    <tr key={`${row.category}-${row.currency}`}>
                      <td className="px-4 py-2.5 font-semibold">
                        {localizeCategory(row.category, locale)}
                      </td>
                      <td className="px-4 py-2.5">{row.currency}</td>
                      <td className="px-4 py-2.5 tabular-nums">{row.ordersCount}</td>
                      <td className="px-4 py-2.5 tabular-nums">{row.unitsSold}</td>
                      <td className="px-4 py-2.5 tabular-nums">
                        {row.salesAmount.toLocaleString("fr-DZ")}
                      </td>
                      <td className="px-4 py-2.5 tabular-nums">
                        {fmtDzdPrice(row.estimatedCostDzd)}
                      </td>
                      <td className="px-4 py-2.5 font-bold text-success tabular-nums">
                        {fmtDzdPrice(row.estimatedProfitDzd)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border bg-card">
        <div className="border-b px-4 py-3">
          <h3 className="text-sm font-bold">{t("stockByCategoryTitle")}</h3>
        </div>
        <div className="divide-y sm:hidden">
          {data.report.stockByCategory.map((row) => (
            <div key={`${row.category}-m`} className="space-y-1.5 p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold">{localizeCategory(row.category, locale)}</span>
                <span className="text-[11px] font-bold text-gold tabular-nums">
                  {fmtDzdPrice(row.inventoryCostValueDzd)}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-[11px] text-muted-foreground tabular-nums">
                <span>
                  {t("modelsCol")}: <strong className="text-foreground">{row.productsCount}</strong>
                </span>
                <span>
                  {t("piecesShortCol")}:{" "}
                  <strong className="text-foreground">{row.totalUnits}</strong>
                </span>
                <span>
                  {t("outOfStockCol")}:{" "}
                  <strong className="text-destructive">{row.outOfStockCount}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="hidden overflow-x-auto sm:block">
          <table className="w-full text-start text-xs">
            <thead className="bg-muted/60 text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 text-start">{t("categoryCol")}</th>
                <th className="px-4 py-2.5 text-start">{t("modelsCol")}</th>
                <th className="px-4 py-2.5 text-start">{t("totalUnitsCol")}</th>
                <th className="px-4 py-2.5 text-start">{t("outOfStockCol")}</th>
                <th className="px-4 py-2.5 text-start">{t("costValueCol")}</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {data.report.stockByCategory.map((row) => (
                <tr key={row.category}>
                  <td className="px-4 py-2.5 font-semibold">
                    {localizeCategory(row.category, locale)}
                  </td>
                  <td className="px-4 py-2.5 tabular-nums">{row.productsCount}</td>
                  <td className="px-4 py-2.5 tabular-nums">{row.totalUnits}</td>
                  <td className="px-4 py-2.5 tabular-nums">{row.outOfStockCount}</td>
                  <td className="px-4 py-2.5 tabular-nums">
                    {fmtDzdPrice(row.inventoryCostValueDzd)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border bg-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold">{t("inventoryMgmtTitle")}</h3>
            <p className="text-[11px] text-muted-foreground">{t("inventoryNote")}</p>
          </div>
          <Input
            value={searchInv}
            onChange={(e) => setSearchInv(e.target.value)}
            placeholder={t("searchCodeNamePlaceholder")}
            className="h-9 w-full rounded-full text-xs sm:w-60"
          />
        </div>

        <div className="space-y-2">
          {filteredInventory.slice(0, 30).map((row) => {
            const draft = invDrafts[row.code] ?? {
              stockQty: row.stockQty,
              purchaseCostDzd: row.purchaseCostDzd,
            };
            const out = draft.stockQty <= 0;
            return (
              <div
                key={row.code}
                className={cn(
                  "flex flex-col gap-3 rounded-xl border p-3 sm:flex-row sm:items-center sm:justify-between",
                  out ? "border-destructive/30 bg-destructive/5" : "border-border bg-muted/15",
                )}
              >
                <div className="min-w-0 sm:w-56">
                  <span dir="ltr" className="text-[10px] font-bold text-gold">
                    {row.code}
                  </span>
                  <p className="truncate text-xs font-semibold">{row.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {t("salePriceLabel")}: {fmtDzdPrice(row.unitPriceDzd)} • {t("marginLabel")}:{" "}
                    {fmtDzdPrice(row.unitPriceDzd - draft.purchaseCostDzd)}
                  </p>
                </div>
                <div className="flex flex-wrap items-end gap-3">
                  <div>
                    <Label className="text-[10px]">{t("stockQtyCol")}</Label>
                    <Input
                      type="number"
                      min={0}
                      value={draft.stockQty}
                      onChange={(e) =>
                        setInvDrafts((prev) => ({
                          ...prev,
                          [row.code]: {
                            ...draft,
                            stockQty: Math.max(0, Math.round(Number(e.target.value) || 0)),
                          },
                        }))
                      }
                      className="mt-0.5 h-8 w-24 text-xs"
                    />
                  </div>
                  <div>
                    <Label className="text-[10px]">{t("purchaseCostLabel")}</Label>
                    <Input
                      type="number"
                      min={0}
                      value={draft.purchaseCostDzd}
                      onChange={(e) =>
                        setInvDrafts((prev) => ({
                          ...prev,
                          [row.code]: {
                            ...draft,
                            purchaseCostDzd: Math.max(0, Math.round(Number(e.target.value) || 0)),
                          },
                        }))
                      }
                      className="mt-0.5 h-8 w-28 text-xs"
                    />
                  </div>
                  <Button
                    size="sm"
                    disabled={savingCode === row.code}
                    onClick={() => {
                      setSavingCode(row.code);
                      invMutation.mutate({
                        data: {
                          token,
                          item: {
                            code: row.code,
                            stockQty: draft.stockQty,
                            purchaseCostDzd: draft.purchaseCostDzd,
                          },
                        },
                      });
                    }}
                    className="h-8 rounded-full border border-gold/55 bg-ink px-4 text-xs text-champagne"
                  >
                    <Save className="size-3 text-gold" /> {t("saveBtn")}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
