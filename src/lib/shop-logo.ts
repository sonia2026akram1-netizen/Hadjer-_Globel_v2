// Client-side helper to persist and sync a merchant's shop logo for ad posters and dashboard branding.

const STORAGE_PREFIX = "hadjer-shop-logo:";
const LOGO_EVENT_NAME = "hadjer-shop-logo-updated";

export function normalizeShopLogoKey(shopId?: string | null, shopName?: string | null): string {
  const raw = (shopId && shopId.trim()) || (shopName && shopName.trim()) || "default";
  return `${STORAGE_PREFIX}${raw}`;
}

export function getShopInitial(shopName?: string | null): string {
  const clean = (shopName ?? "").trim();
  if (!clean) return "ه";
  const chars = Array.from(clean);
  const first = chars[0] ?? "ه";
  return /[a-z]/i.test(first) ? first.toUpperCase() : first;
}

export function readStoredShopLogo(shopKey: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(shopKey);
    return value && value.startsWith("data:image/") ? value : null;
  } catch {
    return null;
  }
}

export function saveStoredShopLogo(shopKey: string, dataUrl: string | null): void {
  if (typeof window === "undefined") return;
  try {
    if (dataUrl) {
      window.localStorage.setItem(shopKey, dataUrl);
    } else {
      window.localStorage.removeItem(shopKey);
    }
    window.dispatchEvent(new CustomEvent(LOGO_EVENT_NAME, { detail: { shopKey, dataUrl } }));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function subscribeShopLogo(
  shopKey: string,
  callback: (dataUrl: string | null) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const onCustom = (event: Event) => {
    const detail = (event as CustomEvent<{ shopKey?: string; dataUrl?: string | null }>).detail;
    if (detail?.shopKey === shopKey) {
      callback(detail.dataUrl ?? null);
    }
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === shopKey) {
      callback(event.newValue && event.newValue.startsWith("data:image/") ? event.newValue : null);
    }
  };
  window.addEventListener(LOGO_EVENT_NAME, onCustom);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(LOGO_EVENT_NAME, onCustom);
    window.removeEventListener("storage", onStorage);
  };
}

/**
 * Compresses an uploaded logo file into a crisp square data URL (max 256×256)
 * so it persists reliably in localStorage and renders cleanly on Canvas without CORS taint.
 */
export async function processLogoFileToDataUrl(file: File, maxSize = 256): Promise<string> {
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new Error("غير مدعوم في هذه البيئة");
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("تعذر قراءة ملف الشعار"));
      el.src = objectUrl;
    });

    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const side = Math.min(iw, ih);
    const sx = Math.floor((iw - side) / 2);
    const sy = Math.floor((ih - side) / 2);

    const canvas = document.createElement("canvas");
    canvas.width = maxSize;
    canvas.height = maxSize;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("تعذر تجهيز الشعار");

    ctx.drawImage(img, sx, sy, side, side, 0, 0, maxSize, maxSize);
    const webp = canvas.toDataURL("image/webp", 0.9);
    if (webp.startsWith("data:image/webp")) return webp;
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
