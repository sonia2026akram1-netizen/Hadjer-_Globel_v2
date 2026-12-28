import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
  useNavigate,
  useSearch,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { CatalogSection } from "@/components/catalog-section";
import { LanguageProvider } from "@/components/language-provider";
import { MarketProvider } from "@/components/market-provider";
import { PavilionShopsSection } from "@/components/pavilion-shops-section";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import { StoreProvider } from "@/components/store-provider";
import { ADMIN_WHATSAPP_NUMBER } from "@/lib/commerce-shared";
import { INITIAL_MALL_SHOPS, RENTAL_PLANS } from "@/lib/mall";
import { hasSupabaseAdminEnv, hasSupabasePublicEnv, mockProducts } from "@/lib/mock-store.server";
import { getRentShopWhatsAppUrl, getWhatsAppUrl } from "@/lib/whatsapp";

vi.mock("@/lib/shipping.functions", () => ({
  getPublicShippingConfig: vi.fn(async () => null),
  trackShipment: vi.fn(),
  checkOrderPhoneStatus: vi.fn(),
  saveAbandonedCart: vi.fn(),
}));

vi.mock("@/lib/chat.functions", () => ({
  getCustomerChatThread: vi.fn(async () => null),
  sendCustomerChatMessage: vi.fn(),
}));

function TestStorefrontBody() {
  const search = useSearch({ from: "/" });
  const navigate = useNavigate({ from: "/" });
  const activeShopId = search.shop ?? "";

  return (
    <div className="storefront min-h-screen overflow-x-clip">
      <PavilionShopsSection
        pavilion={search.pavilion ?? "all"}
        shops={INITIAL_MALL_SHOPS}
        products={mockProducts}
        activeShopId={activeShopId}
        onSelectShop={(shop) => {
          void navigate({ to: ".", search: (prev) => ({ ...prev, shop }), replace: true });
        }}
        onOpenRentShop={() => {}}
      />
      <CatalogSection
        products={mockProducts}
        shops={INITIAL_MALL_SHOPS}
        activePavilion={search.pavilion ?? "all"}
        activeShopId={activeShopId}
      />
    </div>
  );
}

describe("Homepage Storefront buttons (دخول المحل & المحادثة المباشرة)", () => {
  it("clicks دخول المحل to filter catalog and opens SellerChatDialog from shop card and catalog header", async () => {
    Element.prototype.scrollIntoView = vi.fn();

    const rootRoute = createRootRoute({
      component: () => (
        <LanguageProvider>
          <MarketProvider>
            <ShippingConfigProvider>
              <StoreProvider>
                <Outlet />
              </StoreProvider>
            </ShippingConfigProvider>
          </MarketProvider>
        </LanguageProvider>
      ),
    });

    const indexRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/",
      validateSearch: z.object({
        q: z.string().optional(),
        category: z.string().optional(),
        highlight: z.string().optional(),
        sort: z.string().optional(),
        pavilion: z.enum(["all", "dz", "cn", "tr", "fr", "tn"]).optional(),
        shop: z.string().optional(),
      }),
      component: TestStorefrontBody,
    });

    const router = createRouter({
      routeTree: rootRoute.addChildren([indexRoute]),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    await router.load();

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    const view = render(
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>,
    );

    const firstShop = INITIAL_MALL_SHOPS[0]!;
    const enterBtn = await screen.findByTestId(`enter-shop-btn-${firstShop.id}`);
    expect(enterBtn).toHaveTextContent("دخول المحل");

    // 1. Click "دخول المحل"
    fireEvent.click(enterBtn);
    await waitFor(() => {
      expect(router.state.location.search).toMatchObject({ shop: firstShop.id });
    });

    const catalogChatBtn = await screen.findByTestId("catalog-chat-seller-btn");
    expect(catalogChatBtn).toHaveTextContent("تواصل مع البائع");

    // 2. Click "💬 تواصل مع البائع" on the shop card
    const shopChatBtn = screen.getByTestId(`shop-chat-btn-${firstShop.id}`);
    fireEvent.click(shopChatBtn);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    fireEvent.keyDown(document.activeElement || document.body, { key: "Escape", code: "Escape" });

    // 3. Click "💬 تواصل مع البائع" from CatalogSection header
    fireEvent.click(catalogChatBtn);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();

    view.unmount();
  });

  it("ignores non-URL placeholder env vars for Supabase and WhatsApp without throwing", () => {
    vi.stubEnv("SUPABASE_URL", "azertyqsdfg");
    vi.stubEnv("SUPABASE_PUBLISHABLE_KEY", "azertyqsdfg");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "azertyqsdfg");
    vi.stubEnv("VITE_WHATSAPP_NUMBER", "azertyqsdfg");

    expect(hasSupabasePublicEnv()).toBe(false);
    expect(hasSupabaseAdminEnv()).toBe(false);

    const waOrderUrl = getWhatsAppUrl({
      order_number: "HH-999",
      shop_name: "متجر اختباري",
      phone: "0550112233",
      wilaya: "الجزائر",
      order_mode: "retail",
      created_at: new Date().toISOString(),
      items: [],
      total_series: 0,
      total_pieces: 1,
      total_amount: 4500,
    });
    expect(waOrderUrl.startsWith("https://wa.me/?text=")).toBe(true);

    const waRentUrl = getRentShopWhatsAppUrl(INITIAL_MALL_SHOPS[0]!, RENTAL_PLANS[0]!);
    expect(waRentUrl.startsWith(`https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=`)).toBe(true);

    vi.unstubAllEnvs();
  });
});
