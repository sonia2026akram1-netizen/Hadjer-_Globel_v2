export const ORDER_SOURCES = ["facebook", "tiktok", "direct"] as const;
export type OrderSource = (typeof ORDER_SOURCES)[number];

export const ORDER_SOURCE_LABELS: Record<OrderSource, string> = {
  facebook: "فيسبوك",
  tiktok: "تيك توك",
  direct: "مباشر",
};

const STORAGE_KEY = "hadjer-mall-order-source";

export function detectOrderSourceFromUrl(search = "", referrer = ""): OrderSource {
  const params = new URLSearchParams(search);
  const utmSource = (params.get("utm_source") ?? "").toLowerCase();
  const hasFb =
    params.has("fbclid") ||
    utmSource.includes("facebook") ||
    utmSource.includes("fb") ||
    utmSource.includes("meta") ||
    utmSource.includes("instagram") ||
    utmSource.includes("ig");
  const hasTt = params.has("ttclid") || utmSource.includes("tiktok") || utmSource.includes("tt");

  if (hasTt) return "tiktok";
  if (hasFb) return "facebook";

  const ref = referrer.toLowerCase();
  if (ref.includes("tiktok.com")) return "tiktok";
  if (ref.includes("facebook.com") || ref.includes("instagram.com") || ref.includes("fb.com")) {
    return "facebook";
  }

  return "direct";
}

export function captureAndReadOrderSource(): OrderSource {
  if (typeof window === "undefined") return "direct";
  const detected = detectOrderSourceFromUrl(window.location.search, document.referrer);
  try {
    if (detected !== "direct") {
      window.sessionStorage.setItem(STORAGE_KEY, detected);
      return detected;
    }
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    if (stored === "facebook" || stored === "tiktok" || stored === "direct") {
      return stored;
    }
  } catch {
    // ignore storage errors
  }
  return detected;
}
