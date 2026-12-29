import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchPublicProducts } from "./catalog.server";
import {
  DEFAULT_GEMINI_MODEL,
  getGeminiClient,
  isGeminiConfigured,
  parseDataUrlAudio,
  parseDataUrlImage,
  withGeminiRetry,
} from "./gemini.server";
import { getProductShop, INITIAL_MALL_SHOPS } from "./mall";
import { normalizeVoiceQueryLocally, type VoiceNormalizedQuery } from "./voice-query-normalizer";

const localeEnum = z.enum(["ar", "fr", "en", "tr", "zh"]);

function resolveLanguageName(locale: z.infer<typeof localeEnum>): string {
  switch (locale) {
    case "fr":
      return "French";
    case "en":
      return "English";
    case "tr":
      return "Turkish";
    case "zh":
      return "Simplified Chinese";
    default:
      return "Arabic";
  }
}

const smartSearchInputSchema = z
  .object({
    query: z.string().trim().max(300).optional(),
    imageDataUrl: z.string().max(7_000_000).optional(),
    locale: localeEnum.default("ar"),
  })
  .refine((val) => Boolean(val.query?.trim() || val.imageDataUrl?.trim()), {
    message: "يرجى كتابة وصف البحث أو اختيار صورة.",
  });

export interface SmartSearchResponse {
  summary: string;
  detectedAttributes: string[];
  matchedProductCodes: string[];
  matchedShopIds: string[];
}

const SMART_SEARCH_JSON_SCHEMA = {
  type: "object",
  properties: {
    summary: {
      type: "string",
      description: "Short user-friendly summary of what was understood from the query or image.",
    },
    detectedAttributes: {
      type: "array",
      items: { type: "string" },
      description: "Up to 5 short keywords (type, color, fabric, style, or occasion).",
    },
    matchedProductCodes: {
      type: "array",
      items: { type: "string" },
      description:
        "Ordered list of matching product codes from the provided catalog only (most relevant first, max 12).",
    },
    matchedShopIds: {
      type: "array",
      items: { type: "string" },
      description: "Ordered list of matching shop IDs from the provided shops list only (max 6).",
    },
  },
  required: ["summary", "detectedAttributes", "matchedProductCodes", "matchedShopIds"],
};

export const smartSearchWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => smartSearchInputSchema.parse(data))
  .handler(async ({ data }): Promise<SmartSearchResponse> => {
    const ai = getGeminiClient();
    const products = await fetchPublicProducts();
    const activeProducts = products.filter((p) => p.is_active).slice(0, 120);

    const catalogSummary = activeProducts.map((p) => ({
      code: p.code,
      name: p.name,
      category: p.category,
      subcategory: p.subcategory ?? "",
      fabric: p.fabric,
      colors: p.colors.slice(0, 6),
      unit_price: p.unit_price,
      retail_price: p.retail_price ?? p.unit_price,
      status: p.status,
    }));

    const shopsSummary = INITIAL_MALL_SHOPS.map((s) => ({
      id: s.id,
      name: s.name,
      pavilion: s.pavilion,
      specialty: s.specialty,
      productCodes: s.productCodes.slice(0, 30),
    }));

    const langLabel = resolveLanguageName(data.locale);

    const systemInstruction = [
      "You are the smart visual and semantic search engine for 'Hadjer Global Mall' (هاجر مول العالمي).",
      "Analyze the customer's natural-language query (including Algerian/Maghrebi dialect, French, English, or Arabic) and/or uploaded photo.",
      "Match strictly against the provided catalog product codes and shop IDs. Never invent codes or IDs.",
      "If a photo is provided, identify the visible item type, dominant colors, style, material, and best-matching catalog items.",
      "Respect price constraints if mentioned (prices in the catalog are in Algerian Dinar DZD).",
      `Write 'summary' and 'detectedAttributes' in ${langLabel}. Keep them concise and shopper-friendly.`,
    ].join(" ");

    const userText = [
      data.query?.trim()
        ? `Customer search query: ${data.query.trim()}`
        : "Customer uploaded an image to find visually similar or matching items.",
      `Catalog (JSON): ${JSON.stringify(catalogSummary)}`,
      `Shops (JSON): ${JSON.stringify(shopsSummary)}`,
    ].join("\n\n");

    const inputBlocks: Array<
      { type: "text"; text: string } | { type: "image"; mime_type: string; data: string }
    > = [];

    if (data.imageDataUrl?.trim()) {
      const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
      inputBlocks.push({
        type: "image",
        mime_type: mimeType,
        data: base64Data,
      });
    }
    inputBlocks.push({ type: "text", text: userText });

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: inputBlocks,
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: SMART_SEARCH_JSON_SCHEMA,
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("لم يتمكن Gemini من تحليل البحث. يرجى المحاولة بصورة أو عبارة أخرى.");
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      throw new Error("استلمنا استجابة غير متوقعة من خدمة البحث الذكي.");
    }

    const resultObj = parsed as Partial<SmartSearchResponse>;
    const validCodes = new Set(activeProducts.map((p) => p.code));
    const validShopIds = new Set(INITIAL_MALL_SHOPS.map((s) => s.id));

    const matchedProductCodes = Array.isArray(resultObj.matchedProductCodes)
      ? Array.from(
          new Set(
            resultObj.matchedProductCodes.filter(
              (code): code is string => typeof code === "string" && validCodes.has(code),
            ),
          ),
        ).slice(0, 12)
      : [];

    const matchedShopIds = Array.isArray(resultObj.matchedShopIds)
      ? Array.from(
          new Set(
            resultObj.matchedShopIds.filter(
              (id): id is string => typeof id === "string" && validShopIds.has(id),
            ),
          ),
        ).slice(0, 6)
      : [];

    const detectedAttributes = Array.isArray(resultObj.detectedAttributes)
      ? resultObj.detectedAttributes
          .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
          .slice(0, 5)
      : [];

    return {
      summary:
        typeof resultObj.summary === "string" && resultObj.summary.trim()
          ? resultObj.summary.trim()
          : data.locale === "fr"
            ? "Résultats intelligents prêts"
            : data.locale === "en"
              ? "Smart search results ready"
              : data.locale === "tr"
                ? "Akıllı arama sonuçları hazır"
                : data.locale === "zh"
                  ? "智能搜索结果已就绪"
                  : "تم تحليل طلبك بنجاح",
      detectedAttributes,
      matchedProductCodes,
      matchedShopIds,
    };
  });

const voiceSearchInputSchema = z.object({
  audioDataUrl: z.string().min(64).max(6_000_000),
  locale: localeEnum.default("ar"),
});

export interface VoiceSearchResponse extends SmartSearchResponse {
  transcript: string;
}

const VOICE_SEARCH_JSON_SCHEMA = {
  type: "object",
  properties: {
    transcript: {
      type: "string",
      description: "Accurate transcription of what the shopper spoke (preserving their language).",
    },
    summary: {
      type: "string",
      description: "Short user-friendly summary of what was understood from the voice query.",
    },
    detectedAttributes: {
      type: "array",
      items: { type: "string" },
      description: "Up to 5 short keywords (type, color, fabric, style, or max price).",
    },
    matchedProductCodes: {
      type: "array",
      items: { type: "string" },
      description: "Ordered list of matching product codes from the catalog only (max 12).",
    },
    matchedShopIds: {
      type: "array",
      items: { type: "string" },
      description: "Ordered list of matching shop IDs from the shops list only (max 6).",
    },
  },
  required: [
    "transcript",
    "summary",
    "detectedAttributes",
    "matchedProductCodes",
    "matchedShopIds",
  ],
};

export const voiceSearchWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => voiceSearchInputSchema.parse(data))
  .handler(async ({ data }): Promise<VoiceSearchResponse> => {
    const ai = getGeminiClient();
    const { mimeType, base64Data } = parseDataUrlAudio(data.audioDataUrl);
    const products = await fetchPublicProducts();
    const activeProducts = products.filter((p) => p.is_active).slice(0, 120);

    const catalogSummary = activeProducts.map((p) => ({
      code: p.code,
      name: p.name,
      category: p.category,
      subcategory: p.subcategory ?? "",
      fabric: p.fabric,
      colors: p.colors.slice(0, 6),
      unit_price: p.unit_price,
      retail_price: p.retail_price ?? p.unit_price,
      status: p.status,
    }));

    const shopsSummary = INITIAL_MALL_SHOPS.map((s) => ({
      id: s.id,
      name: s.name,
      pavilion: s.pavilion,
      specialty: s.specialty,
      productCodes: s.productCodes.slice(0, 30),
    }));

    const langLabel = resolveLanguageName(data.locale);

    const systemInstruction = [
      "You are the voice shopping assistant for 'Hadjer Global Mall' (هاجر مول العالمي).",
      "Listen carefully to the shopper's audio clip (may be Algerian Darija, Arabic, French, English, Turkish, or Chinese).",
      "Transcribe what they asked in 'transcript'.",
      "Then match strictly against the provided catalog product codes and shop IDs. Respect color, category, fabric, style, and DZD price limits.",
      "Never invent product codes or shop IDs.",
      `Write 'summary' and 'detectedAttributes' in ${langLabel}.`,
    ].join(" ");

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: [
          { type: "audio", mime_type: mimeType, data: base64Data },
          {
            type: "text",
            text: `Catalog (JSON): ${JSON.stringify(catalogSummary)}\n\nShops (JSON): ${JSON.stringify(shopsSummary)}`,
          },
        ],
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: VOICE_SEARCH_JSON_SCHEMA,
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("لم يتمكن Gemini من فهم التسجيل الصوتي. يرجى المحاولة بصوت أوضح.");
    }

    let parsed: Partial<VoiceSearchResponse>;
    try {
      parsed = JSON.parse(rawText) as Partial<VoiceSearchResponse>;
    } catch {
      throw new Error("استلمنا استجابة غير متوقعة من خدمة البحث الصوتي.");
    }

    const validCodes = new Set(activeProducts.map((p) => p.code));
    const validShopIds = new Set(INITIAL_MALL_SHOPS.map((s) => s.id));

    return {
      transcript: typeof parsed.transcript === "string" ? parsed.transcript.trim() : "",
      summary:
        typeof parsed.summary === "string" && parsed.summary.trim()
          ? parsed.summary.trim()
          : data.locale === "fr"
            ? "Résultats de recherche vocale prêts"
            : data.locale === "en"
              ? "Voice search results ready"
              : data.locale === "tr"
                ? "Sesli arama sonuçları hazır"
                : data.locale === "zh"
                  ? "语音搜索结果已就绪"
                  : "تم فهم طلبك الصوتي",
      detectedAttributes: Array.isArray(parsed.detectedAttributes)
        ? parsed.detectedAttributes
            .filter((item): item is string => typeof item === "string" && item.trim().length > 0)
            .slice(0, 5)
        : [],
      matchedProductCodes: Array.isArray(parsed.matchedProductCodes)
        ? Array.from(
            new Set(
              parsed.matchedProductCodes.filter(
                (code): code is string => typeof code === "string" && validCodes.has(code),
              ),
            ),
          ).slice(0, 12)
        : [],
      matchedShopIds: Array.isArray(parsed.matchedShopIds)
        ? Array.from(
            new Set(
              parsed.matchedShopIds.filter(
                (id): id is string => typeof id === "string" && validShopIds.has(id),
              ),
            ),
          ).slice(0, 6)
        : [],
    };
  });

export interface OutfitPairingItem {
  code: string;
  name: string;
  shopName: string;
  image: string;
  unitPrice: number;
  reason: string;
}

export interface OutfitPairingResponse {
  styleTitle: string;
  styleNote: string;
  items: OutfitPairingItem[];
}

const outfitCache = new Map<string, OutfitPairingResponse>();

const outfitInputSchema = z.object({
  productCode: z.string().trim().min(1).max(64),
  locale: localeEnum.default("ar"),
});

export const suggestOutfitPairingsWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => outfitInputSchema.parse(data))
  .handler(async ({ data }): Promise<OutfitPairingResponse> => {
    const cacheKey = `${data.productCode.toUpperCase()}:${data.locale}`;
    const cached = outfitCache.get(cacheKey);
    if (cached) return cached;

    const products = await fetchPublicProducts();
    const activeProducts = products.filter((p) => p.is_active && p.status !== "out_of_stock");
    const target = activeProducts.find(
      (p) => p.code.toUpperCase() === data.productCode.toUpperCase(),
    );
    if (!target) {
      throw new Error("المنتج غير متوفر حالياً لتنسيق الإطلالة.");
    }

    const candidates = activeProducts
      .filter((p) => p.code !== target.code)
      .slice(0, 80)
      .map((p) => {
        const shop = getProductShop(p.code);
        return {
          code: p.code,
          name: p.name,
          category: p.category,
          subcategory: p.subcategory ?? "",
          fabric: p.fabric,
          colors: p.colors.slice(0, 4),
          priceDzd: p.retail_price ?? p.unit_price,
          shopName: shop?.name ?? "هاجر مول العالمي",
        };
      });

    if (candidates.length === 0) {
      return { styleTitle: "", styleNote: "", items: [] };
    }

    const langLabel = resolveLanguageName(data.locale);
    const targetShop = getProductShop(target.code);

    const ai = getGeminiClient();
    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: [
          "You are a senior fashion and lifestyle stylist for 'Hadjer Global Mall' (هاجر مول العالمي).",
          "Suggest 2 to 4 complementary products from the candidate catalog that pair harmoniously with the anchor item (prefer cross-shop variety when appropriate — e.g. matching colors, cosmetics, home/lifestyle pairings, or complementary outfits).",
          "Strictly choose ONLY exact product codes present in the candidates list.",
          `Write 'styleTitle', 'styleNote', and each item's concise 'reason' in ${langLabel}.`,
        ].join(" "),
        input: JSON.stringify({
          anchorProduct: {
            code: target.code,
            name: target.name,
            category: target.category,
            subcategory: target.subcategory ?? "",
            fabric: target.fabric,
            colors: target.colors,
            shopName: targetShop?.name ?? "",
          },
          candidates,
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
                    reason: { type: "string" },
                  },
                  required: ["code", "reason"],
                },
              },
            },
            required: ["styleTitle", "styleNote", "items"],
          },
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("تعذر اقتراح الإطلالات حالياً.");
    }

    const parsed = JSON.parse(rawText) as {
      styleTitle?: unknown;
      styleNote?: unknown;
      items?: Array<{ code?: unknown; reason?: unknown }>;
    };

    const byCode = new Map(activeProducts.map((p) => [p.code.toUpperCase(), p]));
    const items: OutfitPairingItem[] = [];
    const seen = new Set<string>();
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
        reason: typeof raw?.reason === "string" ? raw.reason.trim() : "",
      });
      if (items.length >= 4) break;
    }

    const result: OutfitPairingResponse = {
      styleTitle: typeof parsed.styleTitle === "string" ? parsed.styleTitle.trim() : "",
      styleNote: typeof parsed.styleNote === "string" ? parsed.styleNote.trim() : "",
      items,
    };

    if (outfitCache.size > 200) {
      const firstKey = outfitCache.keys().next().value;
      if (firstKey) outfitCache.delete(firstKey);
    }
    outfitCache.set(cacheKey, result);
    return result;
  });

const normalizeVoiceQueryInputSchema = z.object({
  transcript: z.string().trim().min(1).max(300),
  locale: localeEnum.default("ar"),
});

const VOICE_NORMALIZE_JSON_SCHEMA = {
  type: "object",
  properties: {
    cleanQuery: {
      type: "string",
      description:
        "Clean, concise searchable product query with filler speech removed (keeping product type, color, fabric, or target audience).",
    },
    keywords: {
      type: "array",
      items: { type: "string" },
      description: "Up to 6 core search keywords.",
    },
    synonyms: {
      type: "array",
      items: { type: "string" },
      description:
        "Up to 10 local/multilingual shopping synonyms (e.g. Darija/Arabic/French/English/Turkish/Chinese such as تريكو, pull, kazak, sweater).",
    },
    summary: {
      type: "string",
      description: "Short, friendly 1-line confirmation of what the shopper wants.",
    },
  },
  required: ["cleanQuery", "keywords", "synonyms", "summary"],
};

function localizedFallbackNotice(locale: z.infer<typeof localeEnum>): string {
  switch (locale) {
    case "fr":
      return "Analyse locale rapide utilisée.";
    case "en":
      return "Using fast local query cleanup.";
    case "tr":
      return "Hızlı yerel arama iyileştirmesi kullanıldı.";
    case "zh":
      return "已使用快速本地语义优化。";
    default:
      return "تم تنظيف البحث بالوضع المجاني المحلي.";
  }
}

export const normalizeVoiceQueryWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => normalizeVoiceQueryInputSchema.parse(data))
  .handler(async ({ data }): Promise<VoiceNormalizedQuery> => {
    const localFallback = normalizeVoiceQueryLocally(data.transcript, data.locale);
    if (!isGeminiConfigured()) {
      return {
        ...localFallback,
        source: "local",
        notice: localizedFallbackNotice(data.locale),
      };
    }

    try {
      const ai = getGeminiClient();
      const langLabel = resolveLanguageName(data.locale);
      const interaction = await withGeminiRetry(() =>
        ai.interactions.create({
          model: DEFAULT_GEMINI_MODEL,
          system_instruction: [
            "You normalize shopping voice transcripts for 'Hadjer Global Mall' (هاجر مول العالمي).",
            "Shoppers may speak Algerian Darija (e.g. 'راني نحوس على تريكو كحل', 'وريني روبا ساتان'), Modern Arabic, French, English, Turkish, or Chinese.",
            "Remove greetings and filler words, fix obvious speech-to-text errors, extract clean search terms, and supply useful multilingual local synonyms matching fashion/home/kitchen/cosmetics/kids terms (e.g. تريكو / pull / kazak / sweater, روبا / فستان / robe / elbise).",
            `Write 'summary' in ${langLabel}. Keep it concise and polite.`,
          ].join(" "),
          input: `Voice transcript: ${data.transcript}`,
          generation_config: { thinking_level: "low" },
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: VOICE_NORMALIZE_JSON_SCHEMA,
          },
          store: false,
        }),
      );

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        return {
          ...localFallback,
          source: "local",
          notice: localizedFallbackNotice(data.locale),
        };
      }

      const parsed = JSON.parse(rawText) as {
        cleanQuery?: unknown;
        keywords?: unknown;
        synonyms?: unknown;
        summary?: unknown;
      };

      const cleanQuery =
        typeof parsed.cleanQuery === "string" && parsed.cleanQuery.trim()
          ? parsed.cleanQuery.trim().slice(0, 140)
          : localFallback.cleanQuery;

      const geminiKeywords = Array.isArray(parsed.keywords)
        ? parsed.keywords
            .filter((k): k is string => typeof k === "string" && k.trim().length > 0)
            .map((k) => k.trim())
            .slice(0, 6)
        : [];

      const geminiSynonyms = Array.isArray(parsed.synonyms)
        ? parsed.synonyms
            .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
            .map((s) => s.trim())
            .slice(0, 10)
        : [];

      const keywords = Array.from(new Set([...geminiKeywords, ...localFallback.keywords])).slice(
        0,
        6,
      );
      const synonyms = Array.from(new Set([...geminiSynonyms, ...localFallback.synonyms])).slice(
        0,
        12,
      );

      return {
        rawQuery: data.transcript,
        cleanQuery,
        keywords,
        synonyms,
        source: "gemini",
        summary:
          typeof parsed.summary === "string" && parsed.summary.trim()
            ? parsed.summary.trim().slice(0, 140)
            : localFallback.summary,
      };
    } catch {
      return {
        ...localFallback,
        source: "local",
        notice: localizedFallbackNotice(data.locale),
      };
    }
  });
