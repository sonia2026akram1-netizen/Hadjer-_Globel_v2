import { formatPrice, type OrderReceipt } from "./catalog";
import type { MarketCurrency } from "./locations";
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

export function buildTelegramOrderMessage(receipt: OrderReceipt): string {
  const currency = receipt.currency ?? "DZD";
  const shippingCost = receipt.shipping_cost ?? 0;
  const grandTotal = receipt.grand_total ?? receipt.total_amount + shippingCost;
  const country = receipt.country ?? "الجزائر";
  const isManualPayment = receipt.payment_mode === "manual_admin_confirmation";

  const lines = [
    "🛍️ طلب جديد — هاجر مول العالمي",
    ...(receipt.duplicate_warning
      ? [
          `⚠️ تنبيه: طلب مكرر بنفس رقم الهاتف خلال 24 ساعة${receipt.previous_order_number ? ` (السابق: ${receipt.previous_order_number})` : ""}`,
        ]
      : []),
    `رقم الطلب: ${receipt.order_number}`,
    ...(receipt.tracking_number ? [`رقم التتبع: ${receipt.tracking_number}`] : []),
    ...(receipt.shipment_status_label ? [`حالة الشحنة: ${receipt.shipment_status_label}`] : []),
    "━━━━━━━━━━━━━━",
    `الزبون / المحل: ${receipt.shop_name}`,
    `الهاتف: ${receipt.phone}`,
    `الدولة: ${country}`,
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
    "المنتجات:",
    ...receipt.items.map((item, index) => {
      const modeLabel = item.sale_mode === "retail" ? "بالحبة" : "بالسيري";
      return `${index + 1}. ${item.name} (${item.code}) — ${item.quantity} ${modeLabel} (${item.total_pieces} قطعة) × ${money(item.unit_price, currency)} = ${money(item.total_amount, currency)}`;
    }),
    "━━━━━━━━━━━━━━",
    `مجموع المنتجات: ${money(receipt.total_amount, currency)}`,
    `سعر التوصيل: ${money(shippingCost, currency)}${receipt.shipping_duration ? ` (${receipt.shipping_duration})` : ""}`,
    `المجموع الكلي: ${money(grandTotal, currency)}`,
    `العملة: ${currency}`,
  ];

  if (isManualPayment) {
    lines.push("", `💳 ${INTERNATIONAL_PAYMENT_NOTICE}`);
  }
  if (receipt.has_customs_notice) {
    lines.push("", `⚠️ ${CUSTOMS_NOTICE_TEXT}`);
  } else if (receipt.customs_included && isManualPayment) {
    lines.push("", `✓ ${CUSTOMS_INCLUDED_TEXT}`);
  }

  return lines.join("\n");
}

export async function sendTelegramOrderNotification(receipt: OrderReceipt): Promise<void> {
  const token = process.env["TELEGRAM_BOT_TOKEN"];
  const chatId = process.env["TELEGRAM_CHAT_ID"];

  if (!token || !chatId) {
    console.warn(
      "[Telegram] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not configured — skipping Telegram notification for order",
      receipt.order_number,
    );
    return;
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: buildTelegramOrderMessage(receipt),
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error("[Telegram] Notification failed", response.status, body.slice(0, 300));
    }
  } catch (error) {
    console.error(
      "[Telegram] Notification request error",
      error instanceof Error ? error.message : String(error),
    );
  }
}

export type PendingShopTelegramPayload = {
  shopName: string;
  ownerName: string;
  phone: string;
  pavilionLabel: string;
  specialty: string;
  planLabel: string;
};

export function buildTelegramPendingShopMessage(payload: PendingShopTelegramPayload): string {
  return [
    "🏪 طلب فتح محل جديد — بانتظار موافقة الإدارة",
    "━━━━━━━━━━━━━━",
    `الاسم: ${payload.ownerName}`,
    `اسم المحل: ${payload.shopName}`,
    `الهاتف: ${payload.phone}`,
    `الجناح / الدولة: ${payload.pavilionLabel}`,
    `التخصص: ${payload.specialty}`,
    `الباقة المختارة: ${payload.planLabel}`,
    "━━━━━━━━━━━━━━",
    "⚠️ الحالة: بانتظار التفعيل من لوحة صاحب المول (/admin).",
  ].join("\n");
}

export async function sendTelegramPendingShopNotification(
  payload: PendingShopTelegramPayload,
): Promise<void> {
  const token = process.env["TELEGRAM_BOT_TOKEN"];
  const chatId = process.env["TELEGRAM_CHAT_ID"];

  if (!token || !chatId) {
    return;
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: buildTelegramPendingShopMessage(payload),
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error(
        "[Telegram] Pending shop notification failed",
        response.status,
        body.slice(0, 300),
      );
    }
  } catch (error) {
    console.error(
      "[Telegram] Pending shop notification request error",
      error instanceof Error ? error.message : String(error),
    );
  }
}
