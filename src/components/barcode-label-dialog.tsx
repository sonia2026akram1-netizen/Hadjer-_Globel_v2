import { Download, LoaderCircle, Printer, QrCode, Tag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { buildQrDataUrl, getCode128Bars, renderBarcodeLabelPng } from "@/lib/barcode";
import type { Product } from "@/lib/catalog";
import { formatMarketPrice } from "@/lib/pricing";
import { localizeProductName, type AppLocale } from "@/lib/translations";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

type LabelCopy = {
  title: string;
  desc: string;
  footer: string;
  printBtn: string;
  downloadBtn: string;
  downloadedToast: (code: string) => string;
  downloadError: string;
};

const LABEL_COPY: Record<AppLocale, LabelCopy> = {
  ar: {
    title: "ملصق الكود بار / QR للطباعة",
    desc: "اطبع هذا الملصق أو حمّله كصورة وألصقه على السلعة لمسحه فوراً عبر الكاسة السريعة (POS).",
    footer: "هاجر مول العالمي · جاهز للمسح بالكاسة السريعة POS",
    printBtn: "🖨️ طباعة",
    downloadBtn: "📥 تحميل كصورة",
    downloadedToast: (code) => `تم تحميل ملصق الكود للموديل ${code}`,
    downloadError: "تعذر تحميل صورة الملصق",
  },
  fr: {
    title: "Étiquette Code-barres / QR à imprimer",
    desc: "Imprimez cette étiquette ou téléchargez-la en image et collez-la sur l'article pour la scanner en caisse POS.",
    footer: "Hadjer Global Mall · Prêt pour scan caisse POS",
    printBtn: "🖨️ Imprimer",
    downloadBtn: "📥 Télécharger l'image",
    downloadedToast: (code) => `Étiquette du modèle ${code} téléchargée`,
    downloadError: "Impossible de télécharger l'image de l'étiquette",
  },
  en: {
    title: "Printable Barcode / QR Label",
    desc: "Print this label or download it as an image and attach it to the item for instant scanning in Quick POS.",
    footer: "Hadjer Global Mall · Ready for Quick POS scan",
    printBtn: "🖨️ Print",
    downloadBtn: "📥 Download Image",
    downloadedToast: (code) => `Downloaded label for model ${code}`,
    downloadError: "Could not download label image",
  },
  tr: {
    title: "Yazdırılabilir Barkod / QR Etiketi",
    desc: "Bu etiketi yazdırın veya görsel olarak indirip Hızlı POS kasasında anında okutmak için ürüne yapıştırın.",
    footer: "Hadjer Global Mall · Hızlı POS taramasına hazır",
    printBtn: "🖨️ Yazdır",
    downloadBtn: "📥 Görsel İndir",
    downloadedToast: (code) => `${code} modeli için etiket indirildi`,
    downloadError: "Etiket görseli indirilemedi",
  },
  zh: {
    title: "可打印条形码 / 二维码标签",
    desc: "打印此标签或保存为图片贴在商品上，即可在快捷 POS 收银台立即扫码。",
    footer: "Hadjer Global Mall · 支持快捷 POS 扫码",
    printBtn: "🖨️ 打印",
    downloadBtn: "📥 下载图片",
    downloadedToast: (code) => `已下载型号 ${code} 的标签`,
    downloadError: "无法下载标签图片",
  },
};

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
  const { locale, dir, t } = useLanguage();
  const copy = LABEL_COPY[locale] ?? LABEL_COPY.ar;
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [downloading, setDownloading] = useState(false);

  const resolvedShopName = shopName?.trim() || t("mallName");
  const effectivePrice = product
    ? product.sale_mode === "wholesale"
      ? (product.wholesale_price ?? product.unit_price)
      : (product.retail_price ?? product.unit_price)
    : 0;
  const priceText = formatMarketPrice(effectivePrice, "DZD", locale);
  const displayProductName = product ? localizeProductName(product, locale) : "";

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
        productName: displayProductName,
        priceText,
        code: product.code,
        locale,
        ...(qrDataUrl ? { qrDataUrl } : {}),
      });
      const link = document.createElement("a");
      link.href = pngUrl;
      link.download = `label-${product.code.toLowerCase()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success(copy.downloadedToast(product.code));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.downloadError);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={dir}
        className="w-[95vw] max-w-md mx-auto overflow-x-hidden rounded-3xl border-gold/50 bg-background p-4 sm:p-6"
      >
        <DialogHeader className="no-print text-start">
          <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-ink">
            <Tag className="size-5 text-gold" />
            {copy.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {copy.desc}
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
                <h3 className="truncate text-base font-extrabold text-ink">{displayProductName}</h3>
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

              <p className="mt-2.5 text-center text-[10px] font-bold text-ink/60">{copy.footer}</p>
            </div>

            <div className="no-print grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                onClick={handlePrint}
                className="h-11 rounded-full bg-ink text-xs font-extrabold text-champagne hover:bg-ink/90"
              >
                <Printer className="size-4 text-gold" /> {copy.printBtn}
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
                {copy.downloadBtn}
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
