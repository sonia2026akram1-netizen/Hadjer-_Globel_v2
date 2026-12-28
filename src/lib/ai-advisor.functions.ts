import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { fetchAdminProducts } from "./admin.server";
import { assertShopSession } from "./commerce-repository.server";
import { DEFAULT_GEMINI_MODEL, getGeminiClient, withGeminiRetry } from "./gemini.server";
import { buildAnalyticsReport, listAbandonedCarts } from "./operations-store.server";
import { listTrackingRecords } from "./shipping-store.server";

const tokenSchema = z.string().trim().min(16).max(256);

export type BusinessInsightsResult = {
  executiveSummary: string;
  restockAlerts: Array<{
    code: string;
    name: string;
    reason: string;
    priority: "high" | "medium";
  }>;
  pricingAndBundleTips: string[];
  actionChecklist: string[];
};

const INSIGHTS_JSON_SCHEMA = {
  type: "object",
  properties: {
    executiveSummary: {
      type: "string",
      description:
        "Clear, crisp 2-3 sentence Arabic executive summary of store performance, margins, and biggest growth opportunity based strictly on the provided numbers.",
    },
    restockAlerts: {
      type: "array",
      items: {
        type: "object",
        properties: {
          code: { type: "string", description: "Exact product code from the provided data." },
          name: { type: "string", description: "Product name from the provided data." },
          reason: {
            type: "string",
            description: "Concise Arabic rationale highlighting stock status and profit margin.",
          },
          priority: { type: "string", enum: ["high", "medium"] },
        },
        required: ["code", "name", "reason", "priority"],
      },
      description: "Up to 5 products that urgently need restocking or inventory attention.",
    },
    pricingAndBundleTips: {
      type: "array",
      items: { type: "string" },
      description: "3 practical Arabic tips for pricing, margins, or product bundles.",
    },
    actionChecklist: {
      type: "array",
      items: { type: "string" },
      description: "3 immediate Arabic actions the merchant can take today to boost sales.",
    },
  },
  required: ["executiveSummary", "restockAlerts", "pricingAndBundleTips", "actionChecklist"],
};

const AI_ADVISOR_LANG: Record<"ar" | "fr" | "en" | "tr" | "zh", string> = {
  ar: "clear, professional Arabic",
  fr: "clear, professional French",
  en: "clear, professional English",
  tr: "clear, professional Turkish",
  zh: "clear, professional Simplified Chinese",
};

const AI_ADVISOR_ERR: Record<
  "ar" | "fr" | "en" | "tr" | "zh",
  {
    insightsEmpty: string;
    insightsParse: string;
    cartNotFound: string;
    cartEmpty: string;
    cartParse: string;
    trendsEmpty: string;
  }
> = {
  ar: {
    insightsEmpty: "لم يتمكن Gemini من تحليل تقارير المتجر حالياً. يرجى المحاولة مجدداً.",
    insightsParse: "استلمنا استجابة غير متوقعة من مستشار الأعمال الذكي.",
    cartNotFound: "السلة المتروكة غير موجودة أو لا تتبع لهذا المحل.",
    cartEmpty: "تعذر صياغة رسالة الاسترجاع حالياً.",
    cartParse: "استلمنا استجابة غير متوقعة من خدمة صياغة الرسائل.",
    trendsEmpty: "لم يتمكن Gemini من جلب اتجاهات السوق حالياً. يرجى المحاولة لاحقاً.",
  },
  fr: {
    insightsEmpty: "Gemini n'a pas pu analyser les rapports pour le moment. Veuillez réessayer.",
    insightsParse: "Réponse inattendue du conseiller IA.",
    cartNotFound: "Panier abandonné introuvable pour cette boutique.",
    cartEmpty: "Impossible de rédiger le message de relance.",
    cartParse: "Réponse inattendue du service de messagerie.",
    trendsEmpty: "Gemini n'a pas pu récupérer les tendances du marché pour le moment.",
  },
  en: {
    insightsEmpty: "Gemini could not analyze store reports right now. Please try again.",
    insightsParse: "Received an unexpected response from the AI business advisor.",
    cartNotFound: "Abandoned cart not found or does not belong to this shop.",
    cartEmpty: "Could not draft the recovery message right now.",
    cartParse: "Received an unexpected response from the message drafting service.",
    trendsEmpty: "Gemini could not fetch market trends right now. Please try again later.",
  },
  tr: {
    insightsEmpty: "Gemini şu anda mağaza raporlarını analiz edemedi. Lütfen tekrar deneyin.",
    insightsParse: "Akıllı iş danışmanından beklenmeyen bir yanıt alındı.",
    cartNotFound: "Terk edilen sepet bulunamadı veya bu mağazaya ait değil.",
    cartEmpty: "Kurtarma mesajı şu anda oluşturulamadı.",
    cartParse: "Mesaj oluşturma servisinden beklenmeyen bir yanıt alındı.",
    trendsEmpty: "Gemini şu anda pazar trendlerini getiremedi. Lütfen daha sonra tekrar deneyin.",
  },
  zh: {
    insightsEmpty: "Gemini 暂时无法分析店铺报表，请稍后重试。",
    insightsParse: "智能经营顾问返回了意外响应。",
    cartNotFound: "未找到该弃单或该弃单不属于此店铺。",
    cartEmpty: "暂时无法生成召回消息。",
    cartParse: "消息生成服务返回了意外响应。",
    trendsEmpty: "Gemini 暂时无法获取市场趋势，请稍后重试。",
  },
};

export const generateBusinessInsightsWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        locale: z.enum(["ar", "fr", "en", "tr", "zh"]).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<BusinessInsightsResult> => {
    const locale = data.locale ?? "ar";
    const errCopy = AI_ADVISOR_ERR[locale];
    const targetLang = AI_ADVISOR_LANG[locale];
    const { shopId } = await assertShopSession(data.token, ["shop_owner"]);
    const products = await fetchAdminProducts(shopId);
    const report = buildAnalyticsReport(products, shopId);
    const orders = listTrackingRecords(shopId);
    const abandonedCarts = listAbandonedCarts(shopId);

    const lowOrOutStock = report.inventoryRows
      .filter((row) => row.stockQty <= 5 || row.status === "out_of_stock")
      .sort((a, b) => b.marginPerPieceDzd - a.marginPerPieceDzd)
      .slice(0, 15)
      .map((row) => ({
        code: row.code,
        name: row.name,
        category: row.category,
        stockQty: row.stockQty,
        status: row.status,
        unitPriceDzd: row.unitPriceDzd,
        purchaseCostDzd: row.purchaseCostDzd,
        marginPerPieceDzd: row.marginPerPieceDzd,
      }));

    const topMarginAvailable = report.inventoryRows
      .filter((row) => row.stockQty > 0 && row.status !== "out_of_stock")
      .sort((a, b) => b.marginPerPieceDzd - a.marginPerPieceDzd)
      .slice(0, 10)
      .map((row) => ({
        code: row.code,
        name: row.name,
        category: row.category,
        stockQty: row.stockQty,
        unitPriceDzd: row.unitPriceDzd,
        marginPerPieceDzd: row.marginPerPieceDzd,
      }));

    const ordersByStatus: Record<string, number> = {};
    for (const order of orders) {
      ordersByStatus[order.shipment_status] = (ordersByStatus[order.shipment_status] ?? 0) + 1;
    }

    const totalAbandonedValue = abandonedCarts.reduce((sum, c) => sum + c.estimatedTotal, 0);

    // Send strictly aggregated stats & product SKUs (zero customer PII)
    const snapshot = {
      summary: report.summary,
      ordersByStatus,
      abandonedCartsCount: abandonedCarts.length,
      abandonedEstimatedTotalSum: totalAbandonedValue,
      salesByCategory: report.salesByCategoryAndCurrency,
      stockByCategory: report.stockByCategory,
      lowOrOutStockHighMargin: lowOrOutStock,
      topMarginAvailable,
    };

    const validCodes = new Map(report.inventoryRows.map((row) => [row.code.toLowerCase(), row]));

    const ai = getGeminiClient();
    const systemInstruction = [
      "You are an expert e-commerce business, pricing, and inventory advisor for a merchant inside 'Hadjer Global Mall' (هاجر مول العالمي).",
      `Analyze the real aggregated store snapshot provided below and produce all JSON text fields (executiveSummary, restockAlerts.reason, pricingAndBundleTips, actionChecklist) strictly in ${targetLang}.`,
      "Ground every figure, product code, and claim in the provided JSON — never invent sales numbers or fake products.",
      "If orders or sales are still low/zero, focus constructively on inventory readiness, margin optimization, abandoned cart recovery, and catalog bundles.",
      "Only cite exact product codes present in lowOrOutStockHighMargin or topMarginAvailable.",
    ].join(" ");

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: JSON.stringify(snapshot),
        generation_config: { thinking_level: "low" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: INSIGHTS_JSON_SCHEMA,
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error(errCopy.insightsEmpty);
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      throw new Error(errCopy.insightsParse);
    }

    const rawAlerts = Array.isArray(parsed.restockAlerts) ? parsed.restockAlerts : [];
    const restockAlerts = rawAlerts
      .map((entry) => {
        if (!entry || typeof entry !== "object") return null;
        const item = entry as {
          code?: unknown;
          name?: unknown;
          reason?: unknown;
          priority?: unknown;
        };
        const rawCode = typeof item.code === "string" ? item.code.trim() : "";
        const matched = validCodes.get(rawCode.toLowerCase());
        if (!matched) return null;
        const reason = typeof item.reason === "string" ? item.reason.trim() : "";
        if (!reason) return null;
        return {
          code: matched.code,
          name: matched.name,
          reason,
          priority: item.priority === "high" ? ("high" as const) : ("medium" as const),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .slice(0, 5);

    const pricingAndBundleTips = Array.isArray(parsed.pricingAndBundleTips)
      ? parsed.pricingAndBundleTips
          .filter((item): item is string => typeof item === "string")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 4)
      : [];

    const actionChecklist = Array.isArray(parsed.actionChecklist)
      ? parsed.actionChecklist
          .filter((item): item is string => typeof item === "string")
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 4)
      : [];

    return {
      executiveSummary:
        typeof parsed.executiveSummary === "string" ? parsed.executiveSummary.trim() : "",
      restockAlerts,
      pricingAndBundleTips,
      actionChecklist,
    };
  });

const cartDraftInputSchema = z.object({
  token: tokenSchema,
  cartId: z.string().trim().min(1).max(128),
  offerHint: z.string().trim().max(160).optional(),
  locale: z.enum(["ar", "fr", "en", "tr", "zh"]).optional(),
});

export const draftAbandonedCartMessageWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) => cartDraftInputSchema.parse(data))
  .handler(async ({ data }): Promise<{ message: string }> => {
    const locale = data.locale ?? "ar";
    const errCopy = AI_ADVISOR_ERR[locale];
    const targetLang = AI_ADVISOR_LANG[locale];
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    const cart = listAbandonedCarts(shopId).find((entry) => entry.id === data.cartId);
    if (!cart) {
      throw new Error(errCopy.cartNotFound);
    }

    // Do NOT pass the customer's phone number to Gemini (privacy minimization)
    const cartContext = {
      shopName: cart.shopName,
      country: cart.country,
      wilaya: cart.wilaya ?? "",
      estimatedTotal: cart.estimatedTotal,
      currency: cart.currency,
      items: cart.items.slice(0, 8).map((item) => ({
        name: item.name,
        pieces: item.total_pieces,
      })),
      offerNote: data.offerHint ?? "",
    };

    const ai = getGeminiClient();
    const systemInstruction = [
      `You write a short, polite, warm WhatsApp follow-up message in ${targetLang} for a merchant in 'Hadjer Global Mall' (هاجر مول العالمي) to recover an abandoned shopping cart.`,
      "Be friendly and non-pushy, mention the exact product names from the cart, offer help with sizing or delivery, and keep it under 6 lines with tasteful emojis.",
      "Never invent fake discounts unless explicitly provided in offerNote.",
    ].join(" ");

    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: systemInstruction,
        input: JSON.stringify(cartContext),
        generation_config: { thinking_level: "minimal" },
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "object",
            properties: {
              message: { type: "string" },
            },
            required: ["message"],
          },
        },
        store: false,
      }),
    );

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      throw new Error(errCopy.cartEmpty);
    }
    try {
      const parsed = JSON.parse(rawText) as { message?: unknown };
      const message = typeof parsed.message === "string" ? parsed.message.trim() : "";
      if (!message) throw new Error("Empty message");
      return { message };
    } catch {
      throw new Error(errCopy.cartParse);
    }
  });

export interface MarketTrendSource {
  url: string;
  title: string;
}

export interface MarketTrendsResult {
  query: string;
  report: string;
  sources: MarketTrendSource[];
}

export const analyzeMarketTrendsWithGemini = createServerFn({ method: "POST" })
  .inputValidator((data) =>
    z
      .object({
        token: tokenSchema,
        topic: z.string().trim().max(160).optional(),
        locale: z.enum(["ar", "fr", "en", "tr", "zh"]).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }): Promise<MarketTrendsResult> => {
    const locale = data.locale ?? "ar";
    const errCopy = AI_ADVISOR_ERR[locale];
    const targetLang = AI_ADVISOR_LANG[locale];
    const { shopId } = await assertShopSession(data.token, ["shop_owner", "shop_manager"]);
    const products = await fetchAdminProducts(shopId);
    const categories = Array.from(new Set(products.map((p) => p.category))).slice(0, 4);
    const sampleNames = products
      .filter((p) => p.is_active)
      .slice(0, 6)
      .map((p) => p.name);

    const defaultTopic =
      locale === "fr"
        ? categories.includes("clothing")
          ? "dernières tendances mode et prix en Algérie"
          : "dernières tendances e-commerce et prix produits en Algérie"
        : locale === "en"
          ? categories.includes("clothing")
            ? "latest fashion trends and approximate prices in Algeria"
            : "latest e-commerce product trends and prices in Algeria"
          : locale === "tr"
            ? categories.includes("clothing")
              ? "Cezayir ve bölge pazarında son moda trendleri ve fiyatları"
              : "güncel e-ticaret ürün trendleri ve fiyatları"
            : locale === "zh"
              ? categories.includes("clothing")
                ? "最新时尚服饰趋势与市场价格区间"
                : "最新电商热销品趋势与价格区间"
              : categories.includes("clothing")
                ? "أحدث صيحات الملابس والأزياء وأسعارها في الجزائر"
                : "أحدث اتجاهات التجارة الإلكترونية وأسعار المنتجات في الجزائر";

    const searchTopic = data.topic?.trim() || defaultTopic;

    const prompt = [
      `Search for the latest fashion/product demand trends and approximate market price ranges for: "${searchTopic}".`,
      sampleNames.length > 0 ? `Current store items for reference: ${sampleNames.join(", ")}.` : "",
      `Provide a concise, practical report strictly in ${targetLang} covering:`,
      "1) Top trending styles, colors, or materials right now.",
      "2) Typical market price ranges found in search results (cite sources without inventing prices).",
      "3) 3 practical recommendations to price or expand the store assortment.",
      "Write clearly with concise bullet points.",
    ]
      .filter(Boolean)
      .join("\n");

    const ai = getGeminiClient();
    const interaction = await withGeminiRetry(() =>
      ai.interactions.create({
        model: DEFAULT_GEMINI_MODEL,
        system_instruction: `You are a live retail market analyst for merchants in 'Hadjer Global Mall' (هاجر مول العالمي). Use Google Search results to report real, current market trends and approximate pricing ranges strictly in ${targetLang}. Never invent fake prices or ungrounded citations.`,
        input: prompt,
        tools: [{ type: "google_search" }],
        store: false,
      }),
    );

    const report = interaction.output_text?.trim();
    if (!report) {
      throw new Error(errCopy.trendsEmpty);
    }

    const sourcesByUrl = new Map<string, MarketTrendSource>();
    for (const step of interaction.steps ?? []) {
      if (step.type === "model_output") {
        for (const block of step.content ?? []) {
          if (block.type === "text") {
            for (const ann of block.annotations ?? []) {
              if (ann.type === "url_citation" && ann.url && !sourcesByUrl.has(ann.url)) {
                try {
                  const parsedUrl = new URL(ann.url);
                  if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {
                    sourcesByUrl.set(ann.url, {
                      url: parsedUrl.toString(),
                      title: ann.title?.trim() || parsedUrl.hostname,
                    });
                  }
                } catch {
                  // Skip malformed citation URLs
                }
              }
            }
          }
        }
      }
    }

    return {
      query: searchTopic,
      report,
      sources: Array.from(sourcesByUrl.values()).slice(0, 6),
    };
  });
