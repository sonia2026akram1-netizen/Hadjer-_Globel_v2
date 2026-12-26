import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProductCard } from "@/components/product-card";
import { LanguageProvider } from "@/components/language-provider";
import { MarketProvider } from "@/components/market-provider";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import { SiteHeader } from "@/components/site-header";
import { SmartMallSearchBar } from "@/components/smart-mall-search";
import { StoreHero } from "@/components/store-hero";
import { StoreProvider } from "@/components/store-provider";
import type { Product } from "@/lib/catalog";
import { commerceRepo } from "@/lib/commerce-repository.server";
import { INITIAL_MALL_SHOPS, sortShopsVipFirst } from "@/lib/mall";

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: "00000000-0000-4000-8000-000000000025",
    code: "HH-25",
    name: "مئزر قطني للورشات",
    category: "clothing",
    subcategory: "workwear",
    fabric: "قطن",
    colors: ["أسود"],
    color_values: ["#111111"],
    series_sizes: "S / M / L",
    pieces_per_series: 6,
    unit_price: 2000,
    retail_price: 2500,
    wholesale_price: 12000,
    sale_mode: "both",
    status: "available",
    tags: [],
    images: ["https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400"],
    is_active: true,
    sort_order: 1,
    created_at: "2026-12-25T00:00:00.000Z",
    updated_at: "2026-12-25T00:00:00.000Z",
  },
  {
    id: "00000000-0000-4000-8000-000000000001",
    code: "HH-01",
    name: "فستان سهرة ساتان فاخر",
    category: "clothing",
    subcategory: "women",
    fabric: "ساتان",
    colors: ["ذهبي"],
    color_values: ["#C5A059"],
    series_sizes: "S / M / L",
    pieces_per_series: 6,
    unit_price: 4500,
    retail_price: 5500,
    wholesale_price: 27000,
    sale_mode: "both",
    status: "new",
    tags: ["new"],
    images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400"],
    is_active: true,
    sort_order: 5,
    created_at: "2026-12-25T00:00:00.000Z",
    updated_at: "2026-12-25T00:00:00.000Z",
  },
];

function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <MarketProvider>
          <ShippingConfigProvider>
            <StoreProvider>{ui}</StoreProvider>
          </ShippingConfigProvider>
        </MarketProvider>
      </LanguageProvider>
    </QueryClientProvider>,
  );
}

describe("VIP shops, continuous 30% referral discount, dual search bar & product card", () => {
  it("sorts VIP shops first via sortShopsVipFirst", () => {
    const sorted = sortShopsVipFirst(INITIAL_MALL_SHOPS);
    expect(sorted[0]?.isVip).toBe(true);
    const firstNonVipIdx = sorted.findIndex((s) => !s.isVip);
    expect(firstNonVipIdx).toBeGreaterThan(0);
    expect(sorted.slice(firstNonVipIdx).every((s) => !s.isVip)).toBe(true);
  });

  it("toggles VIP status on CommerceRepository and reflects in public flags", () => {
    const updated = commerceRepo.setShopVip("atelier-djurdjura-dz", true);
    expect(updated.isVip).toBe(true);
    const publicFlag = commerceRepo
      .listPublicShopFlags()
      .find((f) => f.id === "atelier-djurdjura-dz");
    expect(publicFlag?.isVip).toBe(true);
    commerceRepo.setShopVip("atelier-djurdjura-dz", false);
  });

  it("grants and automatically revokes continuous 30% referral discount based on 3 active paid invited shops", () => {
    const before = commerceRepo.getShopReferralStatus("dar-hadjer-dz");
    expect(before.activeCount).toBe(2);
    expect(before.discountActive).toBe(false);
    expect(before.discountPercent).toBe(0);
    expect(before.alertMessage).toBe(
      "لديك حالياً (2/3) محلات نشطة، أضف محلاً ثالثاً لاستعادة خصم 30%",
    );

    // 3rd invited shop completes monthly payment -> 30% discount unlocks immediately
    commerceRepo.setShopSubscriptionPaid("el-jem-coton-tn", true);
    const unlocked = commerceRepo.getShopReferralStatus("dar-hadjer-dz");
    expect(unlocked.activeCount).toBe(3);
    expect(unlocked.discountActive).toBe(true);
    expect(unlocked.discountPercent).toBe(30);
    expect(unlocked.finalMonthlyFeeDzd).toBe(7000);
    expect(unlocked.alertMessage).toBeNull();

    // One invited shop drops off -> discount revokes automatically and warning reappears
    commerceRepo.setShopSubscriptionPaid("el-jem-coton-tn", false);
    const revoked = commerceRepo.getShopReferralStatus("dar-hadjer-dz");
    expect(revoked.activeCount).toBe(2);
    expect(revoked.discountActive).toBe(false);
    expect(revoked.finalMonthlyFeeDzd).toBe(10000);
    expect(revoked.alertMessage).toBe(
      "لديك حالياً (2/3) محلات نشطة، أضف محلاً ثالثاً لاستعادة خصم 30%",
    );
  });

  it("renders SmartMallSearchBar with compact mobile placeholder, camera input, and VIP priority dropdown", () => {
    const onSelectShop = vi.fn();
    const onSelectProduct = vi.fn();

    renderWithProviders(
      <SmartMallSearchBar
        shops={INITIAL_MALL_SHOPS}
        products={SAMPLE_PRODUCTS}
        queryValue="ف"
        onQueryChange={vi.fn()}
        onSelectShop={onSelectShop}
        onSelectProduct={onSelectProduct}
      />,
    );

    const input = screen.getByPlaceholderText("ابحث عن منتج، محل، أو بصورة...");
    expect(input).toBeTruthy();

    fireEvent.focus(input);
    // VIP product (HH-01 owned by VIP shop dar-hadjer-dz) appears in dropdown
    const vipBadge = screen.getAllByText("VIP");
    expect(vipBadge.length).toBeGreaterThan(0);

    const camButton = screen.getByLabelText("البحث بالصورة أو الكاميرا");
    expect(camButton).toBeTruthy();
  });

  it("renders ProductCard with separate favorite button, status badge, and bottom add button", () => {
    const shop = INITIAL_MALL_SHOPS.find((s) => s.id === "dar-hadjer-dz");
    renderWithProviders(<ProductCard product={SAMPLE_PRODUCTS[1]!} shop={shop} onOpen={vi.fn()} />);

    expect(screen.getByLabelText(/إضافة إلى المفضلة: فستان سهرة ساتان فاخر/)).toBeTruthy();
    expect(screen.getByText("جديد")).toBeTruthy();
    expect(
      screen.getByRole("button", { name: /إضافة فستان سهرة ساتان فاخر إلى السلة/ }),
    ).toBeTruthy();
  });

  it("swaps search bar (sticky under logo, z-50 dropdown) and open-shop button on mobile without touching desktop", () => {
    const prevIO = globalThis.IntersectionObserver;
    const prevRO = globalThis.ResizeObserver;
    globalThis.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    } as unknown as typeof IntersectionObserver;
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;

    try {
      const onOpenRentShop = vi.fn();
      renderWithProviders(
        <>
          <SiteHeader
            activePavilion="all"
            onSelectPavilion={vi.fn()}
            onOpenRentShop={onOpenRentShop}
            searchProps={{
              shops: INITIAL_MALL_SHOPS,
              products: SAMPLE_PRODUCTS,
              queryValue: "ف",
              onQueryChange: vi.fn(),
              onSelectShop: vi.fn(),
              onSelectProduct: vi.fn(),
            }}
          />
          <StoreHero
            shops={INITIAL_MALL_SHOPS}
            products={SAMPLE_PRODUCTS}
            activePavilion="all"
            searchQuery=""
            onQueryChange={vi.fn()}
            onSelectPavilion={vi.fn()}
            onSelectShop={vi.fn()}
            onSelectProduct={vi.fn()}
            onOpenRentShop={onOpenRentShop}
          />
        </>,
      );

      const headerMobileSearch = screen.getByTestId("header-mobile-search");
      const headerDesktopOpenShop = screen.getByTestId("header-desktop-open-shop");
      const heroMobileOpenShop = screen.getByTestId("hero-mobile-open-shop");
      const heroDesktopSearch = screen.getByTestId("hero-desktop-search");

      // Mobile header search sits inside the sticky header directly under logo bar, above pavilion strip
      const header = headerMobileSearch.closest("header");
      expect(header?.className).toContain("sticky");
      expect(header?.className).toContain("top-0");
      expect(headerMobileSearch.className).toContain("sm:hidden");
      expect(headerMobileSearch.className).toContain("z-50");
      expect(headerDesktopOpenShop.className).toContain("hidden");
      expect(headerDesktopOpenShop.className).toContain("sm:block");

      // Hero renders open-shop button on mobile (sm:hidden) and search bar on desktop (hidden sm:block)
      expect(heroMobileOpenShop.className).toContain("sm:hidden");
      expect(heroDesktopSearch.className).toContain("hidden");
      expect(heroDesktopSearch.className).toContain("sm:block");

      // Focusing header search opens results dropdown directly underneath with z-50
      const mobileInput = headerMobileSearch.querySelector("input");
      expect(mobileInput).toBeTruthy();
      expect(mobileInput?.className).toContain("text-base");
      fireEvent.focus(mobileInput!);
      const dropdown = screen.getByTestId("search-results-dropdown");
      expect(dropdown.className).toContain("top-full");
      expect(dropdown.className).toContain("z-50");

      // Clicking mobile open-shop button in StoreHero opens rent dialog
      const heroBtn = heroMobileOpenShop.querySelector("button");
      expect(heroBtn).toBeTruthy();
      fireEvent.click(heroBtn!);
      expect(onOpenRentShop).toHaveBeenCalledTimes(1);
    } finally {
      globalThis.IntersectionObserver = prevIO;
      globalThis.ResizeObserver = prevRO;
    }
  });
});
