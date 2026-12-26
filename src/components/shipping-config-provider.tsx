import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useServerFn } from "@tanstack/react-start";
import type { Product } from "@/lib/catalog-core";
import type { MarketCurrency } from "@/lib/locations";
import { getProductPavilion } from "@/lib/mall";
import { resolveProductCurrencyPrice } from "@/lib/pricing";
import { getPublicShippingConfig } from "@/lib/public-store.functions";
import {
  DEFAULT_ROUTE_TABLE,
  getDefaultProductShippingMeta,
  type ProductShippingMeta,
  type ShippingRouteConfig,
} from "@/lib/shipping-core";

export type PublicPixelIds = {
  metaPixelId: string;
  tiktokPixelId: string;
};

type ShippingConfigContextValue = {
  routes: ShippingRouteConfig[];
  productMeta: Record<string, ProductShippingMeta>;
  stockByCode: Record<string, number>;
  pixels: PublicPixelIds;
  pixelsByShop: Record<string, PublicPixelIds>;
  getShopPixels: (shopId?: string) => PublicPixelIds;
  getProductMeta: (
    product: Pick<Product, "code" | "category" | "subcategory">,
  ) => ProductShippingMeta;
  getProductStock: (code: string, fallbackStatus?: Product["status"]) => number;
  getProductCurrencyPrice: (
    product: Pick<Product, "code" | "category" | "subcategory">,
    baseDzdPrice: number,
    currency: MarketCurrency,
  ) => number;
  refreshConfig: () => Promise<void>;
  loading: boolean;
};

const ShippingConfigContext = createContext<ShippingConfigContextValue | null>(null);

const EMPTY_PIXELS: PublicPixelIds = { metaPixelId: "", tiktokPixelId: "" };

export function ShippingConfigProvider({ children }: { children: ReactNode }) {
  const fetchConfig = useServerFn(getPublicShippingConfig);
  const [routes, setRoutes] = useState<ShippingRouteConfig[]>(() =>
    DEFAULT_ROUTE_TABLE.map((route) => ({ ...route })),
  );
  const [productMeta, setProductMeta] = useState<Record<string, ProductShippingMeta>>({});
  const [stockByCode, setStockByCode] = useState<Record<string, number>>({});
  const [pixels, setPixels] = useState<PublicPixelIds>(EMPTY_PIXELS);
  const [pixelsByShop, setPixelsByShop] = useState<Record<string, PublicPixelIds>>({});
  const [loading, setLoading] = useState(false);

  const refreshConfig = useCallback(async () => {
    setLoading(true);
    try {
      const snapshot = await fetchConfig();
      if (snapshot?.routes?.length) {
        setRoutes(snapshot.routes);
      }
      if (snapshot?.productMeta) {
        setProductMeta(snapshot.productMeta);
      }
      if (snapshot?.stockByCode) {
        setStockByCode(snapshot.stockByCode);
      }
      if (snapshot?.pixels) {
        setPixels(snapshot.pixels);
      }
      if (snapshot?.pixelsByShop) {
        setPixelsByShop(snapshot.pixelsByShop);
      }
    } catch {
      // Keep default route table fallback if request fails during hydration or offline state.
    } finally {
      setLoading(false);
    }
  }, [fetchConfig]);

  useEffect(() => {
    void refreshConfig();
  }, [refreshConfig]);

  const getProductMeta = useCallback(
    (product: Pick<Product, "code" | "category" | "subcategory">): ProductShippingMeta => {
      const key = product.code.toUpperCase();
      const override = productMeta[key];
      if (override) return override;
      const pavilion = getProductPavilion(product.code);
      return getDefaultProductShippingMeta(
        product.code,
        pavilion,
        product.category,
        product.subcategory,
      );
    },
    [productMeta],
  );

  const getProductStock = useCallback(
    (code: string, fallbackStatus?: Product["status"]) => {
      const key = code.toUpperCase();
      if (Object.prototype.hasOwnProperty.call(stockByCode, key)) {
        return stockByCode[key] ?? 0;
      }
      return fallbackStatus === "out_of_stock" ? 0 : 24;
    },
    [stockByCode],
  );

  const getProductCurrencyPrice = useCallback(
    (
      product: Pick<Product, "code" | "category" | "subcategory">,
      baseDzdPrice: number,
      currency: MarketCurrency,
    ) => {
      const meta = getProductMeta(product);
      return resolveProductCurrencyPrice(baseDzdPrice, currency, meta.manualPrices);
    },
    [getProductMeta],
  );

  const getShopPixels = useCallback(
    (shopId?: string): PublicPixelIds => {
      const override = shopId ? pixelsByShop[shopId] : undefined;
      return {
        metaPixelId: override?.metaPixelId || pixels.metaPixelId,
        tiktokPixelId: override?.tiktokPixelId || pixels.tiktokPixelId,
      };
    },
    [pixelsByShop, pixels],
  );

  const value = useMemo(
    () => ({
      routes,
      productMeta,
      stockByCode,
      pixels,
      pixelsByShop,
      getShopPixels,
      getProductMeta,
      getProductStock,
      getProductCurrencyPrice,
      refreshConfig,
      loading,
    }),
    [
      routes,
      productMeta,
      stockByCode,
      pixels,
      pixelsByShop,
      getShopPixels,
      getProductMeta,
      getProductStock,
      getProductCurrencyPrice,
      refreshConfig,
      loading,
    ],
  );

  return <ShippingConfigContext.Provider value={value}>{children}</ShippingConfigContext.Provider>;
}

export function useShippingConfig(): ShippingConfigContextValue {
  const context = useContext(ShippingConfigContext);
  if (context) return context;
  return {
    routes: DEFAULT_ROUTE_TABLE,
    productMeta: {},
    stockByCode: {},
    pixels: EMPTY_PIXELS,
    pixelsByShop: {},
    getShopPixels: () => EMPTY_PIXELS,
    getProductMeta: (product) =>
      getDefaultProductShippingMeta(
        product.code,
        getProductPavilion(product.code),
        product.category,
        product.subcategory,
      ),
    getProductStock: (_code, fallbackStatus) => (fallbackStatus === "out_of_stock" ? 0 : 24),
    getProductCurrencyPrice: (_product, baseDzdPrice, currency) =>
      resolveProductCurrencyPrice(baseDzdPrice, currency),
    refreshConfig: async () => {},
    loading: false,
  };
}
