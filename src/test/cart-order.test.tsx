import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StoreProvider, useStore } from "@/components/store-provider";
import { orderInputSchema, type Product } from "@/lib/catalog";
import { placeOrder } from "@/lib/catalog.server";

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

const product: Product = {
  id: "00000000-0000-4000-8000-000000000001",
  code: "HH-01",
  name: "Test product",
  category: "clothing",
  subcategory: "women",
  fabric: "cotton",
  colors: [],
  color_values: [],
  series_sizes: "S-XXL",
  pieces_per_series: 5,
  unit_price: 1000,
  retail_price: 1500,
  wholesale_price: 4000,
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
  localStorage.clear();
  mocks.products = [product];
  mocks.insert.mockReset().mockReturnValue({
    select: () => ({
      single: async () => ({
        data: { order_number: "HH-TEST", created_at: "2026-12-24" },
        error: null,
      }),
    }),
  });
  vi.stubEnv("SUPABASE_URL", "https://test.invalid");
  vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "test-key");
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

function getTestStore() {
  return renderHook(() => useStore(), { wrapper: StoreProvider });
}

describe("cart purchase modes", () => {
  it("adds a complete series using its series price by default", () => {
    const { result } = getTestStore();
    act(() => result.current.addToCart(product, 2));
    expect(result.current.cart[0]?.sale_mode).toBe("wholesale");
    expect(result.current.totals).toEqual({
      total_series: 2,
      total_pieces: 10,
      total_amount: 8000,
    });
  });
  it("adds single pieces for a retail-only product", () => {
    const { result } = getTestStore();
    act(() => result.current.addToCart({ ...product, sale_mode: "retail" }, 2));
    expect(result.current.cart[0]?.sale_mode).toBe("retail");
    expect(result.current.totals).toEqual({ total_series: 0, total_pieces: 2, total_amount: 3000 });
  });
  it("keeps retail and wholesale lines separate and edits only the selected mode", () => {
    const { result } = getTestStore();
    act(() => {
      result.current.addToCart(product, 2, "retail");
      result.current.addToCart(product, 1, "wholesale");
    });
    expect(result.current.cart).toHaveLength(2);
    expect(result.current.totals).toEqual({ total_series: 1, total_pieces: 7, total_amount: 7000 });
    act(() => result.current.updateQuantity(product.id, 3, "retail"));
    expect(result.current.totals).toEqual({ total_series: 1, total_pieces: 8, total_amount: 8500 });
    act(() => result.current.removeFromCart(product.id, "wholesale"));
    expect(result.current.totals).toEqual({ total_series: 0, total_pieces: 3, total_amount: 4500 });
  });
  it("restores a legacy cart that has no purchase mode", async () => {
    localStorage.setItem("hanout-cart", JSON.stringify([{ product, quantity: 2 }]));
    const { result } = getTestStore();
    await waitFor(() => expect(result.current.cart[0]?.sale_mode).toBe("wholesale"));
    expect(result.current.totals.total_amount).toBe(8000);
  });
});

describe("server order verification", () => {
  const input = (mode: "retail" | "wholesale") =>
    orderInputSchema.parse({
      shop_name: "Test shop",
      phone: "0555555555",
      wilaya: "16 — الجزائر",
      items: [{ product_id: product.id, quantity: 2, sale_mode: mode }],
    });
  it.each([
    ["retail", 0, 2, 3000],
    ["wholesale", 2, 10, 8000],
  ] as const)(
    "records %s prices and quantities from verified products",
    async (mode, series, pieces, amount) => {
      const receipt = await placeOrder(input(mode));
      expect(receipt).toMatchObject({
        order_mode: mode,
        total_series: series,
        total_pieces: pieces,
        total_amount: amount,
      });
      expect(receipt.items[0]).toMatchObject({
        sale_mode: mode,
        total_pieces: pieces,
        total_amount: amount,
      });
      expect(mocks.insert).toHaveBeenCalledWith(
        expect.objectContaining({ order_mode: mode, total_amount: amount }),
      );
    },
  );
  it("tags an order containing both purchase modes as mixed", async () => {
    const data = input("retail");
    data.items.push({ product_id: product.id, quantity: 1, sale_mode: "wholesale" });
    const receipt = await placeOrder(data);
    expect(receipt).toMatchObject({
      order_mode: "mixed",
      total_series: 1,
      total_pieces: 7,
      total_amount: 7000,
    });
  });
  it.each([
    ["retail", "wholesale"],
    ["wholesale", "retail"],
  ] as const)("rejects %s purchases of %s-only products", async (requested, supported) => {
    mocks.products = [{ ...product, sale_mode: supported }];
    await expect(placeOrder(input(requested))).rejects.toThrow();
    expect(mocks.insert).not.toHaveBeenCalled();
  });
});
