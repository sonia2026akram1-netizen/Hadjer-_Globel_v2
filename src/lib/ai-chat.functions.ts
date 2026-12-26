import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchPublicProducts } from "./catalog.server";
import { assertShopSession } from "./commerce-repository.server";
import { DEFAULT_GEMINI_MODEL, getGeminiClient, withGeminiRetry } from "./gemini.server";

const tokenSchema = z.string().trim().min(16).max(256);

const translateInputSchema = z.object({
  text: z.string().trim().min(1).max(1500),
  targetLocale: z.enum(["ar", "fr", "en", "tr"]),
});

const historyMessageSchema = z.object({
  role: z.enum(["customer", "seller"]),
  text: z.string().trim().max(1000),
});

const suggestSellerReplyInputSchema = z.object({
  token: tokenSchema,
  shopName: z.string().trim().max(120).optional(),
  productCode: z.string().trim().max(60).optional(),
  productName: z.string().trim().max(200).optional(),
  productPrice: z.number().min(0).optional(),
  messages: z.array(historyMessageSchema).min(1).max(20),
  locale: z.enum(["ar", "fr", "en"]).default("ar"),
});

const buyerAssistantInputSchema = z.object({
  shopName: z.string().trim().max(120).optional(),
  productCode: z.string().trim().max(60).optional(),
  productName: z.string().trim().max(200).optional(),
  productPrice: z.number().min(0).optional(),
  question: z.string().trim().min(2).max(500),
  locale: z.enum(["ar", "fr", "en"]).default("ar"),
});

export interface TranslateChatResult {
  translatedText: string;
  detectedLanguage: string;
}

export interface SellerReplySuggestion {
  suggestedReply: string;
  quickReplies: string[];
  invoiceSuggestion: {
    productName: string;
    quantity: number;
    unitPrice: number;
    shippingCost: number;
    note: string;
  } | null;
}

export interface BuyerAssistantResult {
  answer: string;
  suggestedFollowUps: string[];
}

const LANGUAGE_NAMES: Record<"ar" | "fr" | "en" | "tr", string> = {
  ar: "Arabic",
  fr: "French",
  en: "English",
  tr: "Turkish",
};

const TRANSLATE_SCHEMA = {
  type: "object",
  properties: {
    translatedText: { type: "string" },
    detectedLanguage: { type: "string" },
  },
  required: ["translatedText", "detectedLanguage"],
};

const SELLER_SUGGEST_SCHEMA = {
  type: "object",
  properties: {
    suggestedReply: {
      type: "string",
      description: "Polite, persuasive reply ready for the merchant to send.",
    },
    quickReplies: {
      type: "array",
      items: { type: "string" },
      description: "2 to 3 short alternative replies.",
    },
    shouldPrepareInvoice: { type: "boolean" },
    invoiceQuantity: { type: "number" },
    invoiceNote: { type: "string" },
  },
  required: ["suggestedReply", "quickReplies", "shouldPrepareInvoice"],
};

const BUYER_ASSISTANT_SCHEMA = {
  type: "object",
  properties: {
    answer: { type: "string" },
    suggestedFollowUps: {
      type: "array",
      items: { type: "string" },
    },
  },
  required: ["answer", "suggestedFollowUps"],
};

export const translateChatMessageWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => translateInputSchema.parse(data))
  .handler(async ({ data }): Promise<TranslateChatResult> => {
    const ai = getGeminiClient();
    const targetName = LANGUAGE_NAMES[data.targetLocale];

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: [
          "You are a fast, accurate e-commerce chat translator for 'Hadjer Global Mall'.",
          `Translate the message naturally into ${targetName}, preserving prices, numbers, sizes, order codes, and emojis.`,
          "Understand Algerian/Maghrebi Arabic (Darija), Modern Standard Arabic, French, English, and Turkish.",
          "Do not add explanations or extra text.",
        ].join(" "),
        input: data.text,
        generation_config: { thinking_level: "minimal" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: TRANSLATE_SCHEMA,
        },
        store: false,
      }),
    );

    const raw = interaction.output_text?.trim();
    if (!raw) throw new Error("تعذر ترجمة الرسالة حالياً.");
    const parsed = JSON.parse(raw) as Partial<TranslateChatResult>;
    return {
      translatedText:
        typeof parsed.translatedText === "string" && parsed.translatedText.trim()
          ? parsed.translatedText.trim()
          : data.text,
      detectedLanguage:
        typeof parsed.detectedLanguage === "string" ? parsed.detectedLanguage.trim() : "",
    };
  });

export const suggestSellerReplyWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => suggestSellerReplyInputSchema.parse(data))
  .handler(async ({ data }): Promise<SellerReplySuggestion> => {
    // Enforce merchant/order-agent authentication on the server
    assertShopSession(data.token, ["shop_manager", "order_agent"]);

    const ai = getGeminiClient();
    const products = await fetchPublicProducts().catch(() => []);
    const matchedProduct = data.productCode
      ? products.find((p) => p.code.toUpperCase() === data.productCode?.toUpperCase())
      : undefined;

    const productInfo = matchedProduct
      ? {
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
          status: matchedProduct.status,
        }
      : {
          code: data.productCode ?? "",
          name: data.productName ?? "",
          unitPriceDzd: data.productPrice ?? 0,
        };

    const langLabel = data.locale === "fr" ? "French" : data.locale === "en" ? "English" : "Arabic";

    const transcript = data.messages
      .map((m) => `${m.role === "customer" ? "Customer" : "Seller"}: ${m.text}`)
      .join("\n");

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: [
          `You are a smart sales-closing assistant for merchant shop '${data.shopName || "Hadjer Global Mall"}'.`,
          "Read the conversation and real product data carefully.",
          `Draft a warm, concise, accurate reply in ${langLabel} (or match the customer's language if clearly French/English) that helps close the sale honestly.`,
          "Never invent discounts, stock guarantees, or prices that are not in the product data.",
          "Set shouldPrepareInvoice=true only if the customer clearly asks to buy, confirms quantity/color/size, or asks for an invoice/total.",
        ].join(" "),
        input: `Product Data (JSON): ${JSON.stringify(productInfo)}\n\nConversation:\n${transcript}`,
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: SELLER_SUGGEST_SCHEMA,
        },
        store: false,
      }),
    );

    const raw = interaction.output_text?.trim();
    if (!raw) throw new Error("لم يتمكن المساعد الذكي من اقتراح رد حالياً.");

    const parsed = JSON.parse(raw) as {
      suggestedReply?: string;
      quickReplies?: string[];
      shouldPrepareInvoice?: boolean;
      invoiceQuantity?: number;
      invoiceNote?: string;
    };

    const unitPrice =
      matchedProduct?.retail_price ?? matchedProduct?.unit_price ?? data.productPrice ?? 0;
    const qty =
      typeof parsed.invoiceQuantity === "number" && Number.isFinite(parsed.invoiceQuantity)
        ? Math.max(1, Math.min(500, Math.floor(parsed.invoiceQuantity)))
        : 1;

    return {
      suggestedReply: typeof parsed.suggestedReply === "string" ? parsed.suggestedReply.trim() : "",
      quickReplies: Array.isArray(parsed.quickReplies)
        ? parsed.quickReplies
            .filter((r): r is string => typeof r === "string" && r.trim().length > 0)
            .slice(0, 3)
        : [],
      invoiceSuggestion: parsed.shouldPrepareInvoice
        ? {
            productName: matchedProduct?.name ?? data.productName ?? "طلب خاص",
            quantity: qty,
            unitPrice,
            shippingCost: 600,
            note: typeof parsed.invoiceNote === "string" ? parsed.invoiceNote.trim() : "",
          }
        : null,
    };
  });

export const askBuyerAssistantWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => buyerAssistantInputSchema.parse(data))
  .handler(async ({ data }): Promise<BuyerAssistantResult> => {
    const ai = getGeminiClient();
    const products = await fetchPublicProducts().catch(() => []);
    const matchedProduct = data.productCode
      ? products.find((p) => p.code.toUpperCase() === data.productCode?.toUpperCase())
      : undefined;

    const context = matchedProduct
      ? {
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
          status: matchedProduct.status,
        }
      : {
          code: data.productCode ?? "",
          name: data.productName ?? "",
          unitPriceDzd: data.productPrice ?? 0,
        };

    const langLabel = data.locale === "fr" ? "French" : data.locale === "en" ? "English" : "Arabic";

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: [
          "You are the helpful AI shopping assistant for 'Hadjer Global Mall' (هاجر مول العالمي).",
          "Answer the buyer's question clearly and briefly using ONLY the verified product details and mall info (delivery available to all 69 Algerian wilayas plus Tunisia, France, and Turkey).",
          "If something requires seller confirmation (such as custom discounts or exact remaining stock), politely tell the buyer to send a direct message to the seller.",
          `Respond in ${langLabel}.`,
        ].join(" "),
        input: `Shop: ${data.shopName || "Hadjer Global Mall"}\nProduct Data: ${JSON.stringify(context)}\nBuyer Question: ${data.question}`,
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: BUYER_ASSISTANT_SCHEMA,
        },
        store: false,
      }),
    );

    const raw = interaction.output_text?.trim();
    if (!raw) throw new Error("تعذر الحصول على إجابة المساعد الذكي حالياً.");
    const parsed = JSON.parse(raw) as Partial<BuyerAssistantResult>;
    return {
      answer: typeof parsed.answer === "string" ? parsed.answer.trim() : "",
      suggestedFollowUps: Array.isArray(parsed.suggestedFollowUps)
        ? parsed.suggestedFollowUps
            .filter((q): q is string => typeof q === "string" && q.trim().length > 0)
            .slice(0, 3)
        : [],
    };
  });
