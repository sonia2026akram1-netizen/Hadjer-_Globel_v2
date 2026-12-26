import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BarcodeLabelDialog } from "@/components/barcode-label-dialog";
import { QuickBarcodePosDialog } from "@/components/quick-barcode-pos-dialog";
import {
  encodeCode128B,
  extractScannedProductCode,
  generateAutoModelCode,
  generateRandomModelCode,
  getCode128Bars,
} from "@/lib/barcode";
import { productInputSchema, type Product } from "@/lib/catalog";

const AUTO_CODE_PRODUCT: Product = {
  id: "prod-hm-1042",
  code: "HM-1042",
  name: "قفطان لؤلؤي ذهبي",
  category: "clothing",
  subcategory: "women",
  fabric: "ساتان حريري",
  colors: ["ذهبي"],
  color_values: ["#c6a15b"],
  series_sizes: "M / L / XL",
  pieces_per_series: 4,
  unit_price: 5500,
  retail_price: 5500,
  wholesale_price: 19000,
  sale_mode: "both",
  status: "available",
  tags: ["new"],
  images: ["/api/images/sample.webp"],
  is_active: true,
  sort_order: 1,
  created_at: "2026-01-01T00:00:00.000Z",
  updated_at: "2026-01-01T00:00:00.000Z",
};

const FACTORY_BARCODE_PRODUCT: Product = {
  ...AUTO_CODE_PRODUCT,
  id: "prod-ean-613",
  code: "6130123456789",
  name: "عطر مسك فاخر",
  category: "cosmetics",
  subcategory: "",
  unit_price: 3200,
  retail_price: 3200,
  wholesale_price: null,
  sale_mode: "retail",
};

describe("Auto Barcode & QR helpers", () => {
  it("generates sequential HM-#### codes starting at HM-1042 and avoids collisions", () => {
    expect(generateAutoModelCode(["HH-01", "HH-02"])).toBe("HM-1042");
    expect(generateAutoModelCode(["HM-1042", "HH-05"])).toBe("HM-1043");
    expect(generateAutoModelCode(["HM-1042", "HM-1088"])).toBe("HM-1089");
  });

  it("generates random unused HM-#### codes", () => {
    const taken = ["HM-1042", "HM-1043"];
    const next = generateRandomModelCode(taken);
    expect(next).toMatch(/^HM-\d{4}$/);
    expect(taken).not.toContain(next);
  });

  it("extracts clean product codes from raw barcodes, QR URLs, and prefixed payloads", () => {
    expect(extractScannedProductCode("hm-1042")).toBe("HM-1042");
    expect(extractScannedProductCode("6130123456789")).toBe("6130123456789");
    expect(extractScannedProductCode("https://hadjermall.example/p/HM-1042?ref=qr")).toBe(
      "HM-1042",
    );
    expect(extractScannedProductCode("/p/hh-05")).toBe("HH-05");
    expect(extractScannedProductCode("HMALL:HM-1099|SALE")).toBe("HM-1099");
  });

  it("encodes Code 128B linear barcode bars for HM-1042 and EAN-13 codes", () => {
    const bits = encodeCode128B("HM-1042");
    expect(bits.length).toBeGreaterThan(80);
    expect(bits).toMatch(/^[01]+$/);

    const { bars, totalWidth } = getCode128Bars("6130123456789");
    expect(bars.length).toBeGreaterThan(20);
    expect(totalWidth).toBeGreaterThan(100);
  });

  it("accepts HM-1042, legacy HH-01, and factory EAN-13 barcodes in productInputSchema", () => {
    for (const validCode of ["HM-1042", "HH-01", "6130123456789"]) {
      const parsed = productInputSchema.parse({
        code: validCode,
        name: "منتج اختباري",
        category: "clothing",
        subcategory: "women",
        fabric: "قطن",
        colors: ["أبيض"],
        color_values: ["#ffffff"],
        series_sizes: "M / L",
        pieces_per_series: 4,
        unit_price: 4000,
        retail_price: 4000,
        wholesale_price: 15000,
        sale_mode: "both",
        status: "available",
        tags: [],
        images: ["https://example.com/p.webp"],
        sort_order: 1,
      });
      expect(parsed.code).toBe(validCode.toUpperCase());
    }

    expect(() =>
      productInputSchema.parse({
        code: "كود غير صالح",
        name: "منتج اختباري",
        category: "clothing",
        subcategory: "women",
        fabric: "قطن",
        colors: ["أبيض"],
        color_values: ["#ffffff"],
        series_sizes: "M / L",
        pieces_per_series: 4,
        unit_price: 4000,
        retail_price: 4000,
        wholesale_price: 15000,
        sale_mode: "both",
        status: "available",
        tags: [],
        images: ["https://example.com/p.webp"],
        sort_order: 1,
      }),
    ).toThrow();
  });
});

describe("BarcodeLabelDialog & POS compatibility", () => {
  it("renders shop name, model name, DZD price, barcode SVG, print and download buttons", () => {
    render(
      <BarcodeLabelDialog
        open
        product={AUTO_CODE_PRODUCT}
        shopName="دار هاجر للأزياء"
        onOpenChange={() => {}}
      />,
    );

    const card = screen.getByTestId("barcode-label-card");
    expect(card).toHaveTextContent("دار هاجر للأزياء");
    expect(card).toHaveTextContent("قفطان لؤلؤي ذهبي");
    expect(card).toHaveTextContent("HM-1042");
    expect(card).toHaveTextContent("دج");
    expect(screen.getByRole("img", { name: "barcode HM-1042" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /طباعة/ })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /تحميل كصورة/ })).toBeInTheDocument();
  });

  it("reads both auto-generated HM-1042 and factory EAN-13 barcode in QuickBarcodePosDialog", () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <QuickBarcodePosDialog
          open
          onOpenChange={() => {}}
          token="tok"
          products={[AUTO_CODE_PRODUCT, FACTORY_BARCODE_PRODUCT]}
          shopName="دار هاجر للأزياء"
          onSaleCompleted={() => {}}
          onOpenPrintReceipt={() => {}}
        />
      </QueryClientProvider>,
    );

    const input = screen.getByLabelText("كود الموديل");

    fireEvent.change(input, { target: { value: "https://hadjermall.example/p/HM-1042" } });
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByText("قفطان لؤلؤي ذهبي")).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "6130123456789" } });
    fireEvent.submit(input.closest("form")!);
    expect(screen.getByText("عطر مسك فاخر")).toBeInTheDocument();
  });
});
