import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { Et as require_jsx_runtime, Ot as require_react } from "./dist-CVSYuQSx.js";
import { a as createClientRpc, n as useServerFn, t as createServerFn } from "./createServerFn-qEt8mvKK.js";
import { r as resolveProductCurrencyPrice } from "./pricing-DzMaewXv.js";
import { E as getProductPavilion, i as DEFAULT_ROUTE_TABLE, p as getDefaultProductShippingMeta } from "./shipping-core-DmLNdsWW.js";
//#region src/lib/public-store.functions.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var listProducts = createServerFn({ method: "GET" }).handler(createClientRpc("d979f52121c5b848a38ef35747841ebfe8d224c07a396c414b066943601135a6"));
var getPublicShopFlags = createServerFn({ method: "GET" }).handler(createClientRpc("ce8d05d5d2e7a483cb567cb9467c6491f097e8e1dbb9bd82d58ee24674d64a9b"));
var getPublicShippingConfig = createServerFn({ method: "GET" }).handler(createClientRpc("8f442e23c2bd5dafd399c7bede28f1e768a31750c23e1375302353e79ef7bd7d"));
//#endregion
//#region src/components/shipping-config-provider.tsx
var import_jsx_runtime = require_jsx_runtime();
var ShippingConfigContext = (0, import_react.createContext)(null);
var EMPTY_PIXELS = {
	metaPixelId: "",
	tiktokPixelId: ""
};
function ShippingConfigProvider({ children }) {
	const fetchConfig = useServerFn(getPublicShippingConfig);
	const [routes, setRoutes] = (0, import_react.useState)(() => DEFAULT_ROUTE_TABLE.map((route) => ({ ...route })));
	const [productMeta, setProductMeta] = (0, import_react.useState)({});
	const [stockByCode, setStockByCode] = (0, import_react.useState)({});
	const [pixels, setPixels] = (0, import_react.useState)(EMPTY_PIXELS);
	const [pixelsByShop, setPixelsByShop] = (0, import_react.useState)({});
	const [loading, setLoading] = (0, import_react.useState)(false);
	const refreshConfig = (0, import_react.useCallback)(async () => {
		setLoading(true);
		try {
			const snapshot = await fetchConfig();
			if (snapshot?.routes?.length) setRoutes(snapshot.routes);
			if (snapshot?.productMeta) setProductMeta(snapshot.productMeta);
			if (snapshot?.stockByCode) setStockByCode(snapshot.stockByCode);
			if (snapshot?.pixels) setPixels(snapshot.pixels);
			if (snapshot?.pixelsByShop) setPixelsByShop(snapshot.pixelsByShop);
		} catch {} finally {
			setLoading(false);
		}
	}, [fetchConfig]);
	(0, import_react.useEffect)(() => {
		refreshConfig();
	}, [refreshConfig]);
	const getProductMeta = (0, import_react.useCallback)((product) => {
		const key = product.code.toUpperCase();
		const override = productMeta[key];
		if (override) return override;
		const pavilion = getProductPavilion(product.code);
		return getDefaultProductShippingMeta(product.code, pavilion, product.category, product.subcategory);
	}, [productMeta]);
	const getProductStock = (0, import_react.useCallback)((code, fallbackStatus) => {
		const key = code.toUpperCase();
		if (Object.prototype.hasOwnProperty.call(stockByCode, key)) return stockByCode[key] ?? 0;
		return fallbackStatus === "out_of_stock" ? 0 : 24;
	}, [stockByCode]);
	const getProductCurrencyPrice = (0, import_react.useCallback)((product, baseDzdPrice, currency) => {
		const meta = getProductMeta(product);
		return resolveProductCurrencyPrice(baseDzdPrice, currency, meta.manualPrices);
	}, [getProductMeta]);
	const getShopPixels = (0, import_react.useCallback)((shopId) => {
		const override = shopId ? pixelsByShop[shopId] : void 0;
		return {
			metaPixelId: override?.metaPixelId || pixels.metaPixelId,
			tiktokPixelId: override?.tiktokPixelId || pixels.tiktokPixelId
		};
	}, [pixelsByShop, pixels]);
	const value = (0, import_react.useMemo)(() => ({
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
		loading
	}), [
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
		loading
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShippingConfigContext.Provider, {
		value,
		children
	});
}
function useShippingConfig() {
	const context = (0, import_react.useContext)(ShippingConfigContext);
	if (context) return context;
	return {
		routes: DEFAULT_ROUTE_TABLE,
		productMeta: {},
		stockByCode: {},
		pixels: EMPTY_PIXELS,
		pixelsByShop: {},
		getShopPixels: () => EMPTY_PIXELS,
		getProductMeta: (product) => getDefaultProductShippingMeta(product.code, getProductPavilion(product.code), product.category, product.subcategory),
		getProductStock: (_code, fallbackStatus) => fallbackStatus === "out_of_stock" ? 0 : 24,
		getProductCurrencyPrice: (_product, baseDzdPrice, currency) => resolveProductCurrencyPrice(baseDzdPrice, currency),
		refreshConfig: async () => {},
		loading: false
	};
}
//#endregion
export { listProducts as i, useShippingConfig as n, getPublicShopFlags as r, ShippingConfigProvider as t };
