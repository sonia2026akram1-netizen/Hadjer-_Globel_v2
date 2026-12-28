import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DailyCashRegisterCard } from "@/components/daily-cash-register-card";
import { QuickBarcodePosDialog } from "@/components/quick-barcode-pos-dialog";
import { productInputSchema, type Product } from "@/lib/catalog";
import {
  buildAnalyticsReport,
  getDailyCashRegisterSummary,
  getProductInventoryLookup,
  recordOrderInSalesLedger,
  resetDailyCashRegister,
  saveInventoryRecord,
} from "@/lib/operations-store.server";

const TEST_PRODUCT: Product = {
  id: "prod-pos-91",
  code: "HH-91",
  name: "طقم كريب ملكي",
  category: "clothing",
  subcategory: "women",
  fabric: "كريب تركي",
  colors: ["أسود", "ذهبي"],
  color_values: ["#18140f", "#c6a15b"],
  series_sizes: "S / M / L / XL",
  pieces_per_series: 4,
  unit_price: 4500,
  retail_price: 4500,
  wholesale_price: 16000,
  sale_mode: "both",
  status: "available",
  tags: ["new"],
  images: ["/api/images/sample.webp"],
  is_active: true,
  sort_order: 1,
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
};

describe("Daily Cash Register & Purchase Cost tracking", () => {
  it("accepts optional purchase_cost_dzd in productInputSchema", () => {
    const parsed = productInputSchema.parse({
      code: "HH-92",
      name: "عباية دانتيل",
      category: "clothing",
      subcategory: "women",
      fabric: "كريب",
      colors: ["أسود"],
      color_values: ["#18140f"],
      series_sizes: "M / L",
      pieces_per_series: 4,
      unit_price: 5000,
      retail_price: 5000,
      wholesale_price: 18000,
      sale_mode: "both",
      purchase_cost_dzd: 3100,
      status: "available",
      tags: [],
      images: ["https://example.com/sample.webp"],
      is_active: true,
      sort_order: 1,
    });
    expect(parsed.purchase_cost_dzd).toBe(3100);
  });

  it("computes exact daily sales, COGS, net profit across POS & mall orders, excludes cancelled, and resets without erasing reports", () => {
    const shopId = `pos-test-shop-${Date.now()}`;
    const otherShopId = `pos-other-shop-${Date.now()}`;
    const nowIso = new Date().toISOString();

    saveInventoryRecord({
      code: TEST_PRODUCT.code,
      stockQty: 20,
      purchaseCostDzd: 2800,
    });

    const lookup = getProductInventoryLookup([TEST_PRODUCT]);
    expect(lookup["HH-91"]?.purchaseCostDzd).toBe(2800);
    expect(lookup["HH-91"]?.stockQty).toBe(20);

    const productLookup = new Map([[TEST_PRODUCT.code, TEST_PRODUCT]]);

    // 1. Quick POS retail sale: 2 pieces @ 4,500 = 9,000 DZD (cost: 2 * 2,800 = 5,600 DZD, profit: 3,400 DZD)
    recordOrderInSalesLedger(
      {
        order_number: "POS-TEST01",
        shop_name: "زبون المحل",
        phone: "0550000000",
        country: "الجزائر",
        wilaya: "بيع مباشر — كاسة سريعة",
        order_mode: "retail",
        created_at: nowIso,
        total_series: 0,
        total_pieces: 2,
        total_amount: 9000,
        currency: "DZD",
        shipment_status: "delivered",
        items: [
          {
            product_id: TEST_PRODUCT.id,
            code: TEST_PRODUCT.code,
            name: TEST_PRODUCT.name,
            quantity: 2,
            sale_mode: "retail",
            pieces_per_series: 1,
            unit_price: 4500,
            total_pieces: 2,
            total_amount: 9000,
          },
        ],
      },
      productLookup,
      shopId,
    );

    // 2. Mall wholesale order: 1 series (4 pieces) @ 16,000 = 16,000 DZD (cost: 4 * 2,800 = 11,200 DZD, profit: 4,800 DZD)
    recordOrderInSalesLedger(
      {
        order_number: "HM-TEST02",
        shop_name: "متجر الوفاء",
        phone: "0661111111",
        country: "الجزائر",
        wilaya: "الجزائر",
        order_mode: "wholesale",
        created_at: nowIso,
        total_series: 1,
        total_pieces: 4,
        total_amount: 16000,
        currency: "DZD",
        shipment_status: "preparing",
        items: [
          {
            product_id: TEST_PRODUCT.id,
            code: TEST_PRODUCT.code,
            name: TEST_PRODUCT.name,
            quantity: 1,
            sale_mode: "wholesale",
            pieces_per_series: 4,
            unit_price: 16000,
            total_pieces: 4,
            total_amount: 16000,
          },
        ],
      },
      productLookup,
      shopId,
    );

    // 3. Cancelled order (must be excluded)
    recordOrderInSalesLedger(
      {
        order_number: "HM-CANCEL",
        shop_name: "ملغاة",
        phone: "0772222222",
        country: "الجزائر",
        wilaya: "وهران",
        order_mode: "retail",
        created_at: nowIso,
        total_series: 0,
        total_pieces: 1,
        total_amount: 4500,
        currency: "DZD",
        shipment_status: "cancelled",
        items: [
          {
            product_id: TEST_PRODUCT.id,
            code: TEST_PRODUCT.code,
            name: TEST_PRODUCT.name,
            quantity: 1,
            sale_mode: "retail",
            pieces_per_series: 1,
            unit_price: 4500,
            total_pieces: 1,
            total_amount: 4500,
          },
        ],
      },
      productLookup,
      shopId,
    );

    // 4. Another shop's sale (must be isolated)
    recordOrderInSalesLedger(
      {
        order_number: "POS-OTHER1",
        shop_name: "محل آخر",
        phone: "0559999999",
        country: "الجزائر",
        wilaya: "سطيف",
        order_mode: "retail",
        created_at: nowIso,
        total_series: 0,
        total_pieces: 1,
        total_amount: 4500,
        currency: "DZD",
        shipment_status: "delivered",
        items: [
          {
            product_id: TEST_PRODUCT.id,
            code: TEST_PRODUCT.code,
            name: TEST_PRODUCT.name,
            quantity: 1,
            sale_mode: "retail",
            pieces_per_series: 1,
            unit_price: 4500,
            total_pieces: 1,
            total_amount: 4500,
          },
        ],
      },
      productLookup,
      otherShopId,
    );

    const beforeReset = getDailyCashRegisterSummary(shopId);
    expect(beforeReset.ordersCount).toBe(2);
    expect(beforeReset.posOrdersCount).toBe(1);
    expect(beforeReset.mallOrdersCount).toBe(1);
    expect(beforeReset.totalSalesDzd).toBe(25000);
    expect(beforeReset.totalCostDzd).toBe(16800);
    expect(beforeReset.netProfitDzd).toBe(8200);

    // Resetting daily register clears today's counter
    const afterReset = resetDailyCashRegister(shopId);
    expect(afterReset.ordersCount).toBe(0);
    expect(afterReset.totalSalesDzd).toBe(0);
    expect(afterReset.totalCostDzd).toBe(0);
    expect(afterReset.netProfitDzd).toBe(0);
    expect(afterReset.lastResetAt).not.toBeNull();

    // Historical analytics report stays intact!
    const report = buildAnalyticsReport([TEST_PRODUCT], shopId);
    expect(report.summary.activeOrdersCount).toBe(2);
    expect(report.summary.totalCostDzd).toBe(16800);
    expect(report.summary.totalProfitDzd).toBe(8200);
  });
});

describe("DailyCashRegisterCard & QuickBarcodePosDialog UI", () => {
  it("renders all three summary metrics (including capital & profit) for shop_owner", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <DailyCashRegisterCard token="tok" shopId="dar-hadjer-dz" canReset canViewProfitAndCost />
      </QueryClientProvider>,
    );

    expect(screen.getByTestId("daily-cash-register-card")).toBeInTheDocument();
    expect(screen.getByText("ملخص كاسة اليوم")).toBeInTheDocument();
    expect(screen.getByText("إجمالي مبيعات اليوم")).toBeInTheDocument();
    expect(screen.getByText("الكابيتال المستهلك / التكلفة")).toBeInTheDocument();
    expect(screen.getByText("صافي الفائدة اليومية")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /تفاصيل \/ إغلاق كاسة اليوم/ })).toBeInTheDocument();
  });

  it("hides capital and net profit from shop_manager in DailyCashRegisterCard", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <DailyCashRegisterCard
          token="tok"
          shopId="dar-hadjer-dz"
          canReset
          canViewProfitAndCost={false}
        />
      </QueryClientProvider>,
    );

    expect(screen.getByText("ملخص كاسة اليوم")).toBeInTheDocument();
    expect(screen.getByText("إجمالي مبيعات اليوم")).toBeInTheDocument();
    expect(screen.queryByText("الكابيتال المستهلك / التكلفة")).toBeNull();
    expect(screen.queryByText("صافي الفائدة اليومية")).toBeNull();
  });

  it("looks up a product by code in QuickBarcodePosDialog and shows profit for shop_owner", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <QuickBarcodePosDialog
          open
          onOpenChange={() => {}}
          token="tok"
          products={[TEST_PRODUCT]}
          shopName="دار هاجر للأزياء"
          canViewProfitAndCost
          onSaleCompleted={() => {}}
          onOpenPrintReceipt={() => {}}
        />
      </QueryClientProvider>,
    );

    expect(screen.getByText("الكاسة السريعة (بيع بالكود بار)")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /فتح كاميرا الهاتف لمسح كود بار/ }),
    ).toBeInTheDocument();

    const input = screen.getByLabelText("كود الموديل");
    fireEvent.change(input, { target: { value: "HH-91" } });
    fireEvent.submit(input.closest("form")!);

    expect(screen.getByText("طقم كريب ملكي")).toBeInTheDocument();
    expect(screen.getByText("صافي الفائدة")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /تأكيد البيع السريع/ })).toBeInTheDocument();
  });

  it("hides net profit in QuickBarcodePosDialog when canViewProfitAndCost is false (shop_manager)", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <QuickBarcodePosDialog
          open
          onOpenChange={() => {}}
          token="tok"
          products={[TEST_PRODUCT]}
          shopName="دار هاجر للأزياء"
          canViewProfitAndCost={false}
          onSaleCompleted={() => {}}
          onOpenPrintReceipt={() => {}}
        />
      </QueryClientProvider>,
    );

    const input = screen.getByLabelText("كود الموديل");
    fireEvent.change(input, { target: { value: "HH-91" } });
    fireEvent.submit(input.closest("form")!);

    expect(screen.getByText("طقم كريب ملكي")).toBeInTheDocument();
    expect(screen.queryByText("صافي الفائدة")).toBeNull();
    expect(screen.getByRole("button", { name: /تأكيد البيع السريع/ })).toBeInTheDocument();
  });
});
