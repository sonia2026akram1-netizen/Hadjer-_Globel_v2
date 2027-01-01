import { z } from "zod";
import { resolveOrderShopId } from "./commerce-repository.server";
import {
  hasSupabaseAdminEnv,
  hasSupabasePublicEnv,
  isMissingSupabaseTableError,
} from "./mock-store.server";
import { normalizePhoneKey, stripPhoneNoise } from "./phone";
import { listTrackingRecords } from "./shipping-store.server";
import type {
  OrderReviewStatusResult,
  PublicReview,
  ShopReviewsMap,
  SubmitOrderReviewResult,
} from "./reviews-shared";

export const orderReviewLookupSchema = z.object({
  orderNumber: z.string().trim().min(3).max(60),
});

export const submitOrderReviewSchema = z.object({
  orderNumber: z.string().trim().min(3).max(60),
  phone: z.string().trim().max(32).optional(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().max(500).optional().default(""),
});

type ReviewRow = {
  id: string;
  order_id?: string;
  shop_id: string;
  rating: number;
  comment: string | null;
  customer_name: string | null;
  created_at: string;
};

type OrderLookupRow = {
  id: string;
  order_number: string;
  phone: string;
  shop_name: string | null;
  items: unknown;
};

type ReviewsQueryError = {
  code?: string | null;
  message?: string | null;
  details?: string | null;
} | null;

// Untyped minimal table interface because public.reviews is user-managed in Supabase
// and intentionally not added to generated Database types.
type ReviewsTableClient = {
  from: (table: string) => {
    select: (columns: string) => {
      eq: (
        column: string,
        value: string,
      ) => {
        maybeSingle: () => Promise<{ data: unknown; error: ReviewsQueryError }>;
      };
      ilike: (
        column: string,
        value: string,
      ) => {
        maybeSingle: () => Promise<{ data: unknown; error: ReviewsQueryError }>;
      };
      order: (
        column: string,
        opts: { ascending: boolean },
      ) => {
        limit: (count: number) => Promise<{ data: unknown; error: ReviewsQueryError }>;
      };
    };
    insert: (row: Record<string, unknown>) => {
      select: (columns: string) => {
        single: () => Promise<{ data: unknown; error: ReviewsQueryError }>;
      };
    };
  };
};

function hasReviewsEnv(): boolean {
  return hasSupabaseAdminEnv() || hasSupabasePublicEnv();
}

export function formatMaskedCustomerName(raw: string | null | undefined): string {
  if (typeof raw !== "string") return "زائر";
  const parts = raw
    .trim()
    .split(/\s+/)
    .filter((part) => part.length > 0);
  if (parts.length === 0) return "زائر";
  const firstName = parts[0]!;
  if (parts.length === 1) return firstName.slice(0, 40);
  const secondInitial = Array.from(parts[1]!)[0];
  return secondInitial ? `${firstName} ${secondInitial}.` : firstName;
}

function toPublicReview(row: ReviewRow): PublicReview {
  const safeRating = Math.min(5, Math.max(1, Math.round(Number(row.rating) || 0)));
  return {
    id: String(row.id),
    shop_id: String(row.shop_id),
    rating: safeRating,
    comment: typeof row.comment === "string" ? row.comment.trim() : "",
    customer_name:
      typeof row.customer_name === "string" && row.customer_name.trim().length > 0
        ? row.customer_name.trim()
        : "زائر",
    created_at: String(row.created_at),
  };
}

function digitsOnly(raw: string): string {
  return stripPhoneNoise(raw).replace(/\D/g, "");
}

function phonesMatch(storedPhone: string, inputPhone: string): boolean {
  const storedClean = stripPhoneNoise(storedPhone);
  const inputClean = stripPhoneNoise(inputPhone);
  if (!storedClean || !inputClean) return false;

  const countries = ["DZ", "TN", "FR", "TR"] as const;
  for (const country of countries) {
    if (normalizePhoneKey(storedClean, country) === normalizePhoneKey(inputClean, country)) {
      return true;
    }
  }

  const storedDigits = digitsOnly(storedClean);
  const inputDigits = digitsOnly(inputClean);
  if (storedDigits.length >= 8 && inputDigits.length >= 8) {
    if (storedDigits === inputDigits) return true;
    // Match last 8 or 9 digits when one includes a country prefix and the other omits it
    const suffixLen = Math.min(9, storedDigits.length, inputDigits.length);
    if (suffixLen >= 8 && storedDigits.slice(-suffixLen) === inputDigits.slice(-suffixLen)) {
      return true;
    }
  }
  return false;
}

function extractOrderItems(rawItems: unknown): Array<{ code: string }> {
  if (!Array.isArray(rawItems)) return [];
  const items: Array<{ code: string }> = [];
  for (const entry of rawItems) {
    if (entry && typeof entry === "object" && "code" in entry) {
      const code = (entry as { code?: unknown }).code;
      if (typeof code === "string" && code.trim()) {
        items.push({ code: code.trim() });
      }
    }
  }
  return items;
}

function resolveShopIdForOrder(order: OrderLookupRow): string {
  const trackingMatch = listTrackingRecords().find(
    (rec) => rec.order_number.toUpperCase() === order.order_number.toUpperCase(),
  );
  if (trackingMatch?.shop_id) {
    return trackingMatch.shop_id;
  }
  const items = extractOrderItems(order.items);
  return resolveOrderShopId({
    items: items.map((item) => ({
      product_id: "",
      code: item.code,
      name: "",
      quantity: 1,
      sale_mode: "retail",
      pieces_per_series: 1,
      unit_price: 0,
      total_pieces: 1,
      total_amount: 0,
    })),
  });
}

function isOrderDelivered(orderNumber: string): boolean {
  const normalized = orderNumber.trim().toUpperCase();
  const tracking = listTrackingRecords().find(
    (rec) =>
      rec.order_number.toUpperCase() === normalized ||
      rec.tracking_number.toUpperCase() === normalized,
  );
  return tracking?.shipment_status === "delivered";
}

function isUniqueViolation(error: ReviewsQueryError): boolean {
  if (!error) return false;
  const code = (error.code ?? "").trim();
  if (code === "23505") return true;
  const msg = `${error.message ?? ""} ${error.details ?? ""}`.toLowerCase();
  return msg.includes("duplicate key") || msg.includes("unique constraint");
}

function escapeIlikeLiteral(value: string): string {
  return value.replace(/[%_\\]/g, "\\$&");
}

async function getSupabaseClient(): Promise<ReviewsTableClient> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  return supabaseAdmin as unknown as ReviewsTableClient;
}

export async function getPublicShopReviewsMap(): Promise<ShopReviewsMap> {
  if (!hasReviewsEnv()) return {};
  try {
    const client = await getSupabaseClient();
    const { data, error } = await client
      .from("reviews")
      .select("id, shop_id, rating, comment, customer_name, created_at")
      .order("created_at", { ascending: false })
      .limit(1000);

    if (error) {
      if (isMissingSupabaseTableError(error)) return {};
      console.warn("Reviews read failed:", error.message);
      return {};
    }

    const rows = Array.isArray(data) ? (data as ReviewRow[]) : [];
    const grouped = new Map<string, { sum: number; count: number; recent: PublicReview[] }>();

    for (const row of rows) {
      if (!row?.shop_id) continue;
      const review = toPublicReview(row);
      const bucket = grouped.get(review.shop_id) ?? { sum: 0, count: 0, recent: [] };
      bucket.sum += review.rating;
      bucket.count += 1;
      if (bucket.recent.length < 3) {
        bucket.recent.push(review);
      }
      grouped.set(review.shop_id, bucket);
    }

    const result: ShopReviewsMap = {};
    for (const [shopId, bucket] of grouped.entries()) {
      result[shopId] = {
        shopId,
        count: bucket.count,
        average: Number((bucket.sum / bucket.count).toFixed(1)),
        recent: bucket.recent,
      };
    }
    return result;
  } catch (err) {
    console.warn("Reviews summary skipped:", err instanceof Error ? err.message : String(err));
    return {};
  }
}

export async function getOrderReviewStatusByNumber(
  orderNumber: string,
): Promise<OrderReviewStatusResult> {
  if (!hasReviewsEnv()) return { available: false, review: null };
  const trimmed = orderNumber.trim();
  if (trimmed.length < 3) return { available: false, review: null };

  try {
    const client = await getSupabaseClient();
    const { data: orderData, error: orderError } = await client
      .from("orders")
      .select("id")
      .ilike("order_number", escapeIlikeLiteral(trimmed))
      .maybeSingle();

    if (orderError) {
      if (isMissingSupabaseTableError(orderError)) return { available: false, review: null };
      console.warn("Order lookup for review failed:", orderError.message);
      return { available: false, review: null };
    }

    const orderRow = orderData as { id?: string } | null;
    if (!orderRow?.id) {
      // Check table availability safely? If order isn't in Supabase yet, hide review UI gently.
      return { available: false, review: null };
    }

    const { data: reviewData, error: reviewError } = await client
      .from("reviews")
      .select("id, shop_id, rating, comment, customer_name, created_at")
      .eq("order_id", orderRow.id)
      .maybeSingle();

    if (reviewError) {
      if (isMissingSupabaseTableError(reviewError)) return { available: false, review: null };
      console.warn("Order review lookup failed:", reviewError.message);
      return { available: false, review: null };
    }

    return {
      available: true,
      review: reviewData ? toPublicReview(reviewData as ReviewRow) : null,
    };
  } catch (err) {
    console.warn("Order review status skipped:", err instanceof Error ? err.message : String(err));
    return { available: false, review: null };
  }
}

export async function submitVerifiedOrderReview(
  rawInput: z.infer<typeof submitOrderReviewSchema>,
): Promise<SubmitOrderReviewResult> {
  if (!hasReviewsEnv()) {
    return {
      ok: false,
      code: "unavailable",
      message: "خدمة التقييم غير متاحة حالياً.",
    };
  }

  const parsed = submitOrderReviewSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      code: "invalid",
      message: "يرجى التحقق من رقم الهاتف وعدد النجوم (1 إلى 5).",
    };
  }

  const { orderNumber, phone, rating, comment } = parsed.data;

  try {
    const client = await getSupabaseClient();
    const { data: orderData, error: orderError } = await client
      .from("orders")
      .select("id, order_number, phone, shop_name, items")
      .ilike("order_number", escapeIlikeLiteral(orderNumber))
      .maybeSingle();

    if (orderError) {
      if (isMissingSupabaseTableError(orderError)) {
        return { ok: false, code: "unavailable", message: "خدمة التقييم غير متاحة حالياً." };
      }
      return { ok: false, code: "not_found", message: "تعذّر التحقق من الطلب حالياً." };
    }

    const order = orderData as OrderLookupRow | null;
    if (!order?.id) {
      return {
        ok: false,
        code: "not_found",
        message: "لم يتم العثور على هذا الطلب.",
      };
    }

    // Verify phone against order when provided.
    if (phone && phone.trim().length > 0 && !phonesMatch(order.phone, phone)) {
      return {
        ok: false,
        code: "phone_mismatch",
        message: "رقم الهاتف غير مطابق لبيانات هذا الطلب.",
      };
    }

    // Only delivered orders may be reviewed.
    if (!isOrderDelivered(order.order_number)) {
      return {
        ok: false,
        code: "not_delivered",
        message: "يمكن تقييم الطلب فقط بعد تسليمه.",
      };
    }

    // Check for existing review (enforces single review per order before insert).
    const { data: existingData, error: existingError } = await client
      .from("reviews")
      .select("id, shop_id, rating, comment, customer_name, created_at")
      .eq("order_id", order.id)
      .maybeSingle();

    if (existingError) {
      if (isMissingSupabaseTableError(existingError)) {
        return { ok: false, code: "unavailable", message: "خدمة التقييم غير متاحة حالياً." };
      }
      return { ok: false, code: "unavailable", message: "تعذّر حفظ التقييم حالياً." };
    }

    if (existingData) {
      return {
        ok: false,
        code: "already_reviewed",
        message: "تم تقييم هذا الطلب مسبقاً.",
        existingReview: toPublicReview(existingData as ReviewRow),
      };
    }

    const shopId = resolveShopIdForOrder(order);
    const customerName = formatMaskedCustomerName(order.shop_name);

    const { data: insertedData, error: insertError } = await client
      .from("reviews")
      .insert({
        order_id: order.id,
        shop_id: shopId,
        rating,
        comment: comment.trim() || null,
        customer_name: customerName,
      })
      .select("id, shop_id, rating, comment, customer_name, created_at")
      .single();

    if (insertError) {
      if (isMissingSupabaseTableError(insertError)) {
        return { ok: false, code: "unavailable", message: "خدمة التقييم غير متاحة حالياً." };
      }
      if (isUniqueViolation(insertError)) {
        const { data: dupRow } = await client
          .from("reviews")
          .select("id, shop_id, rating, comment, customer_name, created_at")
          .eq("order_id", order.id)
          .maybeSingle();
        return {
          ok: false,
          code: "already_reviewed",
          message: "تم تقييم هذا الطلب مسبقاً.",
          ...(dupRow ? { existingReview: toPublicReview(dupRow as ReviewRow) } : {}),
        };
      }
      console.warn("Review insert failed:", insertError.message);
      return { ok: false, code: "unavailable", message: "تعذّر حفظ التقييم، حاول مرة أخرى." };
    }

    return {
      ok: true,
      review: toPublicReview(insertedData as ReviewRow),
    };
  } catch (err) {
    console.warn("Review submit error:", err instanceof Error ? err.message : String(err));
    return {
      ok: false,
      code: "unavailable",
      message: "تعذّر حفظ التقييم حالياً.",
    };
  }
}
