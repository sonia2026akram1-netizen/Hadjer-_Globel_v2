import {
  AlertTriangle,
  Check,
  CreditCard,
  MessageCircle,
  PackageSearch,
  Printer,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useState } from "react";
import { type OrderReceipt } from "@/lib/catalog";
import type { MarketCurrency } from "@/lib/locations";
import { formatMarketPrice } from "@/lib/pricing";
import {
  formatShippingAmount,
  getCustomsNoticeText,
  getInternationalPaymentNotice,
  type ShipmentStatus,
  type ShippingCurrency,
} from "@/lib/shipping";
import { INVOICE_COPY, buildOfficialInvoiceFromReceipt } from "@/lib/official-invoice";
import { localizeShipmentStatus } from "@/lib/translations";
import { isDemoProduct } from "@/lib/mall";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { Brand } from "./brand";
import { DemoProductNotice } from "./demo-badge";
import { useLanguage } from "./language-provider";
import { PrintableInvoiceDialog } from "./printable-invoice-dialog";
import { TrackShipmentDialog } from "./track-shipment-dialog";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./ui/dialog";

export function ReceiptDialog({
  receipt,
  onClose,
}: {
  receipt: OrderReceipt | null;
  onClose: () => void;
}) {
  const { locale, dir, t } = useLanguage();
  const [trackOpen, setTrackOpen] = useState(false);
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  if (!receipt) return null;
  const currency = (receipt.currency ?? "DZD") as MarketCurrency & ShippingCurrency;
  const shippingCost = receipt.shipping_cost ?? 0;
  const grandTotal = receipt.grand_total ?? receipt.total_amount + shippingCost;
  const isManualPayment = receipt.payment_mode === "manual_admin_confirmation";
  const localizedStatus = receipt.shipment_status
    ? localizeShipmentStatus(receipt.shipment_status as ShipmentStatus, locale)
    : receipt.shipment_status_label;
  const hasDemoItems = receipt.items.some((item) => isDemoProduct(item.code));

  return (
    <>
      <Dialog open onOpenChange={(open) => !open && onClose()}>
        <DialogContent
          className="max-h-[94svh] w-[95vw] max-w-md mx-auto sm:max-w-xl overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:p-7"
          dir={dir}
        >
          <DialogTitle className="sr-only">
            {t("orderNumberLabel")} {receipt.order_number}
          </DialogTitle>
          <DialogDescription className="sr-only">{t("orderSuccessTitle")}</DialogDescription>
          <div className="rounded-2xl border border-gold/30 bg-card p-5 shadow-sm sm:p-7">
            <div className="text-center">
              <span className="mx-auto mb-4 grid size-11 place-items-center rounded-full bg-success text-success-foreground">
                <Check className="size-5" />
              </span>
              <Brand compact />
              <p className="mt-4 text-xs text-muted-foreground">{t("orderSuccessTitle")}</p>
              <p dir="ltr" className="mt-2 text-lg font-bold tracking-wider">
                {receipt.order_number}
              </p>
              {receipt.tracking_number && (
                <div className="mx-auto mt-3 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/55 bg-ink px-4 py-1.5 text-xs text-champagne">
                  <span className="text-champagne/75">{t("trackingNumberLabel")}:</span>
                  <span dir="ltr" className="font-extrabold tracking-widest text-gold">
                    {receipt.tracking_number}
                  </span>
                </div>
              )}
              {localizedStatus && (
                <p
                  className={
                    receipt.shipment_status === "awaiting_traveler"
                      ? "mx-auto mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-ink px-3 py-1 text-[11px] font-bold text-gold"
                      : "mt-2 text-[11px] font-semibold text-gold"
                  }
                >
                  {receipt.shipment_status === "awaiting_traveler" && (
                    <Users className="size-3.5" />
                  )}
                  {localizedStatus}
                </p>
              )}
            </div>
            <div className="gold-line my-5 h-px" />
            <div className="grid grid-cols-2 gap-3 text-[11px]">
              <div>
                <p className="text-muted-foreground">{t("customerOrShopNameLabel")}</p>
                <p className="mt-1 font-semibold">{receipt.shop_name}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{t("phoneLabel")}</p>
                <p dir="ltr" className="mt-1 text-start font-semibold">
                  {receipt.phone}
                </p>
              </div>
              {receipt.country && (
                <div>
                  <p className="text-muted-foreground">{t("destinationCountryLabel")}</p>
                  <p className="mt-1 font-semibold">{receipt.country}</p>
                </div>
              )}
              <div className={receipt.country ? "" : "col-span-2"}>
                <p className="text-muted-foreground">{t("cityOrWilayaLabel")}</p>
                <p className="mt-1 font-semibold">{receipt.wilaya}</p>
              </div>
              {receipt.commune && (
                <div>
                  <p className="text-muted-foreground">{t("communeLabel")}</p>
                  <p className="mt-1 font-semibold">{receipt.commune}</p>
                </div>
              )}
              {receipt.district && (
                <div>
                  <p className="text-muted-foreground">{t("districtLabel")}</p>
                  <p className="mt-1 font-semibold">{receipt.district}</p>
                </div>
              )}
              {receipt.postal_code && (
                <div>
                  <p className="text-muted-foreground">{t("postalCodeLabel")}</p>
                  <p dir="ltr" className="mt-1 text-start font-semibold">
                    {receipt.postal_code}
                  </p>
                </div>
              )}
              <div>
                <p className="text-muted-foreground">{t("paymentMethodLabel")}</p>
                <p className="mt-1 font-semibold">
                  {isManualPayment ? t("manualConfirmPaymentLabel") : t("codLabel")}
                </p>
              </div>
              {receipt.carrier && (
                <div>
                  <p className="text-muted-foreground">{t("carrierLabel")}</p>
                  <p className="mt-1 font-semibold">{receipt.carrier}</p>
                </div>
              )}
              {receipt.total_weight_kg !== undefined && receipt.total_weight_kg > 0 && (
                <div>
                  <p className="text-muted-foreground">{t("estimatedWeightLabel")}</p>
                  <p className="mt-1 font-semibold">
                    {receipt.total_weight_kg} {t("kgUnit")}
                  </p>
                </div>
              )}
              {receipt.delivery_method_label && (
                <div className="col-span-2">
                  <p className="text-muted-foreground">{t("algeriaDeliveryMethodLabel")}</p>
                  <p className="mt-1 font-semibold">{receipt.delivery_method_label}</p>
                </div>
              )}
            </div>
            <div className="mt-5 space-y-3 border-y py-4">
              {receipt.items.map((item) => (
                <div
                  key={`${item.product_id}:${item.sale_mode}`}
                  className="flex items-start justify-between gap-4 text-[11px]"
                >
                  <div className="min-w-0">
                    <p className="font-semibold">{item.name}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {item.code} • {item.quantity}{" "}
                      {item.sale_mode === "retail" ? t("pieceUnit") : t("seriesWord")} •{" "}
                      {item.total_pieces} {t("pieceUnit")}
                    </p>
                  </div>
                  <p className="shrink-0 font-semibold">
                    {formatMarketPrice(item.total_amount, currency)}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-4 space-y-2 text-xs">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>
                  {t("productsSubtotalLabel")} ({receipt.total_series} {t("seriesWord")} /{" "}
                  {receipt.total_pieces} {t("pieceUnit")})
                </span>
                <span>{formatMarketPrice(receipt.total_amount, currency)}</span>
              </div>
              {receipt.shipping_cost !== undefined && (
                <div className="flex items-center justify-between text-muted-foreground">
                  <span>
                    {t("shippingPriceLabel")}
                    {receipt.shipping_duration ? ` (${receipt.shipping_duration})` : ""}
                  </span>
                  <span>{formatShippingAmount(shippingCost, currency)}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-t pt-2">
                <span className="font-semibold">
                  {t("grandTotalLabel")} ({currency})
                </span>
                <span className="text-lg font-bold">{formatMarketPrice(grandTotal, currency)}</span>
              </div>
            </div>
            {isManualPayment && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-gold/55 bg-ink p-3 text-[11px] leading-5 text-champagne">
                <CreditCard className="mt-0.5 size-4 shrink-0 text-gold" />
                <span className="min-w-0 break-words">{getInternationalPaymentNotice(locale)}</span>
              </div>
            )}
            {(receipt.has_customs_notice || (isManualPayment && receipt.customs_included)) && (
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-gold/40 bg-champagne/25 p-3 text-[11px] leading-5 text-foreground">
                {receipt.customs_included ? (
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold" />
                ) : (
                  <AlertTriangle className="mt-0.5 size-4 shrink-0 text-gold" />
                )}
                <span className="min-w-0 break-words">
                  {getCustomsNoticeText(Boolean(receipt.customs_included), locale)}
                </span>
              </div>
            )}
            <p className="mt-3 text-center text-[10px] leading-5 text-muted-foreground">
              {t("orderSecurityNote")}
            </p>
          </div>
          {receipt.tracking_number && (
            <Button
              size="lg"
              variant="outline"
              onClick={() => setTrackOpen(true)}
              className="min-h-11 h-auto w-full rounded-full border-gold/55 bg-ink px-4 py-2 text-center text-champagne whitespace-normal break-words hover:bg-ink/90 hover:text-gold"
            >
              <PackageSearch className="shrink-0 text-gold" /> {t("trackShipmentNow")}
            </Button>
          )}
          {hasDemoItems && <DemoProductNotice />}
          <Button
            asChild
            size="lg"
            className="min-h-12 h-auto w-full rounded-full bg-success px-4 py-2.5 text-center text-success-foreground whitespace-normal break-words hover:bg-success/90"
          >
            <a href={getWhatsAppUrl(receipt)} target="_blank" rel="noreferrer">
              <MessageCircle className="shrink-0" /> {t("sendOrderWhatsapp")}
            </a>
          </Button>
          <Button
            type="button"
            variant="outline"
            data-testid="receipt-open-invoice-btn"
            className="min-h-11 h-auto w-full rounded-full border-gold/60 bg-champagne/25 px-4 py-2 text-center text-xs font-extrabold text-ink whitespace-normal break-words hover:bg-champagne/55"
            onClick={() => setInvoiceOpen(true)}
          >
            <Printer className="size-4 shrink-0 text-gold" /> {INVOICE_COPY[locale].triggerBtn}
          </Button>
        </DialogContent>
      </Dialog>
      <TrackShipmentDialog
        open={trackOpen}
        initialCode={receipt.tracking_number ?? receipt.order_number}
        onOpenChange={setTrackOpen}
      />
      <PrintableInvoiceDialog
        open={invoiceOpen}
        invoice={buildOfficialInvoiceFromReceipt(receipt, locale)}
        onOpenChange={setInvoiceOpen}
      />
    </>
  );
}
