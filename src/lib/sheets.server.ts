import type { OrderReceipt } from "./catalog";
import type { OrderSource } from "./attribution";

const ALLOWED_SHEETS_HOSTS = new Set(["script.google.com", "script.googleusercontent.com"]);

export function validateSheetsWebhookUrl(
  rawUrl: string,
): { valid: true; url: string } | { valid: false; error: string } {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: true, url: "" };
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, error: "صيغة رابط Google Apps Script غير صالحة" };
  }
  if (parsed.protocol !== "https:") {
    return { valid: false, error: "يجب أن يستخدم رابط Google Sheets بروتوكول HTTPS الآمن" };
  }
  const host = parsed.hostname.toLowerCase();
  if (!ALLOWED_SHEETS_HOSTS.has(host)) {
    return {
      valid: false,
      error: "يُسمح فقط بروابط Google Apps Script الرسمية (script.google.com)",
    };
  }
  return { valid: true, url: parsed.toString() };
}

export type SheetsOrderPayload = {
  event: "order_created" | "test_connection";
  order_number: string;
  facture_number?: string | undefined;
  created_at: string;
  shop_name: string;
  phone: string;
  country: string;
  wilaya: string;
  source: OrderSource;
  items_summary: string;
  total_pieces: number;
  items_total: number;
  shipping_cost: number;
  grand_total: number;
  currency: string;
  status: string;
};

export async function postOrderToGoogleSheets(
  webhookUrl: string,
  payload: SheetsOrderPayload,
): Promise<{ ok: boolean; error?: string }> {
  const check = validateSheetsWebhookUrl(webhookUrl);
  if (!check.valid) {
    return { ok: false, error: check.error };
  }
  if (!check.url) {
    return { ok: false, error: "لم يُضبط رابط Google Sheets بعد" };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(check.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      redirect: "follow",
      signal: controller.signal,
    });
    if (!response.ok) {
      return { ok: false, error: `استجابة غير ناجحة (${response.status})` };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "تعذر الاتصال بـ Google Sheets",
    };
  } finally {
    clearTimeout(timeout);
  }
}

export function buildSheetsPayloadFromReceipt(
  receipt: OrderReceipt,
  source: OrderSource,
  factureNumber?: string,
): SheetsOrderPayload {
  return {
    event: "order_created",
    order_number: receipt.order_number,
    facture_number: factureNumber,
    created_at: receipt.created_at,
    shop_name: receipt.shop_name,
    phone: receipt.phone,
    country: receipt.country ?? "الجزائر",
    wilaya: receipt.wilaya,
    source,
    items_summary: receipt.items.map((item) => `${item.name} (x${item.quantity})`).join(" | "),
    total_pieces: receipt.total_pieces,
    items_total: receipt.total_amount,
    shipping_cost: receipt.shipping_cost ?? 0,
    grand_total: receipt.grand_total ?? receipt.total_amount + (receipt.shipping_cost ?? 0),
    currency: receipt.currency ?? "DZD",
    status: receipt.shipment_status ?? "new",
  };
}
