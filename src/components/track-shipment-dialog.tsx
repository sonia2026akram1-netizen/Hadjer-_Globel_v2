import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  CreditCard,
  LoaderCircle,
  PackageSearch,
  Scale,
  ShieldCheck,
  Truck,
  AlertTriangle,
  Users,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { trackShipment } from "@/lib/shipping.functions";
import {
  getCustomsNoticeText,
  getInternationalPaymentNotice,
  type ShipmentStatus,
} from "@/lib/shipping";
import { localizeShipmentStatus } from "@/lib/translations";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";

export function TrackShipmentDialog({
  open,
  initialCode = "",
  onOpenChange,
}: {
  open: boolean;
  initialCode?: string;
  onOpenChange: (open: boolean) => void;
}) {
  const { locale, dir, t } = useLanguage();
  const [code, setCode] = useState(initialCode);
  const trackFn = useServerFn(trackShipment);
  const mutation = useMutation({ mutationFn: trackFn });

  useEffect(() => {
    if (open && initialCode) {
      setCode(initialCode);
      mutation.mutate({ data: { code: initialCode } });
    }
    if (!open) {
      mutation.reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialCode]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (code.trim().length < 3) return;
    mutation.mutate({ data: { code: code.trim() } });
  };

  const result = mutation.data;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[92svh] w-[95vw] max-w-md mx-auto sm:max-w-lg overflow-y-auto overflow-x-hidden rounded-3xl border border-gold/45 p-4 sm:p-7"
        dir={dir}
      >
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 whitespace-normal break-words text-xl">
            <PackageSearch className="size-5 shrink-0 text-gold" /> {t("trackShipmentTitle")}
          </DialogTitle>
          <DialogDescription className="whitespace-normal break-words">
            {t("trackShipmentDesc")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-2 flex flex-col gap-2 sm:flex-row">
          <Input
            dir="ltr"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="HJM-XXXXXXXX / HH-XXXXXXXX"
            className="h-11 flex-1 text-center font-semibold uppercase tracking-wider"
            required
            minLength={3}
          />
          <Button
            type="submit"
            disabled={mutation.isPending || code.trim().length < 3}
            className="h-11 rounded-full border border-gold/55 bg-ink px-5 text-champagne hover:bg-ink/90"
          >
            {mutation.isPending ? (
              <LoaderCircle className="size-4 animate-spin text-gold" />
            ) : (
              t("searchBtn")
            )}
          </Button>
        </form>

        {mutation.isError && (
          <p
            role="alert"
            className="mt-3 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-medium text-destructive"
          >
            {mutation.error instanceof Error ? mutation.error.message : t("shipmentNotFound")}
          </p>
        )}

        {result && (
          <div className="mt-4 space-y-3 rounded-2xl border border-gold/45 bg-ink p-4 text-champagne shadow-lg sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/25 pb-3">
              <div>
                <p className="text-[10px] text-champagne/70">{t("trackingNumberLabel")}</p>
                <p dir="ltr" className="text-base font-extrabold tracking-widest text-gold">
                  {result.tracking_number}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/60 bg-gold/15 px-3 py-1 text-xs font-bold text-gold">
                {result.shipment_status === "awaiting_traveler" && <Users className="size-3.5" />}
                {result.shipment_status
                  ? localizeShipmentStatus(result.shipment_status as ShipmentStatus, locale)
                  : result.shipment_status_label}
              </span>
            </div>

            {result.shipment_status === "awaiting_traveler" && (
              <div className="flex items-start gap-2 rounded-xl border border-gold/55 bg-gold/10 p-3 text-[11px] leading-5">
                <Users className="mt-0.5 size-4 shrink-0 text-gold" />
                <div>
                  <p className="font-bold text-gold">{t("awaitingTravelerTitle")}</p>
                  <p className="text-champagne/90">{t("awaitingTravelerDesc")}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-[10px] text-champagne/65">{t("orderNumberLabel")}</p>
                <p dir="ltr" className="mt-0.5 text-start font-semibold">
                  {result.order_number}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-champagne/65">{t("destinationCountryLabel")}</p>
                <p className="mt-0.5 font-semibold">{result.country}</p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-[10px] text-champagne/65">
                  <Truck className="size-3 text-gold" /> {t("carrierLabel")}
                </p>
                <p className="mt-0.5 font-semibold">{result.carrier}</p>
              </div>
              <div>
                <p className="flex items-center gap-1 text-[10px] text-champagne/65">
                  <Scale className="size-3 text-gold" /> {t("weightDurationLabel")}
                </p>
                <p className="mt-0.5 font-semibold">
                  {result.total_weight_kg} {t("kgUnit")} • {result.shipping_duration}
                </p>
              </div>
            </div>

            {result.payment_mode === "manual_admin_confirmation" && (
              <div className="flex items-start gap-2 rounded-xl border border-gold/35 bg-white/5 p-3 text-[11px] leading-5">
                <CreditCard className="mt-0.5 size-4 shrink-0 text-gold" />
                <div className="min-w-0">
                  <p className="font-semibold text-gold">{t("intlPaymentStatusTitle")}</p>
                  <p className="break-words text-champagne/90">
                    {result.payment_method_note
                      ? result.payment_method_note
                      : getInternationalPaymentNotice(locale)}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-2 rounded-xl border border-gold/30 bg-white/5 p-3 text-[11px] leading-5">
              {result.customs_included ? (
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold" />
              ) : (
                <AlertTriangle className="mt-0.5 size-4 shrink-0 text-gold" />
              )}
              <span className="min-w-0 break-words text-champagne/90">
                {getCustomsNoticeText(Boolean(result.customs_included), locale)}
              </span>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
