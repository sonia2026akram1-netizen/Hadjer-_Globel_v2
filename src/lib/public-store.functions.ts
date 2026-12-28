import { createServerFn } from "@tanstack/react-start";
import { fetchPublicProducts } from "./catalog.server";
import { commerceRepo } from "./commerce-repository.server";
import {
  getPublicPixelSettings,
  getPublicShopPixelsMap,
  getPublicStockSnapshot,
} from "./operations-store.server";
import { getShippingConfigSnapshot } from "./shipping-store.server";

export const listProducts = createServerFn({ method: "GET" }).handler(async () => {
  return fetchPublicProducts();
});

export const getPublicShopFlags = createServerFn({ method: "GET" }).handler(async () => {
  return await commerceRepo.listPublicShopFlags();
});

export const getPublicShippingConfig = createServerFn({ method: "GET" }).handler(async () => {
  const products = await fetchPublicProducts().catch(() => []);
  return {
    ...getShippingConfigSnapshot(),
    stockByCode: getPublicStockSnapshot(products),
    pixels: getPublicPixelSettings(),
    pixelsByShop: getPublicShopPixelsMap(),
  };
});
