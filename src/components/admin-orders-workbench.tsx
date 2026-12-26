import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  AlertTriangle,
  FileText,
  Printer,
  Receipt,
  RefreshCw,
  Sheet,
  Tag,
  Truck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  listEnrichedOrders,
  resyncOrderToSheets,
  updateOrderStatusAuthorized,
} from "@/lib/commerce.functions";
import type { TrackingRecord } from "@/lib/commerce-shared";
import { INVOICE_COPY, buildOfficialInvoiceFromTracking } from "@/lib/official-invoice";
import { CORE_ORDER_STATUSES, type ShipmentStatus } from "@/lib/shipping";
import { localizeOrderSource, localizeShipmentStatus } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { BonDeVenteDialog } from "./bon-de-vente-dialog";
import { BordereauDialog } from "./bordereau-dialog";
import { useLanguage } from "./language-provider";
import { PrintableInvoiceDialog } from "./printable-invoice-dialog";
import { Button } from "./ui/button";

export function AdminOrdersWorkbench({
  token,
  canPrintBatch = true,
  refreshKey = 0,
  onOrderMutated,
}: {
  token: string;
  canPrintBatch?: boolean;
  refreshKey?: number;
  onOrderMutated?: () => void;
}) {
  const { locale, t } = useLanguage();
  const loadFn = useServerFn(listEnrichedOrders);
  const statusFn = useServerFn(updateOrderStatusAuthorized);
  const resyncFn = useServerFn(resyncOrderToSheets);

  const [orders, setOrders] = useState<TrackingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);
  const [bonOrder, setBonOrder] = useState<string | null>(null);
  const [invoiceOrder, setInvoiceOrder] = useState<TrackingRecord | null>(null);
  const [bordereauOrders, setBordereauOrders] = useState<TrackingRecord[]>([]);
  const [bordereauOpen, setBordereauOpen] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      setOrders(await loadFn({ data: { token } }));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("loadingOrders"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, refreshKey]);

  const statusMutation = useMutation({
    mutationFn: statusFn,
    onSuccess: (updated) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.order_number === updated.order_number
            ? {
                ...o,
                shipment_status: updated.shipment_status,
                stock_deducted: updated.stock_deducted,
              }
            : o,
        ),
      );
      toast.success(
        `${updated.order_number} → ${localizeShipmentStatus(updated.shipment_status, locale)}`,
      );
      onOrderMutated?.();
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("loadingOrders"));
    },
  });

  const resyncMutation = useMutation({
    mutationFn: async (orderNumber: string) => resyncFn({ data: { token, orderNumber } }),
    onSuccess: (_res, orderNumber) => {
      setOrders((prev) =>
        prev.map((o) =>
          o.order_number === orderNumber ? { ...o, sheets_sync_status: "synced" } : o,
        ),
      );
      toast.success(t("syncedSheets"));
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : t("resyncSheets"));
    },
  });

  const toggleSelect = (orderNumber: string) => {
    setSelected((prev) =>
      prev.includes(orderNumber) ? prev.filter((id) => id !== orderNumber) : [...prev, orderNumber],
    );
  };

  const openBatchBordereau = () => {
    const target = orders.filter((o) => selected.includes(o.order_number));
    if (target.length === 0) return;
    setBordereauOrders(target);
    setBordereauOpen(true);
  };

  return (
    <div className="mt-7 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold">{t("ordersWorkbenchTitle")}</h2>
          <p className="text-xs text-muted-foreground">{t("ordersWorkbenchDesc")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {canPrintBatch && selected.length > 0 && (
            <Button
              type="button"
              size="sm"
              onClick={openBatchBordereau}
              className="rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne"
            >
              <Printer className="size-3.5 text-gold" />
              {t("printBatchBordereau")} ({selected.length})
            </Button>
          )}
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
      </div>

      {loading ? (
        <div className="rounded-2xl border bg-card p-8 text-center text-xs text-muted-foreground">
          {t("loadingOrders")}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center">
          <Truck className="mx-auto size-8 text-gold" />
          <p className="mt-3 text-sm font-semibold">{t("noOrdersYet")}</p>
          <p className="mt-1 text-xs text-muted-foreground">{t("noOrdersSub")}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const checked = selected.includes(order.order_number);
            const src = order.source ?? "direct";
            return (
              <article
                key={order.order_number}
                className={cn(
                  "rounded-2xl border bg-card p-4 transition-colors",
                  checked ? "border-gold bg-champagne/10" : "border-border",
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-3">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      aria-label={`${t("selectOrderAriaPrefix")} ${order.order_number}`}
                      checked={checked}
                      onChange={() => toggleSelect(order.order_number)}
                      className="mt-1 size-4 accent-amber-600"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span dir="ltr" className="font-extrabold text-foreground tabular-nums">
                          {order.order_number}
                        </span>
                        {order.facture_number && (
                          <span dir="ltr" className="text-gold tabular-nums">
                            {order.facture_number}
                          </span>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="text-muted-foreground">
                          {t("sourcePrefix")} {localizeOrderSource(src, locale)}
                        </span>
                        {order.is_direct_pos && (
                          <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-bold text-ink">
                            {t("directPosBadge")}
                          </span>
                        )}
                        {order.duplicate_warning && (
                          <span className="inline-flex items-center gap-1 text-destructive">
                            <AlertTriangle className="size-3" /> {t("duplicate24hBadge")}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-bold">
                        {order.shop_name} —{" "}
                        <span dir="ltr" className="tabular-nums">
                          {order.phone}
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {order.country} · {order.wilaya} ·{" "}
                        <span dir="ltr" className="font-bold text-foreground tabular-nums">
                          {order.grand_total.toLocaleString("fr-DZ")} {order.currency}
                        </span>
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-gold">
                    {localizeShipmentStatus(order.shipment_status, locale)}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {CORE_ORDER_STATUSES.map((status: ShipmentStatus) => {
                    const active = order.shipment_status === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        disabled={statusMutation.isPending}
                        onClick={() =>
                          statusMutation.mutate({
                            data: {
                              token,
                              order_number: order.order_number,
                              shipment_status: status,
                            },
                          })
                        }
                        className={cn(
                          "rounded-lg border px-2.5 py-1 text-[11px] font-bold transition-colors",
                          active
                            ? "border-gold bg-ink text-champagne"
                            : "border-border bg-muted/40 text-foreground hover:border-gold/55",
                        )}
                      >
                        {status === "returned"
                          ? t("returnedShortBtn")
                          : localizeShipmentStatus(status, locale)}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => setInvoiceOrder(order)}
                      data-testid={`admin-invoice-btn-${order.order_number}`}
                      className="h-9 rounded-full border border-gold bg-champagne/30 px-4 text-xs font-bold text-ink hover:bg-champagne/60"
                    >
                      <FileText className="size-3.5 text-gold" /> {INVOICE_COPY[locale].triggerBtn}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => setBonOrder(order.order_number)}
                      className="h-9 rounded-full border border-gold/55 bg-ink px-4 text-xs font-bold text-champagne"
                    >
                      <Receipt className="size-3.5 text-gold" /> {t("receipt80mmBtn")}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setBordereauOrders([order]);
                        setBordereauOpen(true);
                      }}
                      className="h-9 rounded-full border-gold/50 px-4 text-xs font-bold"
                    >
                      <Tag className="size-3.5 text-gold" /> {t("bordereauLabelBtn")}
                    </Button>
                  </div>

                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={resyncMutation.isPending}
                    onClick={() => resyncMutation.mutate(order.order_number)}
                    className="h-8 rounded-full text-[11px]"
                  >
                    <Sheet className="size-3.5 text-gold" />
                    {order.sheets_sync_status === "synced"
                      ? t("syncedSheets")
                      : order.sheets_sync_status === "failed"
                        ? t("resyncSheets")
                        : t("sendToSheets")}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <BonDeVenteDialog
        open={Boolean(bonOrder)}
        orderNumber={bonOrder}
        token={token}
        onOpenChange={(open) => !open && setBonOrder(null)}
        onUpdated={() => {
          void loadData();
          onOrderMutated?.();
        }}
      />

      <BordereauDialog
        open={bordereauOpen}
        orders={bordereauOrders}
        onOpenChange={setBordereauOpen}
      />

      <PrintableInvoiceDialog
        open={Boolean(invoiceOrder)}
        invoice={invoiceOrder ? buildOfficialInvoiceFromTracking(invoiceOrder, locale) : null}
        onOpenChange={(open) => !open && setInvoiceOrder(null)}
      />
    </div>
  );
}
