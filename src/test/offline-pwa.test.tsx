import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageMenuButton } from "@/components/language-menu-button";
import { LanguageProvider } from "@/components/language-provider";
import { OfflineIndicator } from "@/components/offline-indicator";
import { loadCachedCatalog, saveCachedCatalog } from "@/lib/offline-cache";
import { mockProducts } from "@/lib/mock-store.server";
import { TRANSLATIONS } from "@/lib/translations";

describe("Offline resilience & PWA support", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    Object.defineProperty(window.navigator, "onLine", {
      value: true,
      configurable: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("saves and restores catalog products from localStorage for offline fallback", () => {
    expect(loadCachedCatalog()).toBeNull();
    saveCachedCatalog(mockProducts);
    const restored = loadCachedCatalog();
    expect(restored).not.toBeNull();
    expect(restored?.length).toBe(mockProducts.length);
    expect(restored?.[0]?.code).toBe(mockProducts[0]?.code);
  });

  it("ignores false navigator.onLine=false when real uncached server ping succeeds", async () => {
    const fetchSpy = vi
      .spyOn(window, "fetch")
      .mockResolvedValue(new Response("User-agent: *", { status: 200 }));

    Object.defineProperty(window.navigator, "onLine", { value: false, configurable: true });

    render(
      <LanguageProvider>
        <OfflineIndicator />
      </LanguageProvider>,
    );

    await waitFor(() => {
      expect(fetchSpy).toHaveBeenCalled();
    });

    const [pingUrl, pingInit] = fetchSpy.mock.calls[0]!;
    expect(String(pingUrl)).toContain("__ping=");
    expect(pingInit?.cache).toBe("no-store");
    expect(screen.queryByTestId("offline-indicator")).toBeNull();
  });

  it("shows localized offline banner when real ping fails, updates with AR/FR/EN, and hides immediately on reconnect", async () => {
    const fetchSpy = vi.spyOn(window, "fetch").mockRejectedValue(new TypeError("Failed to fetch"));

    render(
      <LanguageProvider>
        <LanguageMenuButton />
        <OfflineIndicator />
      </LanguageProvider>,
    );

    expect(screen.queryByTestId("offline-indicator")).toBeNull();

    act(() => {
      window.dispatchEvent(new Event("offline"));
    });

    const banner = await screen.findByTestId("offline-indicator");
    expect(banner).toHaveAttribute("lang", "ar");
    expect(banner).toHaveAttribute("dir", "rtl");
    expect(banner).toHaveTextContent(TRANSLATIONS.ar["offlineModeBanner"]!);

    // Switch to French
    const trigger = screen.getByTestId("language-menu-trigger");
    fireEvent.keyDown(trigger, { key: "Enter", code: "Enter" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /Français/ }));

    await waitFor(() => {
      expect(banner).toHaveAttribute("lang", "fr");
      expect(banner).toHaveAttribute("dir", "ltr");
      expect(banner).toHaveTextContent(TRANSLATIONS.fr["offlineModeBanner"]!);
    });

    // Switch to English
    fireEvent.keyDown(trigger, { key: "ArrowDown", code: "ArrowDown" });
    fireEvent.click(await screen.findByRole("menuitem", { name: /English/ }));

    await waitFor(() => {
      expect(banner).toHaveAttribute("lang", "en");
      expect(banner).toHaveAttribute("dir", "ltr");
      expect(banner).toHaveTextContent(TRANSLATIONS.en["offlineModeBanner"]!);
    });

    // Connection returns — banner hides immediately
    fetchSpy.mockResolvedValue(new Response("ok", { status: 200 }));
    act(() => {
      window.dispatchEvent(new Event("online"));
    });

    expect(screen.queryByTestId("offline-indicator")).toBeNull();
  });
});
