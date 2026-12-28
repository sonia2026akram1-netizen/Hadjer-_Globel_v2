import { c as string, s as object } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-Wk1qECDc.mjs";
import { t as abandonedCartInputSchema } from "./operations-store.server-0l4qkI0X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shipping.functions-DexkFgw8.js
var trackShipment = createServerFn({ method: "POST" }).inputValidator((data) => object({ code: string().trim().min(3).max(60) }).parse(data)).handler(createSsrRpc("6b771b0d49dbff5c7084de4bf6cbe37fd4ae2d689d524e4e9c62e4d91ae6147d"));
var checkOrderPhoneStatus = createServerFn({ method: "POST" }).inputValidator((data) => object({
	phone: string().trim().min(4).max(24),
	country: string().trim().min(2).max(10).default("DZ")
}).parse(data)).handler(createSsrRpc("376443be63a8c1f7ce2ecfe50aac4ce1c6b210583bab317837c30c30b041b940"));
var saveAbandonedCart = createServerFn({ method: "POST" }).inputValidator((data) => abandonedCartInputSchema.parse(data)).handler(createSsrRpc("b0afc209dcfb6142282fa03c5e8fdefe2a4d4195664d65b809c45a3f215ef765"));
//#endregion
export { saveAbandonedCart as n, trackShipment as r, checkOrderPhoneStatus as t };
