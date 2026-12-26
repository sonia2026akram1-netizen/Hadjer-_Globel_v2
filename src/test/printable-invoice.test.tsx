// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/components/language-provider";
import { MarketProvider } from "@/components/market-provider";
import { PrintableInvoiceDialog } from "@/components/printable-invoice-dialog";
import { ReceiptDialog } from "@/components/receipt-dialog";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import type { OrderReceipt } from "@/lib/catalog";
import type { TrackingRecord } from "@/lib/commerce-shared";
import {
  buildOfficialInvoiceFromReceipt,
  buildOfficialInvoiceFromTracking,
} from "@/lib/official-invoice";

function sampleReceipt(): OrderReceipt {
  return {
    order_number: "HH-9042",
    facture_number: "FAC-2026-0042",
    tracking_number: "TRK-9042",
    shop_name: "أمينة بن علي",
    phone: "0555123456",
    country: "الجزائر",
    wilaya: "16 — الجزائر",
    commune: "باب الزوار",
    order_mode: "retail",
    created_at: "2026-12-26T10:30:00.000Z",
    items: [
      {
        product_id: "p1",
        code: "HM-101",
        name: "فستان سهرة ساتان فاخر",
        quantity: 2,
        sale_mode: "retail",
        pieces_per_series: 1,
        unit_price: 4500,
        total_pieces: 2,
        total_amount: 9000,
      },
    ],
    total_series: 0,
    total_pieces: 2,
    total_amount: 9000,
    shipping_cost: 600,
    shipping_duration: "24-48 ساعة",
    grand_total: 9600,
    currency: "DZD",
    carrier: "Yalidine",
    payment_mode: "cod_domestic",
    seller_shop_name: "دار هاجر للأزياء",
    seller_commercial_register: "16/00-4829102B24",
    seller_phone: "+213 550 11 22 33",
    seller_city: "الجزائر الوسطى",
  };
}

function sampleTracking(): TrackingRecord {
  return {
    order_number: "HH-8801",
    tracking_number: "TRK-8801",
    facture_number: "FAC-2026-0088",
    shop_name: "كريم منصوري",
    phone: "0661223344",
    country: "الجزائر",
    wilaya: "31 — وهران",
    commune: "السانية",
    carrier: "ZR Express",
    shipping_duration: "48 ساعة",
    total_weight_kg: 1.2,
    shipping_cost: 500,
    grand_total: 6500,
    currency: "DZD",
    customs_included: true,
    payment_mode: "cod_domestic",
    payment_method_note: "الدفع عند الاستلام",
    shipment_status: "preparing",
    items: [
      {
        code: "HM-205",
        name: "طقم كتان تركي صيفي",
        quantity: 1,
        unit_price: 6000,
        total_amount: 6000,
      },
    ],
    shop_id: "dar-hadjer-dz",
    sender_name: "بوتيك الأناقة",
    sender_commercial_register: "31/00-1122334A25",
    sender_phone: "+213 555 88 99 00",
    sender_city: "وهران",
    created_at: "2026-12-26T12:15:00.000Z",
    updated_at: "2026-12-26T12:15:00.000Z",
  };
}

afterEach(() => {
  cleanup();
  document.body.removeAttribute("data-print-mode");
  vi.restoreAllMocks();
});

describe("Printable Official Invoice", () => {
  it("normalizes both customer OrderReceipt and merchant TrackingRecord with commercial register and totals", () => {
    const receiptInvoice = buildOfficialInvoiceFromReceipt(sampleReceipt(), "ar");
    expect(receiptInvoice.invoiceNumber).toBe("FAC-2026-0042");
    expect(receiptInvoice.shopName).toBe("دار هاجر للأزياء");
    expect(receiptInvoice.commercialRegister).toBe("16/00-4829102B24");
    expect(receiptInvoice.fullAddress).toContain("باب الزوار");
    expect(receiptInvoice.itemsSubtotal).toBe(9000);
    expect(receiptInvoice.shippingCost).toBe(600);
    expect(receiptInvoice.grandTotal).toBe(9600);

    const trackingInvoice = buildOfficialInvoiceFromTracking(sampleTracking(), "fr");
    expect(trackingInvoice.invoiceNumber).toBe("FAC-2026-0088");
    expect(trackingInvoice.shopName).toBe("بوتيك الأناقة");
    expect(trackingInvoice.commercialRegister).toBe("31/00-1122334A25");
    expect(trackingInvoice.itemsSubtotal).toBe(6000);
    expect(trackingInvoice.shippingCost).toBe(500);
    expect(trackingInvoice.grandTotal).toBe(6500);
  });

  it("opens official printable invoice from customer ReceiptDialog and triggers window.print with isolated print mode", async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const printSpy = vi.spyOn(window, "print").mockImplementation(() => {});

    render(
      <QueryClientProvider client={qc}>
        <LanguageProvider>
          <MarketProvider>
            <ShippingConfigProvider>
              <ReceiptDialog receipt={sampleReceipt()} onClose={() => {}} />
            </ShippingConfigProvider>
          </MarketProvider>
        </LanguageProvider>
      </QueryClientProvider>,
    );

    const triggerBtn = await screen.findByTestId("receipt-open-invoice-btn");
    expect(triggerBtn.textContent).toContain("طباعة / تحميل الفاتورة");
    fireEvent.click(triggerBtn);

    const sheet = await screen.findByTestId("official-invoice-sheet");
    expect(sheet.textContent).toContain("هاجر مول العالمي");
    expect(sheet.textContent).toContain("دار هاجر للأزياء");
    expect(sheet.textContent).toContain("16/00-4829102B24");
    expect(sheet.textContent).toContain("أمينة بن علي");
    expect(sheet.textContent).toContain("فستان سهرة ساتان فاخر");
    expect(sheet.textContent).toContain("9 600 DZD");

    const printNowBtn = screen.getByTestId("invoice-print-now-btn");
    fireEvent.click(printNowBtn);
    await waitFor(() => {
      expect(printSpy).toHaveBeenCalledTimes(1);
    });
    expect(document.body.getAttribute("data-print-mode")).toBe("official-invoice");

    fireEvent.click(screen.getByTestId("invoice-format-thermal"));
    fireEvent.click(printNowBtn);
    expect(document.body.getAttribute("data-print-mode")).toBe("official-invoice-80mm");
  });

  it("renders Save as PDF / Image choices inside PrintableInvoiceDialog", async () => {
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const invoice = buildOfficialInvoiceFromTracking(sampleTracking(), "ar");

    render(
      <QueryClientProvider client={qc}>
        <LanguageProvider>
          <MarketProvider>
            <ShippingConfigProvider>
              <PrintableInvoiceDialog open invoice={invoice} onOpenChange={() => {}} />
            </ShippingConfigProvider>
          </MarketProvider>
        </LanguageProvider>
      </QueryClientProvider>,
    );

    const saveBtn = await screen.findByTestId("invoice-save-file-btn");
    expect(saveBtn.textContent).toContain("حفظ كـ PDF / صورة");
    fireEvent.click(saveBtn);

    expect(await screen.findByTestId("invoice-download-pdf-btn")).toBeTruthy();
    expect(await screen.findByTestId("invoice-download-png-btn")).toBeTruthy();
  });
});
