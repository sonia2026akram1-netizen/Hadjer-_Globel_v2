import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/components/language-provider";
import { MarketProvider } from "@/components/market-provider";
import { QuickView } from "@/components/quick-view";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import { StoreProvider } from "@/components/store-provider";
import type { Product } from "@/lib/catalog";

const dzProduct: Product = {
  id: "00000000-0000-4000-8000-000000000001",
  code: "HH-01",
  name: "فستان ليلة ساتان",
  category: "clothing",
  subcategory: "women",
  fabric: "ساتان فاخر",
  colors: ["أسود", "ذهبي"],
  color_values: ["#242321", "#c6a15b"],
  series_sizes: "S / M / L / XL / 2XL / 3XL",
  pieces_per_series: 6,
  unit_price: 3900,
  retail_price: null,
  wholesale_price: 23400,
  sale_mode: "wholesale",
  status: "available",
  tags: ["new", "bestseller"],
  images: [
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
  ],
  is_active: true,
  sort_order: 1,
  created_at: "2026-12-21T14:32:09.000Z",
  updated_at: "2026-12-21T14:32:09.000Z",
};

function renderQuickView() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const onClose = vi.fn();
  render(
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <MarketProvider>
          <ShippingConfigProvider>
            <StoreProvider>
              <QuickView product={dzProduct} onClose={onClose} />
            </StoreProvider>
          </ShippingConfigProvider>
        </MarketProvider>
      </LanguageProvider>
    </QueryClientProvider>,
  );
  return { onClose };
}

describe("QuickView upgraded modal UX", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders a collapsed compact delivery summary bar that expands to show 58 wilayas and delivery choices", () => {
    renderQuickView();

    const trigger = screen.getByTestId("delivery-accordion-trigger");
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByTestId("delivery-accordion-panel")).toBeNull();
    expect(trigger.textContent).toContain("التوصيل إلى الجزائر");

    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    const panel = screen.getByTestId("delivery-accordion-panel");
    expect(panel.textContent).toContain("58 ولاية");

    fireEvent.click(screen.getByTestId("dz-delivery-shared"));
    expect(trigger.textContent).toContain("450");
  });

  it("renders Share button popover with WhatsApp, Messenger, Copy Link and ready Arabic text", () => {
    renderQuickView();

    fireEvent.click(screen.getByTestId("quickview-share-trigger"));
    expect(screen.getByTestId("share-whatsapp-link").getAttribute("href")).toContain(
      encodeURIComponent("شاهد هذا الموديل في هاجر مول العالمي"),
    );
    expect(screen.getByTestId("share-whatsapp-link").getAttribute("href")).toContain(
      encodeURIComponent(`/p/${dzProduct.code}`),
    );
    expect(screen.getByTestId("share-messenger-link")).toBeTruthy();
    expect(screen.getByTestId("share-copy-link")).toBeTruthy();
  });

  it("keeps the sticky bottom bar visible with subtotal, quantity stepper, and Add to Cart", () => {
    renderQuickView();

    const stickyBar = screen.getByTestId("quickview-sticky-bar");
    expect(stickyBar.className).toContain("sticky");
    expect(stickyBar.className).toContain("bottom-0");
    expect(stickyBar.textContent).toContain("أضف");
  });
});
