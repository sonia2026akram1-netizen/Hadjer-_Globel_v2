import { c as string, s as object, t as _enum } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-Wk1qECDc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-search.functions-Bxep6GYU.js
var localeEnum = _enum([
	"ar",
	"fr",
	"en",
	"tr",
	"zh"
]);
var smartSearchInputSchema = object({
	query: string().trim().max(300).optional(),
	imageDataUrl: string().max(7e6).optional(),
	locale: localeEnum.default("ar")
}).refine((val) => Boolean(val.query?.trim() || val.imageDataUrl?.trim()), { message: "يرجى كتابة وصف البحث أو اختيار صورة." });
var smartSearchWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => smartSearchInputSchema.parse(data)).handler(createSsrRpc("844916ab5a4c6d0ade526c7c179e6e97bf0462c81b65b0e147292fa0ff67023e"));
var voiceSearchInputSchema = object({
	audioDataUrl: string().min(64).max(6e6),
	locale: localeEnum.default("ar")
});
var voiceSearchWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => voiceSearchInputSchema.parse(data)).handler(createSsrRpc("b61f4ff372c587846b00e80c0669c6fe8bb88f98773d2633e0dfd696149498c1"));
var outfitInputSchema = object({
	productCode: string().trim().min(1).max(64),
	locale: localeEnum.default("ar")
});
var suggestOutfitPairingsWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => outfitInputSchema.parse(data)).handler(createSsrRpc("b89ce9c07e5e1235668be906ab3eef66d6ca2f172b6315fe4830d09bf35c3d4a"));
//#endregion
export { suggestOutfitPairingsWithGemini as n, voiceSearchWithGemini as r, smartSearchWithGemini as t };
