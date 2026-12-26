import type { Product } from "./catalog";
import type { PublicShopFlag } from "./commerce-shared";

const CATALOG_CACHE_KEY = "hadjer_offline_catalog_v1";
const SHOP_FLAGS_CACHE_KEY = "hadjer_offline_shop_flags_v1";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function saveCachedCatalog(products: Product[]): void {
  if (!canUseStorage() || !Array.isArray(products) || products.length === 0) return;
  try {
    window.localStorage.setItem(CATALOG_CACHE_KEY, JSON.stringify(products));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function loadCachedCatalog(): Product[] | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(CATALOG_CACHE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? (parsed as Product[]) : null;
  } catch {
    return null;
  }
}

export function saveCachedShopFlags(flags: PublicShopFlag[]): void {
  if (!canUseStorage() || !Array.isArray(flags)) return;
  try {
    window.localStorage.setItem(SHOP_FLAGS_CACHE_KEY, JSON.stringify(flags));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function loadCachedShopFlags(): PublicShopFlag[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(SHOP_FLAGS_CACHE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PublicShopFlag[]) : [];
  } catch {
    return [];
  }
}

export function withNetworkTimeout<T>(promise: Promise<T>, timeoutMs = 4500): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("network-timeout")), timeoutMs);
    promise
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
}
