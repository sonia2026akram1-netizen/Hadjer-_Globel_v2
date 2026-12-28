import { M as orderInputSchema } from "./ssr.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { n as placeOrder } from "./catalog.server-DKvEqIwk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog.functions-CEuevRgw.js
var createOrder_createServerFn_handler = createServerRpc({
	id: "2d07cb522ef680a352b6ba6d8b9164cd4f519ca02301558a208814cb0926df56",
	name: "createOrder",
	filename: "src/lib/catalog.functions.ts"
}, (opts) => createOrder.__executeServer(opts));
var createOrder = createServerFn({ method: "POST" }).inputValidator((data) => orderInputSchema.parse(data)).handler(createOrder_createServerFn_handler, async ({ data }) => {
	return placeOrder(data);
});
//#endregion
export { createOrder_createServerFn_handler };
