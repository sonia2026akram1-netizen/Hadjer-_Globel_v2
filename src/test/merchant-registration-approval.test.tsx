import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  rootRouteId,
  RouterProvider,
} from "@tanstack/react-router";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminDashboard } from "@/components/admin-dashboard";
import { LanguageProvider } from "@/components/language-provider";
import { MallOwnerDashboard } from "@/components/mall-owner-dashboard";
import { MarketProvider } from "@/components/market-provider";
import { OpenShopDialog } from "@/components/open-shop-dialog";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import { SiteHeader } from "@/components/site-header";
import { StoreHero } from "@/components/store-hero";
import { StoreProvider } from "@/components/store-provider";
import { saveAdminProduct } from "@/lib/admin.server";
import { placeOrder } from "@/lib/catalog.server";
import {
  assertShopSession,
  commerceRepo,
  registerPendingShopSchema,
  resolveOrderSubtotalsByShop,
} from "@/lib/commerce-repository.server";
import {
  DEFAULT_MALL_COMMISSION_RATE,
  FREE_TRIAL_DAYS,
  FREE_TRIAL_MAX_PRODUCTS,
} from "@/lib/commerce-shared";
import { INITIAL_MALL_SHOPS, RENTAL_PLANS } from "@/lib/mall";
import { supabaseShopsDal } from "@/lib/supabase-shops-dal.server";
import { buildTelegramPendingShopMessage } from "@/lib/telegram.server";
import { TRANSLATIONS } from "@/lib/translations";
import { buildRentShopMessage, getRentShopWhatsAppUrl } from "@/lib/whatsapp";
import { routeTree } from "@/routeTree.gen";

const {
  registerPendingShopMock,
  approvePendingMallShopMock,
  rejectPendingMallShopMock,
  extendMallShopTrialMock,
  upgradeMallShopPackageMock,
  getMallOwnerOverviewMock,
  getShopSubscriptionStatusMock,
} = vi.hoisted(() => ({
  registerPendingShopMock: vi.fn(),
  approvePendingMallShopMock: vi.fn(),
  rejectPendingMallShopMock: vi.fn(),
  extendMallShopTrialMock: vi.fn(),
  upgradeMallShopPackageMock: vi.fn(),
  getMallOwnerOverviewMock: vi.fn(),
  getShopSubscriptionStatusMock: vi.fn(),
}));

vi.mock("@tanstack/react-start", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-start")>();
  return {
    ...actual,
    useServerFn: (fn: unknown) => fn,
  };
});

vi.mock("@/lib/commerce.functions", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/commerce.functions")>();
  return {
    ...actual,
    registerPendingShop: registerPendingShopMock,
    approvePendingMallShop: approvePendingMallShopMock,
    rejectPendingMallShop: rejectPendingMallShopMock,
    extendMallShopTrial: extendMallShopTrialMock,
    upgradeMallShopPackage: upgradeMallShopPackageMock,
    getMallOwnerOverview: getMallOwnerOverviewMock,
    getShopSubscriptionStatus: getShopSubscriptionStatusMock,
  };
});

describe("Merchant pending self-registration, approval workflow, and portal", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.unstubAllEnvs();
  });

  it("registers a pending shop and inactive shop_owner together, blocks login before approval, and activates both upon approval", async () => {
    const secretPass = "Merchant#Strong2026";
    const uniqueUsername = `merchant_${Date.now()}`;

    // Verify Zod strips any client-supplied privilege escalation keys
    const parsed = registerPendingShopSchema.parse({
      ownerName: "أمين بن علي",
      shopName: "دار الياسمين للتجارة",
      pavilion: "dz",
      city: "الجزائر",
      specialty: "ملابس تقليدية",
      phone: "+213555443322",
      planId: "lifetime",
      username: uniqueUsername,
      password: secretPass,
      role: "mall_owner",
      is_active: true,
    } as Record<string, unknown>);
    expect(parsed).not.toHaveProperty("role");
    expect(parsed).not.toHaveProperty("is_active");

    const pending = await commerceRepo.registerPendingShop(parsed);
    expect(pending.isActive).toBe(false);
    expect(pending.shopName).toBe("دار الياسمين للتجارة");

    // Public active shop flags must mark pending shop as inactive (hidden from storefront)
    const flags = await commerceRepo.listPublicShopFlags();
    expect(flags.find((f) => f.id === pending.shopId)?.isActive).toBe(false);

    // Duplicate username must be rejected
    await expect(
      commerceRepo.registerPendingShop({
        ...parsed,
        shopName: "محل مكرر",
      }),
    ).rejects.toThrow();

    // Login MUST fail before mall owner activation
    await expect(commerceRepo.authenticateStaff(uniqueUsername, secretPass)).rejects.toThrow();

    // Mall owner overview surfaces pending shop + owner details
    const overviewBefore = await commerceRepo.getMallOwnerOverview();
    const pendingSummary = overviewBefore.shops.find((s) => s.id === pending.shopId);
    expect(pendingSummary?.isActive).toBe(false);
    expect(pendingSummary?.managerUsername).toBe(uniqueUsername);
    expect(pendingSummary?.managerActive).toBe(false);

    // Approve & activate from mall owner
    const approved = await commerceRepo.setShopActive(pending.shopId, true);
    expect(approved.isActive).toBe(true);
    expect(approved.managerActive).toBe(true);

    // After approval, merchant logs in and is scoped strictly to their own shop as shop_owner
    const session = await commerceRepo.authenticateStaff(uniqueUsername, secretPass);
    expect(session.role).toBe("shop_owner");
    expect(session.shopId).toBe(pending.shopId);
    await expect(assertShopSession(session.token, ["shop_owner"])).resolves.toMatchObject({
      shopId: pending.shopId,
    });

    // Suspending / rejecting immediately revokes active session and blocks re-login
    await commerceRepo.setShopActive(pending.shopId, false);
    await expect(assertShopSession(session.token, ["shop_owner"])).rejects.toThrow();
    await expect(commerceRepo.authenticateStaff(uniqueUsername, secretPass)).rejects.toThrow();
  });

  it("rolls back the inserted Supabase shop row if inserting shop_owner fails", async () => {
    vi.stubEnv("SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY", "sb_secret_test_key_1234567890");

    const findUserSpy = vi
      .spyOn(supabaseShopsDal, "findPublicStaffByUsername")
      .mockResolvedValue(null);
    const insertShopSpy = vi.spyOn(supabaseShopsDal, "insertShop").mockResolvedValue({
      id: "rollback-shop-1",
      name: "محل التراجع",
      phone: "+213555998877",
      pavilion: "dz",
      city: "الجزائر",
      is_active: false,
      commission_type: "percentage",
      commission_value: 5,
      commission_currency: "DZD",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    const insertStaffSpy = vi
      .spyOn(supabaseShopsDal, "insertStaffAccount")
      .mockRejectedValue(new Error("Simulated DB constraint failure"));
    const deleteShopSpy = vi.spyOn(supabaseShopsDal, "deleteShop").mockResolvedValue();

    await expect(
      commerceRepo.registerPendingShop({
        ownerName: "فاطمة",
        shopName: "محل التراجع",
        pavilion: "dz",
        city: "الجزائر",
        specialty: "أزياء",
        phone: "+213555998877",
        planId: "monthly",
        username: "rollback_owner",
        password: "StrongPassword!1",
      }),
    ).rejects.toThrow("Simulated DB constraint failure");

    expect(findUserSpy).toHaveBeenCalledWith("rollback_owner");
    expect(insertShopSpy).toHaveBeenCalledTimes(1);
    const createdShopId = insertShopSpy.mock.calls[0]?.[0]?.id;
    expect(insertStaffSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        shop_id: createdShopId,
        role: "shop_owner",
        is_active: false,
        password_hash: expect.stringMatching(/^\$2/),
      }),
    );
    expect(deleteShopSpy).toHaveBeenCalledWith(createdShopId);

    vi.restoreAllMocks();
  });

  it("never exposes passwords in WhatsApp URL or Telegram notification messages", () => {
    const secretPassword = "SuperSecret!Password99";
    const waText = buildRentShopMessage(
      {
        name: "متجر النور",
        owner: "خالد",
        phone: "+213555001122",
        pavilion: "tr",
        city: "تركيا",
        specialty: "أحذية",
      },
      RENTAL_PLANS[0]!,
    );
    const waUrl = getRentShopWhatsAppUrl(
      {
        name: "متجر النور",
        owner: "خالد",
        phone: "+213555001122",
        pavilion: "tr",
        city: "تركيا",
        specialty: "أحذية",
      },
      RENTAL_PLANS[0]!,
    );
    const tgText = buildTelegramPendingShopMessage({
      shopName: "متجر النور",
      ownerName: "خالد",
      phone: "+213555001122",
      pavilionLabel: "🇹🇷 تركيا",
      specialty: "أحذية",
      planLabel: "الباقة الشهرية",
    });

    expect(waText).toContain("بانتظار موافقة الإدارة");
    expect(waText).not.toContain(secretPassword);
    expect(decodeURIComponent(waUrl)).not.toContain(secretPassword);
    expect(tgText).toContain("بانتظار موافقة الإدارة");
    expect(tgText).not.toContain(secretPassword);
  });

  it("renders username + password + eye toggle in OpenShopDialog, calls registerPendingShop without password in WhatsApp URL, and displays pending success message", async () => {
    const secretPass = "MyMerchantPass123!";
    registerPendingShopMock.mockResolvedValue({
      shopId: "nur-boutique-abc",
      shopName: "دار النور",
      ownerName: "سارة أحمد",
      phone: "+213555123456",
      pavilion: "dz",
      city: "الجزائر",
      specialty: "ملابس نسائية",
      planId: "lifetime",
      isActive: false,
      createdAt: new Date().toISOString(),
    });

    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <StoreProvider>
            <OpenShopDialog open defaultPavilion="dz" onOpenChange={vi.fn()} />
          </StoreProvider>
        </LanguageProvider>
      </QueryClientProvider>,
    );

    const passwordInput = screen.getByTestId("open-shop-password-input") as HTMLInputElement;
    expect(passwordInput.type).toBe("password");
    fireEvent.click(screen.getByTestId("open-shop-password-toggle"));
    expect(passwordInput.type).toBe("text");

    fireEvent.change(screen.getByLabelText("الاسم"), { target: { value: "سارة أحمد" } });
    fireEvent.change(screen.getByLabelText(TRANSLATIONS.ar["shopNameLabel"]!), {
      target: { value: "دار النور" },
    });
    fireEvent.change(screen.getByLabelText("التخصص"), { target: { value: "ملابس نسائية" } });
    fireEvent.change(screen.getByLabelText("رقم الهاتف"), { target: { value: "+213555123456" } });
    fireEvent.change(screen.getByTestId("open-shop-username-input"), {
      target: { value: "sarah_boutique" },
    });
    fireEvent.change(passwordInput, { target: { value: secretPass } });

    fireEvent.click(screen.getByTestId("open-shop-whatsapp-btn"));

    await waitFor(() => {
      expect(registerPendingShopMock).toHaveBeenCalledWith({
        data: expect.objectContaining({
          ownerName: "سارة أحمد",
          shopName: "دار النور",
          username: "sarah_boutique",
          password: secretPass,
          planId: "lifetime",
        }),
      });
    });

    const successPanel = await screen.findByTestId("open-shop-pending-success");
    expect(successPanel).toHaveTextContent(
      "تم استلام طلبك بنجاح، سيتم تفعيل محلك بعد موافقة الإدارة",
    );

    const waAnchor = successPanel.querySelector("a[href^='https://wa.me/']") as HTMLAnchorElement;
    expect(waAnchor).toBeTruthy();
    expect(decodeURIComponent(waAnchor.href)).not.toContain(secretPass);
    expect(decodeURIComponent(waAnchor.href)).not.toContain("sarah_boutique");
  });

  it("shows pending shop requests in MallOwnerDashboard and triggers approve/reject actions", async () => {
    const pendingShop = {
      id: "pending-shop-1",
      name: "بوتيك الأمل",
      phone: "+213555889900",
      pavilion: "dz" as const,
      city: "وهران",
      isActive: false,
      isVip: false,
      referralCode: "HM-PENDING",
      packageType: "free_trial" as const,
      planName: "الباقة المجانية — هدية الترحيب (30 يوماً)",
      trialDays: 30,
      trialEndsAt: null,
      maxProducts: 30,
      isTrialExpired: false,
      subscriptionPaidMonth: null,
      monthlyPlanPriceDzd: 15000,
      activeReferredCount: 0,
      hasReferralDiscount30: false,
      discountedMonthlyFeeDzd: 15000,
      commissionType: "percentage" as const,
      commissionValue: 5,
      commissionCurrency: "DZD",
      deliveredSalesTotal: 0,
      dueCommission: 0,
      paidCommission: 0,
      remainingCommission: 0,
      managerUsername: "amal_owner",
      managerDisplayName: "آمال",
      managerActive: false,
      createdAt: "2026-12-28T07:00:00.000Z",
      updatedAt: "2026-12-28T07:00:00.000Z",
    };

    getMallOwnerOverviewMock.mockResolvedValue({
      shops: [pendingShop],
      totals: { totalDue: 0, totalPaid: 0, totalRemaining: 0, currency: "DZD" },
    });
    approvePendingMallShopMock.mockResolvedValue({
      shop: { ...pendingShop, isActive: true, managerActive: true },
      overview: {
        shops: [{ ...pendingShop, isActive: true, managerActive: true }],
        totals: { totalDue: 0, totalPaid: 0, totalRemaining: 0, currency: "DZD" },
      },
    });
    rejectPendingMallShopMock.mockResolvedValue({
      shop: pendingShop,
      overview: {
        shops: [pendingShop],
        totals: { totalDue: 0, totalPaid: 0, totalRemaining: 0, currency: "DZD" },
      },
    });

    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const rootRoute = createRootRoute({
      component: () => (
        <QueryClientProvider client={queryClient}>
          <LanguageProvider>
            <Outlet />
          </LanguageProvider>
        </QueryClientProvider>
      ),
    });
    const adminRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/",
      component: () => (
        <MallOwnerDashboard
          session={{
            token: "owner-token-1234567890",
            username: "mall_owner",
            displayName: "صاحب المول",
            role: "mall_owner",
            shopId: null,
          }}
          onLogout={vi.fn()}
        />
      ),
    });
    const testRouter = createRouter({
      routeTree: rootRoute.addChildren([adminRoute]),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    await testRouter.load();

    render(<RouterProvider router={testRouter} />);

    const pendingSection = await screen.findByTestId("pending-shop-requests-section");
    expect(pendingSection).toHaveTextContent(TRANSLATIONS.ar["pendingRequestsTitle"]!);
    expect(await screen.findByTestId("pending-shop-card-pending-shop-1")).toHaveTextContent(
      "@amal_owner",
    );

    fireEvent.click(screen.getByTestId("approve-pending-shop-pending-shop-1"));
    await waitFor(() => {
      expect(approvePendingMallShopMock).toHaveBeenCalled();
      expect(approvePendingMallShopMock.mock.calls[0]?.[0]).toEqual({
        data: { token: "owner-token-1234567890", shopId: "pending-shop-1" },
      });
    });

    // After approval, shop moves from pending section into active shops list
    await waitFor(() => {
      expect(screen.queryByTestId("pending-shop-card-pending-shop-1")).not.toBeInTheDocument();
    });
  });

  it("exposes clear 'دخول التجار' buttons on storefront and registers /merchant route", () => {
    const prevIO = globalThis.IntersectionObserver;
    const prevRO = globalThis.ResizeObserver;
    globalThis.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver;
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    } as unknown as typeof ResizeObserver;

    try {
      const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
      const matches = router.matchRoutes("/merchant");
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);

      render(
        <LanguageProvider>
          <MarketProvider>
            <ShippingConfigProvider>
              <StoreProvider>
                <SiteHeader onSelectPavilion={vi.fn()} onOpenRentShop={vi.fn()} />
                <StoreHero shops={INITIAL_MALL_SHOPS} products={[]} onOpenRentShop={vi.fn()} />
              </StoreProvider>
            </ShippingConfigProvider>
          </MarketProvider>
        </LanguageProvider>,
      );

      const headerBtn = screen.getByTestId("header-merchant-login-btn");
      expect(headerBtn).toHaveTextContent("دخول التجار");
      expect(headerBtn.getAttribute("href")).toBe("/merchant");
      expect(screen.getByTestId("header-desktop-open-shop")).toHaveTextContent(
        "افتح محلك في المول",
      );

      const heroBtn = screen.getByTestId("hero-merchant-login-btn");
      expect(heroBtn).toHaveTextContent("دخول التجار");
      expect(heroBtn.getAttribute("href")).toBe("/merchant");
      expect(screen.getByTestId("hero-mobile-open-shop")).toHaveTextContent("افتح محلك في المول");
    } finally {
      globalThis.IntersectionObserver = prevIO;
      globalThis.ResizeObserver = prevRO;
    }
  });

  it("renders clickable mall logo and clear back button on /merchant, and closes OpenShopDialog via X button", async () => {
    const onOpenChange = vi.fn();
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <StoreProvider>
            <OpenShopDialog open defaultPavilion="dz" onOpenChange={onOpenChange} />
          </StoreProvider>
        </LanguageProvider>
      </QueryClientProvider>,
    );

    const dialog = screen.getByRole("dialog");
    const closeBtns = screen.getAllByRole("button", { name: TRANSLATIONS.ar["close"]! });
    const closeBtn = closeBtns.find(
      (btn) => dialog.contains(btn) && btn.querySelector("svg.lucide-x"),
    );
    expect(closeBtn).toBeTruthy();
    expect(closeBtn!.className).toContain("size-11");
    expect(closeBtn!.className).toContain("end-2.5");
    fireEvent.click(closeBtn!);
    expect(onOpenChange).toHaveBeenCalledWith(false);

    const router = createRouter({
      routeTree,
      history: createMemoryHistory({ initialEntries: ["/merchant"] }),
      context: { queryClient },
    });
    await router.load();
    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <RouterProvider router={router} />
        </LanguageProvider>
      </QueryClientProvider>,
    );

    const logoLink = await screen.findByTestId("merchant-logo-home-link");
    expect(logoLink.getAttribute("href")).toBe("/");
    const logoImg = logoLink.querySelector("img");
    expect(logoImg?.getAttribute("src")).toBe("/assets/aistudio/hadjer-mall-header_e44629df.png");

    const backBtn = screen.getByTestId("merchant-back-home-btn");
    expect(backBtn.getAttribute("href")).toBe("/");
    expect(backBtn).toHaveTextContent(TRANSLATIONS.ar["backToStore"]!);
  });

  it("enforces free_trial 30-day welcome package registration, 30-product cap, expiration read-only + order blocking, and mall_owner extend/upgrade", async () => {
    const uniqueUsername = `trial_owner_${Date.now()}`;
    const secretPass = "TrialPass!2026";

    const pending = await commerceRepo.registerPendingShop({
      ownerName: "نادية",
      shopName: "دار التجربة المجانية",
      pavilion: "dz",
      city: "الجزائر",
      specialty: "أزياء",
      phone: "+213555770011",
      planId: "free_trial",
      username: uniqueUsername,
      password: secretPass,
    });

    expect(pending.planId).toBe("free_trial");
    expect(pending.isActive).toBe(false);

    // Overview lists pending free_trial shop with package metadata & zero trialEndsAt until approved
    const beforeApprove = await commerceRepo.getMallOwnerOverview();
    const pendingCard = beforeApprove.shops.find((s) => s.id === pending.shopId);
    expect(pendingCard?.packageType).toBe("free_trial");
    expect(pendingCard?.trialDays).toBe(FREE_TRIAL_DAYS);
    expect(pendingCard?.trialEndsAt).toBeNull();
    expect(pendingCard?.maxProducts).toBe(FREE_TRIAL_MAX_PRODUCTS);
    expect(pendingCard?.commissionValue).toBe(DEFAULT_MALL_COMMISSION_RATE);

    // Approve sets is_active = true and computes trial_ends_at (+30 days)
    const approved = await commerceRepo.setShopActive(pending.shopId, true);
    expect(approved.isActive).toBe(true);
    expect(approved.trialEndsAt).toBeTruthy();
    expect(approved.isTrialExpired).toBe(false);

    const session = await commerceRepo.authenticateStaff(uniqueUsername, secretPass);
    expect(session.subscription?.packageType).toBe("free_trial");
    expect(session.subscription?.isTrialExpired).toBe(false);
    expect(session.subscription?.maxProducts).toBe(FREE_TRIAL_MAX_PRODUCTS);

    // Create 30 products — allowed; 31st must fail with exact free-plan limit message
    let firstProductId = "";
    const stamp = Date.now().toString().slice(-4);
    for (let i = 1; i <= FREE_TRIAL_MAX_PRODUCTS; i++) {
      const saved = await saveAdminProduct(
        {
          code: `FT-${stamp}-${String(i).padStart(2, "0")}`,
          name: `منتج تجريبي ${i}`,
          category: "عبايات",
          sale_mode: "retail",
          unit_price: 4500,
          wholesale_price: 4000,
          pieces_per_series: 1,
          min_series_order: 1,
          status: "available",
          stock_note: "متوفر",
          sizes: ["M"],
          colors: ["أسود"],
          images: ["https://cdn.example.com/p.jpg"],
          sort_order: i,
          highlight_tag: null,
        },
        pending.shopId,
      );
      if (i === 1) firstProductId = saved.id;
    }

    await expect(
      saveAdminProduct(
        {
          code: `FT-${stamp}-31`,
          name: "منتج 31",
          category: "عبايات",
          sale_mode: "retail",
          unit_price: 4500,
          wholesale_price: 4000,
          pieces_per_series: 1,
          min_series_order: 1,
          status: "available",
          stock_note: "متوفر",
          sizes: ["M"],
          colors: ["أسود"],
          images: ["https://cdn.example.com/p.jpg"],
          sort_order: 31,
          highlight_tag: null,
        },
        pending.shopId,
      ),
    ).rejects.toThrow("وصلت للحد الأقصى للباقة المجانية، قم بالترقية لإضافة المزيد");

    // Editing an existing product stays allowed while trial is active
    const edited = await saveAdminProduct(
      {
        id: firstProductId,
        code: `FT-${stamp}-01`,
        name: "منتج تجريبي 1 معدّل",
        category: "عبايات",
        sale_mode: "retail",
        unit_price: 4800,
        wholesale_price: 4000,
        pieces_per_series: 1,
        min_series_order: 1,
        status: "available",
        stock_note: "متوفر",
        sizes: ["M"],
        colors: ["أسود"],
        images: ["https://cdn.example.com/p.jpg"],
        sort_order: 1,
        highlight_tag: null,
      },
      pending.shopId,
    );
    expect(edited.name).toBe("منتج تجريبي 1 معدّل");

    // Delivered order accrues deliveredSalesTotal + dueCommission without exposing customer data in mall_owner overview
    const receipt = await placeOrder({
      customer_name: "زبون سري خاص",
      phone: "0555998877",
      country: "DZ",
      wilaya: "الجزائر",
      city: "الجزائر",
      address: "حي الشهداء",
      shipping_method: "home",
      notes: "",
      items: [{ product_id: firstProductId, sale_mode: "retail", quantity: 1 }],
    });
    commerceRepo.syncOrderCommission(
      receipt.order_number,
      "delivered",
      resolveOrderSubtotalsByShop(receipt.items),
      "DZD",
    );

    const overviewWithSale = await commerceRepo.getMallOwnerOverview();
    const shopSummary = overviewWithSale.shops.find((s) => s.id === pending.shopId);
    expect(shopSummary?.deliveredSalesTotal).toBe(4800);
    expect(shopSummary?.dueCommission).toBe(240);
    expect(JSON.stringify(overviewWithSale)).not.toContain("زبون سري خاص");
    expect(JSON.stringify(overviewWithSale)).not.toContain("0555998877");

    // Simulate trial expiration (extend by negative delta via extendShopTrial? No, test directly by setting past trial via internal or positive days)
    // Use vitest fake timers fast-forwarding 35 days to simulate automatic 30-day expiration
    vi.useFakeTimers();
    try {
      vi.setSystemTime(new Date(Date.now() + 35 * 86_400_000));

      // Merchant login STILL succeeds in read-only mode
      const expiredSession = await commerceRepo.authenticateStaff(uniqueUsername, secretPass);
      expect(expiredSession.subscription?.isTrialExpired).toBe(true);

      // New orders, POS, and edits are rejected when expired
      await expect(
        placeOrder({
          customer_name: "طلب بعد الانتهاء",
          phone: "0555112233",
          country: "DZ",
          wilaya: "وهران",
          city: "وهران",
          address: "وسط المدينة",
          shipping_method: "home",
          notes: "",
          items: [{ product_id: firstProductId, sale_mode: "retail", quantity: 1 }],
        }),
      ).rejects.toThrow("انتهت الفترة التجريبية المجانية، يرجى الترقية إلى باقة مدفوعة للاستمرار");

      await expect(
        saveAdminProduct(
          {
            id: firstProductId,
            code: `FT-${stamp}-01`,
            name: "محاولة تعديل بعد الانتهاء",
            category: "عبايات",
            sale_mode: "retail",
            unit_price: 4900,
            wholesale_price: 4000,
            pieces_per_series: 1,
            min_series_order: 1,
            status: "available",
            stock_note: "متوفر",
            sizes: ["M"],
            colors: ["أسود"],
            images: ["https://cdn.example.com/p.jpg"],
            sort_order: 1,
            highlight_tag: null,
          },
          pending.shopId,
        ),
      ).rejects.toThrow("انتهت الفترة التجريبية المجانية، يرجى الترقية إلى باقة مدفوعة للاستمرار");

      // Mall owner extends trial (+30 days from now) -> re-enables orders & edits
      const extended = await commerceRepo.extendShopTrial(pending.shopId, 30);
      expect(extended.isTrialExpired).toBe(false);
      await expect(
        saveAdminProduct(
          {
            id: firstProductId,
            code: `FT-${stamp}-01`,
            name: "تعديل بعد التمديد",
            category: "عبايات",
            sale_mode: "retail",
            unit_price: 4900,
            wholesale_price: 4000,
            pieces_per_series: 1,
            min_series_order: 1,
            status: "available",
            stock_note: "متوفر",
            sizes: ["M"],
            colors: ["أسود"],
            images: ["https://cdn.example.com/p.jpg"],
            sort_order: 1,
            highlight_tag: null,
          },
          pending.shopId,
        ),
      ).resolves.toMatchObject({ name: "تعديل بعد التمديد" });

      // Mall owner upgrades to paid monthly package -> removes trial limits permanently
      const upgraded = await commerceRepo.upgradeShopPackage(pending.shopId, "monthly");
      expect(upgraded.packageType).toBe("monthly");
      expect(upgraded.isTrialExpired).toBe(false);
      expect(upgraded.maxProducts).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });

  it("renders free_trial welcome gift card in OpenShopDialog, expired controls in MallOwnerDashboard, and read-only banner in AdminDashboard", async () => {
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <StoreProvider>
            <OpenShopDialog open defaultPavilion="dz" onOpenChange={vi.fn()} />
          </StoreProvider>
        </LanguageProvider>
      </QueryClientProvider>,
    );

    const freeCard = screen.getByTestId("plan-card-free_trial");
    expect(freeCard).toHaveTextContent("الباقة المجانية");
    expect(screen.getByTestId("free-plan-badge")).toHaveTextContent("مجانية");
    expect(freeCard).toHaveTextContent("0دج");
    expect(freeCard.querySelectorAll("li")).toHaveLength(3);
    expect(freeCard.className).not.toContain("border-emerald");
    expect(screen.getByTestId("plan-note-free_trial")).toHaveTextContent(
      "تُطبق عمولة المول المعتادة (5%) على المبيعات المسلَّمة فقط",
    );

    const monthlyCard = screen.getByTestId("plan-card-monthly");
    expect(monthlyCard).toHaveTextContent("15.000دج");
    expect(monthlyCard).toHaveTextContent("شهرياً");
    expect(monthlyCard.querySelectorAll("li")).toHaveLength(3);
    expect(monthlyCard).toHaveTextContent("اختيار الباقة");

    const lifetimeCard = screen.getByTestId("plan-card-lifetime");
    expect(screen.getByTestId("lifetime-limited-badge")).toHaveTextContent("عرض محدود");
    expect(lifetimeCard).toHaveTextContent("49.000دج");
    expect(lifetimeCard).toHaveTextContent("مدى الحياة");
    expect(lifetimeCard.querySelectorAll("li")).toHaveLength(3);
    expect(lifetimeCard.textContent).not.toContain("✓");

    const submitBtn = screen.getByTestId("open-shop-whatsapp-btn");
    expect(submitBtn).toHaveTextContent("إرسال طلب فتح المحل");
    expect(submitBtn.textContent).not.toContain("واتساب");

    const pwInput = screen.getByTestId("open-shop-password-input");
    expect(pwInput.className).toContain("pl-10");

    const expiredShop = {
      id: "expired-shop-1",
      name: "متجر التجربة المنتهية",
      phone: "+213555000111",
      pavilion: "dz" as const,
      city: "قسنطينة",
      isActive: true,
      isVip: false,
      referralCode: "HM-EXP1",
      packageType: "free_trial" as const,
      planName: "الباقة المجانية — هدية الترحيب (30 يوماً)",
      trialDays: 30,
      trialEndsAt: "2026-01-01T00:00:00.000Z",
      maxProducts: 30,
      isTrialExpired: true,
      subscriptionPaidMonth: null,
      monthlyPlanPriceDzd: 15000,
      activeReferredCount: 0,
      hasReferralDiscount30: false,
      discountedMonthlyFeeDzd: 15000,
      commissionType: "percentage" as const,
      commissionValue: 5,
      commissionCurrency: "DZD",
      deliveredSalesTotal: 12000,
      dueCommission: 600,
      paidCommission: 0,
      remainingCommission: 600,
      managerUsername: "exp_owner",
      managerDisplayName: "سمير",
      managerActive: true,
      createdAt: "2025-12-01T07:00:00.000Z",
      updatedAt: "2025-12-01T07:00:00.000Z",
    };

    getMallOwnerOverviewMock.mockResolvedValue({
      shops: [expiredShop],
      totals: { totalDue: 600, totalPaid: 0, totalRemaining: 600, currency: "DZD" },
    });
    extendMallShopTrialMock.mockResolvedValue({
      shop: { ...expiredShop, isTrialExpired: false, trialEndsAt: "2027-02-01T00:00:00.000Z" },
      overview: {
        shops: [{ ...expiredShop, isTrialExpired: false, trialEndsAt: "2027-02-01T00:00:00.000Z" }],
        totals: { totalDue: 600, totalPaid: 0, totalRemaining: 600, currency: "DZD" },
      },
    });

    const rootRoute = createRootRoute({
      component: () => (
        <QueryClientProvider client={queryClient}>
          <LanguageProvider>
            <Outlet />
          </LanguageProvider>
        </QueryClientProvider>
      ),
    });
    const mallRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/",
      component: () => (
        <MallOwnerDashboard
          session={{
            token: "owner-token-1234567890",
            username: "mall_owner",
            displayName: "صاحب المول",
            role: "mall_owner",
            shopId: null,
          }}
          onLogout={vi.fn()}
        />
      ),
    });
    const testRouter = createRouter({
      routeTree: rootRoute.addChildren([mallRoute]),
      history: createMemoryHistory({ initialEntries: ["/"] }),
    });
    await testRouter.load();

    render(<RouterProvider router={testRouter} />);

    expect(await screen.findByTestId("expired-trial-shops-section")).toBeInTheDocument();
    expect(screen.getByTestId("shop-delivered-sales-expired-shop-1")).toHaveTextContent("12");
    expect(screen.getByTestId("shop-due-commission-expired-shop-1")).toHaveTextContent("600");

    fireEvent.click(screen.getByTestId("extend-trial-expired-shop-1"));
    await waitFor(() => {
      expect(extendMallShopTrialMock).toHaveBeenCalled();
      expect(extendMallShopTrialMock.mock.calls[0]?.[0]).toEqual({
        data: {
          token: "owner-token-1234567890",
          shopId: "expired-shop-1",
          extraDays: FREE_TRIAL_DAYS,
        },
      });
    });

    // Verify AdminDashboard renders read-only banner & disables write triggers when expired
    const expiredStatus = {
      packageType: "free_trial" as const,
      planName: "الباقة المجانية — هدية الترحيب (30 يوماً)",
      trialDays: 30,
      trialEndsAt: "2026-01-01T00:00:00.000Z",
      maxProducts: 30,
      isTrialExpired: true,
    };
    getShopSubscriptionStatusMock.mockResolvedValue(expiredStatus);

    const merchantRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: "/merchant-check",
      component: () => (
        <MarketProvider>
          <ShippingConfigProvider>
            <AdminDashboard
              initialProducts={[]}
              session={{
                token: "merchant-token-1234567890",
                username: "exp_owner",
                displayName: "سمير",
                role: "shop_owner",
                shopId: "expired-shop-1",
                shopName: "متجر التجربة المنتهية",
                subscription: expiredStatus,
              }}
              onLogout={vi.fn()}
            />
          </ShippingConfigProvider>
        </MarketProvider>
      ),
    });
    const merchantRouter = createRouter({
      routeTree: rootRoute.addChildren([merchantRoute]),
      history: createMemoryHistory({ initialEntries: ["/merchant-check"] }),
    });
    await merchantRouter.load();
    render(<RouterProvider router={merchantRouter} />);

    const expiredBanner = await screen.findByTestId("trial-expired-readonly-banner");
    expect(expiredBanner).toHaveTextContent(
      "انتهت الفترة التجريبية المجانية، يرجى الترقية إلى باقة مدفوعة للاستمرار",
    );
    expect(screen.getByTestId("add-model-btn")).toBeDisabled();
    expect(screen.getByTestId("quick-barcode-pos-btn")).toBeDisabled();
  });

  it("enables merchant password recovery using secret recovery code and rejects incorrect code", async () => {
    const username = `recovery_user_${Date.now()}`;
    const initialPass = "OldPassword#123";
    const customRecoveryCode = "SEC-778899";

    const reg = await commerceRepo.registerPendingShop({
      ownerName: "ياسين",
      shopName: "متجر الهدى",
      pavilion: "dz",
      city: "الجزائر",
      specialty: "عطور",
      phone: "+213555990011",
      planId: "monthly",
      username,
      password: initialPass,
      recoveryCode: customRecoveryCode,
    });

    expect(reg.recoveryCode).toBe(customRecoveryCode);

    // Activate shop so merchant can login
    await commerceRepo.setShopActive(reg.shopId, true);

    // Merchant logs in with initial password
    const auth1 = await commerceRepo.authenticateStaff(username, initialPass);
    expect(auth1.username).toBe(username);

    // Wrong recovery code is rejected
    await expect(
      commerceRepo.resetStaffPasswordWithRecoveryCode({
        username,
        recoveryCode: "WRONG-CODE",
        newPassword: "BrandNewPassword#999",
      }),
    ).rejects.toThrow("الرمز السري للاسترجاع غير صحيح");

    // Correct recovery code resets password successfully
    const resetRes = await commerceRepo.resetStaffPasswordWithRecoveryCode({
      username,
      recoveryCode: customRecoveryCode,
      newPassword: "BrandNewPassword#999",
    });
    expect(resetRes.success).toBe(true);

    // Old password no longer works
    await expect(commerceRepo.authenticateStaff(username, initialPass)).rejects.toThrow();

    // New password authenticates successfully
    const auth2 = await commerceRepo.authenticateStaff(username, "BrandNewPassword#999");
    expect(auth2.username).toBe(username);
  });
});
