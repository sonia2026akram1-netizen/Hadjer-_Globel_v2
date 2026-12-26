import { z } from "zod";
import type { OrderReceipt } from "./catalog";
import {
  DEFAULT_ROUTE_TABLE,
  SHIPMENT_STATUSES,
  SHIPMENT_STATUS_LABELS,
  type ProductShippingMeta,
  type ShipmentStatus,
  type ShippingRouteConfig,
} from "./shipping";

export type TrackingRecord = {
  order_number: string;
  tracking_number: string;
  shop_name: string;
  phone: string;
  country: string;
  wilaya: string;
  carrier: string;
  shipping_duration: string;
  total_weight_kg: number;
  shipping_cost: number;
  grand_total: number;
  currency: string;
  customs_included: boolean;
  payment_mode: "cod_domestic" | "manual_admin_confirmation";
  payment_method_note: string;
  shipment_status: ShipmentStatus;
  duplicate_warning?: boolean | undefined;
  previous_order_number?: string | undefined;
  stock_deducted?: boolean | undefined;
  commune?: string | undefined;
  city?: string | undefined;
  district?: string | undefined;
  postal_code?: string | undefined;
  source?: "facebook" | "tiktok" | "direct" | undefined;
  facture_number?: string | undefined;
  sheets_sync_status?: "idle" | "synced" | "failed" | undefined;
  is_direct_pos?: boolean | undefined;
  items?:
    | Array<{
        code: string;
        name: string;
        quantity: number;
        unit_price: number;
        total_amount: number;
      }>
    | undefined;
  shop_id?: string | undefined;
  created_at: string;
  updated_at: string;
};

export const updateTrackingInputSchema = z.object({
  order_number: z.string().trim().min(3).max(40),
  tracking_number: z.string().trim().min(3).max(60),
  carrier: z.string().trim().min(2).max(80),
  shipment_status: z.enum(SHIPMENT_STATUSES),
  payment_method_note: z.string().trim().max(160).default(""),
});

// In-memory runtime store initialized from DEFAULT_ROUTE_TABLE.
const routeConfigs: ShippingRouteConfig[] = DEFAULT_ROUTE_TABLE.map((route) => ({ ...route }));
const productMetaOverrides = new Map<string, ProductShippingMeta>();
const trackingRecords: TrackingRecord[] = [];

export function getShippingConfigSnapshot(): {
  routes: ShippingRouteConfig[];
  productMeta: Record<string, ProductShippingMeta>;
} {
  return {
    routes: routeConfigs.map((route) => ({ ...route })),
    productMeta: Object.fromEntries(productMetaOverrides.entries()),
  };
}

export function upsertShippingRoute(route: ShippingRouteConfig): ShippingRouteConfig {
  const index = routeConfigs.findIndex((item) => item.id === route.id);
  const next = { ...route };
  if (index >= 0) {
    routeConfigs[index] = next;
  } else {
    routeConfigs.push(next);
  }
  return next;
}

export function upsertProductShippingMeta(meta: ProductShippingMeta): ProductShippingMeta {
  const normalized: ProductShippingMeta = {
    ...meta,
    code: meta.code.toUpperCase(),
  };
  productMetaOverrides.set(normalized.code, normalized);
  return normalized;
}

export function recordOrderTracking(receipt: OrderReceipt, shopId?: string): TrackingRecord {
  const now = new Date().toISOString();
  const existingIndex = trackingRecords.findIndex((r) => r.order_number === receipt.order_number);
  const record: TrackingRecord = {
    ...(shopId ? { shop_id: shopId } : {}),
    order_number: receipt.order_number,
    tracking_number: receipt.tracking_number ?? `HJM-${receipt.order_number.replace(/^HH-/, "")}`,
    shop_name: receipt.shop_name,
    phone: receipt.phone,
    country: receipt.country ?? "الجزائر",
    wilaya: receipt.wilaya,
    carrier: receipt.carrier ?? "شركة شحن معتمدة",
    shipping_duration: receipt.shipping_duration ?? "—",
    total_weight_kg: receipt.total_weight_kg ?? 0,
    shipping_cost: receipt.shipping_cost ?? 0,
    grand_total: receipt.grand_total ?? receipt.total_amount + (receipt.shipping_cost ?? 0),
    currency: receipt.currency ?? "DZD",
    customs_included: receipt.customs_included ?? false,
    payment_mode: receipt.payment_mode ?? "cod_domestic",
    payment_method_note: receipt.payment_method_note ?? "",
    shipment_status: receipt.shipment_status ?? "preparing",
    ...(receipt.duplicate_warning ? { duplicate_warning: true } : {}),
    ...(receipt.previous_order_number
      ? { previous_order_number: receipt.previous_order_number }
      : {}),
    ...(receipt.commune ? { commune: receipt.commune } : {}),
    ...(receipt.city ? { city: receipt.city } : {}),
    ...(receipt.district ? { district: receipt.district } : {}),
    ...(receipt.postal_code ? { postal_code: receipt.postal_code } : {}),
    ...(receipt.source ? { source: receipt.source } : {}),
    ...(receipt.facture_number ? { facture_number: receipt.facture_number } : {}),
    ...(receipt.order_number.toUpperCase().startsWith("POS-") ? { is_direct_pos: true } : {}),
    items: receipt.items.map((item) => ({
      code: item.code,
      name: item.name,
      quantity: item.quantity,
      unit_price: item.unit_price,
      total_amount: item.total_amount,
    })),
    stock_deducted: false,
    created_at: receipt.created_at,
    updated_at: now,
  };
  if (existingIndex >= 0) {
    trackingRecords[existingIndex] = record;
  } else {
    trackingRecords.unshift(record);
  }
  return record;
}

export function listTrackingRecords(shopId?: string): TrackingRecord[] {
  return trackingRecords
    .filter((item) => !shopId || item.shop_id === shopId)
    .map((item) => ({ ...item }));
}

export function updateTrackingRecord(
  input: z.infer<typeof updateTrackingInputSchema>,
): TrackingRecord {
  const index = trackingRecords.findIndex(
    (item) => item.order_number.toUpperCase() === input.order_number.toUpperCase(),
  );
  if (index < 0) {
    throw new Error("لم يتم العثور على الطلب");
  }
  const current = trackingRecords[index]!;
  const updated: TrackingRecord = {
    ...current,
    tracking_number: input.tracking_number,
    carrier: input.carrier,
    shipment_status: input.shipment_status,
    payment_method_note: input.payment_method_note,
    updated_at: new Date().toISOString(),
  };
  trackingRecords[index] = updated;
  return updated;
}

export function setTrackingStockDeducted(orderNumber: string, deducted: boolean): void {
  const index = trackingRecords.findIndex(
    (item) => item.order_number.toUpperCase() === orderNumber.toUpperCase(),
  );
  if (index >= 0) {
    trackingRecords[index] = {
      ...trackingRecords[index]!,
      stock_deducted: deducted,
      updated_at: new Date().toISOString(),
    };
  }
}

export function findPublicTrackingByCode(rawCode: string) {
  const code = rawCode.trim().toUpperCase();
  if (!code) return null;
  const record = trackingRecords.find(
    (item) =>
      item.order_number.toUpperCase() === code || item.tracking_number.toUpperCase() === code,
  );
  if (!record) return null;
  return {
    order_number: record.order_number,
    tracking_number: record.tracking_number,
    country: record.country,
    carrier: record.carrier,
    shipping_duration: record.shipping_duration,
    total_weight_kg: record.total_weight_kg,
    customs_included: record.customs_included,
    payment_mode: record.payment_mode,
    payment_method_note: record.payment_method_note,
    shipment_status: record.shipment_status,
    shipment_status_label: SHIPMENT_STATUS_LABELS[record.shipment_status],
    updated_at: record.updated_at,
  };
}
