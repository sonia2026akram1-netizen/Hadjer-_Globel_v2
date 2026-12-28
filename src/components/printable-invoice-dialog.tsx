import {
  Download,
  FileText,
  Image as ImageIcon,
  LoaderCircle,
  Printer,
  ReceiptText,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { buildQrDataUrl } from "@/lib/barcode";
import {
  INVOICE_COPY,
  downloadOfficialInvoiceFile,
  formatInvoiceDateTime,
  formatInvoiceMoney,
  type OfficialInvoiceData,
} from "@/lib/official-invoice";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

export function PrintableInvoiceDialog({
  open,
  invoice,
  onOpenChange,
}: {
  open: boolean;
  invoice: OfficialInvoiceData | null;
  onOpenChange: (open: boolean) => void;
}) {
  const { locale, dir } = useLanguage();
  const copy = INVOICE_COPY[locale];

  const [paperMode, setPaperMode] = useState<"a4" | "thermal">("a4");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [exportOpen, setExportOpen] = useState(false);
  const [exporting, setExporting] = useState<"pdf" | "png" | null>(null);

  useEffect(() => {
    if (!open || !invoice) {
      setQrDataUrl("");
      setExportOpen(false);
      return;
    }
    let active = true;
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://hadjer-mall.global";
    const qrPayload = invoice.trackingNumber
      ? `${origin}/?track=${encodeURIComponent(invoice.trackingNumber)}`
      : `${origin}/?order=${encodeURIComponent(invoice.orderNumber)}`;

    void buildQrDataUrl(qrPayload, { width: 160, margin: 1 })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [open, invoice]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const clearPrintAttr = () => {
      document.body.removeAttribute("data-print-mode");
    };
    window.addEventListener("afterprint", clearPrintAttr);
    return () => {
      window.removeEventListener("afterprint", clearPrintAttr);
      clearPrintAttr();
    };
  }, []);

  if (!invoice) return null;

  const handlePrintNow = () => {
    if (typeof window === "undefined") return;
    document.body.setAttribute(
      "data-print-mode",
      paperMode === "thermal" ? "official-invoice-80mm" : "official-invoice",
    );
    window.print();
    window.setTimeout(() => {
      document.body.removeAttribute("data-print-mode");
    }, 500);
  };

  const handleDownload = async (format: "pdf" | "png") => {
    setExporting(format);
    setExportOpen(false);
    try {
      await downloadOfficialInvoiceFile(invoice, locale, format, qrDataUrl || undefined);
      toast.success(format === "pdf" ? copy.savedPdfToast : copy.savedPngToast);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.saveFailedToast);
    } finally {
      setExporting(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={dir}
        className="max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:max-w-3xl sm:p-6"
      >
        <DialogHeader className="no-print text-start">
          <div className="flex flex-wrap items-center justify-between gap-3 pe-6">
            <div>
              <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-ink">
                <ReceiptText className="size-5 text-gold" />
                <span>{copy.dialogTitle}</span>
              </DialogTitle>
              <DialogDescription className="mt-0.5 text-xs">{copy.dialogDesc}</DialogDescription>
            </div>
            <div className="inline-flex rounded-full border border-gold/45 bg-muted/50 p-1 text-[11px] font-bold">
              <button
                type="button"
                data-testid="invoice-format-a4"
                onClick={() => setPaperMode("a4")}
                className={cn(
                  "rounded-full px-3 py-1 transition-colors",
                  paperMode === "a4"
                    ? "bg-ink text-champagne"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {copy.paperA4}
              </button>
              <button
                type="button"
                data-testid="invoice-format-thermal"
                onClick={() => setPaperMode("thermal")}
                className={cn(
                  "rounded-full px-3 py-1 transition-colors",
                  paperMode === "thermal"
                    ? "bg-ink text-champagne"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {copy.paperThermal}
              </button>
            </div>
          </div>
        </DialogHeader>

        {/* Official Printable Invoice Sheet */}
        <article
          id="official-invoice-sheet"
          data-testid="official-invoice-sheet"
          dir={dir}
          className={cn(
            "mx-auto w-full rounded-2xl border border-gold/50 bg-white text-ink shadow-md print:border-0 print:shadow-none",
            paperMode === "thermal" ? "max-w-[312px] p-4 text-[11px]" : "p-5 text-xs sm:p-7",
          )}
        >
          {/* Mall Brand + Shop Info + Invoice Metadata Header */}
          <header
            className={cn(
              "rounded-2xl bg-ink text-champagne",
              paperMode === "thermal"
                ? "space-y-2.5 p-3 text-center"
                : "flex flex-wrap items-start justify-between gap-4 p-4 sm:p-5",
            )}
          >
            <div
              className={cn(
                "flex items-center gap-3",
                paperMode === "thermal" && "flex-col justify-center",
              )}
            >
              <img
                src="/icon.svg"
                alt={copy.mallTitle}
                className="size-12 shrink-0 rounded-xl border border-gold/60 bg-ink object-contain p-1"
              />
              <div className="min-w-0">
                <p className="text-base font-extrabold tracking-tight text-champagne sm:text-lg">
                  {copy.mallTitle}
                </p>
                <p className="text-xs font-bold text-gold">
                  {copy.shopLabel}: {invoice.shopName}
                </p>
                {invoice.commercialRegister && (
                  <p className="mt-0.5 text-[11px] font-medium text-champagne/85">
                    {copy.rcLabel}:{" "}
                    <span dir="ltr" className="font-mono font-bold text-gold">
                      {invoice.commercialRegister}
                    </span>
                  </p>
                )}
                {(invoice.shopCity || invoice.shopPhone) && (
                  <p className="mt-0.5 text-[10px] text-champagne/75">
                    {[invoice.shopCity, invoice.shopPhone].filter(Boolean).join(" • ")}
                  </p>
                )}
              </div>
            </div>

            <div
              className={cn(paperMode === "thermal" ? "border-t border-gold/30 pt-2" : "text-end")}
            >
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-gold">
                {copy.invoiceHeading}
              </p>
              <p
                dir="ltr"
                className="mt-0.5 font-mono text-base font-black text-white tabular-nums"
              >
                #{invoice.invoiceNumber}
              </p>
              <p className="mt-1 text-[10px] text-champagne/80 tabular-nums">
                {copy.dateTimeLabel}: {formatInvoiceDateTime(invoice.createdAt, locale)}
              </p>
              <p className="text-[10px] text-champagne/80">
                {copy.orderNumberLabel}:{" "}
                <span dir="ltr" className="font-mono font-semibold text-champagne">
                  {invoice.orderNumber}
                </span>
              </p>
            </div>
          </header>

          {/* Customer Information + Optional Verification QR */}
          <section
            className={cn(
              "mt-4 rounded-xl border border-gold/35 bg-champagne/15 p-3.5",
              paperMode === "a4" && "flex flex-wrap items-center justify-between gap-4",
            )}
          >
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-gold">
                {copy.customerSection}
              </p>
              <div
                className={cn(
                  "grid gap-x-4 gap-y-1.5",
                  paperMode === "a4" ? "sm:grid-cols-2" : "grid-cols-1",
                )}
              >
                <p>
                  <span className="text-neutral-600">{copy.customerNameLabel}: </span>
                  <strong className="font-bold text-ink">{invoice.customerName}</strong>
                </p>
                <p>
                  <span className="text-neutral-600">{copy.phoneLabel}: </span>
                  <strong dir="ltr" className="font-bold text-ink tabular-nums">
                    {invoice.customerPhone}
                  </strong>
                </p>
                <p>
                  <span className="text-neutral-600">{copy.wilayaLabel}: </span>
                  <strong className="font-semibold text-ink">{invoice.wilaya}</strong>
                </p>
                <p>
                  <span className="text-neutral-600">{copy.paymentLabel}: </span>
                  <strong className="font-semibold text-ink">{invoice.paymentMethodLabel}</strong>
                </p>
              </div>
              <p className="pt-0.5 leading-5">
                <span className="text-neutral-600">{copy.addressLabel}: </span>
                <span className="font-semibold text-ink">{invoice.fullAddress}</span>
              </p>
            </div>

            {qrDataUrl && paperMode === "a4" && (
              <div className="shrink-0 rounded-xl border border-gold/35 bg-white p-1.5 text-center">
                <img
                  src={qrDataUrl}
                  alt={`QR ${invoice.invoiceNumber}`}
                  className="size-20 object-contain"
                />
                {invoice.trackingNumber && (
                  <p dir="ltr" className="mt-1 font-mono text-[9px] font-bold text-ink">
                    {invoice.trackingNumber}
                  </p>
                )}
              </div>
            )}
          </section>

          {/* Line Items Table */}
          <section className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-start tabular-nums">
              <thead>
                <tr className="bg-ink text-champagne">
                  <th className="rounded-s-lg px-2.5 py-2 text-start text-[11px] font-bold">
                    {copy.colProduct}
                  </th>
                  <th className="px-2 py-2 text-center text-[11px] font-bold">{copy.colQty}</th>
                  <th className="px-2 py-2 text-center text-[11px] font-bold">
                    {copy.colUnitPrice}
                  </th>
                  <th className="rounded-e-lg px-2.5 py-2 text-end text-[11px] font-bold">
                    {copy.colTotal}
                  </th>
                </tr>
              </thead>
              <tbody>
                {invoice.items.map((item, idx) => (
                  <tr
                    key={`${item.code}-${idx}`}
                    className="border-b border-gold/25 last:border-b-0"
                  >
                    <td className="px-2.5 py-2.5">
                      <p className="font-bold text-ink">{item.name}</p>
                      <p className="mt-0.5 text-[10px] text-neutral-600">
                        <span dir="ltr" className="font-mono">
                          {item.code}
                        </span>
                        {item.unitLabel ? ` • ${item.unitLabel}` : ""}
                      </p>
                    </td>
                    <td className="px-2 py-2.5 text-center font-semibold">{item.quantity}</td>
                    <td className="px-2 py-2.5 text-center">
                      {formatInvoiceMoney(item.unitPrice, invoice.currency)}
                    </td>
                    <td className="px-2.5 py-2.5 text-end font-extrabold text-ink">
                      {formatInvoiceMoney(item.lineTotal, invoice.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Totals Breakdown */}
          <section
            className={cn(
              "mt-4 rounded-xl border border-gold/45 bg-champagne/15 p-3.5 tabular-nums",
              paperMode === "a4" && "ms-auto sm:max-w-xs",
            )}
          >
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-2 text-neutral-700">
                <span>{copy.subtotalLabel}</span>
                <span className="font-semibold text-ink">
                  {formatInvoiceMoney(invoice.itemsSubtotal, invoice.currency)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 text-neutral-700">
                <span>
                  {copy.deliveryLabel}
                  {invoice.carrier ? ` (${invoice.carrier})` : ""}
                </span>
                <span className="font-semibold text-ink">
                  {invoice.shippingCost > 0
                    ? formatInvoiceMoney(invoice.shippingCost, invoice.currency)
                    : copy.freeDelivery}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-ink px-3 py-2.5 text-champagne">
                <span className="text-xs font-bold">{copy.grandTotalLabel}</span>
                <span className="text-sm font-black text-gold sm:text-base">
                  {formatInvoiceMoney(invoice.grandTotal, invoice.currency)}
                </span>
              </div>
            </div>
          </section>

          <footer className="mt-4 border-t border-gold/30 pt-3 text-center text-[10px] font-medium text-neutral-600">
            {copy.thankYouNote}
          </footer>
        </article>

        {/* Bottom Print & Save Actions */}
        <div className="no-print mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <Button
            type="button"
            data-testid="invoice-print-now-btn"
            onClick={handlePrintNow}
            className="h-11 rounded-full border border-gold bg-ink text-xs font-extrabold text-champagne hover:bg-ink/90"
          >
            <Printer className="size-4 text-gold" />
            <span>{copy.printNowBtn}</span>
          </Button>

          <Popover open={exportOpen} onOpenChange={setExportOpen}>
            <PopoverTrigger asChild>
              <Button
                type="button"
                variant="outline"
                disabled={exporting !== null}
                data-testid="invoice-save-file-btn"
                className="h-11 rounded-full border-gold bg-champagne/30 text-xs font-extrabold text-ink hover:bg-champagne/60"
              >
                {exporting ? (
                  <LoaderCircle className="size-4 animate-spin text-gold" />
                ) : (
                  <Download className="size-4 text-gold" />
                )}
                <span>{copy.saveAsBtn}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent
              align="center"
              sideOffset={8}
              dir={dir}
              className="w-64 rounded-2xl border border-gold/55 bg-ink p-2 text-champagne shadow-2xl"
            >
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  data-testid="invoice-download-pdf-btn"
                  onClick={() => void handleDownload("pdf")}
                  className="flex items-center gap-2.5 rounded-xl bg-gold px-3 py-2.5 text-xs font-extrabold text-ink transition hover:opacity-95"
                >
                  <FileText className="size-4 shrink-0" />
                  <span>{copy.savePdfOption}</span>
                </button>
                <button
                  type="button"
                  data-testid="invoice-download-png-btn"
                  onClick={() => void handleDownload("png")}
                  className="flex items-center gap-2.5 rounded-xl border border-gold/40 bg-white/5 px-3 py-2.5 text-xs font-bold text-champagne transition hover:bg-white/10"
                >
                  <ImageIcon className="size-4 shrink-0 text-gold" />
                  <span>{copy.savePngOption}</span>
                </button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </DialogContent>
    </Dialog>
  );
}
