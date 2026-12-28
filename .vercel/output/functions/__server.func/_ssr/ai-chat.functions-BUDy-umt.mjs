import { u as assertShopSession } from "./ssr.mjs";
import { c as string, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createServerRpc } from "./createServerRpc-D228ng_7.mjs";
import { a as withGeminiRetry, n as getGeminiClient, t as DEFAULT_GEMINI_MODEL } from "./gemini.server-DeSR3YMy.mjs";
import { t as fetchPublicProducts } from "./catalog.server-DKvEqIwk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-chat.functions-BUDy-umt.js
var tokenSchema = string().trim().min(16).max(256);
var translateInputSchema = object({
	text: string().trim().min(1).max(1500),
	targetLocale: _enum([
		"ar",
		"fr",
		"en",
		"tr",
		"zh"
	])
});
var historyMessageSchema = object({
	role: _enum(["customer", "seller"]),
	text: string().trim().max(1e3)
});
var suggestSellerReplyInputSchema = object({
	token: tokenSchema,
	shopName: string().trim().max(120).optional(),
	productCode: string().trim().max(60).optional(),
	productName: string().trim().max(200).optional(),
	productPrice: number().min(0).optional(),
	messages: array(historyMessageSchema).min(1).max(20),
	locale: _enum([
		"ar",
		"fr",
		"en",
		"tr",
		"zh"
	]).default("ar")
});
var buyerAssistantInputSchema = object({
	shopName: string().trim().max(120).optional(),
	productCode: string().trim().max(60).optional(),
	productName: string().trim().max(200).optional(),
	productPrice: number().min(0).optional(),
	question: string().trim().min(2).max(500),
	locale: _enum([
		"ar",
		"fr",
		"en",
		"tr",
		"zh"
	]).default("ar")
});
var LANGUAGE_NAMES = {
	ar: "Arabic",
	fr: "French",
	en: "English",
	tr: "Turkish",
	zh: "Simplified Chinese"
};
var TRANSLATE_SCHEMA = {
	type: "object",
	properties: {
		translatedText: { type: "string" },
		detectedLanguage: { type: "string" }
	},
	required: ["translatedText", "detectedLanguage"]
};
var SELLER_SUGGEST_SCHEMA = {
	type: "object",
	properties: {
		suggestedReply: {
			type: "string",
			description: "Polite, persuasive reply ready for the merchant to send."
		},
		quickReplies: {
			type: "array",
			items: { type: "string" },
			description: "2 to 3 short alternative replies."
		},
		shouldPrepareInvoice: { type: "boolean" },
		invoiceQuantity: { type: "number" },
		invoiceNote: { type: "string" }
	},
	required: [
		"suggestedReply",
		"quickReplies",
		"shouldPrepareInvoice"
	]
};
var BUYER_ASSISTANT_SCHEMA = {
	type: "object",
	properties: {
		answer: { type: "string" },
		suggestedFollowUps: {
			type: "array",
			items: { type: "string" }
		}
	},
	required: ["answer", "suggestedFollowUps"]
};
var translateChatMessageWithGemini_createServerFn_handler = createServerRpc({
	id: "4ca6a5d0eb6136d3cb425592965aaefa5d438e7c19ae28b87618a8ac5ffed763",
	name: "translateChatMessageWithGemini",
	filename: "src/lib/ai-chat.functions.ts"
}, (opts) => translateChatMessageWithGemini.__executeServer(opts));
var translateChatMessageWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => translateInputSchema.parse(data)).handler(translateChatMessageWithGemini_createServerFn_handler, async ({ data }) => {
	const ai = getGeminiClient();
	const targetName = LANGUAGE_NAMES[data.targetLocale];
	const raw = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: [
			"You are a fast, accurate e-commerce chat translator for 'Hadjer Global Mall'.",
			`Translate the message naturally into ${targetName}, preserving prices, numbers, sizes, order codes, and emojis.`,
			"Understand Algerian/Maghrebi Arabic (Darija), Modern Standard Arabic, French, English, Turkish, and Chinese.",
			"Do not add explanations or extra text."
		].join(" "),
		input: data.text,
		generation_config: { thinking_level: "minimal" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: TRANSLATE_SCHEMA
		},
		store: false
	}))).output_text?.trim();
	if (!raw) throw new Error("تعذر ترجمة الرسالة حالياً.");
	const parsed = JSON.parse(raw);
	return {
		translatedText: typeof parsed.translatedText === "string" && parsed.translatedText.trim() ? parsed.translatedText.trim() : data.text,
		detectedLanguage: typeof parsed.detectedLanguage === "string" ? parsed.detectedLanguage.trim() : ""
	};
});
var suggestSellerReplyWithGemini_createServerFn_handler = createServerRpc({
	id: "bb30d4c2c06c0dce02d87aa6fb3204682715e003870f21ef88cfe43d19092454",
	name: "suggestSellerReplyWithGemini",
	filename: "src/lib/ai-chat.functions.ts"
}, (opts) => suggestSellerReplyWithGemini.__executeServer(opts));
var suggestSellerReplyWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => suggestSellerReplyInputSchema.parse(data)).handler(suggestSellerReplyWithGemini_createServerFn_handler, async ({ data }) => {
	await assertShopSession(data.token, [
		"shop_owner",
		"shop_manager",
		"order_agent"
	]);
	const ai = getGeminiClient();
	const products = await fetchPublicProducts().catch(() => []);
	const matchedProduct = data.productCode ? products.find((p) => p.code.toUpperCase() === data.productCode?.toUpperCase()) : void 0;
	const productInfo = matchedProduct ? {
		code: matchedProduct.code,
		name: matchedProduct.name,
		category: matchedProduct.category,
		fabric: matchedProduct.fabric,
		colors: matchedProduct.colors,
		sizes: matchedProduct.series_sizes,
		piecesPerSeries: matchedProduct.pieces_per_series,
		unitPriceDzd: matchedProduct.unit_price,
		retailPriceDzd: matchedProduct.retail_price,
		wholesalePriceDzd: matchedProduct.wholesale_price,
		saleMode: matchedProduct.sale_mode,
		status: matchedProduct.status
	} : {
		code: data.productCode ?? "",
		name: data.productName ?? "",
		unitPriceDzd: data.productPrice ?? 0
	};
	const langLabel = LANGUAGE_NAMES[data.locale];
	const transcript = data.messages.map((m) => `${m.role === "customer" ? "Customer" : "Seller"}: ${m.text}`).join("\n");
	const raw = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: [
			`You are a smart sales-closing assistant for merchant shop '${data.shopName || "Hadjer Global Mall"}'.`,
			"Read the conversation and real product data carefully.",
			`Draft a warm, concise, accurate reply in ${langLabel} (or match the customer's language if clearly French/English) that helps close the sale honestly.`,
			"Never invent discounts, stock guarantees, or prices that are not in the product data.",
			"Set shouldPrepareInvoice=true only if the customer clearly asks to buy, confirms quantity/color/size, or asks for an invoice/total."
		].join(" "),
		input: `Product Data (JSON): ${JSON.stringify(productInfo)}\n\nConversation:\n${transcript}`,
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: SELLER_SUGGEST_SCHEMA
		},
		store: false
	}))).output_text?.trim();
	if (!raw) throw new Error("لم يتمكن المساعد الذكي من اقتراح رد حالياً.");
	const parsed = JSON.parse(raw);
	const unitPrice = matchedProduct?.retail_price ?? matchedProduct?.unit_price ?? data.productPrice ?? 0;
	const qty = typeof parsed.invoiceQuantity === "number" && Number.isFinite(parsed.invoiceQuantity) ? Math.max(1, Math.min(500, Math.floor(parsed.invoiceQuantity))) : 1;
	return {
		suggestedReply: typeof parsed.suggestedReply === "string" ? parsed.suggestedReply.trim() : "",
		quickReplies: Array.isArray(parsed.quickReplies) ? parsed.quickReplies.filter((r) => typeof r === "string" && r.trim().length > 0).slice(0, 3) : [],
		invoiceSuggestion: parsed.shouldPrepareInvoice ? {
			productName: matchedProduct?.name ?? data.productName ?? "طلب خاص",
			quantity: qty,
			unitPrice,
			shippingCost: 600,
			note: typeof parsed.invoiceNote === "string" ? parsed.invoiceNote.trim() : ""
		} : null
	};
});
var askBuyerAssistantWithGemini_createServerFn_handler = createServerRpc({
	id: "4141a77f14639189fa060840070d1149065c16b33ebbdfcb4db837be6f3361e2",
	name: "askBuyerAssistantWithGemini",
	filename: "src/lib/ai-chat.functions.ts"
}, (opts) => askBuyerAssistantWithGemini.__executeServer(opts));
var askBuyerAssistantWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => buyerAssistantInputSchema.parse(data)).handler(askBuyerAssistantWithGemini_createServerFn_handler, async ({ data }) => {
	const ai = getGeminiClient();
	const products = await fetchPublicProducts().catch(() => []);
	const matchedProduct = data.productCode ? products.find((p) => p.code.toUpperCase() === data.productCode?.toUpperCase()) : void 0;
	const context = matchedProduct ? {
		code: matchedProduct.code,
		name: matchedProduct.name,
		category: matchedProduct.category,
		fabric: matchedProduct.fabric,
		colors: matchedProduct.colors,
		sizes: matchedProduct.series_sizes,
		piecesPerSeries: matchedProduct.pieces_per_series,
		unitPriceDzd: matchedProduct.unit_price,
		retailPriceDzd: matchedProduct.retail_price,
		wholesalePriceDzd: matchedProduct.wholesale_price,
		saleMode: matchedProduct.sale_mode,
		status: matchedProduct.status
	} : {
		code: data.productCode ?? "",
		name: data.productName ?? "",
		unitPriceDzd: data.productPrice ?? 0
	};
	const langLabel = LANGUAGE_NAMES[data.locale];
	const raw = (await withGeminiRetry(() => ai.interactions.create({
		model: DEFAULT_GEMINI_MODEL,
		system_instruction: [
			"You are the helpful AI shopping assistant for 'Hadjer Global Mall' (هاجر مول العالمي).",
			"Answer the buyer's question clearly and briefly using ONLY the verified product details and mall info (delivery available to all 69 Algerian wilayas plus Tunisia, France, and Turkey).",
			"If something requires seller confirmation (such as custom discounts or exact remaining stock), politely tell the buyer to send a direct message to the seller.",
			`Respond in ${langLabel}.`
		].join(" "),
		input: `Shop: ${data.shopName || "Hadjer Global Mall"}\nProduct Data: ${JSON.stringify(context)}\nBuyer Question: ${data.question}`,
		generation_config: { thinking_level: "low" },
		response_format: {
			type: "text",
			mime_type: "application/json",
			schema: BUYER_ASSISTANT_SCHEMA
		},
		store: false
	}))).output_text?.trim();
	if (!raw) throw new Error("تعذر الحصول على إجابة المساعد الذكي حالياً.");
	const parsed = JSON.parse(raw);
	return {
		answer: typeof parsed.answer === "string" ? parsed.answer.trim() : "",
		suggestedFollowUps: Array.isArray(parsed.suggestedFollowUps) ? parsed.suggestedFollowUps.filter((q) => typeof q === "string" && q.trim().length > 0).slice(0, 3) : []
	};
});
//#endregion
export { askBuyerAssistantWithGemini_createServerFn_handler, suggestSellerReplyWithGemini_createServerFn_handler, translateChatMessageWithGemini_createServerFn_handler };
