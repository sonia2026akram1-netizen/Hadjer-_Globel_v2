import { T as getProductShop, a as INITIAL_MALL_SHOPS } from "./ssr.mjs";
import { c as string, s as object, t as _enum } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { a as withGeminiRetry, i as parseDataUrlImage, n as getGeminiClient, r as parseDataUrlAudio, t as DEFAULT_GEMINI_MODEL } from "./gemini.server-DeSR3YMy.mjs";
import { t as fetchPublicProducts } from "./catalog.server-DKvEqIwk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-search.functions-C9EUp5ot.js
var localeEnum = _enum([
	"ar",
	"fr",
	"en",
	"tr",
	"zh"
]);
function resolveLanguageName(locale) {
	switch (locale) {
		case "fr": return "French";
		case "en": return "English";
		case "tr": return "Turkish";
		case "zh": return "Simplified Chinese";
		default: return "Arabic";
	}
}
var smartSearchInputSchema = object({
	query: string().trim().max(300).optional(),
	imageDataUrl: string().max(7e6).optional(),
	locale: localeEnum.default("ar")
}).refine((val) => Boolean(val.query?.trim() || val.imageDataUrl?.trim()), { message: "يرجى كتابة وصف البحث أو اختيار صورة." });
var SMART_SEARCH_JSON_SCHEMA = {
	type: "object",
	properties: {
		summary: {
			type: "string",
			description: "Short user-friendly summary of what was understood from the query or image."
		},
		detectedAttributes: {
			type: "array",
			items: { type: "string" },
			description: "Up to 5 short keywords (type, color, fabric, style, or occasion)."
		},
		matchedProductCodes: {
			type: "array",
			items: { type: "string" },
			description: "Ordered list of matching product codes from the provided catalog only (most relevant first, max 12)."
		},
		matchedShopIds: {
			type: "array",
			items: { type: "string" },
			description: "Ordered list of matching shop IDs from the provided shops list only (max 6)."
		}
	},
	required: [
		"summary",
		"detectedAttributes",
		"matchedProductCodes",
		"matchedShopIds"
	]
};
var smartSearchWithGemini_createServerFn_handler = createServerRpc({
	id: "844916ab5a4c6d0ade526c7c179e6e97bf0462c81b65b0e147292fa0ff67023e",
	name: "smartSearchWithGemini",
	filename: "src/lib/ai-search.functions.ts"
}, (opts) => smartSearchWithGemini.__executeServer(opts));
var smartSearchWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => smartSearchInputSchema.parse(data)).handler(smartSearchWithGemini_createServerFn_handler, async ({ data }) => {
	const ai = getGeminiClient();
	const activeProducts = (await fetchPublicProducts()).filter((p) => p.is_active).slice(0, 120);
	const catalogSummary = activeProducts.map((p) => ({
		code: p.code,
		name: p.name,
		category: p.category,
		subcategory: p.subcategory ?? "",
		fabric: p.fabric,
		colors: p.colors.slice(0, 6),
		unit_price: p.unit_price,
		retail_price: p.retail_price ?? p.unit_price,
		status: p.status
	}));
	const shopsSummary = INITIAL_MALL_SHOPS.map((s) => ({
		id: s.id,
		name: s.name,
		pavilion: s.pavilion,
		specialty: s.specialty,
		productCodes: s.productCodes.slice(0, 30)
	}));
	const systemInstruction = [
		"You are the smart visual and semantic search engine for 'Hadjer Global Mall' (هاجر مول العالمي).",
		"Analyze the customer's natural-language query (including Algerian/Maghrebi dialect, French, English, or Arabic) and/or uploaded photo.",
		"Match strictly against the provided catalog product codes and shop IDs. Never invent codes or IDs.",
		"If a photo is provided, identify the visible item type, dominant colors, style, material, and best-matching catalog items.",
		"Respect price constraints if mentioned (prices in the catalog are in Algerian Dinar DZD).",
		`Write 'summary' and 'detectedAttributes' in ${resolveLanguageName(data.locale)}. Keep them concise and shopper-friendly.`
	].join(" ");
	const userText = [
		data.query?.trim() ? `Customer search query: ${data.query.trim()}` : "Customer uploaded an image to find visually similar or matching items.",
		`Catalog (JSON): ${JSON.stringify(catalogSummary)}`,
		`Shops (JSON): ${JSON.stringify(shopsSummary)}`
	].join("\n\n");
	const inputBlocks = [];
	if (data.imageDataUrl?.trim()) {
		const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
		inputBlocks.push({
			type: "image",
			mime_type: mimeType,
			data: base64Data
		});
	}
	inputBlocks.push({
		type: "text",
		text: userText
	});
	const rawText = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: systemInstruction,
		input: inputBlocks,
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: SMART_SEARCH_JSON_SCHEMA
		},
		store: false
	}))).output_text?.trim();
	if (!rawText) throw new Error("لم يتمكن Gemini من تحليل البحث. يرجى المحاولة بصورة أو عبارة أخرى.");
	let parsed;
	try {
		parsed = JSON.parse(rawText);
	} catch {
		throw new Error("استلمنا استجابة غير متوقعة من خدمة البحث الذكي.");
	}
	const resultObj = parsed;
	const validCodes = new Set(activeProducts.map((p) => p.code));
	const validShopIds = new Set(INITIAL_MALL_SHOPS.map((s) => s.id));
	const matchedProductCodes = Array.isArray(resultObj.matchedProductCodes) ? Array.from(new Set(resultObj.matchedProductCodes.filter((code) => typeof code === "string" && validCodes.has(code)))).slice(0, 12) : [];
	const matchedShopIds = Array.isArray(resultObj.matchedShopIds) ? Array.from(new Set(resultObj.matchedShopIds.filter((id) => typeof id === "string" && validShopIds.has(id)))).slice(0, 6) : [];
	const detectedAttributes = Array.isArray(resultObj.detectedAttributes) ? resultObj.detectedAttributes.filter((item) => typeof item === "string" && item.trim().length > 0).slice(0, 5) : [];
	return {
		summary: typeof resultObj.summary === "string" && resultObj.summary.trim() ? resultObj.summary.trim() : data.locale === "fr" ? "Résultats intelligents prêts" : data.locale === "en" ? "Smart search results ready" : data.locale === "tr" ? "Akıllı arama sonuçları hazır" : data.locale === "zh" ? "智能搜索结果已就绪" : "تم تحليل طلبك بنجاح",
		detectedAttributes,
		matchedProductCodes,
		matchedShopIds
	};
});
var voiceSearchInputSchema = object({
	audioDataUrl: string().min(64).max(6e6),
	locale: localeEnum.default("ar")
});
var VOICE_SEARCH_JSON_SCHEMA = {
	type: "object",
	properties: {
		transcript: {
			type: "string",
			description: "Accurate transcription of what the shopper spoke (preserving their language)."
		},
		summary: {
			type: "string",
			description: "Short user-friendly summary of what was understood from the voice query."
		},
		detectedAttributes: {
			type: "array",
			items: { type: "string" },
			description: "Up to 5 short keywords (type, color, fabric, style, or max price)."
		},
		matchedProductCodes: {
			type: "array",
			items: { type: "string" },
			description: "Ordered list of matching product codes from the catalog only (max 12)."
		},
		matchedShopIds: {
			type: "array",
			items: { type: "string" },
			description: "Ordered list of matching shop IDs from the shops list only (max 6)."
		}
	},
	required: [
		"transcript",
		"summary",
		"detectedAttributes",
		"matchedProductCodes",
		"matchedShopIds"
	]
};
var voiceSearchWithGemini_createServerFn_handler = createServerRpc({
	id: "b61f4ff372c587846b00e80c0669c6fe8bb88f98773d2633e0dfd696149498c1",
	name: "voiceSearchWithGemini",
	filename: "src/lib/ai-search.functions.ts"
}, (opts) => voiceSearchWithGemini.__executeServer(opts));
var voiceSearchWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => voiceSearchInputSchema.parse(data)).handler(voiceSearchWithGemini_createServerFn_handler, async ({ data }) => {
	const ai = getGeminiClient();
	const { mimeType, base64Data } = parseDataUrlAudio(data.audioDataUrl);
	const activeProducts = (await fetchPublicProducts()).filter((p) => p.is_active).slice(0, 120);
	const catalogSummary = activeProducts.map((p) => ({
		code: p.code,
		name: p.name,
		category: p.category,
		subcategory: p.subcategory ?? "",
		fabric: p.fabric,
		colors: p.colors.slice(0, 6),
		unit_price: p.unit_price,
		retail_price: p.retail_price ?? p.unit_price,
		status: p.status
	}));
	const shopsSummary = INITIAL_MALL_SHOPS.map((s) => ({
		id: s.id,
		name: s.name,
		pavilion: s.pavilion,
		specialty: s.specialty,
		productCodes: s.productCodes.slice(0, 30)
	}));
	const systemInstruction = [
		"You are the voice shopping assistant for 'Hadjer Global Mall' (هاجر مول العالمي).",
		"Listen carefully to the shopper's audio clip (may be Algerian Darija, Arabic, French, English, Turkish, or Chinese).",
		"Transcribe what they asked in 'transcript'.",
		"Then match strictly against the provided catalog product codes and shop IDs. Respect color, category, fabric, style, and DZD price limits.",
		"Never invent product codes or shop IDs.",
		`Write 'summary' and 'detectedAttributes' in ${resolveLanguageName(data.locale)}.`
	].join(" ");
	const rawText = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: systemInstruction,
		input: [{
			type: "audio",
			mime_type: mimeType,
			data: base64Data
		}, {
			type: "text",
			text: `Catalog (JSON): ${JSON.stringify(catalogSummary)}\n\nShops (JSON): ${JSON.stringify(shopsSummary)}`
		}],
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: VOICE_SEARCH_JSON_SCHEMA
		},
		store: false
	}))).output_text?.trim();
	if (!rawText) throw new Error("لم يتمكن Gemini من فهم التسجيل الصوتي. يرجى المحاولة بصوت أوضح.");
	let parsed;
	try {
		parsed = JSON.parse(rawText);
	} catch {
		throw new Error("استلمنا استجابة غير متوقعة من خدمة البحث الصوتي.");
	}
	const validCodes = new Set(activeProducts.map((p) => p.code));
	const validShopIds = new Set(INITIAL_MALL_SHOPS.map((s) => s.id));
	return {
		transcript: typeof parsed.transcript === "string" ? parsed.transcript.trim() : "",
		summary: typeof parsed.summary === "string" && parsed.summary.trim() ? parsed.summary.trim() : data.locale === "fr" ? "Résultats de recherche vocale prêts" : data.locale === "en" ? "Voice search results ready" : data.locale === "tr" ? "Sesli arama sonuçları hazır" : data.locale === "zh" ? "语音搜索结果已就绪" : "تم فهم طلبك الصوتي",
		detectedAttributes: Array.isArray(parsed.detectedAttributes) ? parsed.detectedAttributes.filter((item) => typeof item === "string" && item.trim().length > 0).slice(0, 5) : [],
		matchedProductCodes: Array.isArray(parsed.matchedProductCodes) ? Array.from(new Set(parsed.matchedProductCodes.filter((code) => typeof code === "string" && validCodes.has(code)))).slice(0, 12) : [],
		matchedShopIds: Array.isArray(parsed.matchedShopIds) ? Array.from(new Set(parsed.matchedShopIds.filter((id) => typeof id === "string" && validShopIds.has(id)))).slice(0, 6) : []
	};
});
var outfitCache = /* @__PURE__ */ new Map();
var outfitInputSchema = object({
	productCode: string().trim().min(1).max(64),
	locale: localeEnum.default("ar")
});
var suggestOutfitPairingsWithGemini_createServerFn_handler = createServerRpc({
	id: "b89ce9c07e5e1235668be906ab3eef66d6ca2f172b6315fe4830d09bf35c3d4a",
	name: "suggestOutfitPairingsWithGemini",
	filename: "src/lib/ai-search.functions.ts"
}, (opts) => suggestOutfitPairingsWithGemini.__executeServer(opts));
var suggestOutfitPairingsWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => outfitInputSchema.parse(data)).handler(suggestOutfitPairingsWithGemini_createServerFn_handler, async ({ data }) => {
	const cacheKey = `${data.productCode.toUpperCase()}:${data.locale}`;
	const cached = outfitCache.get(cacheKey);
	if (cached) return cached;
	const activeProducts = (await fetchPublicProducts()).filter((p) => p.is_active && p.status !== "out_of_stock");
	const target = activeProducts.find((p) => p.code.toUpperCase() === data.productCode.toUpperCase());
	if (!target) throw new Error("المنتج غير متوفر حالياً لتنسيق الإطلالة.");
	const candidates = activeProducts.filter((p) => p.code !== target.code).slice(0, 80).map((p) => {
		const shop = getProductShop(p.code);
		return {
			code: p.code,
			name: p.name,
			category: p.category,
			subcategory: p.subcategory ?? "",
			fabric: p.fabric,
			colors: p.colors.slice(0, 4),
			priceDzd: p.retail_price ?? p.unit_price,
			shopName: shop?.name ?? "هاجر مول العالمي"
		};
	});
	if (candidates.length === 0) return {
		styleTitle: "",
		styleNote: "",
		items: []
	};
	const langLabel = resolveLanguageName(data.locale);
	const targetShop = getProductShop(target.code);
	const ai = getGeminiClient();
	const rawText = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: [
			"You are a senior fashion and lifestyle stylist for 'Hadjer Global Mall' (هاجر مول العالمي).",
			"Suggest 2 to 4 complementary products from the candidate catalog that pair harmoniously with the anchor item (prefer cross-shop variety when appropriate — e.g. matching colors, cosmetics, home/lifestyle pairings, or complementary outfits).",
			"Strictly choose ONLY exact product codes present in the candidates list.",
			`Write 'styleTitle', 'styleNote', and each item's concise 'reason' in ${langLabel}.`
		].join(" "),
		input: JSON.stringify({
			anchorProduct: {
				code: target.code,
				name: target.name,
				category: target.category,
				subcategory: target.subcategory ?? "",
				fabric: target.fabric,
				colors: target.colors,
				shopName: targetShop?.name ?? ""
			},
			candidates
		}),
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: {
				type: "object",
				properties: {
					styleTitle: { type: "string" },
					styleNote: { type: "string" },
					items: {
						type: "array",
						items: {
							type: "object",
							properties: {
								code: { type: "string" },
								reason: { type: "string" }
							},
							required: ["code", "reason"]
						}
					}
				},
				required: [
					"styleTitle",
					"styleNote",
					"items"
				]
			}
		},
		store: false
	}))).output_text?.trim();
	if (!rawText) throw new Error("تعذر اقتراح الإطلالات حالياً.");
	const parsed = JSON.parse(rawText);
	const byCode = new Map(activeProducts.map((p) => [p.code.toUpperCase(), p]));
	const items = [];
	const seen = /* @__PURE__ */ new Set();
	for (const raw of Array.isArray(parsed.items) ? parsed.items : []) {
		const code = typeof raw?.code === "string" ? raw.code.trim().toUpperCase() : "";
		const prod = byCode.get(code);
		if (!prod || prod.code === target.code || seen.has(prod.code)) continue;
		seen.add(prod.code);
		const shop = getProductShop(prod.code);
		items.push({
			code: prod.code,
			name: prod.name,
			shopName: shop?.name ?? "هاجر مول العالمي",
			image: prod.images[0] ?? "",
			unitPrice: prod.retail_price ?? prod.unit_price,
			reason: typeof raw?.reason === "string" ? raw.reason.trim() : ""
		});
		if (items.length >= 4) break;
	}
	const result = {
		styleTitle: typeof parsed.styleTitle === "string" ? parsed.styleTitle.trim() : "",
		styleNote: typeof parsed.styleNote === "string" ? parsed.styleNote.trim() : "",
		items
	};
	if (outfitCache.size > 200) {
		const firstKey = outfitCache.keys().next().value;
		if (firstKey) outfitCache.delete(firstKey);
	}
	outfitCache.set(cacheKey, result);
	return result;
});
//#endregion
export { smartSearchWithGemini_createServerFn_handler, suggestOutfitPairingsWithGemini_createServerFn_handler, voiceSearchWithGemini_createServerFn_handler };
