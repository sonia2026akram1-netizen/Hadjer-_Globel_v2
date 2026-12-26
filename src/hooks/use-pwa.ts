import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const PING_URL = "/robots.txt";
const PING_TIMEOUT_MS = 4000;
const OFFLINE_POLL_MS = 4000;

export async function checkServerReachability(timeoutMs = PING_TIMEOUT_MS): Promise<boolean> {
  if (typeof window === "undefined" || typeof window.fetch !== "function") {
    return true;
  }
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const response = await window.fetch(`${PING_URL}?__ping=${Date.now()}`, {
      method: "GET",
      cache: "no-store",
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        "x-connectivity-check": "1",
      },
      ...(controller ? { signal: controller.signal } : {}),
    });
    return response.status < 500;
  } catch {
    return false;
  } finally {
    if (timer !== null) {
      window.clearTimeout(timer);
    }
  }
}

export function useOnlineStatus() {
  // Default to true so the offline banner never flashes before an actual network probe fails
  const [isOnline, setIsOnline] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let active = true;
    let checking = false;
    let retryTimer: number | null = null;

    const clearRetry = () => {
      if (retryTimer !== null) {
        window.clearInterval(retryTimer);
        retryTimer = null;
      }
    };

    const startRetry = () => {
      if (retryTimer !== null) return;
      retryTimer = window.setInterval(() => {
        void verify();
      }, OFFLINE_POLL_MS);
    };

    const verify = async () => {
      if (!active || checking) return;
      checking = true;
      const reachable = await checkServerReachability();
      checking = false;
      if (!active) return;

      setIsOnline(reachable);
      if (reachable) {
        clearRetry();
      } else {
        startRetry();
      }
    };

    const handleOffline = () => {
      // Do not trust navigator.onLine alone — confirm with a real uncached request
      void verify();
    };

    const handleOnline = () => {
      // Hide immediately upon reconnection and re-verify in the background
      setIsOnline(true);
      clearRetry();
      void verify();
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void verify();
      }
    };

    // Perform an initial verification only if navigator reports offline
    if (window.navigator.onLine === false) {
      void verify();
    }

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      active = false;
      clearRetry();
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return isOnline;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}
