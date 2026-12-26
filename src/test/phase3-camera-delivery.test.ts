import { describe, expect, it } from "vitest";
import type { OrderReceipt, Product } from "@/lib/catalog";
import { formatBytesCompact } from "@/lib/image-compress";
import { ALGERIAN_DELIVERY_OPTIONS } from "@/lib/mall";
import {
  applyStockTransitionForOrder,
  getOrInitInventory,
  recordOrderInSalesLedger,
  saveInventoryRecord,
} from "@/lib/operations-store.server";
import { SHIPMENT_STATUSES, SHIPMENT_STATUS_LABELS } from "@/lib/shipping";

function makeProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: "00000000-0000-4000-8000-000000000888",
    code: "HH-93",
    name: "منتج المرحلة الثالثة",
    category: "clothing",
    subcategory: "women",
    fabric: "ساتان",
    colors: ["أسود"],
    color_values: ["#000000"],
    series_sizes: "S / M / L",
    pieces_per_series: 6,
    unit_price: 2200,
    retail_price: 2800,
    wholesale_price: 13200,
    sale_mode: "both",
    status: "available",
    tags: [],
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400"],
    is_active: true,
    sort_order: 1,
    created_at: "2026-12-25T00:00:00.000Z",
    updated_at: "2026-12-25T00:00:00.000Z",
    ...overrides,
  };
}

describe("Phase 3 camera & shared delivery", () => {
  it("exposes unified economy (traveler) and standard (carrier) delivery options", () => {
    expect(ALGERIAN_DELIVERY_OPTIONS.shared.label).toBe("اقتصادي (مسافرين / تشاركي)");
    expect(ALGERIAN_DELIVERY_OPTIONS.shared.shortLabel).toBe("اقتصادي (مسافرين)");
    expect(ALGERIAN_DELIVERY_OPTIONS.standard.label).toBe("قياسي (شركة شحن)");
    expect(ALGERIAN_DELIVERY_OPTIONS.standard.shortLabel).toBe("قياسي (شركة شحن)");
  });

  it("includes awaiting_traveler status with Arabic label", () => {
    expect(SHIPMENT_STATUSES).toContain("awaiting_traveler");
    expect(SHIPMENT_STATUS_LABELS.awaiting_traveler).toBe("بانتظار مسافر/سائق");
  });

  it("keeps stock deducted idempotently when publishing to shared transport and restores on cancel", () => {
    const product = makeProduct();
    saveInventoryRecord({ code: "HH-93", stockQty: 8, purchaseCostDzd: 1400 }, [product]);

    const receipt: OrderReceipt = {
      order_number: "HH-TRV1",
      shop_name: "بوتيك الأناقة",
      phone: "0551234567",
      country: "الجزائر",
      wilaya: "16 — الجزائر",
      order_mode: "retail",
      created_at: new Date().toISOString(),
      items: [
        {
          product_id: product.id,
          code: product.code,
          name: product.name,
          quantity: 3,
          sale_mode: "retail",
          pieces_per_series: 1,
          unit_price: 2800,
          total_pieces: 3,
          total_amount: 8400,
        },
      ],
      total_series: 0,
      total_pieces: 3,
      total_amount: 8400,
      currency: "DZD",
      shipment_status: "confirmed",
    };

    recordOrderInSalesLedger(receipt, new Map([[product.code, product]]));

    const confirmed = applyStockTransitionForOrder("HH-TRV1", "confirmed", [product]);
    expect(confirmed.stockDeducted).toBe(true);
    expect(getOrInitInventory(product).stockQty).toBe(5);

    // Transitioning to awaiting_traveler preserves stock deduction without double-deducting.
    const awaiting = applyStockTransitionForOrder("HH-TRV1", "awaiting_traveler", [product]);
    expect(awaiting.stockDeducted).toBe(true);
    expect(getOrInitInventory(product).stockQty).toBe(5);

    // Cancelling restores stock cleanly.
    const cancelled = applyStockTransitionForOrder("HH-TRV1", "cancelled", [product]);
    expect(cancelled.stockDeducted).toBe(false);
    expect(getOrInitInventory(product).stockQty).toBe(8);
  });

  it("formats compressed image byte sizes cleanly", () => {
    expect(formatBytesCompact(512)).toBe("512 B");
    expect(formatBytesCompact(163840)).toBe("160 KB");
    expect(formatBytesCompact(2 * 1024 * 1024)).toBe("2.0 MB");
  });
});
