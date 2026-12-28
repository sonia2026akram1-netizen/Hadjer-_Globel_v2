import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assertShopSession } from "./commerce-repository.server";
import {
  DEFAULT_GEMINI_MODEL,
  getGeminiClient,
  parseDataUrlAudio,
  parseDataUrlImage,
  withGeminiRetry,
} from "./gemini.server";

const tokenSchema = z.string().trim().min(16).max(256);

const analyzeProductInputSchema = z.object({
  token: tokenSchema,
  imageDataUrl: z.string().min(32).max(7_000_000),
  hint: z.string().trim().max(200).optional(),
});

const VALID_CATEGORIES = ["clothing", "cosmetics", "kitchenware", "home_decor"] as const;
const VALID_SUBCATEGORIES = ["women", "kids", "pajamas", "aprons", ""] as const;
const VALID_TAGS = ["new", "bestseller", "series", "season"] as const;

export type SmartListingResult = {
  name: string;
  name_fr: string;
  name_en: string;
  category: (typeof VALID_CATEGORIES)[number];
  subcategory: (typeof VALID_SUBCATEGORIES)[number];
  fabric: string;
  colors: Array<{ name: string; hex: string }>;
  series_sizes: string;
  estimated_weight_kg: number;
  suggested_retail_price_dzd: number | null;
  suggested_tags: Array<(typeof VALID_TAGS)[number]>;
  marketing_note: string;
};

const LISTING_JSON_SCHEMA = {
  type: "object",
  properties: {
    name: { type: "string", description: "Attractive concise Arabic product name." },
    name_fr: { type: "string", description: "Concise French product name." },
    name_en: { type: "string", description: "Concise English product name." },
    category: {
      type: "string",
      enum: ["clothing", "cosmetics", "kitchenware", "home_decor"],
    },
    subcategory: {
      type: "string",
      enum: ["women", "kids", "pajamas", "aprons", ""],
      description: "Only set for clothing category; empty string otherwise.",
    },
    fabric: {
      type: "string",
      description: "Detected fabric or material in Arabic (e.g. ساتان حريري, قطن, سيراميك).",
    },
    colors: {
      type: "array",
      items: {
        type: "object",
        properties: {
          name: { type: "string", description: "Arabic color name (e.g. أسود, ذهبي, بيج)." },
          hex: { type: "string", description: "Valid 6-digit hex color starting with #." },
        },
        required: ["name", "hex"],
      },
    },
    series_sizes: {
      type: "string",
      description: "Suggested sizes string (e.g. 'S / M / L / XL' or 'مقاس موحد').",
    },
    estimated_weight_kg: {
      type: "number",
      description: "Realistic shipping weight in kilograms between 0.1 and 15.",
    },
    suggested_retail_price_dzd: {
      type: "number",
      description: "Rough realistic retail price estimate in Algerian Dinar (DZD) integer.",
    },
    suggested_tags: {
      type: "array",
      items: { type: "string", enum: ["new", "bestseller", "series", "season"] },
    },
    marketing_note: {
      type: "string",
      description: "Short 1-sentence Arabic tip highlighting the product appeal.",
    },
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
    "marketing_note",
  ],
};

export const analyzeProductImageWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => analyzeProductInputSchema.parse(data))
  .handler(async ({ data }): Promise<SmartListingResult> => {
    // Enforce merchant authorization strictly on the server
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
      "Write marketing_note as one crisp Arabic sentence suitable for the merchant.",
    ].join(" ");

    const userPrompt = data.hint?.trim()
      ? `Analyze this product photo and fill all catalog fields. Merchant hint: ${data.hint.trim()}`
      : "Analyze this product photo and fill all catalog fields.";

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: [
          {
            type: "image",
            mime_type: mimeType,
            data: base64Data,
          },
          {
            type: "text",
            text: userPrompt,
          },
        ],
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: LISTING_JSON_SCHEMA,
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("لم يتمكن Gemini من تحليل صورة المنتج. يرجى المحاولة بصورة أوضح.");
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      throw new Error("استلمنا استجابة غير متوقعة من خدمة التحليل الذكي.");
    }

    const rawCategory = String(parsed.category ?? "clothing");
    const category = (VALID_CATEGORIES as readonly string[]).includes(rawCategory)
      ? (rawCategory as (typeof VALID_CATEGORIES)[number])
      : "clothing";

    const rawSub = String(parsed.subcategory ?? "");
    const subcategory =
      category === "clothing" && (VALID_SUBCATEGORIES as readonly string[]).includes(rawSub)
        ? ((rawSub || "women") as (typeof VALID_SUBCATEGORIES)[number])
        : "";

    const rawColors = Array.isArray(parsed.colors) ? parsed.colors : [];
    const colors = rawColors
      .map((entry) => {
        if (!entry || typeof entry !== "object") return null;
        const item = entry as { name?: unknown; hex?: unknown };
        const colorName = typeof item.name === "string" ? item.name.trim() : "";
        const colorHex =
          typeof item.hex === "string" && /^#[0-9a-fA-F]{6}$/.test(item.hex.trim())
            ? item.hex.trim()
            : "#c7b494";
        return colorName ? { name: colorName, hex: colorHex } : null;
      })
      .filter((c): c is { name: string; hex: string } => c !== null)
      .slice(0, 4);

    const rawWeight = Number(parsed.estimated_weight_kg);
    const estimatedWeight =
      Number.isFinite(rawWeight) && rawWeight >= 0.05
        ? Math.min(25, Number(rawWeight.toFixed(2)))
        : category === "clothing"
          ? 0.45
          : category === "cosmetics"
            ? 0.25
            : 1.2;

    const rawPrice = Number(parsed.suggested_retail_price_dzd);
    const suggestedPrice =
      Number.isFinite(rawPrice) && rawPrice >= 100 && rawPrice <= 500_000
        ? Math.round(rawPrice / 50) * 50
        : null;

    const rawTags = Array.isArray(parsed.suggested_tags) ? parsed.suggested_tags : [];
    const suggestedTags = Array.from(
      new Set(
        rawTags.filter(
          (tag): tag is (typeof VALID_TAGS)[number] =>
            typeof tag === "string" && (VALID_TAGS as readonly string[]).includes(tag),
        ),
      ),
    );
    if (suggestedTags.length === 0) suggestedTags.push("new");

    return {
      name: typeof parsed.name === "string" ? parsed.name.trim() : "",
      name_fr: typeof parsed.name_fr === "string" ? parsed.name_fr.trim() : "",
      name_en: typeof parsed.name_en === "string" ? parsed.name_en.trim() : "",
      category,
      subcategory,
      fabric: typeof parsed.fabric === "string" ? parsed.fabric.trim() : "",
      colors,
      series_sizes:
        typeof parsed.series_sizes === "string" && parsed.series_sizes.trim()
          ? parsed.series_sizes.trim()
          : category === "clothing"
            ? "S / M / L / XL"
            : "مقاس موحد",
      estimated_weight_kg: estimatedWeight,
      suggested_retail_price_dzd: suggestedPrice,
      suggested_tags: suggestedTags,
      marketing_note: typeof parsed.marketing_note === "string" ? parsed.marketing_note.trim() : "",
    };
  });

const descriptionInputSchema = z.object({
  token: tokenSchema,
  name: z.string().trim().min(1).max(160),
  category: z.string().trim().max(40).optional(),
  fabric: z.string().trim().max(120).optional(),
  colors: z.array(z.string().trim().max(40)).max(8).optional(),
  seriesSizes: z.string().trim().max(180).optional(),
  saleMode: z.enum(["retail", "wholesale", "both"]).optional(),
  existingDescription: z.string().trim().max(800).optional(),
  imageDataUrl: z.string().min(32).max(7_000_000).optional(),
});

export type MagicDescriptionResult = {
  description: string;
  description_fr: string;
  description_en: string;
};

export const generateProductDescriptionWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => descriptionInputSchema.parse(data))
  .handler(async ({ data }): Promise<MagicDescriptionResult> => {
    await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    const ai = getGeminiClient();

    const details = [
      `Product name: ${data.name}`,
      data.category ? `Category: ${data.category}` : "",
      data.fabric ? `Fabric/material: ${data.fabric}` : "",
      data.colors?.length ? `Colors: ${data.colors.join(", ")}` : "",
      data.seriesSizes ? `Sizes: ${data.seriesSizes}` : "",
      data.saleMode === "wholesale"
        ? "Sale mode: Wholesale series"
        : data.saleMode === "both"
          ? "Sale mode: Retail & Wholesale"
          : "Sale mode: Retail",
      data.existingDescription ? `Merchant draft notes: ${data.existingDescription}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const systemInstruction = [
      "You are an expert luxury e-commerce copywriter for 'Hadjer Global Mall' (هاجر مول العالمي).",
      "Write a compelling, authentic, persuasive product description (2-4 concise sentences + subtle bullet feel using clean punctuation, no markdown hashtags or asterisks) in THREE languages: Arabic ('description'), French ('description_fr'), and English ('description_en').",
      "Keep all facts faithful to the provided details — never invent fake discounts, certifications, or stock claims.",
    ].join(" ");

    const inputParts: Array<
      { type: "text"; text: string } | { type: "image"; mime_type: string; data: string }
    > = [];

    if (data.imageDataUrl) {
      try {
        const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
        inputParts.push({ type: "image", mime_type: mimeType, data: base64Data });
      } catch {
        // Proceed with text-only generation if optional photo is invalid
      }
    }
    inputParts.push({ type: "text", text: details });

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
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
              description: { type: "string", description: "Marketing description in Arabic." },
              description_fr: { type: "string", description: "Marketing description in French." },
              description_en: { type: "string", description: "Marketing description in English." },
            },
            required: ["description", "description_fr", "description_en"],
          },
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("لم يتمكن Gemini من كتابة وصف المنتج. يرجى المحاولة مجدداً.");
    }
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    return {
      description: typeof parsed.description === "string" ? parsed.description.trim() : "",
      description_fr: typeof parsed.description_fr === "string" ? parsed.description_fr.trim() : "",
      description_en: typeof parsed.description_en === "string" ? parsed.description_en.trim() : "",
    };
  });

const serverTranslationCache = new Map<string, { name: string; description: string }>();

const translateProductInputSchema = z.object({
  productCode: z.string().trim().min(1).max(64),
  name: z.string().trim().min(1).max(180),
  description: z.string().trim().max(1200).optional(),
  targetLocale: z.enum(["ar", "fr", "en", "tr", "zh"]),
});

export const translateProductFieldsWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => translateProductInputSchema.parse(data))
  .handler(async ({ data }): Promise<{ name: string; description: string }> => {
    const desc = data.description?.trim() ?? "";
    const cacheKey = `${data.productCode.toUpperCase()}:${data.targetLocale}:${data.name}:${desc.slice(0, 48)}`;
    const cached = serverTranslationCache.get(cacheKey);
    if (cached) return cached;

    const targetLanguage =
      data.targetLocale === "fr"
        ? "French"
        : data.targetLocale === "en"
          ? "English"
          : data.targetLocale === "tr"
            ? "Turkish"
            : data.targetLocale === "zh"
              ? "Simplified Chinese"
              : "Arabic";

    const ai = getGeminiClient();
    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: `Translate the e-commerce product title and description naturally into ${targetLanguage} for a luxury fashion and home shopping mall. Preserve model codes and numbers unchanged. If description is empty, return empty string for description.`,
        input: JSON.stringify({ name: data.name, description: desc }),
        generation_config: { thinking_level: "minimal" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              name: { type: "string" },
              description: { type: "string" },
            },
            required: ["name", "description"],
          },
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) return { name: data.name, description: desc };
    try {
      const parsed = JSON.parse(rawText) as { name?: unknown; description?: unknown };
      const result = {
        name:
          typeof parsed.name === "string" && parsed.name.trim() ? parsed.name.trim() : data.name,
        description:
          desc && typeof parsed.description === "string" && parsed.description.trim()
            ? parsed.description.trim()
            : desc,
      };
      if (serverTranslationCache.size > 400) {
        const firstKey = serverTranslationCache.keys().next().value;
        if (firstKey) serverTranslationCache.delete(firstKey);
      }
      serverTranslationCache.set(cacheKey, result);
      return result;
    } catch {
      return { name: data.name, description: desc };
    }
  });

const voiceListingInputSchema = z.object({
  token: tokenSchema,
  audioDataUrl: z.string().min(64).max(6_000_000),
});

export interface VoiceListingResult extends SmartListingResult {
  transcript: string;
  description: string;
  description_fr: string;
  description_en: string;
  sale_mode: "retail" | "wholesale" | "both" | null;
  pieces_per_series: number | null;
  retail_price_dzd: number | null;
  wholesale_price_dzd: number | null;
}

export const analyzeProductVoiceWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => voiceListingInputSchema.parse(data))
  .handler(async ({ data }): Promise<VoiceListingResult> => {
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
      "- 'suggested_tags' and a concise Arabic 'marketing_note'.",
    ].join(" ");

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: [{ type: "audio", mime_type: mimeType, data: base64Data }],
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
              sale_mode: { type: "string", nullable: true },
              pieces_per_series: { type: "number", nullable: true },
              retail_price_dzd: { type: "number", nullable: true },
              wholesale_price_dzd: { type: "number", nullable: true },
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
              "marketing_note",
            ],
          },
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("لم يتمكن Gemini من تحليل التسجيل الصوتي للمنتج.");
    }
    const parsed = JSON.parse(rawText) as Record<string, unknown>;

    const rawCategory = String(parsed.category ?? "clothing");
    const category = (VALID_CATEGORIES as readonly string[]).includes(rawCategory)
      ? (rawCategory as (typeof VALID_CATEGORIES)[number])
      : "clothing";
    const rawSub = String(parsed.subcategory ?? "");
    const subcategory =
      category === "clothing" && (VALID_SUBCATEGORIES as readonly string[]).includes(rawSub)
        ? ((rawSub || "women") as (typeof VALID_SUBCATEGORIES)[number])
        : "";

    const rawColors = Array.isArray(parsed.colors) ? parsed.colors : [];
    const colors = rawColors
      .map((entry) => {
        if (!entry || typeof entry !== "object") return null;
        const item = entry as { name?: unknown; hex?: unknown };
        const colorName = typeof item.name === "string" ? item.name.trim() : "";
        const colorHex =
          typeof item.hex === "string" && /^#[0-9a-fA-F]{6}$/.test(item.hex.trim())
            ? item.hex.trim()
            : "#c7b494";
        return colorName ? { name: colorName, hex: colorHex } : null;
      })
      .filter((c): c is { name: string; hex: string } => c !== null)
      .slice(0, 6);

    const rawWeight = Number(parsed.estimated_weight_kg);
    const estimatedWeight =
      Number.isFinite(rawWeight) && rawWeight >= 0.05
        ? Math.min(25, Number(rawWeight.toFixed(2)))
        : category === "clothing"
          ? 0.45
          : category === "cosmetics"
            ? 0.25
            : 1.2;

    const toCleanPrice = (v: unknown) => {
      const n = Number(v);
      return Number.isFinite(n) && n >= 50 && n <= 1_000_000 ? Math.round(n) : null;
    };

    const rawSaleMode = String(parsed.sale_mode ?? "");
    const saleMode =
      rawSaleMode === "retail" || rawSaleMode === "wholesale" || rawSaleMode === "both"
        ? rawSaleMode
        : null;

    const rawPieces = Number(parsed.pieces_per_series);
    const piecesPerSeries =
      Number.isFinite(rawPieces) && rawPieces >= 1 && rawPieces <= 100
        ? Math.round(rawPieces)
        : null;

    const rawTags = Array.isArray(parsed.suggested_tags) ? parsed.suggested_tags : [];
    const suggestedTags = Array.from(
      new Set(
        rawTags.filter(
          (tag): tag is (typeof VALID_TAGS)[number] =>
            typeof tag === "string" && (VALID_TAGS as readonly string[]).includes(tag),
        ),
      ),
    );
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
      marketing_note: typeof parsed.marketing_note === "string" ? parsed.marketing_note.trim() : "",
    };
  });

const qualityAuditInputSchema = z.object({
  token: tokenSchema,
  name: z.string().trim().max(180),
  description: z.string().trim().max(1200).optional(),
  category: z.string().trim().max(40).optional(),
  fabric: z.string().trim().max(120).optional(),
  colorsCount: z.number().int().min(0).max(50),
  seriesSizes: z.string().trim().max(180).optional(),
  saleMode: z.enum(["retail", "wholesale", "both"]),
  unitPrice: z.number().min(0).max(10_000_000),
  retailPrice: z.number().min(0).max(10_000_000).nullable().optional(),
  wholesalePrice: z.number().min(0).max(10_000_000).nullable().optional(),
  purchaseCostDzd: z.number().min(0).max(10_000_000).nullable().optional(),
  piecesPerSeries: z.number().int().min(1).max(200),
  imageCount: z.number().int().min(0).max(30),
  imageDataUrl: z.string().min(32).max(7_000_000).optional(),
});

export interface QualityAuditResult {
  score: number;
  verdict: "ready" | "needs_review";
  summary: string;
  strengths: string[];
  issues: Array<{
    severity: "high" | "medium" | "low";
    area: string;
    message: string;
  }>;
  fixes: string[];
}

export const auditProductQualityWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => qualityAuditInputSchema.parse(data))
  .handler(async ({ data }): Promise<QualityAuditResult> => {
    const { session } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    const ai = getGeminiClient();

    const inputParts: Array<
      { type: "text"; text: string } | { type: "image"; mime_type: string; data: string }
    > = [];

    let hasAttachedImage = false;
    if (data.imageDataUrl) {
      try {
        const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
        inputParts.push({ type: "image", mime_type: mimeType, data: base64Data });
        hasAttachedImage = true;
      } catch {
        // Proceed with metadata audit only
      }
    }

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
        purchaseCostDzd: session.role === "shop_owner" ? (data.purchaseCostDzd ?? null) : null,
        piecesPerSeries: data.piecesPerSeries,
        imageCount: data.imageCount,
        photoAttachedForVisualCheck: hasAttachedImage,
      }),
    });

    const systemInstruction = [
      "You are the quality-control auditor for 'Hadjer Global Mall' (هاجر مول العالمي).",
      "Inspect the product listing fields (and attached photo when present) BEFORE publication.",
      "Check: (1) Photo quality (lighting, framing, clarity, cluttered background, cropping) if attached; (2) Title/description clarity & completeness; (3) Pricing logic (e.g., unit price vs cost margin, retail vs wholesale consistency, suspicious zero/extreme prices); (4) Missing attributes (fabric, sizes, colors, image count).",
      "Give an honest quality 'score' (0-100), 'verdict' ('ready' if score >= 75 and no high-severity issues, else 'needs_review'), a short Arabic 'summary', up to 3 'strengths', up to 5 'issues', and up to 4 actionable Arabic 'fixes'.",
    ].join(" ");

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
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
              verdict: { type: "string", enum: ["ready", "needs_review"] },
              summary: { type: "string" },
              strengths: { type: "array", items: { type: "string" } },
              issues: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    severity: { type: "string", enum: ["high", "medium", "low"] },
                    area: { type: "string" },
                    message: { type: "string" },
                  },
                  required: ["severity", "area", "message"],
                },
              },
              fixes: { type: "array", items: { type: "string" } },
            },
            required: ["score", "verdict", "summary", "strengths", "issues", "fixes"],
          },
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("تعذر إتمام فحص الجودة حالياً.");
    }
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    const score = Math.max(0, Math.min(100, Math.round(Number(parsed.score) || 0)));
    const issues = Array.isArray(parsed.issues)
      ? parsed.issues
          .map((item) => {
            if (!item || typeof item !== "object") return null;
            const obj = item as { severity?: unknown; area?: unknown; message?: unknown };
            const message = typeof obj.message === "string" ? obj.message.trim() : "";
            if (!message) return null;
            return {
              severity:
                obj.severity === "high"
                  ? ("high" as const)
                  : obj.severity === "low"
                    ? ("low" as const)
                    : ("medium" as const),
              area: typeof obj.area === "string" ? obj.area.trim() : "عام",
              message,
            };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null)
          .slice(0, 5)
      : [];
    const hasHigh = issues.some((i) => i.severity === "high");

    return {
      score,
      verdict: !hasHigh && score >= 75 ? "ready" : "needs_review",
      summary: typeof parsed.summary === "string" ? parsed.summary.trim() : "",
      strengths: Array.isArray(parsed.strengths)
        ? parsed.strengths.filter((s): s is string => typeof s === "string").slice(0, 3)
        : [],
      issues,
      fixes: Array.isArray(parsed.fixes)
        ? parsed.fixes.filter((s): s is string => typeof s === "string").slice(0, 4)
        : [],
    };
  });
