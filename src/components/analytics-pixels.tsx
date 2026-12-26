import { useEffect } from "react";
import { isValidMetaPixelId, isValidTikTokPixelId } from "@/lib/analytics";
import { useShippingConfig, type PublicPixelIds } from "./shipping-config-provider";

const initializedMetaIds = new Set<string>();
const initializedTikTokIds = new Set<string>();

function initMetaPixel(rawId: string): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const id = rawId.trim();
  if (!id || !isValidMetaPixelId(id) || initializedMetaIds.has(id)) return;
  initializedMetaIds.add(id);

  if (!window.fbq) {
    const fbq = function (...args: unknown[]) {
      const stub = fbq as unknown as {
        callMethod?: (...a: unknown[]) => void;
        queue: unknown[][];
      };
      if (stub.callMethod) {
        stub.callMethod(...args);
      } else {
        stub.queue.push(args);
      }
    } as unknown as {
      (...args: unknown[]): void;
      push: (...args: unknown[]) => void;
      loaded: boolean;
      version: string;
      queue: unknown[][];
    };
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = fbq;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
  }

  window.fbq("init", id);
  window.fbq("trackSingle", id, "PageView");
}

function initTikTokPixel(rawId: string): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const id = rawId.trim().toUpperCase();
  if (!id || !isValidTikTokPixelId(id) || initializedTikTokIds.has(id)) return;
  initializedTikTokIds.add(id);

  if (typeof window.ttq?.load === "function") {
    try {
      window.ttq.load(id);
      window.ttq.page?.();
    } catch {
      // Ignore SDK init errors silently.
    }
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=${encodeURIComponent(id)}&lib=ttq`;
  script.onload = () => {
    try {
      window.ttq?.load?.(id);
      window.ttq?.page?.();
    } catch {
      // Ignore SDK init errors silently.
    }
  };
  document.head.appendChild(script);
}

/**
 * Safely initializes a shop's (or global) Meta and TikTok Pixel IDs on demand.
 * Regex-validated and deduplicated so each Pixel ID is only loaded once.
 */
export function ensurePixelsInitialized(pixels: PublicPixelIds): void {
  if (pixels.metaPixelId) initMetaPixel(pixels.metaPixelId);
  if (pixels.tiktokPixelId) initTikTokPixel(pixels.tiktokPixelId);
}

// Loads official Meta Pixel and TikTok Pixel libraries ONLY when valid IDs are configured by the admin.
export function AnalyticsPixels() {
  const { pixels } = useShippingConfig();

  useEffect(() => {
    ensurePixelsInitialized(pixels);
  }, [pixels]);

  return null;
}
