import { describe, expect, it } from "vitest";
import { buildArabicCsv } from "@/lib/csv";
import { buildOrderEmailHtml } from "@/lib/email.server";
import { isValidMetaPixelId, isValidTikTokPixelId } from "@/lib/analytics";
import {
  applyStockTransitionForOrder,
  blockPhone,
  buildAnalyticsReport,
  checkDuplicateOrder24h,
  getOrInitInventory,
  isPhoneBlocked,
  pixelSettingsSchema,
  recordOrderInSalesLedger,
  recordOrderPhonePlaced,
  saveAbandonedCartRecord,
  saveInventoryRecord,
  unblockPhone,
} from "@/lib/operations-store.server";
import { normalizePhoneKey, validatePhoneForCountry } from "@/lib/phone";
import type { OrderReceipt, Product } from "@/lib/catalog";

function sampleProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: "00000000-0000-4000-8000-000000000999",
    code: "HH-90",
    name: "منتج تجريبي",
    category: "clothing",
    subcategory: "women",
    fabric: "قطن",
    colors: ["أسود"],
    color_values: ["#000000"],
    series_sizes: "S / M / L",
    pieces_per_series: 6,
    unit_price: 2000,
    retail_price: 2500,
    wholesale_price: 12000,
    sale_mode: "both",
    status: "available",
    tags: [],
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400"],
    is_active: true,
    sort_order: 1,
    created_at: "2026-12-24T00:00:00.000Z",
    updated_at: "2026-12-24T00:00:00.000Z",
    ...overrides,
  };
}

describe("Phase 2 operations", () => {
  it("validates and normalizes phone numbers per country", () => {
    expect(validatePhoneForCountry("0555 12 34 56", "DZ")).toEqual({
      valid: true,
      normalized: "+213555123456",
    });
    expect(validatePhoneForCountry("0123", "DZ").valid).toBe(false);
    expect(normalizePhoneKey("0555123456", "DZ")).toBe(
      normalizePhoneKey("+213 555 12 34 56", "DZ"),
    );
    expect(validatePhoneForCountry("+21622334455", "TN").valid).toBe(true);
    expect(validatePhoneForCountry("+33612345678", "FR").valid).toBe(true);
    expect(validatePhoneForCountry("+905321234567", "TR").valid).toBe(true);
  });

  it("blocks phones and detects duplicate orders within 24 hours", () => {
    const phone = "0661 88 77 66";
    blockPhone({ phone, country: "DZ", reason: "اختبار حظر" });
    expect(isPhoneBlocked("+213661887766", "DZ")).toBe(true);
    unblockPhone(phone, "DZ");
    expect(isPhoneBlocked(phone, "DZ")).toBe(false);

    recordOrderPhonePlaced("0770 11 22 33", "DZ", "HH-DUP1");
    const dup = checkDuplicateOrder24h("+213770112233", "DZ");
    expect(dup.duplicate24h).toBe(true);
    expect(dup.previousOrderNumber).toBe("HH-DUP1");
  });

  it("deducts stock idempotently on confirm and restores on cancel", () => {
    const product = sampleProduct({ code: "HH-91", unit_price: 3000 });
    saveInventoryRecord({ code: "HH-91", stockQty: 10, purchaseCostDzd: 1800 }, [product]);

    const receipt: OrderReceipt = {
      order_number: "HH-STK1",
      shop_name: "محل النور",
      phone: "0550112233",
      country: "الجزائر",
      wilaya: "16 — الجزائر",
      order_mode: "retail",
      created_at: new Date().toISOString(),
      items: [
        {
          product_id: product.id,
          code: product.code,
          name: product.name,
          quantity: 10,
          sale_mode: "retail",
          pieces_per_series: 1,
          unit_price: 3000,
          total_pieces: 10,
          total_amount: 30000,
        },
      ],
      total_series: 0,
      total_pieces: 10,
      total_amount: 30000,
      currency: "DZD",
      shipment_status: "confirmed",
    };

    recordOrderInSalesLedger(receipt, new Map([[product.code, product]]));
    applyStockTransitionForOrder("HH-STK1", "confirmed", [product]);
    expect(getOrInitInventory(product).stockQty).toBe(0);
    expect(product.status).toBe("out_of_stock");

    // Repeating confirm does NOT double-deduct.
    applyStockTransitionForOrder("HH-STK1", "preparing", [product]);
    expect(getOrInitInventory(product).stockQty).toBe(0);

    // Cancelling restores stock and clears auto out-of-stock status.
    applyStockTransitionForOrder("HH-STK1", "cancelled", [product]);
    expect(getOrInitInventory(product).stockQty).toBe(10);
    expect(product.status).toBe("available");
  });

  it("saves abandoned cart with consent and builds profit analytics report", () => {
    const product = sampleProduct({ code: "HH-92", unit_price: 2500 });
    saveInventoryRecord({ code: "HH-92", stockQty: 20, purchaseCostDzd: 1500 }, [product]);
    saveAbandonedCartRecord({
      shopName: "محل تجريبي",
      phone: "0559988776",
      country: "DZ",
      currency: "DZD",
      wilaya: "31 — وهران",
      estimatedTotal: 5000,
      consentGiven: true,
      items: [
        { code: "HH-92", name: product.name, quantity: 2, sale_mode: "retail", total_pieces: 2 },
      ],
    });

    const report = buildAnalyticsReport([product]);
    expect(report.summary.abandonedCartsCount).toBeGreaterThanOrEqual(1);
    const invRow = report.inventoryRows.find((r) => r.code === "HH-92");
    expect(invRow?.marginPerPieceDzd).toBe(1000);
  });

  it("produces UTF-8 BOM Arabic CSV with formula injection neutralization", () => {
    const csv = buildArabicCsv(["الاسم", "ملاحظة"], [["أحمد", "=CMD('calc')"]]);
    expect(csv.startsWith("\uFEFF")).toBe(true);
    expect(csv).toContain("أحمد");
    expect(csv).toContain("'=CMD('calc')");
  });

  it("validates pixel IDs safely and escapes email HTML", () => {
    expect(isValidMetaPixelId("123456789012")).toBe(true);
    expect(isValidMetaPixelId("<script>alert(1)</script>")).toBe(false);
    expect(isValidTikTokPixelId("C8A1B2C3D4E5")).toBe(true);
    expect(isValidTikTokPixelId("bad id!")).toBe(false);
    expect(
      pixelSettingsSchema.safeParse({ metaPixelId: "1234567890", tiktokPixelId: "" }).success,
    ).toBe(true);

    const email = buildOrderEmailHtml({
      order_number: "HH-MAIL1",
      shop_name: "<script>xss</script>",
      phone: "0555123456",
      wilaya: "الجزائر",
      order_mode: "retail",
      created_at: new Date().toISOString(),
      items: [],
      total_series: 0,
      total_pieces: 1,
      total_amount: 1000,
      currency: "DZD",
      duplicate_warning: true,
    });
    expect(email.html).not.toContain("<script>xss</script>");
    expect(email.html).toContain("&lt;script&gt;xss&lt;/script&gt;");
    expect(email.subject).toContain("مكرر خلال 24 ساعة");
  });
});
