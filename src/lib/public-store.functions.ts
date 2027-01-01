import { createServerFn } from "@tanstack/react-start";
import { fetchPublicProducts } from "./catalog.server";
import { commerceRepo } from "./commerce-repository.server";
import {
  INITIAL_MALL_SHOPS,
  getDefaultShopImage,
  type MallPavilionKey,
  type MallShop,
} from "./mall";
import {
  getPublicPixelSettings,
  getPublicShopPixelsMap,
  getPublicStockSnapshot,
} from "./operations-store.server";
import { getShippingConfigSnapshot } from "./shipping-store.server";

const VALID_PAVILION_KEYS = new Set<MallPavilionKey>(["dz", "cn", "tr", "fr", "tn"]);

function normalizePavilion(raw: string | null | undefined): MallPavilionKey {
  if (raw && VALID_PAVILION_KEYS.has(raw as MallPavilionKey)) {
    return raw as MallPavilionKey;
  }
  return "dz";
}

function normalizePlanId(raw: string | null | undefined): MallShop["planId"] {
  if (
    raw === "free_trial" ||
    raw === "monthly" ||
    raw === "quarterly" ||
    raw === "annual" ||
    raw === "lifetime"
  ) {
    return raw;
  }
  return "monthly";
}

export const listProducts = createServerFn({ method: "GET" }).handler(async () => {
  return fetchPublicProducts();
});

export const getPublicShopFlags = createServerFn({ method: "GET" }).handler(async () => {
  return await commerceRepo.listPublicShopFlags();
});

export const getPublicActiveShops = createServerFn({ method: "GET" }).handler(
  async (): Promise<MallShop[]> => {
    const activeShops = await commerceRepo.listActivePublicShops();
    const initialById = new Map(INITIAL_MALL_SHOPS.map((shop) => [shop.id, shop]));

    return activeShops.map((shop) => {
      const seeded = initialById.get(shop.id);
      const specialty =
        (shop.specialty && shop.specialty.trim()) || seeded?.specialty || "متجر معتمد في هاجر مول";
      const pavilion = normalizePavilion(shop.pavilion);
      const isVerified = Boolean(
        shop.isVerified ||
        shop.isLifetimeLicense ||
        shop.packageType === "lifetime" ||
        seeded?.isVerified,
      );

      return {
        id: shop.id,
        name: shop.name,
        owner: (shop.ownerName && shop.ownerName.trim()) || seeded?.owner || "",
        pavilion,
        city: (shop.city && shop.city.trim()) || seeded?.city || "الجزائر",
        specialty,
        category: seeded?.category ?? "clothing",
        description:
          seeded?.description ||
          (shop.specialty?.trim()
            ? `${shop.specialty.trim()} — متجر مفعّل داخل هاجر مول.`
            : "متجر مفعّل في هاجر مول، قيد إضافة المنتجات."),
        phone: "",
        image: seeded?.image || getDefaultShopImage(seeded?.category ?? "clothing"),
        productCodes: seeded?.productCodes ?? [],
        planId: normalizePlanId(shop.packageType),
        rentedAt: shop.createdAt,
        ...(seeded?.deliveryType ? { deliveryType: seeded.deliveryType } : {}),
        isVip: Boolean(shop.isVip),
        isVerified,
        isLifetimeLicense: Boolean(shop.isLifetimeLicense),
        isDemo: Boolean(seeded?.isDemo),
      };
    });
  },
);

export const getPublicShippingConfig = createServerFn({ method: "GET" }).handler(async () => {
  const products = await fetchPublicProducts().catch(() => []);
  return {
    ...getShippingConfigSnapshot(),
    stockByCode: getPublicStockSnapshot(products),
    pixels: getPublicPixelSettings(),
    pixelsByShop: getPublicShopPixelsMap(),
  };
});
