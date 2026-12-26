import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { orderInputSchema, type Product } from "@/lib/catalog";
import { placeOrder } from "@/lib/catalog.server";
import {
  CUSTOMS_NOTICE_TEXT,
  evaluateOrderShipping,
  getAvailableCountriesForPavilions,
  getShippingRoute,
} from "@/lib/shipping";
import { buildTelegramOrderMessage } from "@/lib/telegram.server";
import { buildOrderMessage } from "@/lib/whatsapp";

const mocks = vi.hoisted(() => ({ products: [] as unknown[], insert: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    from: () => ({
      select: () => ({
        eq: () => ({
          in: async () => ({ data: mocks.products, error: null }),
        }),
      }),
    }),
  }),
}));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: { from: () => ({ insert: mocks.insert }) },
}));

const frenchProduct: Product = {
  id: "00000000-0000-4000-8000-000000000021",
  code: "HH-21",
  name: "French Satin Pajama",
  category: "clothing",
  subcategory: "pajamas",
  fabric: "satin",
  colors: [],
  color_values: [],
  series_sizes: "S-XL",
  pieces_per_series: 4,
  unit_price: 2000,
  retail_price: 2800,
  wholesale_price: 8000,
  sale_mode: "both",
  status: "available",
  tags: [],
  images: [],
  is_active: true,
  sort_order: 1,
  created_at: "2026-12-24",
  updated_at: "2026-12-24",
};

beforeEach(() => {
  mocks.products = [frenchProduct];
  mocks.insert.mockReset().mockReturnValue({
    select: () => ({
      single: async () => ({
        data: { order_number: "HH-FR01", created_at: "2026-12-24T12:00:00Z" },
        error: null,
      }),
    }),
  });
  vi.stubEnv("SUPABASE_URL", "https://test.invalid");
  vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "test-key");
  vi.stubEnv("TELEGRAM_BOT_TOKEN", "bot-token-test");
  vi.stubEnv("TELEGRAM_CHAT_ID", "123456789");
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("international shipping rules", () => {
  it("enables configured routes for France, Turkey, and Tunisia to Algeria with customs notice", () => {
    for (const origin of ["fr", "tr", "tn"] as const) {
      const route = getShippingRoute(origin, "DZ");
      expect(route.enabled).toBe(true);
      expect(route.priceDzd).toBeGreaterThan(0);
      expect(route.duration.length).toBeGreaterThan(0);

      const evaluation = evaluateOrderShipping([origin], "DZ");
      expect(evaluation.available).toBe(true);
      expect(evaluation.requiresCountryPrompt).toBe(true);
      expect(evaluation.hasCustomsNotice).toBe(true);
      expect(evaluation.totalShippingCost).toBe(route.priceDzd);
    }
  });

  it("does not trigger customs notice on domestic delivery within the same country", () => {
    const evaluation = evaluateOrderShipping(["fr"], "FR");
    expect(evaluation.available).toBe(true);
    expect(evaluation.hasCustomsNotice).toBe(false);
  });

  it("blocks disabled shipping routes", () => {
    expect(evaluateOrderShipping(["fr"], "MA")).toMatchObject({
      available: false,
      blockedPavilions: ["fr"],
    });
    expect(evaluateOrderShipping(["tr"], "FR")).toMatchObject({
      available: false,
      blockedPavilions: ["tr"],
    });
    expect(evaluateOrderShipping(["tn"], "DE")).toMatchObject({
      available: false,
      blockedPavilions: ["tn"],
    });
  });

  it("applies shared (450 DZD) and standard (800 DZD) Algerian domestic delivery pricing", () => {
    expect(evaluateOrderShipping(["dz"], "DZ", "shared")).toMatchObject({
      available: true,
      totalShippingCost: 450,
      hasCustomsNotice: false,
    });
    expect(evaluateOrderShipping(["dz"], "DZ", "standard")).toMatchObject({
      available: true,
      totalShippingCost: 800,
      hasCustomsNotice: false,
    });
  });

  it("limits delivery countries cleanly per pavilion and enables DZ to FR/TR/TN shipping", () => {
    expect(getAvailableCountriesForPavilions(["fr"]).map((c) => c.code)).toEqual(["FR", "DZ"]);
    expect(getAvailableCountriesForPavilions(["tr"]).map((c) => c.code)).toEqual(["TR", "DZ"]);
    expect(getAvailableCountriesForPavilions(["tn"]).map((c) => c.code)).toEqual(["TN", "DZ"]);
    expect(getAvailableCountriesForPavilions(["cn"]).map((c) => c.code)).toEqual(["DZ"]);
    expect(getAvailableCountriesForPavilions(["dz"]).map((c) => c.code)).toEqual([
      "DZ",
      "FR",
      "TR",
      "TN",
    ]);
    expect(evaluateOrderShipping(["dz"], "FR")).toMatchObject({
      available: true,
      hasCustomsNotice: true,
    });
  });
});

describe("server shipping enforcement and Telegram order notifications", () => {
  it("rejects orders for disabled international shipping routes before DB insert or Telegram send", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const input = orderInputSchema.parse({
      shop_name: "Boutique Atlas",
      phone: "0555112233",
      country: "MA",
      wilaya: "Casablanca",
      items: [{ product_id: frenchProduct.id, quantity: 1, sale_mode: "wholesale" }],
    });

    await expect(placeOrder(input)).rejects.toThrow("غير متاح للشحن حالياً");
    expect(mocks.insert).not.toHaveBeenCalled();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("enriches receipt and sends a complete Telegram notification on valid international orders", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    const input = orderInputSchema.parse({
      shop_name: "Amira Store",
      phone: "0555998877",
      country: "DZ",
      wilaya: "16 — الجزائر",
      items: [{ product_id: frenchProduct.id, quantity: 2, sale_mode: "wholesale" }],
    });

    const receipt = await placeOrder(input);

    expect(receipt).toMatchObject({
      order_number: "HH-FR01",
      country: "الجزائر",
      shipping_cost: 5180,
      grand_total: 21180,
      currency: "DZD",
      has_customs_notice: true,
      customs_included: false,
      total_weight_kg: 2.8,
      payment_mode: "manual_admin_confirmation",
      shipment_status: "pending_confirmation",
    });
    expect(receipt.tracking_number).toMatch(/^HJM-/);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const [url, init] = fetchSpy.mock.calls[0]!;
    expect(String(url)).toBe("https://api.telegram.org/botbot-token-test/sendMessage");
    const payload = JSON.parse(String(init?.body)) as { chat_id: string; text: string };
    expect(payload.chat_id).toBe("123456789");
    expect(payload.text).toContain("HH-FR01");
    expect(payload.text).toContain("Amira Store");
    expect(payload.text).toContain("0555998877");
    expect(payload.text).toContain("الجزائر");
    expect(payload.text).toContain("16 — الجزائر");
    expect(payload.text).toContain("French Satin Pajama");
    expect(payload.text).toContain("DZD");
    expect(payload.text).toContain(CUSTOMS_NOTICE_TEXT);
    expect(payload.text).toContain(receipt.tracking_number!);

    const whatsappMsg = buildOrderMessage(receipt);
    expect(whatsappMsg).toContain("الجزائر");
    expect(whatsappMsg).toContain("DZD");
    expect(whatsappMsg).toContain(CUSTOMS_NOTICE_TEXT);
    expect(whatsappMsg).toContain(receipt.tracking_number!);

    const telegramMsg = buildTelegramOrderMessage(receipt);
    expect(telegramMsg).toContain("HH-FR01");
  });

  it("supports admin route overrides for weight pricing, customsIncluded, traveler delivery restriction, and private tracking lookup", async () => {
    const { DEFAULT_ROUTE_TABLE, calculateWeightBasedShippingCost } =
      await import("@/lib/shipping");
    const { findPublicTrackingByCode, recordOrderTracking } =
      await import("@/lib/shipping-store.server");

    const dzDomestic = DEFAULT_ROUTE_TABLE.find((r) => r.id === "DZ->DZ")!;
    const frToDz = DEFAULT_ROUTE_TABLE.find((r) => r.id === "FR->DZ")!;
    expect(dzDomestic.travelerDeliveryEnabled).toBe(true);
    expect(
      DEFAULT_ROUTE_TABLE.filter((r) => r.id !== "DZ->DZ").every((r) => !r.travelerDeliveryEnabled),
    ).toBe(true);

    expect(calculateWeightBasedShippingCost(frToDz, 3)).toBe(3500 + 3 * 600);
    expect(calculateWeightBasedShippingCost(dzDomestic, 2, "shared")).toBe(450);

    const customsIncludedRoutes = DEFAULT_ROUTE_TABLE.map((r) =>
      r.id === "FR->DZ" ? { ...r, customsIncluded: true } : r,
    );
    const evalIncluded = evaluateOrderShipping(["fr"], "DZ", "standard", {
      totalWeightKg: 2,
      routes: customsIncludedRoutes,
    });
    expect(evalIncluded.customsIncluded).toBe(true);
    expect(evalIncluded.hasCustomsNotice).toBe(false);
    expect(evalIncluded.travelerDeliveryAllowed).toBe(false);

    recordOrderTracking({
      order_number: "HH-TRK01",
      tracking_number: "HJM-TRACK99",
      shop_name: "Private Shop",
      phone: "0555000111",
      country: "الجزائر",
      wilaya: "16 — الجزائر",
      order_mode: "wholesale",
      created_at: "2026-12-24T12:00:00Z",
      items: [],
      total_series: 1,
      total_pieces: 4,
      total_amount: 8000,
      shipping_cost: 4500,
      shipping_duration: "7 – 10 أيام عمل",
      grand_total: 12500,
      currency: "DZD",
      customs_included: false,
      total_weight_kg: 1.4,
      carrier: "DHL Express",
      payment_mode: "manual_admin_confirmation",
      shipment_status: "pending_confirmation",
    });

    const publicResult = findPublicTrackingByCode("HJM-TRACK99");
    expect(publicResult).not.toBeNull();
    expect(publicResult?.order_number).toBe("HH-TRK01");
    expect(publicResult?.carrier).toBe("DHL Express");
    expect("phone" in (publicResult ?? {})).toBe(false);
    expect("wilaya" in (publicResult ?? {})).toBe(false);
    expect("shop_name" in (publicResult ?? {})).toBe(false);
  });

  it("supports Phase 1: 69 Algerian wilayas, 24 Tunisian governorates, and server manual pricing per country", async () => {
    const { ALGERIA_69_WILAYAS, TUNISIA_24_GOVERNORATES, getCommunesForWilaya } =
      await import("@/lib/locations");
    const { upsertProductShippingMeta } = await import("@/lib/shipping-store.server");

    expect(ALGERIA_69_WILAYAS).toHaveLength(69);
    expect(ALGERIA_69_WILAYAS[58]).toContain("59 — أفلو");
    expect(ALGERIA_69_WILAYAS[68]).toContain("69 — الأبيض سيدي الشيخ");
    expect(getCommunesForWilaya("16 — الجزائر").length).toBeGreaterThan(5);
    expect(TUNISIA_24_GOVERNORATES).toHaveLength(24);

    upsertProductShippingMeta({
      code: frenchProduct.code,
      originCountry: "FR",
      allowedDestinations: ["FR", "DZ"],
      weightKg: 0.35,
      manualPrices: { EUR: 19.5, USD: 21, TRY: 680, TND: 62 },
    });

    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );
    const frOrder = orderInputSchema.parse({
      shop_name: "Atelier Paris",
      phone: "+33 6 12 34 56 78",
      country: "FR",
      currency: "EUR",
      wilaya: "Paris — Le Marais (75003)",
      city: "Paris",
      district: "Le Marais",
      postal_code: "75003",
      items: [{ product_id: frenchProduct.id, quantity: 1, sale_mode: "wholesale" }],
    });
    const frReceipt = await placeOrder(frOrder);
    expect(frReceipt.currency).toBe("EUR");
    expect(frReceipt.items[0]?.unit_price).toBe(19.5);
    expect(frReceipt.total_amount).toBe(78);
    expect(frReceipt.city).toBe("Paris");
    expect(frReceipt.district).toBe("Le Marais");
    expect(frReceipt.postal_code).toBe("75003");
  });
});

describe("international pavilions and smart weight-based shipping", () => {
  it("auto-selects Qoffa Colis under 3kg and DHL/Aramex cargo at 3kg+ for TR/FR to DZ", async () => {
    const { INTL_CARGO_OPTION, INTL_TRAVELER_OPTION, getSmartIntlShippingOption } =
      await import("@/lib/shipping");

    const lightFr = getSmartIntlShippingOption(["fr"], "DZ", 1.8);
    expect(lightFr).not.toBeNull();
    expect(lightFr?.tier).toBe("qoffa_traveler");
    expect(lightFr?.isLightParcel).toBe(true);
    expect(lightFr?.carrierLabel).toBe(INTL_TRAVELER_OPTION.label);
    expect(lightFr?.estimatedDuration).toBe("3 – 5 أيام عمل");
    expect(lightFr?.shippingCostDzd).toBe(Math.round(1600 + 1.8 * 450));

    const lightTr = getSmartIntlShippingOption(["tr"], "DZ", 2.2);
    expect(lightTr?.tier).toBe("qoffa_traveler");
    expect(lightTr?.shippingCostDzd).toBe(Math.round(1400 + 2.2 * 400));

    const boundary = getSmartIntlShippingOption(["fr"], "DZ", 3.0);
    expect(boundary?.tier).toBe("intl_cargo");
    expect(boundary?.isLightParcel).toBe(false);
    expect(boundary?.carrierLabel).toBe(INTL_CARGO_OPTION.label);
    expect(boundary?.estimatedDuration).toBe("7 – 12 يوم عمل");

    const heavyTr = getSmartIntlShippingOption(["tr"], "DZ", 4.5);
    expect(heavyTr?.tier).toBe("intl_cargo");
    expect(heavyTr?.shippingCostDzd).toBeGreaterThan(lightTr!.shippingCostDzd);

    expect(getSmartIntlShippingOption(["dz"], "DZ", 1.2)).toBeNull();
    expect(getSmartIntlShippingOption(["fr"], "FR", 1.2)).toBeNull();
  });

  it("records Qoffa Colis & mall escrow on light FR->DZ orders, and DHL/Aramex & Visa/Mastercard on 3kg+ orders", async () => {
    const { INTL_CARGO_OPTION, INTL_PAYMENT_OPTIONS, INTL_TRAVELER_OPTION } =
      await import("@/lib/shipping");
    const { upsertProductShippingMeta } = await import("@/lib/shipping-store.server");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ ok: true }), { status: 200 }),
    );

    // Light parcel: 4 pieces * 0.4 kg = 1.6 kg (< 3 kg)
    upsertProductShippingMeta({
      code: frenchProduct.code,
      originCountry: "FR",
      allowedDestinations: ["FR", "DZ"],
      weightKg: 0.4,
    });

    const lightOrder = orderInputSchema.parse({
      shop_name: "Boutique Lumiere",
      phone: "0555443322",
      country: "DZ",
      currency: "DZD",
      wilaya: "16 — الجزائر",
      intl_shipping_method: "qoffa_traveler",
      intl_payment_method: "mall_escrow",
      items: [{ product_id: frenchProduct.id, quantity: 1, sale_mode: "wholesale" }],
    });
    const lightReceipt = await placeOrder(lightOrder);
    expect(lightReceipt.total_weight_kg).toBe(1.6);
    expect(lightReceipt.carrier).toBe(INTL_TRAVELER_OPTION.label);
    expect(lightReceipt.shipping_duration).toBe("3 – 5 أيام عمل");
    expect(lightReceipt.shipping_cost).toBe(Math.round(1600 + 1.6 * 450));
    expect(lightReceipt.intl_payment_method).toBe("mall_escrow");
    expect(lightReceipt.intl_payment_method_label).toBe(INTL_PAYMENT_OPTIONS.mall_escrow.label);

    // Heavy parcel: 2 series * 4 pieces * 0.5 kg = 4.0 kg (>= 3 kg)
    upsertProductShippingMeta({
      code: frenchProduct.code,
      originCountry: "FR",
      allowedDestinations: ["FR", "DZ"],
      weightKg: 0.5,
    });

    const heavyOrder = orderInputSchema.parse({
      shop_name: "Boutique Grand",
      phone: "0555443399",
      country: "DZ",
      currency: "DZD",
      wilaya: "31 — وهران",
      intl_shipping_method: "intl_cargo",
      intl_payment_method: "intl_card",
      items: [{ product_id: frenchProduct.id, quantity: 2, sale_mode: "wholesale" }],
    });
    const heavyReceipt = await placeOrder(heavyOrder);
    expect(heavyReceipt.total_weight_kg).toBe(4);
    expect(heavyReceipt.carrier).toBe(INTL_CARGO_OPTION.label);
    expect(heavyReceipt.shipping_duration).toBe("7 – 12 يوم عمل");
    expect(heavyReceipt.intl_payment_method).toBe("intl_card");
    expect(heavyReceipt.intl_payment_method_label).toBe(INTL_PAYMENT_OPTIONS.intl_card.label);
  });
});
