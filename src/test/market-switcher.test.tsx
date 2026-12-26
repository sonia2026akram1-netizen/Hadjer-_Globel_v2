import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider } from "@/components/language-provider";
import { MarketProvider, useMarket } from "@/components/market-provider";
import { MarketSwitcherBar } from "@/components/market-switcher-bar";
import { ShippingConfigProvider } from "@/components/shipping-config-provider";
import { SiteHeader } from "@/components/site-header";
import { StoreProvider } from "@/components/store-provider";

function MarketProbe() {
  const { marketCountry, marketCurrency } = useMarket();
  return (
    <div>
      <MarketSwitcherBar />
      <span data-testid="probe-country">{marketCountry}</span>
      <span data-testid="probe-currency">{marketCurrency}</span>
    </div>
  );
}

describe("Top MarketSwitcherBar (Phase 1 countries & currencies)", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("renders DZ (DZD), TR (TRY/USD), FR (EUR), and TN (TND) inside SiteHeader", () => {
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

    expect(screen.getByTestId("market-switcher-bar")).toBeTruthy();
    expect(screen.getByTestId("market-country-DZ")).toBeTruthy();
    expect(screen.getByTestId("market-country-TR")).toBeTruthy();
    expect(screen.getByTestId("market-country-FR")).toBeTruthy();
    expect(screen.getByTestId("market-country-TN")).toBeTruthy();
  });

  it("switches country & currency including TRY/USD toggle for Turkey", () => {
    render(
      <LanguageProvider>
        <MarketProvider>
          <MarketProbe />
        </MarketProvider>
      </LanguageProvider>,
    );

    expect(screen.getByTestId("probe-country").textContent).toBe("DZ");
    expect(screen.getByTestId("probe-currency").textContent).toBe("DZD");
    expect(screen.queryByTestId("market-currency-USD")).toBeNull();

    fireEvent.click(screen.getByTestId("market-country-TR"));
    expect(screen.getByTestId("probe-country").textContent).toBe("TR");
    expect(screen.getByTestId("probe-currency").textContent).toBe("TRY");

    fireEvent.click(screen.getByTestId("market-currency-USD"));
    expect(screen.getByTestId("probe-currency").textContent).toBe("USD");
    expect(window.localStorage.getItem("hadjer-mall-market-currency")).toBe("USD");

    fireEvent.click(screen.getByTestId("market-country-FR"));
    expect(screen.getByTestId("probe-country").textContent).toBe("FR");
    expect(screen.getByTestId("probe-currency").textContent).toBe("EUR");

    fireEvent.click(screen.getByTestId("market-country-TN"));
    expect(screen.getByTestId("probe-country").textContent).toBe("TN");
    expect(screen.getByTestId("probe-currency").textContent).toBe("TND");
  });

  it("runs as an RTL-aware infinite marquee and pauses on hover or touch", () => {
    render(
      <LanguageProvider>
        <MarketProvider>
          <MarketSwitcherBar />
        </MarketProvider>
      </LanguageProvider>,
    );

    const bar = screen.getByTestId("market-switcher-bar");
    const viewport = screen.getByTestId("market-marquee-viewport");
    const track = screen.getByTestId("market-marquee-track");

    expect(bar).toHaveAttribute("dir", "rtl");
    expect(track.className).toContain("market-marquee-track");
    expect(track).toHaveAttribute("data-paused", "false");

    fireEvent.mouseEnter(viewport);
    expect(track).toHaveAttribute("data-paused", "true");

    fireEvent.mouseLeave(viewport);
    expect(track).toHaveAttribute("data-paused", "false");

    fireEvent.touchStart(viewport);
    expect(track).toHaveAttribute("data-paused", "true");

    fireEvent.touchEnd(viewport);
    expect(track).toHaveAttribute("data-paused", "false");
  });
});
