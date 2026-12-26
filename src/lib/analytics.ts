// Safe Meta Pixel & TikTok Pixel event tracking dispatcher.
// No scripts execute unless valid numeric/alphanumeric IDs are saved from /admin.

export type PixelEventName = "ViewContent" | "AddToCart" | "InitiateCheckout" | "Purchase";

export type PixelEventPayload = {
  contentId?: string | undefined;
  contentName?: string | undefined;
  value?: number | undefined;
  currency?: string | undefined;
  quantity?: number | undefined;
  metaPixelId?: string | undefined;
  tiktokPixelId?: string | undefined;
};

type FbqFn = (...args: unknown[]) => void;
type TtqInstance = { track?: (event: string, data?: Record<string, unknown>) => void };
type TtqObj = {
  load?: (id: string) => void;
  page?: () => void;
  track?: (event: string, data?: Record<string, unknown>) => void;
  instance?: (id: string) => TtqInstance;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    ttq?: TtqObj;
  }
}

const META_ID_RE = /^[0-9]{6,20}$/;
const TIKTOK_ID_RE = /^[A-Z0-9]{8,28}$/;

export function isValidMetaPixelId(id: string): boolean {
  return META_ID_RE.test(id.trim());
}

export function isValidTikTokPixelId(id: string): boolean {
  return TIKTOK_ID_RE.test(id.trim().toUpperCase());
}

export function trackStoreEvent(event: PixelEventName, payload: PixelEventPayload = {}): void {
  if (typeof window === "undefined") return;
  const currency = payload.currency ?? "DZD";
  const value = typeof payload.value === "number" ? payload.value : 0;
  const metaId = payload.metaPixelId?.trim() ?? "";
  const tiktokId = payload.tiktokPixelId?.trim().toUpperCase() ?? "";

  try {
    if (typeof window.fbq === "function") {
      const fbData = {
        ...(payload.contentId ? { content_ids: [payload.contentId] } : {}),
        ...(payload.contentName ? { content_name: payload.contentName } : {}),
        ...(payload.quantity ? { num_items: payload.quantity } : {}),
        content_type: "product",
        value,
        currency,
      };
      if (metaId && isValidMetaPixelId(metaId)) {
        window.fbq("trackSingle", metaId, event, fbData);
      } else {
        window.fbq("track", event, fbData);
      }
    }
  } catch {
    // Ignore ad-blocker or SDK errors silently.
  }

  try {
    if (window.ttq) {
      const ttEvent =
        event === "Purchase"
          ? "CompletePayment"
          : event === "InitiateCheckout"
            ? "InitiateCheckout"
            : event;
      const ttData = {
        ...(payload.contentId ? { content_id: payload.contentId } : {}),
        ...(payload.contentName ? { content_name: payload.contentName } : {}),
        ...(payload.quantity ? { quantity: payload.quantity } : {}),
        value,
        currency,
      };
      if (tiktokId && isValidTikTokPixelId(tiktokId) && typeof window.ttq.instance === "function") {
        window.ttq.instance(tiktokId).track?.(ttEvent, ttData);
      } else if (typeof window.ttq.track === "function") {
        window.ttq.track(ttEvent, ttData);
      }
    }
  } catch {
    // Ignore ad-blocker or SDK errors silently.
  }
}
