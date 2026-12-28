import { formatPrice, type OrderReceipt } from "./catalog";
import { ADMIN_WHATSAPP_NUMBER } from "./commerce-shared";
import type { MarketCurrency } from "./locations";
import { getPavilionInfo, type MallShop, type RentalPlan } from "./mall";
import { formatMarketPrice } from "./pricing";
import {
  CUSTOMS_INCLUDED_TEXT,
  CUSTOMS_NOTICE_TEXT,
  INTERNATIONAL_PAYMENT_NOTICE,
} from "./shipping";

function money(amount: number, currency: string) {
  if (currency === "TRY" || currency === "USD" || currency === "EUR" || currency === "TND") {
    return formatMarketPrice(amount, currency as MarketCurrency);
  }
  return formatPrice(amount);
}

export function buildOrderMessage(receipt: OrderReceipt) {
  const currency = receipt.currency ?? "DZD";
  const shippingCost = receipt.shipping_cost ?? 0;
  const grandTotal = receipt.grand_total ?? receipt.total_amount + shippingCost;
  const isManualPayment = receipt.payment_mode === "manual_admin_confirmation";
  const lines = [
    "✦ طلبية جديدة — هاجر مول العالمي",
    `رقم الطلب: ${receipt.order_number}`,
    ...(receipt.tracking_number ? [`رقم التتبع: ${receipt.tracking_number}`] : []),
    ...(receipt.shipment_status_label ? [`حالة الشحنة: ${receipt.shipment_status_label}`] : []),
    "━━━━━━━━━━━━━━",
    `اسم المحل: ${receipt.shop_name}`,
    `الهاتف: ${receipt.phone}`,
    ...(receipt.country ? [`الدولة: ${receipt.country}`] : []),
    `الولاية / المدينة: ${receipt.wilaya}`,
    ...(receipt.commune ? [`البلدية: ${receipt.commune}`] : []),
    ...(receipt.district ? [`الحي: ${receipt.district}`] : []),
    ...(receipt.postal_code ? [`الرمز البريدي: ${receipt.postal_code}`] : []),
    `طريقة الدفع: ${isManualPayment ? "تأكيد يدوي من المدير" : "الدفع عند الاستلام"}`,
    ...(receipt.delivery_method_label ? [`نوع التوصيل: ${receipt.delivery_method_label}`] : []),
    ...(receipt.carrier ? [`شركة الشحن: ${receipt.carrier}`] : []),
    ...(receipt.total_weight_kg !== undefined && receipt.total_weight_kg > 0
      ? [`الوزن التقديري: ${receipt.total_weight_kg} كغ`]
      : []),
    "━━━━━━━━━━━━━━",
    "تفاصيل الموديلات:",
    ...receipt.items.flatMap((item, index) => [
      "",
      `${index + 1}. ${item.name} (${item.code})`,
      item.sale_mode === "retail"
        ? `بالحبة: ${item.quantity} قطعة`
        : `عدد السيريات: ${item.quantity} × ${item.pieces_per_series} قطع = ${item.total_pieces} قطعة`,
      `سعر القطعة: ${money(item.unit_price, currency)}`,
      `المجموع: ${money(item.total_amount, currency)}`,
    ]),
    "",
    "━━━━━━━━━━━━━━",
    `إجمالي السيريات: ${receipt.total_series}`,
    `إجمالي القطع: ${receipt.total_pieces}`,
    `مجموع المنتجات: ${money(receipt.total_amount, currency)}`,
    ...(receipt.shipping_cost !== undefined
      ? [
          `سعر التوصيل: ${money(shippingCost, currency)}${receipt.shipping_duration ? ` (${receipt.shipping_duration})` : ""}`,
        ]
      : []),
    `المجموع الكلي: ${money(grandTotal, currency)}`,
    `العملة: ${currency}`,
    ...(isManualPayment ? ["", `💳 ${INTERNATIONAL_PAYMENT_NOTICE}`] : []),
    ...(receipt.has_customs_notice
      ? ["", `⚠️ ${CUSTOMS_NOTICE_TEXT}`]
      : receipt.customs_included && isManualPayment
        ? ["", `✓ ${CUSTOMS_INCLUDED_TEXT}`]
        : []),
    "",
    isManualPayment
      ? "يرجى تأكيد الطلبية وتحديد طريقة الدفع وموعد الشحن. شكراً."
      : "يرجى تأكيد الطلبية وموعد التوصيل. شكراً.",
  ];
  return lines.join("\n");
}

function resolveWhatsAppDigits(fallback = ""): string {
  const raw = import.meta.env["VITE_WHATSAPP_NUMBER"] as string | undefined;
  const digits = (raw ?? "").replace(/\D/g, "");
  return digits.length >= 6 ? digits : fallback;
}

export function getWhatsAppUrl(receipt: OrderReceipt) {
  const number = resolveWhatsAppDigits();
  const target = number ? `https://wa.me/${number}` : "https://wa.me/";
  return `${target}?text=${encodeURIComponent(buildOrderMessage(receipt))}`;
}

export const ADMIN_RENT_WHATSAPP_NUMBER = ADMIN_WHATSAPP_NUMBER;

export function buildRentShopMessage(
  shop: {
    name: string;
    owner: string;
    phone: string;
    pavilion: MallShop["pavilion"];
    city?: string;
    specialty?: string;
  },
  plan: RentalPlan,
) {
  const pavilion = getPavilionInfo(shop.pavilion);
  const planPriceLabel = plan.price === 0 ? "مجانية (0 دج)" : formatPrice(plan.price);
  return [
    "✦ طلب فتح وتأجير محل — هاجر مول العالمي",
    "━━━━━━━━━━━━━━",
    `الاسم: ${shop.owner}`,
    `اسم المحل: ${shop.name}`,
    `الجناح / الدولة: ${pavilion.flag} ${pavilion.label}${shop.city ? ` (${shop.city})` : ""}`,
    `التخصص: ${shop.specialty || "عام"}`,
    `رقم الهاتف: ${shop.phone}`,
    `الباقة المختارة: ${plan.name} (${planPriceLabel} - ${plan.period})`,
    "━━━━━━━━━━━━━━",
    "⚠️ تنبيه: يوجد طلب محل جديد بانتظار موافقة الإدارة وتفعيله من لوحة التحكم.",
  ].join("\n");
}

export function getRentShopWhatsAppUrl(
  shop: Pick<MallShop, "name" | "owner" | "phone" | "pavilion"> & {
    city?: string;
    specialty?: string;
  },
  plan: RentalPlan,
) {
  const message = buildRentShopMessage(shop, plan);
  return `https://wa.me/${ADMIN_RENT_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
