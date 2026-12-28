import { describe, expect, it, vi } from "vitest";
import { languageOptions } from "@/components/language-provider";
import { detectOrderSourceFromUrl } from "@/lib/attribution";
import type { OrderReceipt, Product } from "@/lib/catalog";
import { isPreviewAdminBypassEnabled } from "@/lib/admin.server";
import {
  DEFAULT_SHOP_ID,
  assertAuthorizedSession,
  assertMallOwnerSession,
  assertShopSession,
  commerceRepo,
  computeCommissionAmount,
  computeNouveauSolde,
  ensureMallOwnerInitialized,
  hashStaffPassword,
  verifyStaffPassword,
} from "@/lib/commerce-repository.server";
import { buildBonDeVenteWhatsappUrl } from "@/lib/bon-de-vente-pdf";
import {
  applyStockTransitionForOrder,
  buildAnalyticsReport,
  getOrInitInventory,
  getPublicPixelSettings,
  getPublicShopPixelsMap,
  recordOrderInSalesLedger,
  saveInventoryRecord,
  savePixelSettings,
} from "@/lib/operations-store.server";
import { validateSheetsWebhookUrl } from "@/lib/sheets.server";
import { CORE_ORDER_STATUSES, SHIPMENT_STATUS_LABELS } from "@/lib/shipping";

function sampleReceipt(overrides: Partial<OrderReceipt> = {}): OrderReceipt {
  return {
    order_number: "HH-INV1",
    shop_name: "محل الياسمين",
    phone: "0555998877",
    country: "الجزائر",
    wilaya: "16 — الجزائر",
    order_mode: "retail",
    created_at: new Date().toISOString(),
    items: [
      {
        product_id: "00000000-0000-4000-8000-000000000111",
        code: "HH-01",
        name: "فستان ساتان",
        quantity: 2,
        sale_mode: "retail",
        pieces_per_series: 1,
        unit_price: 2500,
        total_pieces: 2,
        total_amount: 5000,
      },
    ],
    total_series: 0,
    total_pieces: 2,
    total_amount: 5000,
    shipping_cost: 500,
    grand_total: 5500,
    currency: "DZD",
    ...overrides,
  };
}

describe("Commerce accounting, RBAC, attribution & 5 languages", () => {
  it("exposes Arabic, French, English, Turkish, and Simplified Chinese languages cleanly", () => {
    const codes = languageOptions.map((o) => o.value);
    expect(codes).toEqual(["ar", "fr", "en", "tr", "zh"]);
  });

  it("defines the 5 core order statuses including new and returned", () => {
    expect(CORE_ORDER_STATUSES).toEqual(["new", "confirmed", "shipped", "delivered", "returned"]);
    expect(SHIPMENT_STATUS_LABELS.new).toBe("جديد");
    expect(SHIPMENT_STATUS_LABELS.returned).toContain("مرتجع");
  });

  it("generates unique sequential invoice numbers and computes Nouveau Solde accurately", () => {
    const first = commerceRepo.nextFactureNumber();
    const second = commerceRepo.nextFactureNumber();
    expect(first).not.toBe(second);
    expect(first).toMatch(/^BV-\d{4}-\d{5}$/);

    expect(computeNouveauSolde(2000, 5500, 3000)).toBe(4500);
    expect(computeNouveauSolde(0, 5500, 5500)).toBe(0);

    const inv1 = commerceRepo.createOrGetInvoiceFromOrder(
      sampleReceipt({ order_number: "HH-ACCT-1", phone: "0554112233", grand_total: 5000 }),
      "system",
      DEFAULT_SHOP_ID,
    );
    expect(inv1.ancienSolde).toBe(0);
    expect(inv1.nouveauSolde).toBe(5000);

    const updated1 = commerceRepo.updateInvoiceVersement(
      "HH-ACCT-1",
      2000,
      "Acompte",
      "shop_manager",
      DEFAULT_SHOP_ID,
    );
    expect(updated1.nouveauSolde).toBe(3000);

    // Second invoice inherits customer's Ancien Solde = 3000 within the same shop!
    const inv2 = commerceRepo.createOrGetInvoiceFromOrder(
      sampleReceipt({ order_number: "HH-ACCT-2", phone: "0554112233", grand_total: 4000 }),
      "system",
      DEFAULT_SHOP_ID,
    );
    expect(inv2.ancienSolde).toBe(3000);
    expect(inv2.nouveauSolde).toBe(7000);

    const ledger = commerceRepo.getCustomerLedger(inv2.customerPhoneKey, DEFAULT_SHOP_ID);
    expect(ledger?.currentBalance).toBe(7000);
    expect(ledger?.payments.length).toBeGreaterThanOrEqual(3);
  });

  it("hashes staff passwords with bcryptjs and enforces shop_owner -> shop_manager -> staff RBAC strictly", async () => {
    const hash = hashStaffPassword("StrongPass!123");
    expect(hash).not.toContain("StrongPass!123");
    expect(hash).toMatch(/^\$2[aby]\$/);
    expect(verifyStaffPassword("StrongPass!123", hash)).toBe(true);
    expect(verifyStaffPassword("WrongPass!123", hash)).toBe(false);

    const createdAgent = await commerceRepo.createStaff(
      {
        username: "agent_test",
        displayName: "موظف تجريبي",
        role: "order_agent",
        password: "AgentPassword99",
      },
      DEFAULT_SHOP_ID,
    );
    expect(createdAgent.role).toBe("order_agent");

    const createdManager = await commerceRepo.createStaff(
      {
        username: "mgr_test",
        displayName: "مدير عمليات",
        role: "shop_manager",
        password: "ManagerPassword99",
      },
      DEFAULT_SHOP_ID,
    );
    expect(createdManager.role).toBe("shop_manager");

    // shop_owner cannot create another shop_owner via createStaff (runtime validation)
    await expect(
      commerceRepo.createStaff(
        {
          username: "illegal_owner",
          displayName: "مالك غير مسموح",
          role: "shop_owner" as unknown as "shop_manager",
          password: "OwnerPassword99",
        },
        DEFAULT_SHOP_ID,
      ),
    ).rejects.toThrow();

    const session = await commerceRepo.authenticateStaff("agent_test", "AgentPassword99");
    expect(session.role).toBe("order_agent");
    expect(session.shopId).toBe(DEFAULT_SHOP_ID);

    await expect(
      assertAuthorizedSession(session.token, ["shop_manager", "order_agent"]),
    ).resolves.toBeTruthy();
    await expect(
      assertAuthorizedSession(session.token, ["shop_manager", "accountant"]),
    ).rejects.toThrow();
    await expect(assertMallOwnerSession(session.token)).rejects.toThrow();

    const mgrSession = await commerceRepo.authenticateStaff("mgr_test", "ManagerPassword99");
    await expect(assertShopSession(mgrSession.token, ["shop_manager"])).resolves.toBeTruthy();
    // shop_manager MUST be denied shop_owner-only privileges (capital, profit, staff management)
    await expect(assertShopSession(mgrSession.token, ["shop_owner"])).rejects.toThrow();

    commerceRepo.revokeSession(session.token);
    await expect(assertAuthorizedSession(session.token, ["order_agent"])).rejects.toThrow();

    // ensureMallOwnerInitialized safely no-ops without Supabase env in test runtime
    const initRes = await ensureMallOwnerInitialized();
    expect(initRes.created).toBe(false);
  });

  it("strictly isolates mall_owner from all shop data, assigns shop_owner, and calculates commissions automatically", async () => {
    const ownerSession = commerceRepo.createMallOwnerSession("صاحب المول");

    // mall_owner CAN access mall owner overview, CANNOT access ANY shop data endpoint
    await expect(assertMallOwnerSession(ownerSession.token)).resolves.toBeTruthy();
    await expect(assertShopSession(ownerSession.token, ["shop_owner"])).rejects.toThrow();
    await expect(assertShopSession(ownerSession.token, ["shop_manager"])).rejects.toThrow();
    await expect(assertShopSession(ownerSession.token, ["order_agent"])).rejects.toThrow();
    await expect(assertShopSession(ownerSession.token, ["accountant"])).rejects.toThrow();

    // Create two isolated shops: mall_owner assigns shop_owner accounts for each
    const shopA = await commerceRepo.createShopWithManager({
      name: "بوتيك الأناقة",
      phone: "+213555111222",
      pavilion: "dz",
      city: "وهران",
      commissionType: "percentage",
      commissionValue: 10,
      commissionCurrency: "DZD",
      managerDisplayName: "ليلى",
      managerUsername: "elegance_mgr",
      managerPassword: "ManagerPassword!1",
    });

    const shopB = await commerceRepo.createShopWithManager({
      name: "محل النجوم",
      phone: "+213555333444",
      pavilion: "tr",
      city: "قسنطينة",
      commissionType: "fixed_per_order",
      commissionValue: 350,
      commissionCurrency: "DZD",
      managerDisplayName: "كريم",
      managerUsername: "stars_mgr",
      managerPassword: "ManagerPassword!2",
    });

    expect(computeCommissionAmount("percentage", 10, 8000)).toBe(800);
    expect(computeCommissionAmount("fixed_per_order", 350, 8000)).toBe(350);

    // Deliver two orders for shop A (10% of 8000 = 800, 10% of 2000 = 200) and one for shop B (fixed 350)
    commerceRepo.syncOrderCommission("HH-COMM-A1", "delivered", new Map([[shopA.id, 8000]]));
    commerceRepo.syncOrderCommission("HH-COMM-A2", "delivered", new Map([[shopA.id, 2000]]));
    commerceRepo.syncOrderCommission("HH-COMM-B1", "delivered", new Map([[shopB.id, 5000]]));

    // Record payout of 300 DZD from shop A
    await commerceRepo.recordCommissionPayment(
      { shopId: shopA.id, amount: 300, note: "دفعة أولى" },
      "صاحب المول",
    );

    // Now mark HH-COMM-A2 as returned -> its 200 DZD commission MUST be voided!
    commerceRepo.syncOrderCommission("HH-COMM-A2", "returned", new Map([[shopA.id, 2000]]));

    const overview = await commerceRepo.getMallOwnerOverview();
    const summaryA = overview.shops.find((s) => s.id === shopA.id)!;
    const summaryB = overview.shops.find((s) => s.id === shopB.id)!;

    expect(summaryA.dueCommission).toBe(800);
    expect(summaryA.paidCommission).toBe(300);
    expect(summaryA.remainingCommission).toBe(500);
    expect(summaryB.dueCommission).toBe(350);
    expect(summaryB.remainingCommission).toBe(350);

    // Verify ZERO leakage of orders, order counts, customers, products, debts, or sales fields
    const forbiddenKeys = [
      "orders",
      "orderCount",
      "ordersCount",
      "ordersTodayCount",
      "customers",
      "products",
      "debts",
      "sales",
      "invoices",
      "totalSales",
    ];
    for (const key of forbiddenKeys) {
      expect(summaryA).not.toHaveProperty(key);
      expect(overview.totals).not.toHaveProperty(key);
    }

    // Verify cross-shop isolation: shop A invoice & customer are invisible to shop B
    commerceRepo.createOrGetInvoiceFromOrder(
      sampleReceipt({ order_number: "HH-ISO-A", phone: "0550990011" }),
      "system",
      shopA.id,
    );
    expect(commerceRepo.listInvoices(shopA.id).length).toBeGreaterThanOrEqual(1);
    expect(commerceRepo.listInvoices(shopB.id)).toHaveLength(0);
    expect(commerceRepo.listCustomerLedgers(shopB.id)).toHaveLength(0);
    expect(commerceRepo.getInvoiceByOrderNumber("HH-ISO-A", shopB.id)).toBeNull();

    // Verify per-shop Google Sheets webhook isolation
    commerceRepo.setSheetsWebhookUrl(shopA.id, "https://script.google.com/macros/s/shopA/exec");
    expect(commerceRepo.getSheetsWebhookUrl(shopB.id)).toBe("");

    // shop_owner account created by mall_owner authenticates with role="shop_owner"
    const shopOwnerSession = await commerceRepo.authenticateStaff(
      "elegance_mgr",
      "ManagerPassword!1",
    );
    expect(shopOwnerSession.role).toBe("shop_owner");
    await expect(assertShopSession(shopOwnerSession.token, ["shop_owner"])).resolves.toBeTruthy();

    // shop_owner cannot modify or disable their own shop_owner account via updateStaff
    const shopAStaff = await commerceRepo.listStaff(shopA.id);
    const shopOwnerRecord = shopAStaff.find((s) => s.role === "shop_owner");
    expect(shopOwnerRecord).toBeTruthy();
    await expect(
      commerceRepo.updateStaff(shopOwnerRecord!.id, { isActive: false }, shopA.id),
    ).rejects.toThrow();

    // Deactivating shop A immediately revokes active sessions and blocks re-login
    await commerceRepo.setShopActive(shopA.id, false);
    await expect(assertShopSession(shopOwnerSession.token, ["shop_owner"])).rejects.toThrow();
    await expect(
      commerceRepo.authenticateStaff("elegance_mgr", "ManagerPassword!1"),
    ).rejects.toThrow();
  });

  it("detects order source (facebook, tiktok, direct) accurately", () => {
    expect(detectOrderSourceFromUrl("?fbclid=IwAR123", "")).toBe("facebook");
    expect(detectOrderSourceFromUrl("?utm_source=tiktok", "")).toBe("tiktok");
    expect(detectOrderSourceFromUrl("", "https://www.instagram.com/")).toBe("facebook");
    expect(detectOrderSourceFromUrl("", "")).toBe("direct");
  });

  it("validates Google Sheets webhook URLs against SSRF and non-HTTPS hosts", () => {
    expect(validateSheetsWebhookUrl("https://script.google.com/macros/s/abc123/exec").valid).toBe(
      true,
    );
    expect(validateSheetsWebhookUrl("http://script.google.com/macros/s/abc123/exec").valid).toBe(
      false,
    );
    expect(validateSheetsWebhookUrl("https://localhost:3000/hook").valid).toBe(false);
    expect(validateSheetsWebhookUrl("https://169.254.169.254/latest/meta-data").valid).toBe(false);
    expect(validateSheetsWebhookUrl("https://evil.example.com/steal").valid).toBe(false);
    expect(validateSheetsWebhookUrl("").valid).toBe(true);
  });

  it("restores stock when order transitions to returned", () => {
    const product: Product = {
      id: "00000000-0000-4000-8000-000000000777",
      code: "HH-94",
      name: "منتج مرتجع",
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
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveInventoryRecord({ code: "HH-94", stockQty: 10, purchaseCostDzd: 1000 }, [product]);
    const rec = sampleReceipt({
      order_number: "HH-RET1",
      items: [
        {
          product_id: product.id,
          code: product.code,
          name: product.name,
          quantity: 4,
          sale_mode: "retail",
          pieces_per_series: 1,
          unit_price: 2500,
          total_pieces: 4,
          total_amount: 10000,
        },
      ],
    });
    recordOrderInSalesLedger(rec, new Map([[product.code, product]]), DEFAULT_SHOP_ID);
    applyStockTransitionForOrder("HH-RET1", "confirmed", [product]);
    expect(getOrInitInventory(product).stockQty).toBe(6);

    applyStockTransitionForOrder("HH-RET1", "returned", [product]);
    expect(getOrInitInventory(product).stockQty).toBe(10);
  });

  it("disables passwordless preview bypass in production and seeds preview demo data idempotently", async () => {
    vi.stubEnv("NODE_ENV", "production");
    expect(isPreviewAdminBypassEnabled()).toBe(false);

    vi.stubEnv("NODE_ENV", "development");
    expect(isPreviewAdminBypassEnabled()).toBe(true);
    vi.unstubAllEnvs();

    commerceRepo.seedPreviewDemoData();
    const firstSnapshot = await commerceRepo.getMallOwnerOverview();
    expect(firstSnapshot.totals.totalDue).toBeGreaterThan(0);
    expect(firstSnapshot.totals.totalPaid).toBeGreaterThan(0);
    expect(firstSnapshot.totals.totalRemaining).toBe(
      Number((firstSnapshot.totals.totalDue - firstSnapshot.totals.totalPaid).toFixed(2)),
    );

    // Calling twice must NOT duplicate payments or commissions
    commerceRepo.seedPreviewDemoData();
    const secondSnapshot = await commerceRepo.getMallOwnerOverview();
    expect(secondSnapshot.totals.totalDue).toBe(firstSnapshot.totals.totalDue);
    expect(secondSnapshot.totals.totalPaid).toBe(firstSnapshot.totals.totalPaid);
  });

  it("counts direct POS sales in shop reports & debts, deducts stock, and NEVER accrues mall commission", async () => {
    const posShopId = "atelier-djurdjura-dz";
    const beforeOverview = await commerceRepo.getMallOwnerOverview();
    const beforeDue = beforeOverview.shops.find((s) => s.id === posShopId)!.dueCommission;

    const product: Product = {
      id: "00000000-0000-4000-8000-000000000888",
      code: "HH-POS1",
      name: "مئزر قطن مباشر",
      category: "clothing",
      subcategory: "women",
      fabric: "قطن",
      colors: ["أسود"],
      color_values: ["#000000"],
      series_sizes: "S / M / L",
      pieces_per_series: 1,
      unit_price: 2000,
      retail_price: 2000,
      wholesale_price: 1800,
      sale_mode: "retail",
      status: "available",
      tags: [],
      images: ["https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400"],
      is_active: true,
      sort_order: 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    saveInventoryRecord({ code: "HH-POS1", stockQty: 8, purchaseCostDzd: 1200 }, [product]);

    const posReceipt = sampleReceipt({
      order_number: "POS-TEST01",
      shop_name: "زبون المحل",
      phone: "0557778899",
      shipping_cost: 0,
      total_amount: 6000,
      grand_total: 6000,
      items: [
        {
          product_id: product.id,
          code: product.code,
          name: product.name,
          quantity: 3,
          sale_mode: "retail",
          pieces_per_series: 1,
          unit_price: 2000,
          total_pieces: 3,
          total_amount: 6000,
        },
      ],
    });

    // Invoice + partial payment (2500 paid -> 3500 debt)
    commerceRepo.createOrGetInvoiceFromOrder(posReceipt, "مدير المحل", posShopId);
    const updatedInv = commerceRepo.updateInvoiceVersement(
      "POS-TEST01",
      2500,
      "دفعة بيع مباشر",
      "مدير المحل",
      posShopId,
    );
    expect(updatedInv.nouveauSolde).toBe(3500);

    // Stock deduction + shop analytics report
    recordOrderInSalesLedger(posReceipt, new Map([[product.code, product]]), posShopId);
    applyStockTransitionForOrder("POS-TEST01", "delivered", [product]);
    expect(getOrInitInventory(product).stockQty).toBe(5);

    const report = buildAnalyticsReport([product], posShopId);
    expect(report.summary.activeOrdersCount).toBeGreaterThanOrEqual(1);
    expect(report.summary.revenueByCurrency["DZD"]).toBe(6000);
    expect(report.summary.totalProfitDzd).toBe(2400);

    // Attempting to sync mall commission for POS-* MUST be a no-op!
    commerceRepo.syncOrderCommission("POS-TEST01", "delivered", new Map([[posShopId, 6000]]));
    const afterOverview = await commerceRepo.getMallOwnerOverview();
    const afterDue = afterOverview.shops.find((s) => s.id === posShopId)!.dueCommission;
    expect(afterDue).toBe(beforeDue);
  });

  it("exposes per-shop Meta/TikTok Pixel IDs and per-shop Bon/Bordereau metadata cleanly", async () => {
    savePixelSettings(
      { metaPixelId: "111222333444", tiktokPixelId: "CTIKTOK1111" },
      "dar-hadjer-dz",
    );
    savePixelSettings(
      { metaPixelId: "555666777888", tiktokPixelId: "CTIKTOK2222" },
      "atelier-djurdjura-dz",
    );

    const map = getPublicShopPixelsMap();
    expect(map["dar-hadjer-dz"]).toEqual({
      metaPixelId: "111222333444",
      tiktokPixelId: "CTIKTOK1111",
    });
    expect(map["atelier-djurdjura-dz"]).toEqual({
      metaPixelId: "555666777888",
      tiktokPixelId: "CTIKTOK2222",
    });
    expect(getPublicPixelSettings("dar-hadjer-dz").metaPixelId).toBe("111222333444");
    expect(getPublicPixelSettings("atelier-djurdjura-dz").tiktokPixelId).toBe("CTIKTOK2222");

    const shop = (await commerceRepo.getShop("atelier-djurdjura-dz"))!;
    expect(shop.name.length).toBeGreaterThan(0);
    expect(shop.phone.length).toBeGreaterThan(0);
    expect(shop.city.length).toBeGreaterThan(0);

    const inv = commerceRepo.createOrGetInvoiceFromOrder(
      sampleReceipt({ order_number: "HH-META-1", phone: "0556001122" }),
      "system",
      shop.id,
    );
    const waUrl = buildBonDeVenteWhatsappUrl(inv, {
      name: shop.name,
      wilaya: shop.city,
      phone: shop.phone,
    });
    expect(decodeURIComponent(waUrl)).toContain(shop.name);
    expect(decodeURIComponent(waUrl)).toContain(inv.factureNumber);
  });
});
