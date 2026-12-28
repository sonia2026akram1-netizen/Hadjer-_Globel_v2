import { a as createClientRpc, t as createServerFn } from "./createServerFn-qEt8mvKK.js";
//#region src/lib/shipping.functions.ts
var trackShipment = createServerFn({ method: "POST" }).handler(createClientRpc("6b771b0d49dbff5c7084de4bf6cbe37fd4ae2d689d524e4e9c62e4d91ae6147d"));
var checkOrderPhoneStatus = createServerFn({ method: "POST" }).handler(createClientRpc("376443be63a8c1f7ce2ecfe50aac4ce1c6b210583bab317837c30c30b041b940"));
var saveAbandonedCart = createServerFn({ method: "POST" }).handler(createClientRpc("b0afc209dcfb6142282fa03c5e8fdefe2a4d4195664d65b809c45a3f215ef765"));
//#endregion
export { saveAbandonedCart as n, trackShipment as r, checkOrderPhoneStatus as t };
