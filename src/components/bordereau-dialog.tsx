import { Printer } from "lucide-react";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { ADMIN_WHATSAPP_DISPLAY, type TrackingRecord } from "@/lib/commerce-shared";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

export function BordereauDialog({
  open,
  orders,
  onOpenChange,
}: {
  open: boolean;
  orders: TrackingRecord[];
  onOpenChange: (open: boolean) => void;
}) {
  const { dir, t } = useLanguage();
  const [qrMap, setQrMap] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open || orders.length === 0) return;
    let cancelled = false;
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://hadjer-mall.global";
    void Promise.all(
      orders.map(async (order) => {
        const trackingUrl = `${origin}/?track=${encodeURIComponent(order.tracking_number)}`;
        const dataUrl = await QRCode.toDataURL(trackingUrl, {
          width: 140,
          margin: 1,
          errorCorrectionLevel: "M",
        });
        return [order.order_number, dataUrl] as const;
      }),
    )
      .then((entries) => {
        if (!cancelled) {
          setQrMap(Object.fromEntries(entries));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [open, orders]);

  const handlePrint = () => {
    if (typeof window === "undefined") return;
    document.body.setAttribute("data-print-mode", "bordereau");
    window.print();
    window.setTimeout(() => {
      document.body.removeAttribute("data-print-mode");
    }, 300);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:max-w-2xl sm:p-6"
        dir={dir}
      >
        <DialogHeader className="no-print text-start">
          <DialogTitle className="text-lg font-bold">
            {t("bordereauDialogTitle")} — {orders.length}{" "}
            {orders.length === 1 ? t("labelSingular") : t("labelPlural")}
          </DialogTitle>
          <DialogDescription className="text-xs">{t("bordereauDialogDesc")}</DialogDescription>
        </DialogHeader>

        <div className="no-print flex justify-end">
          <Button
            type="button"
            onClick={handlePrint}
            className="h-10 rounded-full border border-gold/55 bg-ink px-6 text-xs font-bold text-champagne"
          >
            <Printer className="size-4 text-gold" />
            {orders.length > 1 ? `${t("printAllPrefix")} (${orders.length})` : t("printLabelBtn")}
          </Button>
        </div>

        <div id="bordereau-print-sheet" className="space-y-4">
          {orders.map((order) => {
            const isCod = order.payment_mode === "cod_domestic";
            const addressParts = [
              order.country,
              order.wilaya,
              order.commune,
              order.city,
              order.district,
              order.postal_code,
            ].filter(Boolean);

            return (
              <article
                key={order.order_number}
                className="bordereau-label mx-auto w-full max-w-[420px] rounded-xl border-2 border-black bg-white p-4 text-black"
              >
                <div className="flex items-start justify-between gap-3 border-b-2 border-black pb-2.5">
                  <div>
                    <p dir="auto" className="text-base font-extrabold tracking-wide">
                      {order.sender_name || "HADJER MALL GLOBAL"}
                    </p>
                    <p className="text-[11px] font-semibold">
                      {order.sender_name || t("mallBrandName")}
                      {order.sender_city ? ` — ${order.sender_city}` : ""}
                    </p>
                    <p dir="ltr" className="text-start text-[11px] font-medium tabular-nums">
                      {order.sender_phone || ADMIN_WHATSAPP_DISPLAY}
                    </p>
                    <p className="mt-1 text-[10px] font-semibold">{order.carrier}</p>
                  </div>
                  <div className="shrink-0 text-center">
                    {qrMap[order.order_number] ? (
                      <img
                        src={qrMap[order.order_number]}
                        alt={`QR ${order.tracking_number}`}
                        className="size-20 border border-neutral-300 bg-white p-0.5"
                      />
                    ) : (
                      <div className="grid size-20 place-items-center border border-dashed border-neutral-400 text-[9px]">
                        QR
                      </div>
                    )}
                    <p dir="ltr" className="mt-1 text-[9px] font-bold tracking-wider tabular-nums">
                      {order.tracking_number}
                    </p>
                  </div>
                </div>

                <div className="grid gap-2 border-b border-black py-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-neutral-600">{t("orderNumberLabel")}:</span>
                    <span dir="ltr" className="font-extrabold tabular-nums">
                      {order.order_number}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-neutral-600">
                      {t("customerNameField")}:
                    </span>
                    <span className="font-bold">{order.shop_name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-neutral-600">
                      {t("customerPhoneField")}:
                    </span>
                    <span dir="ltr" className="font-extrabold tabular-nums">
                      {order.phone}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold text-neutral-600">{t("address")}:</span>
                    <p className="mt-0.5 font-bold leading-5">{addressParts.join(" — ")}</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-lg border-2 border-black bg-neutral-100 px-3 py-2.5">
                  <div>
                    <p className="text-[10px] font-bold uppercase">
                      {isCod ? t("domesticCodBadge") : t("intlManualBadge")}
                    </p>
                    <p className="text-[10px] text-neutral-700">
                      {t("weightLabel")}: {order.total_weight_kg} {t("kgUnit")}
                    </p>
                  </div>
                  <p dir="ltr" className="text-lg font-extrabold tabular-nums">
                    {isCod
                      ? `${order.grand_total.toLocaleString("fr-DZ")} ${order.currency}`
                      : "PRÉPAYÉ / MANUEL"}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
