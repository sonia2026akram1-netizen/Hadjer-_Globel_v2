import { Check, CheckCircle2, FileText, Receipt, Truck } from "lucide-react";
import type { ChatInvoicePayload } from "@/lib/chat";
import { formatMarketPrice } from "@/lib/pricing";
import type { AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";

const INVOICE_CARD_COPY: Record<
  AppLocale,
  {
    header: string;
    confirmed: string;
    pending: string;
    qtyXPrice: string;
    subtotal: string;
    delivery: string;
    freeOrLater: string;
    totalDue: string;
    notePrefix: string;
    confirming: string;
    confirmBtn: string;
    confirmedBanner: string;
  }
> = {
  ar: {
    header: "بطاقة تأكيد طلب / فاتورة",
    confirmed: "مؤكد",
    pending: "بانتظار التأكيد",
    qtyXPrice: "الكمية × السعر",
    subtotal: "مجموع السلع",
    delivery: "التوصيل",
    freeOrLater: "مجاني / يحدد لاحقاً",
    totalDue: "الإجمالي المستحق",
    notePrefix: "ملاحظة:",
    confirming: "جارٍ تأكيد الطلب...",
    confirmBtn: "تأكيد الطلب الآن ✓",
    confirmedBanner: "تم تأكيد هذا الطلب بنجاح",
  },
  fr: {
    header: "Bon de confirmation / Facture",
    confirmed: "Confirmée",
    pending: "En attente",
    qtyXPrice: "Qté × Prix",
    subtotal: "Sous-total",
    delivery: "Livraison",
    freeOrLater: "Gratuite / à convenir",
    totalDue: "Total à payer",
    notePrefix: "Note :",
    confirming: "Confirmation...",
    confirmBtn: "Confirmer la commande ✓",
    confirmedBanner: "Cette commande a été confirmée avec succès",
  },
  en: {
    header: "Order Confirmation / Invoice",
    confirmed: "Confirmed",
    pending: "Pending confirmation",
    qtyXPrice: "Qty × Price",
    subtotal: "Items subtotal",
    delivery: "Delivery",
    freeOrLater: "Free / TBD",
    totalDue: "Total due",
    notePrefix: "Note:",
    confirming: "Confirming order...",
    confirmBtn: "Confirm Order Now ✓",
    confirmedBanner: "Order confirmed successfully",
  },
  tr: {
    header: "Sipariş Onayı / Fatura",
    confirmed: "Onaylandı",
    pending: "Onay bekliyor",
    qtyXPrice: "Adet × Fiyat",
    subtotal: "Ürün toplamı",
    delivery: "Teslimat",
    freeOrLater: "Ücretsiz / Sonra belirlenecek",
    totalDue: "Ödenecek toplam",
    notePrefix: "Not:",
    confirming: "Sipariş onaylanıyor...",
    confirmBtn: "Siparişi Şimdi Onayla ✓",
    confirmedBanner: "Bu sipariş başarıyla onaylandı",
  },
  zh: {
    header: "订单确认卡 / 发票",
    confirmed: "已确认",
    pending: "待确认",
    qtyXPrice: "数量 × 单价",
    subtotal: "商品小计",
    delivery: "配送费",
    freeOrLater: "免费 / 稍后确认",
    totalDue: "应付总额",
    notePrefix: "备注：",
    confirming: "正在确认订单...",
    confirmBtn: "立即确认订单 ✓",
    confirmedBanner: "此订单已成功确认",
  },
};

export function ChatInvoiceCard({
  invoice,
  viewerRole,
  confirmed = false,
  onConfirmOrder,
  confirming = false,
}: {
  invoice: ChatInvoicePayload;
  viewerRole: "customer" | "seller";
  confirmed?: boolean;
  onConfirmOrder?: (invoice: ChatInvoicePayload) => void;
  confirming?: boolean;
}) {
  const { locale } = useLanguage();
  const copy = INVOICE_CARD_COPY[locale];
  const subtotal = invoice.quantity * invoice.unitPrice;
  const total = subtotal + (invoice.shippingCost ?? 0);
  const isConfirmed = confirmed || invoice.status === "confirmed";
  const fmt = (amount: number) => formatMarketPrice(amount, "DZD", locale);

  return (
    <div
      data-testid="chat-invoice-card"
      className="w-full min-w-[235px] max-w-[300px] overflow-hidden rounded-2xl border-2 border-gold/70 bg-background text-foreground shadow-lg"
    >
      <div className="flex items-center justify-between gap-2 border-b border-gold/40 bg-ink px-3 py-2 text-champagne">
        <div className="flex min-w-0 items-center gap-1.5">
          <Receipt className="size-4 shrink-0 text-gold" />
          <span className="truncate text-[11px] font-extrabold">{copy.header}</span>
        </div>
        <span
          dir="ltr"
          className="shrink-0 rounded-full border border-gold/50 bg-gold/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-gold"
        >
          #{invoice.orderRef}
        </span>
      </div>

      <div className="space-y-2 p-3 text-xs">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-extrabold leading-snug text-ink">{invoice.productName}</p>
            {invoice.productCode && (
              <p dir="ltr" className="text-[10px] font-mono text-muted-foreground">
                {invoice.productCode}
              </p>
            )}
          </div>
          <span
            className={cn(
              "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-extrabold",
              isConfirmed
                ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-700"
                : "border border-gold/50 bg-champagne/35 text-ink",
            )}
          >
            {isConfirmed ? (
              <>
                <CheckCircle2 className="size-3" /> {copy.confirmed}
              </>
            ) : (
              <>
                <FileText className="size-3 text-gold" /> {copy.pending}
              </>
            )}
          </span>
        </div>

        <div className="space-y-1 rounded-xl border border-gold/25 bg-muted/35 p-2.5 text-[11px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">{copy.qtyXPrice}</span>
            <span className="font-bold text-ink tabular-nums">
              {invoice.quantity} × {fmt(invoice.unitPrice)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">{copy.subtotal}</span>
            <span className="font-semibold tabular-nums">{fmt(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Truck className="size-3 text-gold" /> {copy.delivery}
            </span>
            <span className="font-semibold tabular-nums">
              {invoice.shippingCost > 0 ? fmt(invoice.shippingCost) : copy.freeOrLater}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-gold/30 pt-1.5 text-xs">
            <span className="font-extrabold text-ink">{copy.totalDue}</span>
            <span className="font-extrabold text-gold tabular-nums">{fmt(total)}</span>
          </div>
        </div>

        {invoice.note && (
          <p className="rounded-lg bg-champagne/20 px-2.5 py-1.5 text-[10.5px] leading-4 text-ink">
            <strong>{copy.notePrefix}</strong> {invoice.note}
          </p>
        )}

        {viewerRole === "customer" && !isConfirmed && onConfirmOrder && (
          <button
            type="button"
            disabled={confirming}
            onClick={() => onConfirmOrder(invoice)}
            className="flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-60"
          >
            <Check className="size-4" strokeWidth={2.5} />
            <span>{confirming ? copy.confirming : copy.confirmBtn}</span>
          </button>
        )}

        {isConfirmed && (
          <div className="flex items-center justify-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 py-1.5 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="size-3.5" />
            <span>{copy.confirmedBanner}</span>
          </div>
        )}
      </div>
    </div>
  );
}
