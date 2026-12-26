import { formatPrice, type OrderReceipt } from "./catalog";
import type { MarketCurrency } from "./locations";
import { formatMarketPrice } from "./pricing";
import {
  CUSTOMS_INCLUDED_TEXT,
  CUSTOMS_NOTICE_TEXT,
  INTERNATIONAL_PAYMENT_NOTICE,
} from "./shipping";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function money(amount: number, currency: string): string {
  if (currency === "TRY" || currency === "USD" || currency === "EUR" || currency === "TND") {
    return formatMarketPrice(amount, currency as MarketCurrency);
  }
  return formatPrice(amount);
}

export function buildOrderEmailHtml(receipt: OrderReceipt): {
  subject: string;
  html: string;
  text: string;
} {
  const currency = receipt.currency ?? "DZD";
  const shippingCost = receipt.shipping_cost ?? 0;
  const grandTotal = receipt.grand_total ?? receipt.total_amount + shippingCost;
  const country = receipt.country ?? "الجزائر";
  const isManualPayment = receipt.payment_mode === "manual_admin_confirmation";
  const duplicatePrefix = receipt.duplicate_warning ? "⚠️ [مكرر خلال 24 ساعة] " : "";
  const subject = `${duplicatePrefix}طلب جديد #${receipt.order_number} — ${receipt.shop_name}`;

  const itemRows = receipt.items
    .map((item, idx) => {
      const modeLabel = item.sale_mode === "retail" ? "بالحبة" : "بالسيري";
      return `<tr>
        <td style="padding:8px;border-bottom:1px solid #e5e0d5;">${idx + 1}</td>
        <td style="padding:8px;border-bottom:1px solid #e5e0d5;">${escapeHtml(item.name)} (${escapeHtml(item.code)})</td>
        <td style="padding:8px;border-bottom:1px solid #e5e0d5;">${item.quantity} ${modeLabel} (${item.total_pieces} قطعة)</td>
        <td style="padding:8px;border-bottom:1px solid #e5e0d5;">${escapeHtml(money(item.total_amount, currency))}</td>
      </tr>`;
    })
    .join("");

  const noticeBlocks: string[] = [];
  if (receipt.duplicate_warning) {
    noticeBlocks.push(
      `<div style="margin-top:12px;padding:10px;border-radius:8px;background:#fef2f2;border:1px solid #fca5a5;color:#991b1b;"><strong>تنبيه:</strong> يوجد طلب سابق بنفس رقم الهاتف خلال آخر 24 ساعة.</div>`,
    );
  }
  if (isManualPayment) {
    noticeBlocks.push(
      `<div style="margin-top:12px;padding:10px;border-radius:8px;background:#1c1917;color:#f5ebd6;">${escapeHtml(INTERNATIONAL_PAYMENT_NOTICE)}</div>`,
    );
  }
  if (receipt.has_customs_notice) {
    noticeBlocks.push(
      `<div style="margin-top:12px;padding:10px;border-radius:8px;background:#fefce8;border:1px solid #d4af37;">${escapeHtml(CUSTOMS_NOTICE_TEXT)}</div>`,
    );
  } else if (receipt.customs_included && isManualPayment) {
    noticeBlocks.push(
      `<div style="margin-top:12px;padding:10px;border-radius:8px;background:#f0fdf4;border:1px solid #86efac;">${escapeHtml(CUSTOMS_INCLUDED_TEXT)}</div>`,
    );
  }

  const html = `<!doctype html>
<html lang="ar" dir="rtl">
  <body style="font-family:Tahoma,Arial,sans-serif;background:#faf8f4;color:#1f1c18;padding:20px;direction:rtl;text-align:right;">
    <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #d6c39c;border-radius:16px;padding:24px;">
      <h2 style="margin:0 0 8px;color:#1f1c18;">طلب جديد — هاجر مول العالمي</h2>
      <p style="margin:0 0 16px;color:#6b6357;font-size:13px;">رقم الطلب: <strong>${escapeHtml(receipt.order_number)}</strong>${receipt.tracking_number ? ` • رقم التتبع: <strong>${escapeHtml(receipt.tracking_number)}</strong>` : ""}</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:16px;">
        <tr><td style="padding:4px 0;color:#6b6357;">الزبون / المحل:</td><td style="padding:4px 0;font-weight:bold;">${escapeHtml(receipt.shop_name)}</td></tr>
        <tr><td style="padding:4px 0;color:#6b6357;">رقم الهاتف:</td><td style="padding:4px 0;direction:ltr;text-align:right;">${escapeHtml(receipt.phone)}</td></tr>
        <tr><td style="padding:4px 0;color:#6b6357;">الدولة والعنوان:</td><td style="padding:4px 0;">${escapeHtml(country)} — ${escapeHtml(receipt.wilaya)}${receipt.commune ? ` (${escapeHtml(receipt.commune)})` : ""}</td></tr>
        <tr><td style="padding:4px 0;color:#6b6357;">طريقة الدفع:</td><td style="padding:4px 0;">${isManualPayment ? "تأكيد يدوي من المدير" : "الدفع عند الاستلام"}</td></tr>
        ${receipt.carrier ? `<tr><td style="padding:4px 0;color:#6b6357;">شركة الشحن:</td><td style="padding:4px 0;">${escapeHtml(receipt.carrier)}</td></tr>` : ""}
      </table>
      <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:right;">
        <thead>
          <tr style="background:#f5efe2;">
            <th style="padding:8px;">#</th>
            <th style="padding:8px;">المنتج</th>
            <th style="padding:8px;">الكمية</th>
            <th style="padding:8px;">المبلغ</th>
          </tr>
        </thead>
        <tbody>${itemRows}</tbody>
      </table>
      <div style="margin-top:16px;padding-top:12px;border-top:1px solid #e5e0d5;font-size:14px;">
        <p style="margin:4px 0;">مجموع المنتجات: <strong>${escapeHtml(money(receipt.total_amount, currency))}</strong></p>
        <p style="margin:4px 0;">سعر التوصيل: <strong>${escapeHtml(money(shippingCost, currency))}</strong>${receipt.shipping_duration ? ` (${escapeHtml(receipt.shipping_duration)})` : ""}</p>
        <p style="margin:8px 0 0;font-size:16px;">المجموع الكلي: <strong>${escapeHtml(money(grandTotal, currency))}</strong> (${escapeHtml(currency)})</p>
      </div>
      ${noticeBlocks.join("")}
    </div>
  </body>
</html>`;

  const text = [
    `${duplicatePrefix}طلب جديد — هاجر مول العالمي`,
    `رقم الطلب: ${receipt.order_number}`,
    `الزبون / المحل: ${receipt.shop_name}`,
    `الهاتف: ${receipt.phone}`,
    `الدولة: ${country} — ${receipt.wilaya}`,
    `مجموع المنتجات: ${money(receipt.total_amount, currency)}`,
    `سعر التوصيل: ${money(shippingCost, currency)}`,
    `المجموع الكلي: ${money(grandTotal, currency)} (${currency})`,
  ].join("\n");

  return { subject, html, text };
}

export async function sendOrderEmailNotification(receipt: OrderReceipt): Promise<void> {
  const apiKey = process.env["RESEND_API_KEY"];
  const toEmail = process.env["ORDER_NOTIFY_EMAIL"];
  const fromEmail = process.env["ORDER_FROM_EMAIL"] || "orders@hadjermall.com";

  if (!apiKey || !toEmail) {
    console.warn(
      "[Email] RESEND_API_KEY or ORDER_NOTIFY_EMAIL is not configured — skipping email notification for order",
      receipt.order_number,
    );
    return;
  }

  const { subject, html, text } = buildOrderEmailHtml(receipt);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject,
        html,
        text,
      }),
      signal: AbortSignal.timeout(6000),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.error("[Email] Notification failed", response.status, body.slice(0, 300));
    }
  } catch (error) {
    console.error(
      "[Email] Notification request error",
      error instanceof Error ? error.message : String(error),
    );
  }
}
