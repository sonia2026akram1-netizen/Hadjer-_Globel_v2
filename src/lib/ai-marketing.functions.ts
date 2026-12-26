import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchPublicProducts } from "./catalog.server";
import { assertShopSession } from "./commerce-repository.server";
import {
  DEFAULT_GEMINI_MODEL,
  getGeminiClient,
  parseDataUrlImage,
  withGeminiRetry,
} from "./gemini.server";

const tokenSchema = z.string().trim().min(16).max(256);

const VALID_PLATFORMS = ["instagram", "facebook", "tiktok", "whatsapp"] as const;
const VALID_TONES = ["arabic", "darija", "french"] as const;
const VALID_PRESETS = ["marble", "beige", "boutique", "royal_gold"] as const;

export type MarketingPlatform = (typeof VALID_PLATFORMS)[number];
export type MarketingTone = (typeof VALID_TONES)[number];
export type SuggestedStudioPreset = (typeof VALID_PRESETS)[number];

const campaignInputSchema = z.object({
  token: tokenSchema,
  platform: z.enum(VALID_PLATFORMS),
  tone: z.enum(VALID_TONES),
  shopName: z.string().trim().min(1).max(120),
  productCode: z.string().trim().max(64).optional(),
  productName: z.string().trim().min(1).max(180),
  unitPrice: z.number().finite().nonnegative().max(10_000_000),
  saleMode: z.enum(["retail", "wholesale", "both"]).optional(),
  piecesPerSeries: z.number().int().min(1).max(500).optional(),
  fabric: z.string().trim().max(120).optional(),
  offerHint: z.string().trim().max(180).optional(),
  productUrl: z.string().trim().max(500).optional(),
});

export type MarketingCampaignResult = {
  caption: string;
  hook: string;
  promoBadge: string;
  hashtags: string[];
  campaignIdeas: string[];
};

const CAMPAIGN_JSON_SCHEMA = {
  type: "object",
  properties: {
    caption: {
      type: "string",
      description:
        "Complete ready-to-post promotional caption tailored for the selected platform and tone/language, with tasteful emojis and clear call to action.",
    },
    hook: {
      type: "string",
      description: "Scroll-stopping opening line or 3-second Reels/TikTok hook.",
    },
    promoBadge: {
      type: "string",
      description:
        "Very short 2-to-4 word luxury badge phrase suitable to stamp on the poster image (e.g. إصدار محدود, عرض خاص, جديد الموسم).",
    },
    hashtags: {
      type: "array",
      items: { type: "string" },
      description: "5 to 8 relevant hashtags starting with #.",
    },
    campaignIdeas: {
      type: "array",
      items: { type: "string" },
      description: "Exactly 3 concise, practical offer/content ideas for a 3-day mini campaign.",
    },
  },
  required: ["caption", "hook", "promoBadge", "hashtags", "campaignIdeas"],
};

function sanitizeProductUrl(raw?: string): string {
  if (!raw) return "";
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    // Ignore invalid URL
  }
  return "";
}

const PLATFORM_LABELS: Record<MarketingPlatform, string> = {
  instagram: "Instagram Post / Carousel (aesthetic, crisp line breaks, hashtags)",
  facebook: "Facebook Page / Groups (clear specs, price, trust & shipping info)",
  tiktok: "TikTok / Reels (punchy, energetic, short lines with strong opening hook)",
  whatsapp: "WhatsApp Status / Broadcast (direct, warm, compact, easy to reply to)",
};

const TONE_LABELS: Record<MarketingTone, string> = {
  arabic: "Modern Standard Luxury Arabic (فصحى راقية ومقنعة)",
  darija:
    "Natural respectful Algerian Darija blended with clear Arabic for shopping (دارجة جزائرية راقية وقريبة من الزبون)",
  french: "Refined, persuasive boutique French (français élégant et commercial)",
};

export const generateMarketingCampaignWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => campaignInputSchema.parse(data))
  .handler(async ({ data }): Promise<MarketingCampaignResult> => {
    assertShopSession(data.token, ["shop_manager", "order_agent"]);

    let productContext = [
      `Shop: ${data.shopName}`,
      `Product: ${data.productName}`,
      data.productCode ? `Code: ${data.productCode}` : "",
      `Price: ${data.unitPrice.toLocaleString("en-US")} DZD`,
      data.saleMode === "wholesale" && (data.piecesPerSeries ?? 1) > 1
        ? `Sale Mode: Wholesale series (${data.piecesPerSeries} pieces per series)`
        : data.saleMode === "both"
          ? "Sale Mode: Retail and Wholesale available"
          : "Sale Mode: Retail",
      data.fabric ? `Material/Fabric: ${data.fabric}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    if (data.productCode) {
      try {
        const products = await fetchPublicProducts();
        const found = products.find(
          (p) => p.code.toLowerCase() === data.productCode!.toLowerCase(),
        );
        if (found) {
          const extras = [
            found.colors?.length ? `Colors: ${found.colors.join(", ")}` : "",
            found.series_sizes ? `Sizes: ${found.series_sizes}` : "",
            found.fabric && !data.fabric ? `Material/Fabric: ${found.fabric}` : "",
          ].filter(Boolean);
          if (extras.length > 0) {
            productContext = `${productContext}\n${extras.join("\n")}`;
          }
        }
      } catch {
        // Proceed with the validated payload details if catalog fetch is unavailable
      }
    }

    const safeUrl = sanitizeProductUrl(data.productUrl);
    const ai = getGeminiClient();

    const systemInstruction = [
      "You are a senior e-commerce marketing director for 'Hadjer Global Mall' (هاجر مول العالمي), a luxury multi-vendor global mall serving Algeria and international buyers.",
      `Target platform: ${PLATFORM_LABELS[data.platform]}.`,
      `Language & tone: ${TONE_LABELS[data.tone]}.`,
      "Use ONLY the factual product details provided below — never invent fake discounts, fake stock numbers, or fake testimonials.",
      "Mention delivery availability across all wilayas and direct ordering inside Hadjer Global Mall.",
      safeUrl ? `Include this exact product link naturally at the end: ${safeUrl}` : "",
      "Keep promoBadge strictly 2-4 words in the same language as the caption.",
      "Ensure hashtags are clean, start with #, and contain no spaces.",
      "Provide exactly 3 actionable campaignIdeas in Arabic (or French if tone is french).",
    ]
      .filter(Boolean)
      .join(" ");

    const userPrompt = [
      productContext,
      data.offerHint ? `Merchant campaign angle / offer note: ${data.offerHint}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: userPrompt,
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: CAMPAIGN_JSON_SCHEMA,
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("لم يتمكن Gemini من توليد الحملة الإعلانية. يرجى المحاولة مجدداً.");
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      throw new Error("استلمنا استجابة غير متوقعة من خدمة توليد الحملات.");
    }

    const hashtags = Array.isArray(parsed.hashtags)
      ? parsed.hashtags
          .filter((item): item is string => typeof item === "string")
          .map((tag) => {
            const clean = tag.trim().replace(/\s+/g, "_");
            return clean.startsWith("#") ? clean : `#${clean}`;
          })
          .filter((tag) => tag.length > 1)
          .slice(0, 8)
      : [];

    const campaignIdeas = Array.isArray(parsed.campaignIdeas)
      ? parsed.campaignIdeas
          .filter((item): item is string => typeof item === "string")
          .map((idea) => idea.trim())
          .filter(Boolean)
          .slice(0, 3)
      : [];

    return {
      caption: typeof parsed.caption === "string" ? parsed.caption.trim() : "",
      hook: typeof parsed.hook === "string" ? parsed.hook.trim() : "",
      promoBadge:
        typeof parsed.promoBadge === "string" ? parsed.promoBadge.trim().slice(0, 36) : "",
      hashtags,
      campaignIdeas,
    };
  });

const studioAdviceInputSchema = z.object({
  token: tokenSchema,
  imageDataUrl: z.string().min(32).max(7_000_000),
  productName: z.string().trim().max(180).optional(),
});

export type StudioAdviceResult = {
  preset: SuggestedStudioPreset;
  brightness: number;
  contrast: number;
  shadowIntensity: number;
  goldFrame: boolean;
  blendWhiteBg: boolean;
  tip: string;
};

const STUDIO_ADVICE_JSON_SCHEMA = {
  type: "object",
  properties: {
    preset: {
      type: "string",
      enum: ["marble", "beige", "boutique", "royal_gold"],
      description:
        "Choose the most flattering luxury studio background for the item's colors and style.",
    },
    brightness: {
      type: "number",
      description: "Ideal brightness percentage between 85 and 125.",
    },
    contrast: {
      type: "number",
      description: "Ideal contrast percentage between 95 and 122.",
    },
    shadowIntensity: {
      type: "number",
      description: "Ideal shadow intensity percentage between 25 and 80.",
    },
    goldFrame: {
      type: "boolean",
      description: "Whether a delicate gold rim frame enhances the presentation.",
    },
    blendWhiteBg: {
      type: "boolean",
      description:
        "Set true ONLY if the uploaded product photo has a clean pure-white studio background.",
    },
    tip: {
      type: "string",
      description: "One short encouraging Arabic sentence explaining why these settings fit.",
    },
  },
  required: [
    "preset",
    "brightness",
    "contrast",
    "shadowIntensity",
    "goldFrame",
    "blendWhiteBg",
    "tip",
  ],
};

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

export const suggestPhotoStudioPresetWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => studioAdviceInputSchema.parse(data))
  .handler(async ({ data }): Promise<StudioAdviceResult> => {
    assertShopSession(data.token, ["shop_manager"]);

    const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
    const ai = getGeminiClient();

    const systemInstruction = [
      "You are a luxury e-commerce art director and product photographer.",
      "Inspect the product photo and recommend the most flattering studio background preset and lighting adjustments:",
      "- 'marble': great for cosmetics, perfumes, tableware, white/gold/neutral/pastel items.",
      "- 'beige': great for warm clothing, linen, everyday fashion, earthy tones.",
      "- 'boutique': great for dresses, structured outfits, home decor, lifestyle pieces.",
      "- 'royal_gold': great for evening wear, jewelry, dark/black/metallic luxury pieces.",
      "Only recommend blendWhiteBg=true if the source photo clearly sits on a pure solid white background.",
      "Reply with a concise Arabic tip (1 sentence).",
    ].join(" ");

    const userPrompt = data.productName?.trim()
      ? `Recommend optimal studio lighting and background for: ${data.productName.trim()}`
      : "Recommend optimal studio lighting and background for this product photo.";

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: [
          { type: "image", mime_type: mimeType, data: base64Data },
          { type: "text", text: userPrompt },
        ],
        generation_config: { thinking_level: "minimal" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: STUDIO_ADVICE_JSON_SCHEMA,
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error("لم يتمكن Gemini من تحليل إضاءة الصورة حالياً.");
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      throw new Error("استلمنا استجابة غير متوقعة من خدمة اقتراح الإضاءة.");
    }

    const rawPreset = String(parsed.preset ?? "marble");
    const preset: SuggestedStudioPreset = (VALID_PRESETS as readonly string[]).includes(rawPreset)
      ? (rawPreset as SuggestedStudioPreset)
      : "marble";

    return {
      preset,
      brightness: clampInt(parsed.brightness, 70, 140, 105),
      contrast: clampInt(parsed.contrast, 85, 130, 108),
      shadowIntensity: clampInt(parsed.shadowIntensity, 0, 100, 55),
      goldFrame: typeof parsed.goldFrame === "boolean" ? parsed.goldFrame : true,
      blendWhiteBg:
        preset !== "royal_gold" && typeof parsed.blendWhiteBg === "boolean"
          ? parsed.blendWhiteBg
          : false,
      tip:
        typeof parsed.tip === "string" && parsed.tip.trim()
          ? parsed.tip.trim()
          : "تم اختيار الإعدادات المثالية لإبراز ألوان المنتج وتفاصيله بوضوح.",
    };
  });
