import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchPublicProducts } from "./catalog.server";
import { assertShopSession } from "./commerce-repository.server";
import {
  DEFAULT_GEMINI_MODEL,
  getGeminiClient,
  isGeminiConfigured,
  parseDataUrlImage,
  withGeminiRetry,
} from "./gemini.server";
import { getProductShop } from "./mall";
import { buildLocalMarketingCopy, type FiveLanguageMarketingCopy } from "./pinterest";

const tokenSchema = z.string().trim().min(16).max(256);

const VALID_PLATFORMS = ["instagram", "facebook", "tiktok", "whatsapp"] as const;
const VALID_TONES = ["arabic", "darija", "french", "turkish", "chinese"] as const;
const VALID_PRESETS = ["marble", "beige", "boutique", "royal_gold"] as const;

export type MarketingPlatform = (typeof VALID_PLATFORMS)[number];
export type MarketingTone = (typeof VALID_TONES)[number];
export type SuggestedStudioPreset = (typeof VALID_PRESETS)[number];

const campaignInputSchema = z.object({
  token: tokenSchema,
  platform: z.enum(VALID_PLATFORMS),
  tone: z.enum(VALID_TONES),
  locale: z.enum(["ar", "fr", "en", "tr", "zh"]).optional(),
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
  turkish: "Refined, persuasive boutique Turkish (şıklık ve güven veren akıcı Türkçe)",
  chinese: "Refined, persuasive boutique Simplified Chinese (优雅且有吸引力的简体中文)",
};

const MARKETING_LOCALE_TEXT: Record<
  "ar" | "fr" | "en" | "tr" | "zh",
  {
    ideasLang: string;
    campaignEmpty: string;
    campaignParse: string;
    studioLang: string;
    studioEmpty: string;
    studioParse: string;
    studioDefaultTip: string;
  }
> = {
  ar: {
    ideasLang: "Arabic",
    campaignEmpty: "لم يتمكن Gemini من توليد الحملة الإعلانية. يرجى المحاولة مجدداً.",
    campaignParse: "استلمنا استجابة غير متوقعة من خدمة توليد الحملات.",
    studioLang: "Arabic",
    studioEmpty: "لم يتمكن Gemini من تحليل إضاءة الصورة حالياً.",
    studioParse: "استلمنا استجابة غير متوقعة من خدمة اقتراح الإضاءة.",
    studioDefaultTip: "تم اختيار الإعدادات المثالية لإبراز ألوان المنتج وتفاصيله بوضوح.",
  },
  fr: {
    ideasLang: "French",
    campaignEmpty: "Gemini n'a pas pu générer la campagne. Veuillez réessayer.",
    campaignParse: "Réponse inattendue du service de génération de campagne.",
    studioLang: "French",
    studioEmpty: "Gemini n'a pas pu analyser l'éclairage de la photo.",
    studioParse: "Réponse inattendue du service studio photo.",
    studioDefaultTip: "Paramètres optimaux appliqués pour sublimer les couleurs du produit.",
  },
  en: {
    ideasLang: "English",
    campaignEmpty: "Gemini could not generate the campaign. Please try again.",
    campaignParse: "Received an unexpected response from the campaign generator.",
    studioLang: "English",
    studioEmpty: "Gemini could not analyze the photo lighting right now.",
    studioParse: "Received an unexpected response from the studio advisor.",
    studioDefaultTip: "Optimal backdrop and lighting applied to highlight product details.",
  },
  tr: {
    ideasLang: "Turkish",
    campaignEmpty: "Gemini şu anda reklam kampanyası oluşturamadı. Lütfen tekrar deneyin.",
    campaignParse: "Kampanya oluşturma servisinden beklenmeyen bir yanıt alındı.",
    studioLang: "Turkish",
    studioEmpty: "Gemini şu anda görsel ışığını analiz edemedi.",
    studioParse: "Işık önerisi servisinden beklenmeyen bir yanıt alındı.",
    studioDefaultTip: "Ürünün renklerini ve detaylarını öne çıkaran ideal ayarlar seçildi.",
  },
  zh: {
    ideasLang: "Simplified Chinese",
    campaignEmpty: "Gemini 暂时无法生成营销活动，请重试。",
    campaignParse: "营销方案生成服务返回了意外响应。",
    studioLang: "Simplified Chinese",
    studioEmpty: "Gemini 暂时无法分析图片光线。",
    studioParse: "布光建议服务返回了意外响应。",
    studioDefaultTip: "已应用最佳影棚布光与背景参数以突出商品质感。",
  },
};

export const generateMarketingCampaignWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => campaignInputSchema.parse(data))
  .handler(async ({ data }): Promise<MarketingCampaignResult> => {
    await assertShopSession(data.token, ["shop_owner", "shop_manager", "order_agent"]);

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
    const uiLocale = data.locale ?? "ar";
    const errCopy = MARKETING_LOCALE_TEXT[uiLocale];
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
      `Provide exactly 3 actionable campaignIdeas in ${errCopy.ideasLang}.`,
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
      throw new Error(errCopy.campaignEmpty);
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      throw new Error(errCopy.campaignParse);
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
  locale: z.enum(["ar", "fr", "en", "tr", "zh"]).optional(),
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
    const uiLocale = data.locale ?? "ar";
    const copy = MARKETING_LOCALE_TEXT[uiLocale];
    await assertShopSession(data.token, ["shop_owner", "shop_manager"]);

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
      `Reply with a concise 1-sentence tip in ${copy.studioLang}.`,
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
      throw new Error(copy.studioEmpty);
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      throw new Error(copy.studioParse);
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
          : copy.studioDefaultTip,
    };
  });

// --- Marketing Studio (Merchant-only, free-first with optional Gemini) ---

const studioStatusInputSchema = z.object({
  token: tokenSchema,
});

export const getMarketingStudioAiStatus = createServerFn({ method: "POST" })
  .inputValidator((data) => studioStatusInputSchema.parse(data))
  .handler(async ({ data }): Promise<{ geminiConfigured: boolean }> => {
    await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    return { geminiConfigured: isGeminiConfigured() };
  });

const localizedCopyItemSchema = {
  type: "object",
  properties: {
    title: { type: "string" },
    description: { type: "string" },
    hashtags: { type: "array", items: { type: "string" } },
    altText: { type: "string" },
  },
  required: ["title", "description", "hashtags", "altText"],
};

const FIVE_LANG_COPY_SCHEMA = {
  type: "object",
  properties: {
    ar: localizedCopyItemSchema,
    fr: localizedCopyItemSchema,
    en: localizedCopyItemSchema,
    tr: localizedCopyItemSchema,
    zh: localizedCopyItemSchema,
  },
  required: ["ar", "fr", "en", "tr", "zh"],
};

const studioCopyInputSchema = z.object({
  token: tokenSchema,
  productName: z.string().trim().min(1).max(180),
  shortDesc: z.string().trim().max(500).optional(),
  shopName: z.string().trim().min(1).max(120),
  priceLabel: z.string().trim().max(60).optional(),
  productUrl: z.string().trim().max(500).optional(),
});

function sanitizeHashtagArray(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw)) return fallback;
  const cleaned = raw
    .filter((item): item is string => typeof item === "string")
    .map((tag) => {
      const normalized = tag.trim().replace(/\s+/g, "_");
      return normalized.startsWith("#") ? normalized : `#${normalized}`;
    })
    .filter((tag) => tag.length > 1)
    .slice(0, 8);
  return cleaned.length > 0 ? cleaned : fallback;
}

export const generateMarketingStudioCopyWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => studioCopyInputSchema.parse(data))
  .handler(
    async ({
      data,
    }): Promise<{ mode: "gemini" | "free"; copy: FiveLanguageMarketingCopy; notice?: string }> => {
      await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
      const safeUrl = sanitizeProductUrl(data.productUrl);
      const localFallback = buildLocalMarketingCopy({
        productName: data.productName,
        ...(data.shortDesc ? { shortDesc: data.shortDesc } : {}),
        shopName: data.shopName,
        ...(data.priceLabel ? { priceLabel: data.priceLabel } : {}),
        ...(safeUrl ? { productUrl: safeUrl } : {}),
      });

      if (!isGeminiConfigured()) {
        return {
          mode: "free",
          copy: localFallback,
          notice: "الوضع المجاني نشط — تم توليد النصوص الخمس لغات محلياً بدون مفتاح.",
        };
      }

      try {
        const ai = getGeminiClient();
        const prompt = [
          `Shop: ${data.shopName}`,
          `Product: ${data.productName}`,
          data.priceLabel ? `Price: ${data.priceLabel}` : "",
          data.shortDesc ? `Short description: ${data.shortDesc}` : "",
          safeUrl ? `Link to include: ${safeUrl}` : "",
          "Generate high-converting Pinterest SEO copy in ALL 5 languages: Arabic (ar), French (fr), English (en), Turkish (tr), and Simplified Chinese (zh).",
          "For each language provide: title (concise & clickable), description (2-3 crisp lines ending with a call to action), hashtags (5-7 clean tags starting with #), and altText (accurate image description).",
          "Do NOT invent discounts or fake stock numbers.",
        ]
          .filter(Boolean)
          .join("\n");

        const interaction = await withGeminiRetry(() =>
          ai.interactions.create({
            model: DEFAULT_GEMINI_MODEL,
            system_instruction:
              "You are a senior multilingual Pinterest & e-commerce SEO copywriter for Hadjer Global Mall.",
            input: prompt,
            generation_config: { thinking_level: "low" },
            response_format: {
              type: "text",
              mime_type: "application/json",
              schema: FIVE_LANG_COPY_SCHEMA,
            },
            store: false,
          }),
        );

        const rawText = interaction.output_text?.trim();
        if (!rawText) {
          return { mode: "free", copy: localFallback };
        }
        const parsed = JSON.parse(rawText) as Partial<
          Record<keyof FiveLanguageMarketingCopy, Partial<FiveLanguageMarketingCopy["ar"]>>
        >;
        const locales: Array<keyof FiveLanguageMarketingCopy> = ["ar", "fr", "en", "tr", "zh"];
        const merged = { ...localFallback };
        for (const loc of locales) {
          const item = parsed[loc];
          if (!item) continue;
          merged[loc] = {
            title:
              typeof item.title === "string" && item.title.trim()
                ? item.title.trim()
                : localFallback[loc].title,
            description:
              typeof item.description === "string" && item.description.trim()
                ? item.description.trim()
                : localFallback[loc].description,
            hashtags: sanitizeHashtagArray(item.hashtags, localFallback[loc].hashtags),
            altText:
              typeof item.altText === "string" && item.altText.trim()
                ? item.altText.trim()
                : localFallback[loc].altText,
          };
        }
        return { mode: "gemini", copy: merged };
      } catch {
        return {
          mode: "free",
          copy: localFallback,
          notice: "تعذر الاتصال بـ Gemini حالياً — تم توليد النصوص بالوضع المجاني المحلي.",
        };
      }
    },
  );

const studioBgInputSchema = z.object({
  token: tokenSchema,
  imageDataUrl: z.string().min(32).max(7_000_000),
  promptAr: z.string().trim().min(3).max(400),
  count: z.number().int().min(1).max(4).default(2),
  productCode: z.string().trim().max(64).optional(),
});

export const generateProductBackgroundsWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => studioBgInputSchema.parse(data))
  .handler(
    async ({ data }): Promise<{ mode: "gemini" | "free"; images: string[]; notice?: string }> => {
      const session = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);

      // Strict shop isolation check if productCode is provided
      if (data.productCode && session.shopId) {
        const ownerShop = getProductShop(data.productCode);
        if (ownerShop && ownerShop.id !== session.shopId) {
          throw new Error("غير مصرح بالوصول إلى منتج محل آخر.");
        }
      }

      if (!isGeminiConfigured()) {
        return {
          mode: "free",
          images: [],
          notice: "الوضع المجاني نشط — مفتاح Gemini غير مُعدّ، استخدم القوالب المجانية بالمتصفح.",
        };
      }

      const { mimeType, base64Data } = parseDataUrlImage(data.imageDataUrl);
      const ai = getGeminiClient();
      const targetCount = Math.min(4, Math.max(1, data.count));
      const images: string[] = [];

      try {
        for (let i = 0; i < targetCount; i += 1) {
          const variationHint =
            i === 0
              ? "clean hero commercial composition, soft studio key light"
              : i === 1
                ? "slightly angled lifestyle composition, warm ambient glow and natural shadow"
                : i === 2
                  ? "luxury editorial pedestal presentation, crisp highlights"
                  : "minimal boutique display with subtle depth of field";

          const interaction = await withGeminiRetry(
            () =>
              ai.interactions.create({
                model: "gemini-3.1-flash-lite-image",
                input: [
                  { type: "image", data: base64Data, mime_type: mimeType },
                  {
                    type: "text",
                    text: [
                      "Keep the exact main product from the uploaded image intact (preserve its shape, color, fabric, and details).",
                      `Place the product on a completely new, unique commercial photography background matching this merchant request: ${data.promptAr}.`,
                      `Art direction: ${variationHint}.`,
                      "Do NOT add text, watermarks, or logos.",
                    ].join(" "),
                  },
                ],
                response_format: {
                  type: "image",
                  aspect_ratio: "2:3",
                },
                store: false,
              }),
            1,
          );

          const out = interaction.output_image;
          if (out?.data) {
            images.push(`data:${out.mime_type || "image/png"};base64,${out.data}`);
          }
        }
      } catch {
        if (images.length === 0) {
          return {
            mode: "free",
            images: [],
            notice:
              "توليد الصور بالذكاء الاصطناعي غير متاح حالياً (قد يتطلب مفتاح Gemini مفعّل للفوترة). يمكنك المتابعة فوراً بالوضع المجاني بالمتصفح.",
          };
        }
      }

      return {
        mode: images.length > 0 ? "gemini" : "free",
        images,
        ...(images.length === 0
          ? { notice: "لم تُنتج صور جديدة؛ يمكنك استخدام الخلفيات المجانية بالمتصفح مباشرة." }
          : {}),
      };
    },
  );
