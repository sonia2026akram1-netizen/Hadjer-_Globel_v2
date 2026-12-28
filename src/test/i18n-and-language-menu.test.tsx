import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FloatingActions } from "@/components/floating-actions";
import { LanguageMenuButton } from "@/components/language-menu-button";
import { LanguageProvider, useLanguage } from "@/components/language-provider";
import { MarketProvider } from "@/components/market-provider";
import { OfflineIndicator } from "@/components/offline-indicator";
import { OpenShopDialog } from "@/components/open-shop-dialog";
import { PavilionShopsSection } from "@/components/pavilion-shops-section";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import { SiteHeader } from "@/components/site-header";
import { StoreHero } from "@/components/store-hero";
import { HowItWorks } from "@/components/store-sections";
import { StoreProvider } from "@/components/store-provider";
import { CUSTOMER_QUICK_REPLIES_I18N, SELLER_QUICK_REPLIES_I18N } from "@/lib/chat";
import { INITIAL_MALL_SHOPS } from "@/lib/mall";
import { INVOICE_COPY } from "@/lib/official-invoice";
import {
  DEMO_PRODUCT_NAMES,
  TRANSLATIONS,
  localizeAlgerianDelivery,
  localizeCategory,
  localizeColor,
  localizeCountryName,
  localizeFabric,
  localizeHighlightTag,
  localizeOrderSource,
  localizePavilion,
  localizeProductName,
  localizeReferralAlert,
  localizeRentalPlan,
  localizeSaleMode,
  localizeSeriesSizes,
  localizeShipmentStatus,
  localizeShop,
  localizeStaffRole,
  localizeStatus,
} from "@/lib/translations";

function LanguageProbe() {
  const { locale, dir, t } = useLanguage();
  return (
    <div>
      <LanguageMenuButton />
      <span data-testid="probe-locale">{locale}</span>
      <span data-testid="probe-dir">{dir}</span>
      <span data-testid="probe-owner">{t("ownerTitle")}</span>
      <span data-testid="probe-shop">{t("addModelBtn")}</span>
      <span data-testid="probe-orders">{t("ordersWorkbenchTitle")}</span>
    </div>
  );
}

describe("Single circular language dropdown, full translation & RTL/LTR flipping", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
  });

  it("renders SiteHeader with attached 64px logo, cart, single language button, and menu containing track & favorites", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <MarketProvider>
            <ShippingConfigProvider>
              <StoreProvider>
                <SiteHeader onSelectPavilion={vi.fn()} onOpenRentShop={vi.fn()} />
              </StoreProvider>
            </ShippingConfigProvider>
          </MarketProvider>
        </LanguageProvider>
      </QueryClientProvider>,
    );

    const homeLink = screen.getByRole("link", { name: TRANSLATIONS.ar["brandHomeAria"] });
    const logoImg = homeLink.querySelector("img");
    expect(logoImg?.getAttribute("src")).toBe("/assets/aistudio/hadjer-mall-header_e44629df.png");
    expect(logoImg?.className).toContain("h-16");
    expect(logoImg?.className).toContain("w-auto");
    expect(logoImg?.className).toContain("object-contain");

    // Cart, language trigger, and menu button stay on the header bar
    expect(screen.getByRole("button", { name: /سلة الطلب/ })).toBeTruthy();
    const triggers = screen.getAllByTestId("language-menu-trigger");
    expect(triggers).toHaveLength(1);
    expect(triggers[0]!.textContent).toContain("AR");

    const menuTrigger = screen.getByTestId("header-menu-trigger");
    expect(screen.queryByTestId("menu-favorites")).toBeNull();
    expect(screen.queryByTestId("menu-track-shipment")).toBeNull();

    // Logo bar stays locked to dir="rtl" (logo far right, cart/language/menu far left) in AR, FR, and EN
    const logoBar = screen.getByTestId("header-logo-bar");
    expect(logoBar.getAttribute("dir")).toBe("rtl");

    // Open menu drawer and verify all 8 ordered items, collapsible tree, and active-page highlight
    window.history.pushState({}, "", "/services");
    fireEvent.click(menuTrigger);
    expect(await screen.findByTestId("menu-account")).toBeTruthy();
    const treeToggle = screen.getByTestId("menu-shops-products-toggle");
    expect(treeToggle.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByTestId("menu-shops-products-tree")).toBeNull();
    fireEvent.click(treeToggle);
    expect(treeToggle.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByTestId("menu-shops-products-tree")).toBeTruthy();

    expect(screen.getByTestId("menu-track-shipment")).toBeTruthy();
    expect(screen.getByTestId("menu-favorites")).toBeTruthy();
    expect(screen.getByTestId("menu-services").getAttribute("aria-current")).toBe("page");
    expect(screen.getByTestId("menu-about")).toBeTruthy();
    expect(screen.getByTestId("menu-support")).toBeTruthy();
    expect(screen.getByTestId("menu-help")).toBeTruthy();
    const mallAdminLink = screen.getByTestId("menu-mall-admin");
    expect(mallAdminLink.getAttribute("href")).toBe("/admin");
    expect(mallAdminLink.textContent).toContain("إدارة المول");
    window.history.pushState({}, "", "/");
    fireEvent.keyDown(document.body, { key: "Escape", code: "Escape" });

    // Switch to French: page flips LTR, logo bar stays RTL
    fireEvent.keyDown(triggers[0]!, { key: "Enter", code: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /Français/ }));
    await waitFor(() => {
      expect(document.documentElement.dir).toBe("ltr");
      expect(logoBar.getAttribute("dir")).toBe("rtl");
    });

    // Switch to English: page stays LTR, logo bar stays RTL
    fireEvent.keyDown(triggers[0]!, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /English/ }));
    await waitFor(() => {
      expect(document.documentElement.dir).toBe("ltr");
      expect(logoBar.getAttribute("dir")).toBe("rtl");
    });

    // Switch to Turkish: page stays LTR, logo bar stays RTL
    fireEvent.keyDown(triggers[0]!, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /Türkçe/ }));
    await waitFor(() => {
      expect(document.documentElement.dir).toBe("ltr");
      expect(document.documentElement.lang).toBe("tr");
      expect(logoBar.getAttribute("dir")).toBe("rtl");
      expect(triggers[0]!.textContent).toContain("TR");
    });

    // Switch to Simplified Chinese: page stays LTR, logo bar stays RTL
    fireEvent.keyDown(triggers[0]!, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /简体中文/ }));
    await waitFor(() => {
      expect(document.documentElement.dir).toBe("ltr");
      expect(document.documentElement.lang).toBe("zh");
      expect(logoBar.getAttribute("dir")).toBe("rtl");
      expect(triggers[0]!.textContent).toContain("ZH");
    });
  });

  it("opens vertical gold/black dropdown with AR/FR/EN, switches full UI & dir, and auto-closes", async () => {
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    );

    expect(screen.getByTestId("probe-locale").textContent).toBe("ar");
    expect(screen.getByTestId("probe-dir").textContent).toBe("rtl");
    expect(document.documentElement.dir).toBe("rtl");
    expect(screen.getByTestId("probe-owner").textContent).toBe("لوحة صاحب المول");

    const trigger = screen.getByTestId("language-menu-trigger");
    fireEvent.keyDown(trigger, { key: "Enter", code: "Enter" });

    const frOption = await screen.findByRole("menuitem", { name: /Français/ });
    expect(screen.getByRole("menuitem", { name: /العربية/ })).toBeTruthy();
    expect(screen.getByRole("menuitem", { name: /English/ })).toBeTruthy();

    fireEvent.click(frOption);

    await waitFor(() => {
      expect(screen.getByTestId("probe-locale").textContent).toBe("fr");
      expect(screen.getByTestId("probe-dir").textContent).toBe("ltr");
      expect(document.documentElement.dir).toBe("ltr");
      expect(document.documentElement.lang).toBe("fr");
      expect(screen.getByTestId("probe-owner").textContent).toBe(TRANSLATIONS.fr["ownerTitle"]);
      expect(screen.getByTestId("probe-shop").textContent).toBe(TRANSLATIONS.fr["addModelBtn"]);
      expect(screen.getByTestId("probe-orders").textContent).toBe(
        TRANSLATIONS.fr["ordersWorkbenchTitle"],
      );
      expect(trigger.textContent).toContain("FR");
      expect(screen.queryByRole("menuitem", { name: /Français/ })).toBeNull();
    });

    // Switch to English
    fireEvent.keyDown(trigger, { key: "ArrowDown", code: "ArrowDown" });
    const enOption = await screen.findByRole("menuitem", { name: /English/ });
    fireEvent.click(enOption);

    await waitFor(() => {
      expect(screen.getByTestId("probe-locale").textContent).toBe("en");
      expect(screen.getByTestId("probe-dir").textContent).toBe("ltr");
      expect(document.documentElement.lang).toBe("en");
      expect(screen.getByTestId("probe-owner").textContent).toBe(TRANSLATIONS.en["ownerTitle"]);
      expect(screen.getByTestId("probe-shop").textContent).toBe(TRANSLATIONS.en["addModelBtn"]);
      expect(screen.getByTestId("probe-orders").textContent).toBe(
        TRANSLATIONS.en["ordersWorkbenchTitle"],
      );
      expect(trigger.textContent).toContain("EN");
      expect(screen.queryByRole("menuitem", { name: /English/ })).toBeNull();
    });
    // Switch to Turkish
    fireEvent.keyDown(trigger, { key: "ArrowDown", code: "ArrowDown" });
    const trOption = await screen.findByRole("menuitem", { name: /Türkçe/ });
    expect(screen.getByRole("menuitem", { name: /简体中文/ })).toBeTruthy();
    fireEvent.click(trOption);

    await waitFor(() => {
      expect(screen.getByTestId("probe-locale").textContent).toBe("tr");
      expect(screen.getByTestId("probe-dir").textContent).toBe("ltr");
      expect(document.documentElement.dir).toBe("ltr");
      expect(document.documentElement.lang).toBe("tr");
      expect(screen.getByTestId("probe-owner").textContent).toBe(TRANSLATIONS.tr["ownerTitle"]);
      expect(screen.getByTestId("probe-shop").textContent).toBe(TRANSLATIONS.tr["addModelBtn"]);
      expect(screen.getByTestId("probe-orders").textContent).toBe(
        TRANSLATIONS.tr["ordersWorkbenchTitle"],
      );
      expect(trigger.textContent).toContain("TR");
      expect(screen.queryByRole("menuitem", { name: /Türkçe/ })).toBeNull();
    });

    // Switch to Simplified Chinese
    fireEvent.keyDown(trigger, { key: "ArrowDown", code: "ArrowDown" });
    const zhOption = await screen.findByRole("menuitem", { name: /简体中文/ });
    fireEvent.click(zhOption);

    await waitFor(() => {
      expect(screen.getByTestId("probe-locale").textContent).toBe("zh");
      expect(screen.getByTestId("probe-dir").textContent).toBe("ltr");
      expect(document.documentElement.dir).toBe("ltr");
      expect(document.documentElement.lang).toBe("zh");
      expect(screen.getByTestId("probe-owner").textContent).toBe(TRANSLATIONS.zh["ownerTitle"]);
      expect(screen.getByTestId("probe-shop").textContent).toBe(TRANSLATIONS.zh["addModelBtn"]);
      expect(screen.getByTestId("probe-orders").textContent).toBe(
        TRANSLATIONS.zh["ordersWorkbenchTitle"],
      );
      expect(trigger.textContent).toContain("ZH");
      expect(screen.queryByRole("menuitem", { name: /简体中文/ })).toBeNull();
    });
  });

  it("maintains symmetric AR, FR, EN, TR, ZH keys across all translation dictionaries", () => {
    const arKeys = Object.keys(TRANSLATIONS.ar).sort();
    const locales = ["fr", "en", "tr", "zh"] as const;

    for (const loc of locales) {
      expect(Object.keys(TRANSLATIONS[loc]).sort()).toEqual(arKeys);
    }
    for (const key of arKeys) {
      for (const loc of ["ar", ...locales] as const) {
        expect(TRANSLATIONS[loc][key]?.trim().length).toBeGreaterThan(0);
      }
    }

    // Invoice copy symmetry across all 5 locales
    const invoiceArKeys = Object.keys(INVOICE_COPY.ar).sort();
    for (const loc of ["fr", "en", "tr", "zh"] as const) {
      expect(Object.keys(INVOICE_COPY[loc]).sort()).toEqual(invoiceArKeys);
    }

    // Chat quick replies symmetry across all 5 locales
    for (const loc of ["ar", "fr", "en", "tr", "zh"] as const) {
      expect(CUSTOMER_QUICK_REPLIES_I18N[loc]).toHaveLength(CUSTOMER_QUICK_REPLIES_I18N.ar.length);
      expect(SELLER_QUICK_REPLIES_I18N[loc]).toHaveLength(SELLER_QUICK_REPLIES_I18N.ar.length);
    }

    // Runtime localization helpers coverage for all 5 locales
    const pavilionIds = ["dz", "cn", "tr", "fr", "tn"] as const;
    for (const id of pavilionIds) {
      for (const loc of ["ar", ...locales] as const) {
        const res = localizePavilion(id, loc);
        expect(res.label.trim().length).toBeGreaterThan(0);
        expect(res.description.trim().length).toBeGreaterThan(0);
        expect(res.accentLabel.trim().length).toBeGreaterThan(0);
      }
    }
    for (const shop of INITIAL_MALL_SHOPS) {
      for (const loc of ["ar", ...locales] as const) {
        expect(localizeShop(shop, loc).name.trim().length).toBeGreaterThan(0);
      }
    }
    for (const loc of ["ar", ...locales] as const) {
      expect(localizeCountryName("DZ", loc, "الجزائر").trim().length).toBeGreaterThan(0);
      expect(localizeRentalPlan("monthly", loc).name.trim().length).toBeGreaterThan(0);
      expect(localizeAlgerianDelivery("standard", loc).label.trim().length).toBeGreaterThan(0);
      expect(localizeOrderSource("direct", loc).trim().length).toBeGreaterThan(0);
      expect(localizeSaleMode("retail", loc).trim().length).toBeGreaterThan(0);
      expect(localizeHighlightTag("جديد", loc).trim().length).toBeGreaterThan(0);
    }
    const demoCodes = Object.keys(DEMO_PRODUCT_NAMES.fr).sort();
    for (const loc of ["en", "tr", "zh"] as const) {
      expect(Object.keys(DEMO_PRODUCT_NAMES[loc]).sort()).toEqual(demoCodes);
      for (const code of demoCodes) {
        expect(DEMO_PRODUCT_NAMES[loc][code]?.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("localizes pavilions, shops, products, statuses, roles, and referral alerts across 5 languages", () => {
    expect(localizePavilion("dz", "fr").label).toBe("Pavillon Algérie");
    expect(localizePavilion("tr", "en").label).toBe("Turkey Pavilion");
    expect(localizePavilion("tr", "tr").label).toBe("Türkiye Pavilyonu");
    expect(localizePavilion("cn", "zh").label).toBe("中国馆");

    const dzShop = INITIAL_MALL_SHOPS.find((s) => s.id === "dar-hadjer-dz")!;
    expect(localizeShop(dzShop, "fr").name).toBe("Maison Hadjer Couture");
    expect(localizeShop(dzShop, "en").name).toBe("Dar Hadjer Fashion House");
    expect(localizeShop(dzShop, "tr").name).toBe("Dar Hadjer Moda Evi");
    expect(localizeShop(dzShop, "zh").name).toBe("哈杰尔高级女装店");

    expect(localizeStatus("new", "fr")).toBe("Nouveau");
    expect(localizeStatus("out_of_stock", "en")).toBe("Out of stock");
    expect(localizeStatus("new", "tr")).toBe("Yeni");
    expect(localizeStatus("out_of_stock", "zh")).toBe("已售罄");

    expect(localizeCategory("clothing", "tr")).toBe("Giyim");
    expect(localizeCategory("clothing", "zh")).toBe("服装");
    expect(localizeProductName({ code: "HH-01", name: "فستان سهرة" }, "tr")).not.toBe("فستان سهرة");
    expect(localizeProductName({ code: "HH-01", name: "فستان سهرة" }, "zh")).not.toBe("فستان سهرة");

    expect(localizeShipmentStatus("delivered", "en")).toBe("Delivered");
    expect(localizeShipmentStatus("delivered", "tr")).toBe("Teslim edildi");
    expect(localizeShipmentStatus("delivered", "zh")).toBe("已签收");

    expect(localizeStaffRole("order_agent", "fr")).toBe("Agent commandes");
    expect(localizeStaffRole("order_agent", "tr")).toBe("Sipariş Sorumlusu");
    expect(localizeStaffRole("order_agent", "zh")).toBe("订单专员");

    expect(localizeReferralAlert(2, "fr")).toContain("(2/3)");
    expect(localizeReferralAlert(2, "en")).toContain("(2/3)");
    expect(localizeReferralAlert(2, "tr")).toContain("(2/3)");
    expect(localizeReferralAlert(2, "zh")).toContain("(2/3)");
  });

  it("renders HowItWorks with localized gold step badges, distinct step animations, and corrected step2Text", async () => {
    render(
      <LanguageProvider>
        <LanguageMenuButton />
        <HowItWorks onOpenRentShop={vi.fn()} />
      </LanguageProvider>,
    );

    expect(screen.getByText("الخطوة الأولى")).toBeTruthy();
    expect(screen.getByText("الخطوة الثانية")).toBeTruthy();
    expect(screen.getByText("الخطوة الثالثة")).toBeTruthy();
    expect(screen.queryByText("01")).toBeNull();
    expect(screen.queryByText("02")).toBeNull();
    expect(screen.queryByText("03")).toBeNull();
    expect(
      screen.getByText(
        "يظهر محلك مباشرة داخل جناح بلدك مع تفاصيل السعر بالجملة أو التجزئة وكود كل منتج.",
      ),
    ).toBeTruthy();

    expect(screen.getByTestId("step-1").className).toContain("step-card-1");
    expect(screen.getByTestId("step-2").className).toContain("step-card-2");
    expect(screen.getByTestId("step-3").className).toContain("step-card-3");

    // Switch to French
    const trigger = screen.getByTestId("language-menu-trigger");
    fireEvent.keyDown(trigger, { key: "Enter", code: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /Français/ }));
    await waitFor(() => {
      expect(screen.getByText("Étape 1")).toBeTruthy();
      expect(screen.getByText("Étape 2")).toBeTruthy();
      expect(screen.getByText("Étape 3")).toBeTruthy();
    });

    // Switch to English
    fireEvent.keyDown(trigger, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /English/ }));
    await waitFor(() => {
      expect(screen.getByText("Step 1")).toBeTruthy();
      expect(screen.getByText("Step 2")).toBeTruthy();
      expect(screen.getByText("Step 3")).toBeTruthy();
    });
  });

  it("renders prominent black-and-gold pill enter-shop button in PavilionShopsSection across AR/FR/EN", async () => {
    render(
      <LanguageProvider>
        <LanguageMenuButton />
        <PavilionShopsSection
          pavilion="dz"
          shops={INITIAL_MALL_SHOPS}
          products={[]}
          activeShopId=""
          onSelectShop={vi.fn()}
          onOpenRentShop={vi.fn()}
        />
      </LanguageProvider>,
    );

    const enterBtn = screen.getByTestId("enter-shop-btn-dar-hadjer-dz");
    expect(enterBtn.textContent).toContain("دخول المحل");
    expect(enterBtn.className).toContain("rounded-full");
    expect(enterBtn.className).toContain("bg-ink");
    expect(enterBtn.className).toContain("border-gold");
    expect(enterBtn.className).toContain("text-gold");
    expect(enterBtn.className).toContain("font-bold");
    expect(enterBtn.className).toContain("hover:scale-105");

    const trigger = screen.getByTestId("language-menu-trigger");
    fireEvent.keyDown(trigger, { key: "Enter", code: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /Français/ }));
    await waitFor(() => {
      expect(enterBtn.textContent).toContain("Entrer");
    });

    fireEvent.keyDown(trigger, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /English/ }));
    await waitFor(() => {
      expect(enterBtn.textContent).toContain("Enter");
    });
  });

  it("renders bright pavilion cards without dark overlay, rotates 3 photos every 3s, and animates text", () => {
    vi.useFakeTimers();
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
      const { container } = render(
        <LanguageProvider>
          <StoreHero shops={INITIAL_MALL_SHOPS} products={[]} />
        </LanguageProvider>,
      );

      expect(container.querySelector(".pavilion-card-shade")).toBeNull();
      const dzCard = screen.getByTestId("pavilion-card-dz");
      const dzImgs = dzCard.querySelectorAll("img.pavilion-card-img");
      expect(dzImgs).toHaveLength(3);
      expect(dzImgs[0]!.className).toContain("opacity-100");
      expect(dzImgs[0]!.className).toContain("brightness-100");
      expect(dzImgs[1]!.className).toContain("opacity-0");
      expect(dzCard.querySelector(".pavilion-glass-footer")).toBeTruthy();
      expect(dzCard.querySelector(".pavilion-text-enter")).toBeTruthy();

      act(() => {
        vi.advanceTimersByTime(3000);
      });

      const updatedDzImgs = screen
        .getByTestId("pavilion-card-dz")
        .querySelectorAll("img.pavilion-card-img");
      expect(updatedDzImgs[0]!.className).toContain("opacity-0");
      expect(updatedDzImgs[1]!.className).toContain("opacity-100");
    } finally {
      globalThis.IntersectionObserver = prevIO;
      globalThis.ResizeObserver = prevRO;
      vi.useRealTimers();
    }
  });

  it("translates shop owners, names, descriptions, fabrics, colors, and sizes with zero Arabic leakage in fr/en/tr/zh", () => {
    const hasArabic = /[\u0600-\u06FF]/;
    const nonArabicLocales = ["fr", "en", "tr", "zh"] as const;

    for (const loc of nonArabicLocales) {
      for (const shop of INITIAL_MALL_SHOPS) {
        const localized = localizeShop(shop, loc);
        expect(localized.name).not.toMatch(hasArabic);
        expect(localized.owner).not.toMatch(hasArabic);
        expect(localized.city).not.toMatch(hasArabic);
        expect(localized.specialty).not.toMatch(hasArabic);
        expect(localized.description).not.toMatch(hasArabic);
      }

      expect(localizeFabric("ساتان فاخر", loc)).not.toMatch(hasArabic);
      expect(localizeFabric("كانفاس مشمع", loc)).not.toMatch(hasArabic);
      expect(localizeColor("أخضر مريمي", loc)).not.toMatch(hasArabic);
      expect(localizeColor("وردي ترابي", loc)).not.toMatch(hasArabic);
      expect(localizeSeriesSizes("2 / 3 / 4 / 5 / 6 / 7 سنوات", loc)).not.toMatch(hasArabic);
      expect(localizeSeriesSizes("مقاس موحد × 12 قطعة", loc)).not.toMatch(hasArabic);
    }
  });

  it("renders OpenShopDialog with mobile w-[95vw] max-w-md mx-auto, text wrapping, higher z-[100] than floating widgets, and syncs body dir", async () => {
    render(
      <LanguageProvider>
        <StoreProvider>
          <LanguageMenuButton />
          <FloatingActions />
          <OfflineIndicator />
          <OpenShopDialog open defaultPavilion="dz" onOpenChange={vi.fn()} />
        </StoreProvider>
      </LanguageProvider>,
    );

    const dialog = await screen.findByRole("dialog");
    expect(dialog.className).toContain("w-[95vw]");
    expect(dialog.className).toContain("max-w-md");
    expect(dialog.className).toContain("mx-auto");
    expect(dialog.className).toContain("z-[100]");

    const whatsappBtn = screen.getByTestId("open-shop-whatsapp-btn");
    expect(whatsappBtn.className).toContain("whitespace-normal");
    expect(whatsappBtn.className).toContain("break-words");

    const favButtonContainer = screen.getByLabelText(
      TRANSLATIONS.ar["openFavoritesAria"],
    ).parentElement;
    expect(favButtonContainer?.className).toContain("z-30");

    expect(document.documentElement.dir).toBe("rtl");
    expect(document.body.dir).toBe("rtl");

    const trigger = screen.getByTestId("language-menu-trigger");
    fireEvent.keyDown(trigger, { key: "Enter", code: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /简体中文/ }));

    await waitFor(() => {
      expect(document.documentElement.dir).toBe("ltr");
      expect(document.body.dir).toBe("ltr");
      expect(dialog.getAttribute("dir")).toBe("ltr");
    });
  });
});
