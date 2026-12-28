import { c as string, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-Wk1qECDc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-listing.functions-FQSpdq0q.js
var tokenSchema = string().trim().min(16).max(256);
var analyzeProductInputSchema = object({
	token: tokenSchema,
	imageDataUrl: string().min(32).max(7e6),
	hint: string().trim().max(200).optional()
});
var analyzeProductImageWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => analyzeProductInputSchema.parse(data)).handler(createSsrRpc("55181379c33b3a13302b8a7773a07116ccd999a5d9714dd45ef70f221f5cdb0b"));
var descriptionInputSchema = object({
	token: tokenSchema,
	name: string().trim().min(1).max(160),
	category: string().trim().max(40).optional(),
	fabric: string().trim().max(120).optional(),
	colors: array(string().trim().max(40)).max(8).optional(),
	seriesSizes: string().trim().max(180).optional(),
	saleMode: _enum([
		"retail",
		"wholesale",
		"both"
	]).optional(),
	existingDescription: string().trim().max(800).optional(),
	imageDataUrl: string().min(32).max(7e6).optional()
});
var generateProductDescriptionWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => descriptionInputSchema.parse(data)).handler(createSsrRpc("2ca3d2d8c168f2a87e2d2ad4209baa56be9f8a3f401aa6a681ebca5062d93b47"));
var translateProductInputSchema = object({
	productCode: string().trim().min(1).max(64),
	name: string().trim().min(1).max(180),
	description: string().trim().max(1200).optional(),
	targetLocale: _enum([
		"ar",
		"fr",
		"en",
		"tr",
		"zh"
	])
});
var translateProductFieldsWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => translateProductInputSchema.parse(data)).handler(createSsrRpc("321fe262c2913d96ff1199b77d5469b6aa957ef35adc1573382383b66e319288"));
var voiceListingInputSchema = object({
	token: tokenSchema,
	audioDataUrl: string().min(64).max(6e6)
});
var analyzeProductVoiceWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => voiceListingInputSchema.parse(data)).handler(createSsrRpc("0ac4a9c5423d37fe8462282c97e65b05bdc291aaded138b79d59d57c92cc242f"));
var qualityAuditInputSchema = object({
	token: tokenSchema,
	name: string().trim().max(180),
	description: string().trim().max(1200).optional(),
	category: string().trim().max(40).optional(),
	fabric: string().trim().max(120).optional(),
	colorsCount: number().int().min(0).max(50),
	seriesSizes: string().trim().max(180).optional(),
	saleMode: _enum([
		"retail",
		"wholesale",
		"both"
	]),
	unitPrice: number().min(0).max(1e7),
	retailPrice: number().min(0).max(1e7).nullable().optional(),
	wholesalePrice: number().min(0).max(1e7).nullable().optional(),
	purchaseCostDzd: number().min(0).max(1e7).nullable().optional(),
	piecesPerSeries: number().int().min(1).max(200),
	imageCount: number().int().min(0).max(30),
	imageDataUrl: string().min(32).max(7e6).optional()
});
var auditProductQualityWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => qualityAuditInputSchema.parse(data)).handler(createSsrRpc("311155e95c7b29e4c0142c5e577be3d39a6aa15c5597392a060421a9cba2a87b"));
//#endregion
export { translateProductFieldsWithGemini as a, generateProductDescriptionWithGemini as i, analyzeProductVoiceWithGemini as n, auditProductQualityWithGemini as r, analyzeProductImageWithGemini as t };
