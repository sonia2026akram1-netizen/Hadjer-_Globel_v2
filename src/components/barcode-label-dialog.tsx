import { Download, LoaderCircle, Printer, QrCode, Tag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { buildQrDataUrl, getCode128Bars, renderBarcodeLabelPng } from "@/lib/barcode";
import { formatPrice, type Product } from "@/lib/catalog";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

export function Code128BarcodeSvg({
  code,
  height = 54,
  className = "h-14 w-full",
}: {
  code: string;
  height?: number;
  className?: string;
}) {
  const { bars, totalWidth } = useMemo(() => getCode128Bars(code), [code]);
  return (
    <svg
      role="img"
      aria-label={`barcode ${code}`}
      viewBox={`0 0 ${Math.max(totalWidth, 1)} ${height}`}
      preserveAspectRatio="none"
      className={className}
    >
      <rect x={0} y={0} width={totalWidth} height={height} fill="#ffffff" />
      {bars.map((bar, index) => (
        <rect key={index} x={bar.x} y={0} width={bar.w} height={height} fill="#14110e" />
      ))}
    </svg>
  );
}

export function BarcodeLabelDialog({
  open,
  product,
  shopName,
  onOpenChange,
}: {
  open: boolean;
  product: Product | null;
  shopName?: string | undefined;
  onOpenChange: (open: boolean) => void;
}) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [downloading, setDownloading] = useState(false);

  const resolvedShopName = shopName?.trim() || "هاجر مول العالمي";
  const effectivePrice = product
    ? product.sale_mode === "wholesale"
      ? (product.wholesale_price ?? product.unit_price)
      : (product.retail_price ?? product.unit_price)
    : 0;
  const priceText = formatPrice(effectivePrice);

  useEffect(() => {
    if (!open || !product) {
      setQrDataUrl("");
      return;
    }
    let active = true;
    void buildQrDataUrl(product.code, { width: 240, margin: 1 })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl("");
      });
    return () => {
      active = false;
    };
  }, [open, product]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    if (!product) return;
    setDownloading(true);
    try {
      const pngUrl = await renderBarcodeLabelPng({
        shopName: resolvedShopName,
        productName: product.name,
        priceText,
        code: product.code,
        ...(qrDataUrl ? { qrDataUrl } : {}),
      });
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = `label-${product.code.toLowerCase()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success(`تم تحميل ملصق الكود للموديل ${product.code}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "تعذر تحميل صورة الملصق");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="w-[calc(100%-1rem)] max-w-md rounded-3xl border-gold/50 bg-background p-4 sm:p-6"
      >
        <DialogHeader className="no-print text-right">
          <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-ink">
            <Tag className="size-5 text-gold" />
            ملصق الكود بار / QR للطباعة
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            اطبع هذا الملصق أو حمّله كصورة وألصقه على السلعة لمسحه فوراً عبر الكاسة السريعة (POS).
          </DialogDescription>
        </DialogHeader>

        {product && (
          <div className="space-y-4">
            {/* Printable Sticker Card */}
            <div
              data-testid="barcode-label-card"
              className="mx-auto max-w-sm rounded-2xl border-2 border-gold bg-white p-3.5 text-ink shadow-md print:border print:shadow-none"
            >
              <div className="rounded-xl bg-ink px-3 py-2 text-center text-sm font-extrabold text-champagne">
                {resolvedShopName}
              </div>

              <div className="mt-3 text-center">
                <h3 className="truncate text-base font-extrabold text-ink">{product.name}</h3>
                <div className="mt-2 inline-flex items-center rounded-full border border-gold bg-champagne/30 px-4 py-1 text-base font-black text-ink tabular-nums">
                  {priceText}
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-[1fr_auto] items-center gap-3 rounded-xl border border-gold/30 bg-white p-2.5">
                <div className="min-w-0 text-center">
                  <Code128BarcodeSvg code={product.code} className="h-14 w-full" />
                  <p
                    dir="ltr"
                    className="mt-1.5 font-mono text-sm font-extrabold tracking-widest text-ink"
                  >
                    {product.code}
                  </p>
                </div>

                <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-lg border border-gold/30 bg-white p-1">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`QR ${product.code}`}
                      className="size-full object-contain"
                    />
                  ) : (
                    <QrCode className="size-10 text-ink/40" />
                  )}
                </div>
              </div>

              <p className="mt-2.5 text-center text-[10px] font-bold text-ink/60">
                هاجر مول العالمي · جاهز للمسح بالكاسة السريعة POS
              </p>
            </div>

            <div className="no-print grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                onClick={handlePrint}
                className="h-11 rounded-full bg-ink text-xs font-extrabold text-champagne hover:bg-ink/90"
              >
                <Printer className="size-4 text-gold" /> 🖨️ طباعة
              </Button>
              <Button
                type="button"
                variant="outline"
                disabled={downloading}
                onClick={() => void handleDownload()}
                className="h-11 rounded-full border-gold text-xs font-extrabold text-ink hover:bg-champagne/30"
              >
                {downloading ? (
                  <LoaderCircle className="size-4 animate-spin text-gold" />
                ) : (
                  <Download className="size-4 text-gold" />
                )}{" "}
                📥 تحميل كصورة
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
