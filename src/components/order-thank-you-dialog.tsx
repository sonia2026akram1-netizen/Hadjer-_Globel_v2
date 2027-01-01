import { Check, PackageSearch, ShoppingBag } from "lucide-react";
import { formatPrice, type OrderReceipt } from "@/lib/catalog";
import { getProductShop } from "@/lib/mall";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

export function OrderThankYouDialog({
  receipt,
  onTrackOrder,
  onClose,
}: {
  receipt: OrderReceipt;
  onTrackOrder: (orderNumber: string) => void;
  onClose: () => void;
}) {
  const { dir } = useLanguage();
  const firstCode = receipt.items[0]?.code;
  const shopName =
    receipt.seller_shop_name ||
    (firstCode ? getProductShop(firstCode)?.name : undefined) ||
    receipt.shop_name ||
    "هاجر مول";
  const itemCount =
    receipt.total_pieces > 0
      ? receipt.total_pieces
      : receipt.items.reduce((sum, item) => sum + item.quantity, 0);
  const grandTotal = receipt.grand_total ?? receipt.total_amount + (receipt.shipping_cost ?? 0);
  const currency = receipt.currency ?? "DZD";

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent
        dir={dir}
        data-testid="order-thank-you-dialog"
        className="mx-auto w-[calc(100vw-2rem)] max-w-[390px] overflow-hidden rounded-3xl border border-[#C8A24A]/55 bg-[#FAF8F5] p-6 text-[#0B132B] shadow-2xl"
      >
        <DialogHeader className="items-center text-center sm:text-center">
          <div
            className="mb-2 flex size-14 items-center justify-center rounded-full border-2 border-[#C8A24A] bg-[#0B132B] text-[#F5D77F] shadow-md"
            aria-hidden="true"
          >
            <Check className="size-7 stroke-[2.75]" />
          </div>
          <DialogTitle className="text-center text-lg font-extrabold leading-snug text-[#0B132B]">
            شكراً لك! تم استلام طلبك بنجاح
          </DialogTitle>
          <DialogDescription className="sr-only">
            ملخص تأكيد الطلب ورقم الطلب لتتبعه
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 rounded-2xl border border-[#C8A24A]/45 bg-[#0B132B] px-4 py-3 text-center text-[#FAF8F5]">
          <p className="text-[11px] font-medium text-[#FAF8F5]/75">رقم الطلب</p>
          <p
            dir="ltr"
            className="mt-0.5 text-xl font-black tracking-widest text-[#F5D77F] tabular-nums"
          >
            {receipt.order_number}
          </p>
        </div>

        <div className="mt-3 space-y-2 rounded-2xl border border-[#C8A24A]/30 bg-white/85 px-4 py-3 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-[#0B132B]/70">المحل</span>
            <span className="truncate font-bold text-[#0B132B]">{shopName}</span>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[#C8A24A]/20 pt-2">
            <span className="text-xs text-[#0B132B]/70">عدد القطع</span>
            <span className="font-bold text-[#0B132B] tabular-nums">{itemCount} قطعة</span>
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-[#C8A24A]/20 pt-2">
            <span className="text-xs text-[#0B132B]/70">الإجمالي</span>
            <span className="font-extrabold text-[#0B132B] tabular-nums">
              {currency === "DZD"
                ? formatPrice(grandTotal)
                : `${new Intl.NumberFormat("ar-DZ").format(grandTotal)} ${currency}`}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <Button
            type="button"
            data-testid="thank-you-track-order-btn"
            onClick={() => onTrackOrder(receipt.order_number)}
            className="h-11 w-full rounded-full border border-[#C8A24A] bg-[#0B132B] text-sm font-bold text-[#F5D77F] hover:bg-[#162447]"
          >
            <PackageSearch className="size-4" />
            تتبع الطلب
          </Button>
          <Button
            type="button"
            variant="outline"
            data-testid="thank-you-continue-shopping-btn"
            onClick={onClose}
            className="h-10 w-full rounded-full border-[#C8A24A]/45 bg-transparent text-sm font-semibold text-[#0B132B] hover:bg-[#C8A24A]/15"
          >
            <ShoppingBag className="size-4 text-[#C8A24A]" />
            متابعة التسوق
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
