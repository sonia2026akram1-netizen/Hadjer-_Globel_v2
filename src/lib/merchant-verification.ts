import type { MallShop } from "./mall";

export type MerchantVerificationRecord = {
  shopId: string;
  commercialRegister: string;
  nif: string;
  activityProof?: string;
  isVerified: boolean;
  updatedAt: string;
};

const STORAGE_KEY = "hadjer-mall-merchant-verifications";
const EVENT_NAME = "hadjer-mall-verification-updated";

function readAll(): Record<string, MerchantVerificationRecord> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, MerchantVerificationRecord>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function getMerchantVerification(
  shopId: string | null | undefined,
): MerchantVerificationRecord | null {
  if (!shopId) return null;
  const all = readAll();
  return all[shopId] ?? null;
}

export function saveMerchantVerification(
  record: Omit<MerchantVerificationRecord, "updatedAt">,
): MerchantVerificationRecord {
  const saved: MerchantVerificationRecord = {
    ...record,
    commercialRegister: record.commercialRegister.trim(),
    nif: record.nif.trim(),
    ...(record.activityProof?.trim() ? { activityProof: record.activityProof.trim() } : {}),
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    try {
      const all = readAll();
      all[record.shopId] = saved;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: saved }));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }
  return saved;
}

export function subscribeMerchantVerification(
  callback: (record?: MerchantVerificationRecord) => void,
): () => void {
  if (typeof window === "undefined") return () => {};
  const onCustom = (event: Event) => {
    callback((event as CustomEvent<MerchantVerificationRecord>).detail);
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener(EVENT_NAME, onCustom);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT_NAME, onCustom);
    window.removeEventListener("storage", onStorage);
  };
}

export function isShopMerchantVerified(
  shop: Pick<MallShop, "id" | "isVerified" | "planId" | "isLifetimeLicense"> | null | undefined,
): boolean {
  if (!shop) return false;
  const local = getMerchantVerification(shop.id);
  if (local) return local.isVerified;
  return Boolean(shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime");
}
