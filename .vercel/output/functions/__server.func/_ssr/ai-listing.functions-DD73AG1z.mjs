import { u as assertShopSession } from "./ssr.mjs";
import { c as string, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { a as withGeminiRetry, i as parseDataUrlImage, n as getGeminiClient, r as parseDataUrlAudio, t as DEFAULT_GEMINI_MODEL } from "./gemini.server-DeSR3YMy.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-listing.functions-DD73AG1z.js
var tokenSchema = string().trim().min(16).max(256);
var analyzeProductInputSchema = object({
	token: tokenSchema,
	imageDataUrl: string().min(32).max(7e6),
	hint: string().trim().max(200).optional()
});
var VALID_CATEGORIES = [
	"clothing",
	"cosmetics",
	"kitchenware",
	"home_decor"
];
var VALID_SUBCATEGORIES = [
	"women",
	"kids",
	"pajamas",
	"aprons",
	""
];
var VALID_TAGS = [
	"new",
	"bestseller",
	"series",
	"season"
];
var LISTING_JSON_SCHEMA = {
	type: "object",
	properties: {
		name: {
			type: "string",
			description: "Attractive concise Arabic product name."
		},
		name_fr: {
			type: "string",
			description: "Concise French product name."
		},
		name_en: {
			type: "string",
			description: "Concise English product name."
		},
		category: {
			type: "string",
			enum: [
				"clothing",
				"cosmetics",
				"kitchenware",
				"home_decor"
			]
		},
		subcategory: {
			type: "string",
			enum: [
				"women",
				"kids",
				"pajamas",
				"aprons",
				""
			],
			description: "Only set for clothing category; empty string otherwise."
		},
		fabric: {
			type: "string",
			description: "Detected fabric or material in Arabic (e.g. ساتان حريري, قطن, سيراميك)."
		},
		colors: {
			type: "array",
			items: {
				type: "object",
				properties: {
					name: {
						type: "string",
						description: "Arabic color name (e.g. أسود, ذهبي, بيج)."
					},
					hex: {
						type: "string",
						description: "Valid 6-digit hex color starting with #."
					}
				},
				required: ["name", "hex"]
			}
		},
		series_sizes: {
			type: "string",
			description: "Suggested sizes string (e.g. 'S / M / L / XL' or 'مقاس موحد')."
		},
		estimated_weight_kg: {
			type: "number",
			description: "Realistic shipping weight in kilograms between 0.1 and 15."
		},
		suggested_retail_price_dzd: {
			type: "number",
			description: "Rough realistic retail price estimate in Algerian Dinar (DZD) integer."
		},
		suggested_tags: {
			type: "array",
			items: {
				type: "string",
				enum: [
					"new",
					"bestseller",
					"series",
					"season"
				]
			}
		},
		marketing_note: {
			type: "string",
			description: "Short 1-sentence Arabic tip highlighting the product appeal."
		}
	},
	required: [
		"name",
		"name_fr",
		"name_en",
		"category",
		"subcategory",
		"fabric",
		"colors",
		"series_sizes",
		"estimated_weight_kg",
		"suggested_tags",
		"marketing_note"
	]
};
var analyzeProductImageWithGemini_createServerFn_handler = createServerRpc({
	id: "55181379c33b3a13302b8a7773a07116ccd999a5d9714dd45ef70f221f5cdb0b",
	name: "analyzeProductImageWithGemini",
	filename: "src/lib/ai-listing.functions.ts"
}, (opts) => analyzeProductImageWithGemini.__executeServer(opts));
var analyzeProductImageWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => analyzeProductInputSchema.parse(data)).handler(analyzeProductImageWithGemini_createServerFn_handler, async ({ data }) => {
	await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
	const ai = getGeminiClient();
	const systemInstruction = [
		"You are an expert e-commerce merchandising assistant for 'Hadjer Global Mall' (هاجر مول العالمي).",
		"Inspect the uploaded product photo carefully and generate ready-to-publish catalog listing fields.",
		"Choose the closest matching category from: clothing, cosmetics, kitchenware, home_decor.",
		"If category is clothing, choose subcategory from: women, kids, pajamas, aprons. Otherwise return empty string.",
		"Extract up to 4 visible colors with concise Arabic names and accurate #RRGGBB hex codes.",
		"Estimate a realistic shipping weight in kg (e.g. clothing 0.35-0.8, cosmetics 0.15-0.4, kitchenware/decor 0.6-3.0).",
		"Write marketing_note as one crisp Arabic sentence suitable for the merchant."
	].join(" ");
	const userPrompt = data.hint?.trim() ? `Analyze this product photo and fill all catalog fields. Merchant hint: ${data.hint.trim()}` : "Analyze this product photo and fill all catalog fields.";
	const rawText = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: systemInstruction,
		input: [{
			type: "image",
			mime_type: mimeType,
			data: base64Data
		}, {
			type: "text",
			text: userPrompt
		}],
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: LISTING_JSON_SCHEMA
		},
		store: false
	}))).output_text?.trim();
	if (!rawText) throw new Error("لم يتمكن Gemini من تحليل صورة المنتج. يرجى المحاولة بصورة أوضح.");
	let parsed;
	try {
		parsed = JSON.parse(rawText);
	} catch {
		throw new Error("استلمنا استجابة غير متوقعة من خدمة التحليل الذكي.");
	}
	const rawCategory = String(parsed.category ?? "clothing");
	const category = VALID_CATEGORIES.includes(rawCategory) ? rawCategory : "clothing";
	const rawSub = String(parsed.subcategory ?? "");
	const subcategory = category === "clothing" && VALID_SUBCATEGORIES.includes(rawSub) ? rawSub || "women" : "";
	const colors = (Array.isArray(parsed.colors) ? parsed.colors : []).map((entry) => {
		if (!entry || typeof entry !== "object") return null;
		const item = entry;
		const colorName = typeof item.name === "string" ? item.name.trim() : "";
		const colorHex = typeof item.hex === "string" && /^#[0-9a-fA-F]{6}$/.test(item.hex.trim()) ? item.hex.trim() : "#c7b494";
		return colorName ? {
			name: colorName,
			hex: colorHex
		} : null;
	}).filter((c) => c !== null).slice(0, 4);
	const rawWeight = Number(parsed.estimated_weight_kg);
	const estimatedWeight = Number.isFinite(rawWeight) && rawWeight >= .05 ? Math.min(25, Number(rawWeight.toFixed(2))) : category === "clothing" ? .45 : category === "cosmetics" ? .25 : 1.2;
	const rawPrice = Number(parsed.suggested_retail_price_dzd);
	const suggestedPrice = Number.isFinite(rawPrice) && rawPrice >= 100 && rawPrice <= 5e5 ? Math.round(rawPrice / 50) * 50 : null;
	const rawTags = Array.isArray(parsed.suggested_tags) ? parsed.suggested_tags : [];
	const suggestedTags = Array.from(new Set(rawTags.filter((tag) => typeof tag === "string" && VALID_TAGS.includes(tag))));
	if (suggestedTags.length === 0) suggestedTags.push("new");
	return {
		name: typeof parsed.name === "string" ? parsed.name.trim() : "",
		name_fr: typeof parsed.name_fr === "string" ? parsed.name_fr.trim() : "",
		name_en: typeof parsed.name_en === "string" ? parsed.name_en.trim() : "",
		category,
		subcategory,
		fabric: typeof parsed.fabric === "string" ? parsed.fabric.trim() : "",
		colors,
		series_sizes: typeof parsed.series_sizes === "string" && parsed.series_sizes.trim() ? parsed.series_sizes.trim() : category === "clothing" ? "S / M / L / XL" : "مقاس موحد",
		estimated_weight_kg: estimatedWeight,
		suggested_retail_price_dzd: suggestedPrice,
		suggested_tags: suggestedTags,
		marketing_note: typeof parsed.marketing_note === "string" ? parsed.marketing_note.trim() : ""
	};
});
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
var generateProductDescriptionWithGemini_createServerFn_handler = createServerRpc({
	id: "2ca3d2d8c168f2a87e2d2ad4209baa56be9f8a3f401aa6a681ebca5062d93b47",
	name: "generateProductDescriptionWithGemini",
	filename: "src/lib/ai-listing.functions.ts"
}, (opts) => generateProductDescriptionWithGemini.__executeServer(opts));
var generateProductDescriptionWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => descriptionInputSchema.parse(data)).handler(generateProductDescriptionWithGemini_createServerFn_handler, async ({ data }) => {
	await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	const ai = getGeminiClient();
	const details = [
		`Product name: ${data.name}`,
		data.category ? `Category: ${data.category}` : "",
		data.fabric ? `Fabric/material: ${data.fabric}` : "",
		data.colors?.length ? `Colors: ${data.colors.join(", ")}` : "",
		data.seriesSizes ? `Sizes: ${data.seriesSizes}` : "",
		data.saleMode === "wholesale" ? "Sale mode: Wholesale series" : data.saleMode === "both" ? "Sale mode: Retail & Wholesale" : "Sale mode: Retail",
		data.existingDescription ? `Merchant draft notes: ${data.existingDescription}` : ""
	].filter(Boolean).join("\n");
	const systemInstruction = [
		"You are an expert luxury e-commerce copywriter for 'Hadjer Global Mall' (هاجر مول العالمي).",
		"Write a compelling, authentic, persuasive product description (2-4 concise sentences + subtle bullet feel using clean punctuation, no markdown hashtags or asterisks) in THREE languages: Arabic ('description'), French ('description_fr'), and English ('description_en').",
		"Keep all facts faithful to the provided details — never invent fake discounts, certifications, or stock claims."
	].join(" ");
	const inputParts = [];
	if (data.imageDataUrl) try {
		const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
		inputParts.push({
			type: "image",
			mime_type: mimeType,
			data: base64Data
		});
	} catch {}
	inputParts.push({
		type: "text",
		text: details
	});
	const rawText = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: systemInstruction,
		input: inputParts,
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: {
				type: "object",
				properties: {
					description: {
						type: "string",
						description: "Marketing description in Arabic."
					},
					description_fr: {
						type: "string",
						description: "Marketing description in French."
					},
					description_en: {
						type: "string",
						description: "Marketing description in English."
					}
				},
				required: [
					"description",
					"description_fr",
					"description_en"
				]
			}
		},
		store: false
	}))).output_text?.trim();
	if (!rawText) throw new Error("لم يتمكن Gemini من كتابة وصف المنتج. يرجى المحاولة مجدداً.");
	const parsed = JSON.parse(rawText);
	return {
		description: typeof parsed.description === "string" ? parsed.description.trim() : "",
		description_fr: typeof parsed.description_fr === "string" ? parsed.description_fr.trim() : "",
		description_en: typeof parsed.description_en === "string" ? parsed.description_en.trim() : ""
	};
});
var serverTranslationCache = /* @__PURE__ */ new Map();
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
var translateProductFieldsWithGemini_createServerFn_handler = createServerRpc({
	id: "321fe262c2913d96ff1199b77d5469b6aa957ef35adc1573382383b66e319288",
	name: "translateProductFieldsWithGemini",
	filename: "src/lib/ai-listing.functions.ts"
}, (opts) => translateProductFieldsWithGemini.__executeServer(opts));
var translateProductFieldsWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => translateProductInputSchema.parse(data)).handler(translateProductFieldsWithGemini_createServerFn_handler, async ({ data }) => {
	const desc = data.description?.trim() ?? "";
	const cacheKey = `${data.productCode.toUpperCase()}:${data.targetLocale}:${data.name}:${desc.slice(0, 48)}`;
	const cached = serverTranslationCache.get(cacheKey);
	if (cached) return cached;
	const targetLanguage = data.targetLocale === "fr" ? "French" : data.targetLocale === "en" ? "English" : data.targetLocale === "tr" ? "Turkish" : data.targetLocale === "zh" ? "Simplified Chinese" : "Arabic";
	const ai = getGeminiClient();
	const rawText = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: `Translate the e-commerce product title and description naturally into ${targetLanguage} for a luxury fashion and home shopping mall. Preserve model codes and numbers unchanged. If description is empty, return empty string for description.`,
		input: JSON.stringify({
			name: data.name,
			description: desc
		}),
		generation_config: { thinking_level: "minimal" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: {
				type: "object",
				properties: {
					name: { type: "string" },
					description: { type: "string" }
				},
				required: ["name", "description"]
			}
		},
		store: false
	}))).output_text?.trim();
	if (!rawText) return {
		name: data.name,
		description: desc
	};
	try {
		const parsed = JSON.parse(rawText);
		const result = {
			name: typeof parsed.name === "string" && parsed.name.trim() ? parsed.name.trim() : data.name,
			description: desc && typeof parsed.description === "string" && parsed.description.trim() ? parsed.description.trim() : desc
		};
		if (serverTranslationCache.size > 400) {
			const firstKey = serverTranslationCache.keys().next().value;
			if (firstKey) serverTranslationCache.delete(firstKey);
		}
		serverTranslationCache.set(cacheKey, result);
		return result;
	} catch {
		return {
			name: data.name,
			description: desc
		};
	}
});
var voiceListingInputSchema = object({
	token: tokenSchema,
	audioDataUrl: string().min(64).max(6e6)
});
var analyzeProductVoiceWithGemini_createServerFn_handler = createServerRpc({
	id: "0ac4a9c5423d37fe8462282c97e65b05bdc291aaded138b79d59d57c92cc242f",
	name: "analyzeProductVoiceWithGemini",
	filename: "src/lib/ai-listing.functions.ts"
}, (opts) => analyzeProductVoiceWithGemini.__executeServer(opts));
var analyzeProductVoiceWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => voiceListingInputSchema.parse(data)).handler(analyzeProductVoiceWithGemini_createServerFn_handler, async ({ data }) => {
	await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	const { mimeType, base64Data } = parseDataUrlAudio(data.audioDataUrl);
	const ai = getGeminiClient();
	const systemInstruction = [
		"You are an expert merchant onboarding assistant for 'Hadjer Global Mall' (هاجر مول العالمي).",
		"Listen to the merchant's voice note describing a product (may be Algerian Darija, Arabic, French, or English).",
		"Transcribe what they said in 'transcript', then extract structured product fields:",
		"- 'name' (Arabic), 'name_fr' (French), 'name_en' (English)",
		"- 'description', 'description_fr', 'description_en' (2-3 crisp marketing sentences faithful to the audio)",
		"- 'category' ('clothing' | 'cosmetics' | 'kitchenware' | 'home_decor')",
		"- 'subcategory' ('women' | 'kids' | 'pajamas' | 'aprons' | '')",
		"- 'fabric', 'colors' (with hex), 'series_sizes', 'pieces_per_series', 'estimated_weight_kg'",
		"- 'sale_mode' ('retail' | 'wholesale' | 'both' | null)",
		"- 'retail_price_dzd', 'wholesale_price_dzd', 'suggested_retail_price_dzd' (numbers or null if not mentioned)",
		"- 'suggested_tags' and a concise Arabic 'marketing_note'."
	].join(" ");
	const rawText = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: systemInstruction,
		input: [{
			type: "audio",
			mime_type: mimeType,
			data: base64Data
		}],
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: {
				type: "object",
				properties: {
					...LISTING_JSON_SCHEMA.properties,
					transcript: { type: "string" },
					description: { type: "string" },
					description_fr: { type: "string" },
					description_en: { type: "string" },
					sale_mode: {
						type: "string",
						nullable: true
					},
					pieces_per_series: {
						type: "number",
						nullable: true
					},
					retail_price_dzd: {
						type: "number",
						nullable: true
					},
					wholesale_price_dzd: {
						type: "number",
						nullable: true
					}
				},
				required: [
					"transcript",
					"name",
					"name_fr",
					"name_en",
					"description",
					"description_fr",
					"description_en",
					"category",
					"subcategory",
					"fabric",
					"colors",
					"series_sizes",
					"estimated_weight_kg",
					"suggested_tags",
					"marketing_note"
				]
			}
		},
		store: false
	}))).output_text?.trim();
	if (!rawText) throw new Error("لم يتمكن Gemini من تحليل التسجيل الصوتي للمنتج.");
	const parsed = JSON.parse(rawText);
	const rawCategory = String(parsed.category ?? "clothing");
	const category = VALID_CATEGORIES.includes(rawCategory) ? rawCategory : "clothing";
	const rawSub = String(parsed.subcategory ?? "");
	const subcategory = category === "clothing" && VALID_SUBCATEGORIES.includes(rawSub) ? rawSub || "women" : "";
	const colors = (Array.isArray(parsed.colors) ? parsed.colors : []).map((entry) => {
		if (!entry || typeof entry !== "object") return null;
		const item = entry;
		const colorName = typeof item.name === "string" ? item.name.trim() : "";
		const colorHex = typeof item.hex === "string" && /^#[0-9a-fA-F]{6}$/.test(item.hex.trim()) ? item.hex.trim() : "#c7b494";
		return colorName ? {
			name: colorName,
			hex: colorHex
		} : null;
	}).filter((c) => c !== null).slice(0, 6);
	const rawWeight = Number(parsed.estimated_weight_kg);
	const estimatedWeight = Number.isFinite(rawWeight) && rawWeight >= .05 ? Math.min(25, Number(rawWeight.toFixed(2))) : category === "clothing" ? .45 : category === "cosmetics" ? .25 : 1.2;
	const toCleanPrice = (v) => {
		const n = Number(v);
		return Number.isFinite(n) && n >= 50 && n <= 1e6 ? Math.round(n) : null;
	};
	const rawSaleMode = String(parsed.sale_mode ?? "");
	const saleMode = rawSaleMode === "retail" || rawSaleMode === "wholesale" || rawSaleMode === "both" ? rawSaleMode : null;
	const rawPieces = Number(parsed.pieces_per_series);
	const piecesPerSeries = Number.isFinite(rawPieces) && rawPieces >= 1 && rawPieces <= 100 ? Math.round(rawPieces) : null;
	const rawTags = Array.isArray(parsed.suggested_tags) ? parsed.suggested_tags : [];
	const suggestedTags = Array.from(new Set(rawTags.filter((tag) => typeof tag === "string" && VALID_TAGS.includes(tag))));
	if (suggestedTags.length === 0) suggestedTags.push("new");
	return {
		transcript: typeof parsed.transcript === "string" ? parsed.transcript.trim() : "",
		name: typeof parsed.name === "string" ? parsed.name.trim() : "",
		name_fr: typeof parsed.name_fr === "string" ? parsed.name_fr.trim() : "",
		name_en: typeof parsed.name_en === "string" ? parsed.name_en.trim() : "",
		description: typeof parsed.description === "string" ? parsed.description.trim() : "",
		description_fr: typeof parsed.description_fr === "string" ? parsed.description_fr.trim() : "",
		description_en: typeof parsed.description_en === "string" ? parsed.description_en.trim() : "",
		category,
		subcategory,
		fabric: typeof parsed.fabric === "string" ? parsed.fabric.trim() : "",
		colors,
		series_sizes: typeof parsed.series_sizes === "string" ? parsed.series_sizes.trim() : "",
		estimated_weight_kg: estimatedWeight,
		suggested_retail_price_dzd: toCleanPrice(parsed.suggested_retail_price_dzd),
		retail_price_dzd: toCleanPrice(parsed.retail_price_dzd),
		wholesale_price_dzd: toCleanPrice(parsed.wholesale_price_dzd),
		sale_mode: saleMode,
		pieces_per_series: piecesPerSeries,
		suggested_tags: suggestedTags,
		marketing_note: typeof parsed.marketing_note === "string" ? parsed.marketing_note.trim() : ""
	};
});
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
var auditProductQualityWithGemini_createServerFn_handler = createServerRpc({
	id: "311155e95c7b29e4c0142c5e577be3d39a6aa15c5597392a060421a9cba2a87b",
	name: "auditProductQualityWithGemini",
	filename: "src/lib/ai-listing.functions.ts"
}, (opts) => auditProductQualityWithGemini.__executeServer(opts));
var auditProductQualityWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => qualityAuditInputSchema.parse(data)).handler(auditProductQualityWithGemini_createServerFn_handler, async ({ data }) => {
	const { session } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
	const ai = getGeminiClient();
	const inputParts = [];
	let hasAttachedImage = false;
	if (data.imageDataUrl) try {
		const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
		inputParts.push({
			type: "image",
			mime_type: mimeType,
			data: base64Data
		});
		hasAttachedImage = true;
	} catch {}
	inputParts.push({
		type: "text",
		text: JSON.stringify({
			name: data.name,
			description: data.description ?? "",
			category: data.category ?? "",
			fabric: data.fabric ?? "",
			colorsCount: data.colorsCount,
			seriesSizes: data.seriesSizes ?? "",
			saleMode: data.saleMode,
			unitPriceDzd: data.unitPrice,
			retailPriceDzd: data.retailPrice ?? null,
			wholesalePriceDzd: data.wholesalePrice ?? null,
			purchaseCostDzd: session.role === "shop_owner" ? data.purchaseCostDzd ?? null : null,
			piecesPerSeries: data.piecesPerSeries,
			imageCount: data.imageCount,
			photoAttachedForVisualCheck: hasAttachedImage
		})
	});
	const systemInstruction = [
		"You are the quality-control auditor for 'Hadjer Global Mall' (هاجر مول العالمي).",
		"Inspect the product listing fields (and attached photo when present) BEFORE publication.",
		"Check: (1) Photo quality (lighting, framing, clarity, cluttered background, cropping) if attached; (2) Title/description clarity & completeness; (3) Pricing logic (e.g., unit price vs cost margin, retail vs wholesale consistency, suspicious zero/extreme prices); (4) Missing attributes (fabric, sizes, colors, image count).",
		"Give an honest quality 'score' (0-100), 'verdict' ('ready' if score >= 75 and no high-severity issues, else 'needs_review'), a short Arabic 'summary', up to 3 'strengths', up to 5 'issues', and up to 4 actionable Arabic 'fixes'."
	].join(" ");
	const rawText = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: systemInstruction,
		input: inputParts,
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: {
				type: "object",
				properties: {
					score: { type: "number" },
					verdict: {
						type: "string",
						enum: ["ready", "needs_review"]
					},
					summary: { type: "string" },
					strengths: {
						type: "array",
						items: { type: "string" }
					},
					issues: {
						type: "array",
						items: {
							type: "object",
							properties: {
								severity: {
									type: "string",
									enum: [
										"high",
										"medium",
										"low"
									]
								},
								area: { type: "string" },
								message: { type: "string" }
							},
							required: [
								"severity",
								"area",
								"message"
							]
						}
					},
					fixes: {
						type: "array",
						items: { type: "string" }
					}
				},
				required: [
					"score",
					"verdict",
					"summary",
					"strengths",
					"issues",
					"fixes"
				]
			}
		},
		store: false
	}))).output_text?.trim();
	if (!rawText) throw new Error("تعذر إتمام فحص الجودة حالياً.");
	const parsed = JSON.parse(rawText);
	const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
	const issues = Array.isArray(parsed.issues) ? parsed.issues.map((item) => {
		if (!item || typeof item !== "object") return null;
		const obj = item;
		const message = typeof obj.message === "string" ? obj.message.trim() : "";
		if (!message) return null;
		return {
			severity: obj.severity === "high" ? "high" : obj.severity === "low" ? "low" : "medium",
			area: typeof obj.area === "string" ? obj.area.trim() : "عام",
			message
		};
	}).filter((x) => x !== null).slice(0, 5) : [];
	return {
		score,
		verdict: !issues.some((i) => i.severity === "high") && score >= 75 ? "ready" : "needs_review",
		summary: typeof parsed.summary === "string" ? parsed.summary.trim() : "",
		strengths: Array.isArray(parsed.strengths) ? parsed.strengths.filter((s) => typeof s === "string").slice(0, 3) : [],
		issues,
		fixes: Array.isArray(parsed.fixes) ? parsed.fixes.filter((s) => typeof s === "string").slice(0, 4) : []
	};
});
//#endregion
export { analyzeProductImageWithGemini_createServerFn_handler, analyzeProductVoiceWithGemini_createServerFn_handler, auditProductQualityWithGemini_createServerFn_handler, generateProductDescriptionWithGemini_createServerFn_handler, translateProductFieldsWithGemini_createServerFn_handler };
