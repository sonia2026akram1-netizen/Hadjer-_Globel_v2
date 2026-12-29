import type { AppLocale } from "./translations";

export const UTM_PINTEREST = "pinterest";

export function toAbsolutePublicUrl(rawUrl: string | undefined | null, origin?: string): string {
  const value = (rawUrl ?? "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  const cleanOrigin = (origin ?? "").trim().replace(/\/+$/, "");
  if (!cleanOrigin) return value.startsWith("/") ? value : `/${value}`;
  return `${cleanOrigin}${value.startsWith("/") ? value : `/${value}`}`;
}

export function getClientOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "";
}

export function buildProductUrlWithUtm(
  origin: string,
  productCode: string,
  utmSource = UTM_PINTEREST,
): string {
  const cleanOrigin = origin.trim().replace(/\/+$/, "");
  const encodedCode = encodeURIComponent(productCode.trim());
  const base = cleanOrigin ? `${cleanOrigin}/p/${encodedCode}` : `/p/${encodedCode}`;
  return `${base}?utm_source=${encodeURIComponent(utmSource)}`;
}

export function buildShopUrlWithUtm(
  origin: string,
  shopId: string,
  utmSource = UTM_PINTEREST,
): string {
  const cleanOrigin = origin.trim().replace(/\/+$/, "");
  const params = new URLSearchParams();
  params.set("shop", shopId.trim());
  params.set("utm_source", utmSource);
  const path = `/?${params.toString()}`;
  return cleanOrigin ? `${cleanOrigin}${path}` : path;
}

export function buildPinterestShareUrl(params: {
  url: string;
  media?: string | undefined;
  description: string;
}): string {
  const query = new URLSearchParams();
  query.set("url", params.url);
  if (params.media && /^https?:\/\//i.test(params.media)) {
    query.set("media", params.media);
  }
  query.set("description", params.description.trim().slice(0, 500));
  return `https://pinterest.com/pin/create/button/?${query.toString()}`;
}

export type LocalizedMarketingCopy = {
  title: string;
  description: string;
  hashtags: string[];
  altText: string;
};

export type FiveLanguageMarketingCopy = Record<AppLocale, LocalizedMarketingCopy>;

function sanitizeTag(raw: string): string {
  return raw
    .trim()
    .replace(/[^\p{L}\p{N}_]+/gu, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 28);
}

export function buildLocalMarketingCopy(input: {
  productName: string;
  shortDesc?: string;
  shopName: string;
  priceLabel?: string;
  productUrl?: string;
}): FiveLanguageMarketingCopy {
  const name = input.productName.trim() || "منتج مميز";
  const shop = input.shopName.trim() || "هاجر مول العالمي";
  const detail = (input.shortDesc ?? "").trim();
  const price = (input.priceLabel ?? "").trim();
  const url = (input.productUrl ?? "").trim();
  const nameTag = sanitizeTag(name);
  const shopTag = sanitizeTag(shop);

  const arTags = [
    "#هاجر_مول",
    "#تسوق_أونلاين",
    "#الجزائر",
    nameTag ? `#${nameTag}` : "#موضة_راقية",
    shopTag ? `#${shopTag}` : "#أناقة_يومية",
    "#توصيل_لكل_الولايات",
  ];
  const frTags = [
    "#HadjerGlobalMall",
    "#ShoppingEnLigne",
    "#ModeChic",
    "#Algerie",
    "#LivraisonRapide",
    "#BoutiqueEnLigne",
  ];
  const enTags = [
    "#HadjerGlobalMall",
    "#OnlineShopping",
    "#StyleInspiration",
    "#ShopNow",
    "#FashionFinds",
    "#WorldwideMall",
  ];
  const trTags = [
    "#HadjerGlobalMall",
    "#OnlineAlisveris",
    "#SikTasarim",
    "#YeniSezon",
    "#Kalite",
    "#HemenAl",
  ];
  const zhTags = ["#哈杰全球商城", "#品质好物", "#时尚穿搭", "#在线选购", "#精品推荐", "#全球直达"];

  return {
    ar: {
      title: `${name}${price ? ` — ${price}` : ""} | ${shop}`,
      description: [
        `اكتشف «${name}» من ${shop} داخل هاجر مول العالمي.${detail ? ` ${detail}` : " خامة منتقاة وتصميم أنيق يبرز حضورك في كل مناسبة."}`,
        `${price ? `السعر: ${price}. ` : ""}توصيل منظم إلى جميع الولايات والدول مع إمكانية الطلب المباشر والتواصل الفوري مع المحل.`,
        url ? `تسوّق الآن: ${url}` : "تسوّق الآن مباشرة من متجر المحل داخل هاجر مول العالمي.",
      ].join("\n"),
      hashtags: arTags,
      altText: `صورة ${name} من محل ${shop} في هاجر مول العالمي${price ? ` بسعر ${price}` : ""}`,
    },
    fr: {
      title: `${name}${price ? ` — ${price}` : ""} | ${shop}`,
      description: [
        `Découvrez « ${name} » chez ${shop} sur Hadjer Global Mall.${detail ? ` ${detail}` : " Une sélection soignée au style raffiné et durable."}`,
        `${price ? `Prix : ${price}. ` : ""}Commande directe et livraison organisée vers toutes les wilayas et à l'international.`,
        url
          ? `Acheter maintenant : ${url}`
          : "Commandez dès maintenant dans notre boutique en ligne.",
      ].join("\n"),
      hashtags: frTags,
      altText: `Photo de ${name} proposée par ${shop} sur Hadjer Global Mall`,
    },
    en: {
      title: `${name}${price ? ` — ${price}` : ""} | ${shop}`,
      description: [
        `Explore "${name}" by ${shop} at Hadjer Global Mall.${detail ? ` ${detail}` : " Thoughtfully curated quality designed to elevate your everyday look."}`,
        `${price ? `Price: ${price}. ` : ""}Direct merchant chat and reliable delivery across all regions.`,
        url ? `Shop now: ${url}` : "Shop now directly inside Hadjer Global Mall.",
      ].join("\n"),
      hashtags: enTags,
      altText: `Product photo of ${name} from ${shop} on Hadjer Global Mall`,
    },
    tr: {
      title: `${name}${price ? ` — ${price}` : ""} | ${shop}`,
      description: [
        `Hadjer Global Mall'daki ${shop} mağazasından «${name}» modelini keşfedin.${detail ? ` ${detail}` : " Özenle seçilmiş şık ve kaliteli tasarım."}`,
        `${price ? `Fiyat: ${price}. ` : ""}Hızlı sipariş ve güvenilir teslimat ile hemen sahip olun.`,
        url ? `Hemen keşfet: ${url}` : "Mağazamızdan doğrudan sipariş verin.",
      ].join("\n"),
      hashtags: trTags,
      altText: `Hadjer Global Mall ${shop} mağazasından ${name} ürün görseli`,
    },
    zh: {
      title: `${name}${price ? ` — ${price}` : ""} | ${shop}`,
      description: [
        `在哈杰全球商城 ${shop} 精选推荐「${name}」。${detail ? ` ${detail}` : "质感出众，设计优雅，轻松提升日常与礼场合魅力。"}`,
        `${price ? `参考价：${price}。` : ""}支持直接联系店主下单，多地区稳定配送。`,
        url ? `立即选购：${url}` : "立即进入店铺查看详情并下单。",
      ].join("\n"),
      hashtags: zhTags,
      altText: `哈杰全球商城 ${shop} 店铺商品 ${name} 展示图`,
    },
  };
}

export function formatCopyBlockForPinterest(
  copy: LocalizedMarketingCopy,
  productUrl?: string,
): string {
  const parts = [copy.title.trim(), "", copy.description.trim(), "", copy.hashtags.join(" ")];
  if (productUrl && !copy.description.includes(productUrl)) {
    parts.push("", productUrl);
  }
  return parts.join("\n").trim();
}
