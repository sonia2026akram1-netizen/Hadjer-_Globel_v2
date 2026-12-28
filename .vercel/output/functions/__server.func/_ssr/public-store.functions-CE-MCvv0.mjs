import { _ as commerceRepo } from "./ssr.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { f as getPublicPixelSettings, m as getPublicStockSnapshot, p as getPublicShopPixelsMap } from "./operations-store.server-0l4qkI0X.mjs";
import { n as getShippingConfigSnapshot } from "./shipping-store.server-CkJWGgPn.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { t as fetchPublicProducts } from "./catalog.server-DKvEqIwk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-store.functions-CE-MCvv0.js
var listProducts_createServerFn_handler = createServerRpc({
	id: "d979f52121c5b848a38ef35747841ebfe8d224c07a396c414b066943601135a6",
	name: "listProducts",
	filename: "src/lib/public-store.functions.ts"
}, (opts) => listProducts.__executeServer(opts));
var listProducts = createServerFn({ method: "GET" }).handler(listProducts_createServerFn_handler, async () => {
	return fetchPublicProducts();
});
var getPublicShopFlags_createServerFn_handler = createServerRpc({
	id: "ce8d05d5d2e7a483cb567cb9467c6491f097e8e1dbb9bd82d58ee24674d64a9b",
	name: "getPublicShopFlags",
	filename: "src/lib/public-store.functions.ts"
}, (opts) => getPublicShopFlags.__executeServer(opts));
var getPublicShopFlags = createServerFn({ method: "GET" }).handler(getPublicShopFlags_createServerFn_handler, async () => {
	return await commerceRepo.listPublicShopFlags();
});
var getPublicShippingConfig_createServerFn_handler = createServerRpc({
	id: "8f442e23c2bd5dafd399c7bede28f1e768a31750c23e1375302353e79ef7bd7d",
	name: "getPublicShippingConfig",
	filename: "src/lib/public-store.functions.ts"
}, (opts) => getPublicShippingConfig.__executeServer(opts));
var getPublicShippingConfig = createServerFn({ method: "GET" }).handler(getPublicShippingConfig_createServerFn_handler, async () => {
	const products = await fetchPublicProducts().catch(() => []);
	return {
		...getShippingConfigSnapshot(),
		stockByCode: getPublicStockSnapshot(products),
		pixels: getPublicPixelSettings(),
		pixelsByShop: getPublicShopPixelsMap()
	};
});
//#endregion
export { getPublicShippingConfig_createServerFn_handler, getPublicShopFlags_createServerFn_handler, listProducts_createServerFn_handler };
