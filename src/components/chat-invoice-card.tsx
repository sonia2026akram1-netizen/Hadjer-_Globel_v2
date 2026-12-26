import { Check, CheckCircle2, FileText, Receipt, Truck } from "lucide-react";
import { formatPrice } from "@/lib/catalog";
import type { ChatInvoicePayload } from "@/lib/chat";
import { cn } from "@/lib/utils";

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
  const subtotal = invoice.quantity * invoice.unitPrice;
  const total = subtotal + (invoice.shippingCost ?? 0);
  const isConfirmed = confirmed || invoice.status === "confirmed";

  return (
    <div
      data-testid="chat-invoice-card"
      className="w-full min-w-[235px] max-w-[300px] overflow-hidden rounded-2xl border-2 border-gold/70 bg-background text-foreground shadow-lg"
    >
      <div className="flex items-center justify-between gap-2 border-b border-gold/40 bg-ink px-3 py-2 text-champagne">
        <div className="flex min-w-0 items-center gap-1.5">
          <Receipt className="size-4 shrink-0 text-gold" />
          <span className="truncate text-[11px] font-extrabold">بطاقة تأكيد طلب / فاتورة</span>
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
                <CheckCircle2 className="size-3" /> مؤكد
              </>
            ) : (
              <>
                <FileText className="size-3 text-gold" /> بانتظار التأكيد
              </>
            )}
          </span>
        </div>

        <div className="space-y-1 rounded-xl border border-gold/25 bg-muted/35 p-2.5 text-[11px]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">الكمية × السعر</span>
            <span className="font-bold text-ink tabular-nums">
              {invoice.quantity} × {formatPrice(invoice.unitPrice)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted-foreground">مجموع السلع</span>
            <span className="font-semibold tabular-nums">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 text-muted-foreground">
              <Truck className="size-3 text-gold" /> التوصيل
            </span>
            <span className="font-semibold tabular-nums">
              {invoice.shippingCost > 0 ? formatPrice(invoice.shippingCost) : "مجاني / يحدد لاحقاً"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-gold/30 pt-1.5 text-xs">
            <span className="font-extrabold text-ink">الإجمالي المستحق</span>
            <span className="font-extrabold text-gold tabular-nums">{formatPrice(total)}</span>
          </div>
        </div>

        {invoice.note && (
          <p className="rounded-lg bg-champagne/20 px-2.5 py-1.5 text-[10.5px] leading-4 text-ink">
            <strong>ملاحظة:</strong> {invoice.note}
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
            <span>{confirming ? "جارٍ تأكيد الطلب..." : "تأكيد الطلب الآن ✓"}</span>
          </button>
        )}

        {isConfirmed && (
          <div className="flex items-center justify-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 py-1.5 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 className="size-3.5" />
            <span>تم تأكيد هذا الطلب بنجاح</span>
          </div>
        )}
      </div>
    </div>
  );
}
