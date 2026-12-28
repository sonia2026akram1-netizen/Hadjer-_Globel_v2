import { useServerFn } from "@tanstack/react-start";
import {
  Check,
  Copy,
  Download,
  ImagePlus,
  LoaderCircle,
  Megaphone,
  RotateCcw,
  Share2,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import {
  generateMarketingCampaignWithGemini,
  type MarketingCampaignResult,
  type MarketingPlatform,
  type MarketingTone,
} from "@/lib/ai-marketing.functions";
import type { Product } from "@/lib/catalog";
import { getProductShop } from "@/lib/mall";
import { formatMarketPrice } from "@/lib/pricing";
import {
  getShopInitial,
  normalizeShopLogoKey,
  processLogoFileToDataUrl,
  readStoredShopLogo,
  saveStoredShopLogo,
  subscribeShopLogo,
} from "@/lib/shop-logo";
import { localizeProductName, type AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

type PosterFormat = "square" | "story";
type PosterTheme = "obsidian" | "cream";

type PostCopy = {
  title: string;
  desc: string;
  formatSquare: string;
  formatStory: string;
  platforms: Record<MarketingPlatform, string>;
  tones: Record<MarketingTone, string>;
  canvasBrandHeadline: string;
  canvasBrandSub: string;
  canvasNoPhoto: string;
  canvasWholesaleHint: (n: number) => string;
  canvasBothHint: string;
  canvasRetailHint: string;
  canvasFooter: (shop: string) => string;
  themeObsidian: string;
  themeCream: string;
  logoEnabled: string;
  logoInitialHint: string;
  changeLogoBtn: string;
  uploadLogoBtn: string;
  removeLogoAria: string;
  logoUpdatedToast: string;
  logoUpdateError: string;
  logoRemovedToast: string;
  aiStudioTitle: string;
  badgeActiveBtn: string;
  badgeShowBtn: string;
  offerHintPlaceholder: string;
  generateCampaignBtn: string;
  hookPrefix: string;
  copyShortBtn: string;
  hookCopiedToast: string;
  campaignIdeasTitle: string;
  tagCopiedToast: (tag: string) => string;
  captionTitle: string;
  resetCaptionBtn: string;
  copiedBtn: string;
  copyTextBtn: string;
  captionCopiedToast: string;
  captionManualHint: string;
  copyManualHint: string;
  aiLoginRequired: string;
  aiGeneratedToast: string;
  aiErrorToast: string;
  imageLoadError: string;
  exportErrorToast: string;
  downloadedToast: string;
  shareCopiedFallback: string;
  downloadPosterBtn: string;
  sharePosterBtn: string;
  shareFallbackHint: string;
  whatsappBtn: string;
  facebookBtn: string;
};

const POST_COPY: Record<AppLocale, PostCopy> = {
  ar: {
    title: "صانع المنشورات الإعلانية الجاهزة",
    desc: "بطاقة إعلانية جاهزة للنشر على إنستغرام وفيسبوك وستوري واتساب بشعار محلك وهوية «هاجر مول العالمي».",
    formatSquare: "إنستغرام / فيسبوك (1:1)",
    formatStory: "ستوري واتساب / إنستغرام (9:16)",
    platforms: {
      instagram: "إنستغرام",
      facebook: "فيسبوك",
      tiktok: "تيك توك / ريلز",
      whatsapp: "واتساب",
    },
    tones: {
      arabic: "فصحى راقية",
      darija: "دارجة جزائرية",
      french: "فرنسي",
      turkish: "تركي",
      chinese: "صيني",
    },
    canvasBrandHeadline: "✦  هاجر مول العالمي  ✦",
    canvasBrandSub: "وجهتك للتسوق الراقي والماركات المختارة",
    canvasNoPhoto: "صورة الموديل",
    canvasWholesaleHint: (n) => `سعر الجملة • السيري يحتوي ${n} قطع`,
    canvasBothHint: "متوفر بالتجزئة والجملة • اطلب الآن",
    canvasRetailHint: "جودة عالية • اطلب الآن والتوصيل متوفر",
    canvasFooter: (shop) => `متوفر لدى ${shop} • هاجر مول العالمي`,
    themeObsidian: "أسود وذهبي ملكي",
    themeCream: "كريمي رخامي فاخر",
    logoEnabled: "شعار المحل مفعّل داخل المنشور",
    logoInitialHint: "يظهر الحرف الأول حالياً — يمكنك رفع شعارك",
    changeLogoBtn: "تغيير الشعار",
    uploadLogoBtn: "رفع شعار المحل",
    removeLogoAria: "حذف شعار المحل",
    logoUpdatedToast: "تم تحديث شعار المحل وإظهاره على المنشور",
    logoUpdateError: "تعذر تحديث شعار المحل",
    logoRemovedToast: "تمت العودة إلى الحرف الأول داخل دائرة ذهبية",
    aiStudioTitle: "استوديو الحملات الذكي بـ Gemini",
    badgeActiveBtn: "✓ شارة العرض مفعّلة",
    badgeShowBtn: "إظهار الشارة على التصميم",
    offerHintPlaceholder: "زاوية العرض (اختياري): توصيل مجاني، كمية محدودة...",
    generateCampaignBtn: "توليد الحملة",
    hookPrefix: "جملة الجذب: ",
    copyShortBtn: "نسخ",
    hookCopiedToast: "تم نسخ جملة الجذب",
    campaignIdeasTitle: "أفكار حملة لـ 3 أيام:",
    tagCopiedToast: (tag) => `تم نسخ ${tag}`,
    captionTitle: "نص إعلاني جاهز للنسخ",
    resetCaptionBtn: "الافتراضي",
    copiedBtn: "تم النسخ",
    copyTextBtn: "نسخ النص",
    captionCopiedToast: "تم نسخ النص الإعلاني بنجاح",
    captionManualHint: "يرجى نسخ النص يدوياً من المربع",
    copyManualHint: "يرجى النسخ يدوياً",
    aiLoginRequired: "يرجى تسجيل الدخول إلى لوحة التاجر لاستخدام منشئ الحملات الذكي.",
    aiGeneratedToast: "تم تجهيز الحملة الإعلانية الذكية بنجاح",
    aiErrorToast: "تعذر توليد الحملة الإعلانية حالياً",
    imageLoadError:
      "تعذر تحميل صورة المنتج الخارجية داخل التصميم. يمكنك تحميل التصميم أو تحديث الصورة من الاستوديو.",
    exportErrorToast: "تعذر تصدير الصورة بسبب حماية الرابط الخارجي.",
    downloadedToast: "تم تحميل المنشور الإعلاني",
    shareCopiedFallback: "تم نسخ النص الإعلاني — اختر المنصة للمشاركة",
    downloadPosterBtn: "📥 تحميل الصورة",
    sharePosterBtn: "📤 مشاركة مباشرة على مواقع التواصل",
    shareFallbackHint: "اختر المنصة للمشاركة المباشرة (تم نسخ النص تلقائياً):",
    whatsappBtn: "واتساب",
    facebookBtn: "فيسبوك",
  },
  fr: {
    title: "Créateur d'affiches publicitaires prêtes à publier",
    desc: "Visuel prêt pour Instagram, Facebook et Story WhatsApp avec le logo de votre boutique et l'identité Hadjer Global Mall.",
    formatSquare: "Instagram / Facebook (1:1)",
    formatStory: "Story WhatsApp / Instagram (9:16)",
    platforms: {
      instagram: "Instagram",
      facebook: "Facebook",
      tiktok: "TikTok / Reels",
      whatsapp: "WhatsApp",
    },
    tones: {
      arabic: "Arabe littéraire",
      darija: "Darija algérienne",
      french: "Français",
      turkish: "Turc",
      chinese: "Chinois",
    },
    canvasBrandHeadline: "✦  Hadjer Global Mall  ✦",
    canvasBrandSub: "Votre destination shopping & marques sélectionnées",
    canvasNoPhoto: "Photo du modèle",
    canvasWholesaleHint: (n) => `Prix gros • Série de ${n} pièces`,
    canvasBothHint: "Disponible détail & gros • Commandez maintenant",
    canvasRetailHint: "Haute qualité • Livraison disponible",
    canvasFooter: (shop) => `Chez ${shop} • Hadjer Global Mall`,
    themeObsidian: "Noir & Or royal",
    themeCream: "Crème marbré luxe",
    logoEnabled: "Logo de la boutique activé sur l'affiche",
    logoInitialHint: "Initiale affichée — vous pouvez importer votre logo",
    changeLogoBtn: "Changer le logo",
    uploadLogoBtn: "Importer le logo",
    removeLogoAria: "Supprimer le logo de la boutique",
    logoUpdatedToast: "Logo de la boutique mis à jour sur l'affiche",
    logoUpdateError: "Impossible de mettre à jour le logo",
    logoRemovedToast: "Retour à l'initiale dans le cercle doré",
    aiStudioTitle: "Studio de campagnes IA Gemini",
    badgeActiveBtn: "✓ Badge promo activé",
    badgeShowBtn: "Afficher le badge sur le visuel",
    offerHintPlaceholder: "Angle promo (optionnel) : livraison gratuite, stock limité...",
    generateCampaignBtn: "Générer la campagne",
    hookPrefix: "Accroche : ",
    copyShortBtn: "Copier",
    hookCopiedToast: "Accroche copiée",
    campaignIdeasTitle: "Idées de campagne sur 3 jours :",
    tagCopiedToast: (tag) => `${tag} copié`,
    captionTitle: "Texte publicitaire prêt à copier",
    resetCaptionBtn: "Par défaut",
    copiedBtn: "Copié",
    copyTextBtn: "Copier le texte",
    captionCopiedToast: "Texte publicitaire copié",
    captionManualHint: "Veuillez copier le texte manuellement",
    copyManualHint: "Veuillez copier manuellement",
    aiLoginRequired: "Connectez-vous au tableau marchand pour utiliser le studio IA.",
    aiGeneratedToast: "Campagne publicitaire IA générée avec succès",
    aiErrorToast: "Impossible de générer la campagne pour le moment",
    imageLoadError:
      "Impossible de charger la photo externe dans l'affiche. Téléchargez le visuel ou mettez à jour la photo depuis le Studio.",
    exportErrorToast: "Impossible d'exporter l'image en raison de la protection CORS.",
    downloadedToast: "Affiche publicitaire téléchargée",
    shareCopiedFallback: "Texte copié — choisissez une plateforme pour partager",
    downloadPosterBtn: "📥 Télécharger l'affiche",
    sharePosterBtn: "📤 Partager sur les réseaux sociaux",
    shareFallbackHint: "Choisissez une plateforme pour partager (texte copié automatiquement) :",
    whatsappBtn: "WhatsApp",
    facebookBtn: "Facebook",
  },
  en: {
    title: "Ready-to-Post Ad Poster Maker",
    desc: "Ready-to-share promo card for Instagram, Facebook, and WhatsApp Story featuring your shop logo and Hadjer Global Mall branding.",
    formatSquare: "Instagram / Facebook (1:1)",
    formatStory: "WhatsApp / Instagram Story (9:16)",
    platforms: {
      instagram: "Instagram",
      facebook: "Facebook",
      tiktok: "TikTok / Reels",
      whatsapp: "WhatsApp",
    },
    tones: {
      arabic: "Formal Arabic",
      darija: "Algerian Darija",
      french: "French",
      turkish: "Turkish",
      chinese: "Chinese",
    },
    canvasBrandHeadline: "✦  Hadjer Global Mall  ✦",
    canvasBrandSub: "Your destination for luxury shopping & curated brands",
    canvasNoPhoto: "Model Photo",
    canvasWholesaleHint: (n) => `Wholesale price • Series of ${n} pcs`,
    canvasBothHint: "Available retail & wholesale • Order now",
    canvasRetailHint: "Premium quality • Nationwide delivery",
    canvasFooter: (shop) => `Available at ${shop} • Hadjer Global Mall`,
    themeObsidian: "Royal Black & Gold",
    themeCream: "Luxury Cream Marble",
    logoEnabled: "Shop logo active on the poster",
    logoInitialHint: "Initial shown — upload your shop logo",
    changeLogoBtn: "Change Logo",
    uploadLogoBtn: "Upload Shop Logo",
    removeLogoAria: "Remove shop logo",
    logoUpdatedToast: "Shop logo updated and added to poster",
    logoUpdateError: "Could not update shop logo",
    logoRemovedToast: "Reverted to gold initial badge",
    aiStudioTitle: "Gemini AI Campaign Studio",
    badgeActiveBtn: "✓ Promo badge active",
    badgeShowBtn: "Show badge on poster",
    offerHintPlaceholder: "Offer angle (optional): free shipping, limited stock...",
    generateCampaignBtn: "Generate Campaign",
    hookPrefix: "Hook: ",
    copyShortBtn: "Copy",
    hookCopiedToast: "Opening hook copied",
    campaignIdeasTitle: "3-day campaign ideas:",
    tagCopiedToast: (tag) => `Copied ${tag}`,
    captionTitle: "Ready-to-Copy Ad Caption",
    resetCaptionBtn: "Default",
    copiedBtn: "Copied",
    copyTextBtn: "Copy Text",
    captionCopiedToast: "Ad caption copied successfully",
    captionManualHint: "Please copy the caption manually from the box",
    copyManualHint: "Please copy manually",
    aiLoginRequired: "Please sign in to the merchant panel to use the AI campaign generator.",
    aiGeneratedToast: "Smart AI campaign generated successfully",
    aiErrorToast: "Could not generate campaign right now",
    imageLoadError:
      "Could not load external product photo into canvas. You can still download or update the photo in Studio.",
    exportErrorToast: "Could not export image due to external link protection.",
    downloadedToast: "Ad poster downloaded",
    shareCopiedFallback: "Caption copied — pick a platform to share",
    downloadPosterBtn: "📥 Download Image",
    sharePosterBtn: "📤 Share on Social Media",
    shareFallbackHint: "Choose a platform to share directly (caption copied automatically):",
    whatsappBtn: "WhatsApp",
    facebookBtn: "Facebook",
  },
  tr: {
    title: "Hazır Reklam Afişi Oluşturucu",
    desc: "Mağaza logonuz ve Hadjer Global Mall kimliğiyle Instagram, Facebook ve WhatsApp Hikayesi için paylaşıma hazır reklam kartı.",
    formatSquare: "Instagram / Facebook (1:1)",
    formatStory: "WhatsApp / Instagram Hikaye (9:16)",
    platforms: {
      instagram: "Instagram",
      facebook: "Facebook",
      tiktok: "TikTok / Reels",
      whatsapp: "WhatsApp",
    },
    tones: {
      arabic: "Seçkin Arapça",
      darija: "Cezayir Darijası",
      french: "Fransızca",
      turkish: "Türkçe",
      chinese: "Çince",
    },
    canvasBrandHeadline: "✦  Hadjer Global Mall  ✦",
    canvasBrandSub: "Seçkin alışveriş ve özel markalar için adresiniz",
    canvasNoPhoto: "Model Fotoğrafı",
    canvasWholesaleHint: (n) => `Toptan fiyat • Seri ${n} adet içerir`,
    canvasBothHint: "Perakende ve toptan mevcut • Şimdi sipariş ver",
    canvasRetailHint: "Yüksek kalite • Teslimat mevcuttur",
    canvasFooter: (shop) => `${shop} mağazasında • Hadjer Global Mall`,
    themeObsidian: "Kraliyet Siyahı ve Altın",
    themeCream: "Lüks Krem Mermer",
    logoEnabled: "Mağaza logosu afişte etkin",
    logoInitialHint: "Şu anda baş harf görünüyor — logonuzu yükleyebilirsiniz",
    changeLogoBtn: "Logoyu Değiştir",
    uploadLogoBtn: "Mağaza Logosu Yükle",
    removeLogoAria: "Mağaza logosunu kaldır",
    logoUpdatedToast: "Mağaza logosu güncellendi ve afişe eklendi",
    logoUpdateError: "Mağaza logosu güncellenemedi",
    logoRemovedToast: "Altın daire içindeki baş harfe dönüldü",
    aiStudioTitle: "Gemini Akıllı Kampanya Stüdyosu",
    badgeActiveBtn: "✓ Kampanya rozeti etkin",
    badgeShowBtn: "Rozeti tasarımda göster",
    offerHintPlaceholder: "Kampanya açısı (isteğe bağlı): ücretsiz kargo, sınırlı stok...",
    generateCampaignBtn: "Kampanya Oluştur",
    hookPrefix: "Dikkat Çeken Cümle: ",
    copyShortBtn: "Kopyala",
    hookCopiedToast: "Giriş cümlesi kopyalandı",
    campaignIdeasTitle: "3 günlük kampanya fikirleri:",
    tagCopiedToast: (tag) => `${tag} kopyalandı`,
    captionTitle: "Kopyalamaya Hazır Reklam Metni",
    resetCaptionBtn: "Varsayılan",
    copiedBtn: "Kopyalandı",
    copyTextBtn: "Metni Kopyala",
    captionCopiedToast: "Reklam metni kopyalandı",
    captionManualHint: "Lütfen metni kutudan elle kopyalayın",
    copyManualHint: "Lütfen elle kopyalayın",
    aiLoginRequired: "Akıllı kampanya oluşturucuyu kullanmak için satıcı paneline giriş yapın.",
    aiGeneratedToast: "Akıllı reklam kampanyası başarıyla hazırlandı",
    aiErrorToast: "Şu anda reklam kampanyası oluşturulamadı",
    imageLoadError:
      "Harici ürün fotoğrafı tasarıma yüklenemedi. Tasarımı indirebilir veya Stüdyo'dan fotoğrafı güncelleyebilirsiniz.",
    exportErrorToast: "Harici bağlantı koruması nedeniyle görsel dışa aktarılamadı.",
    downloadedToast: "Reklam afişi indirildi",
    shareCopiedFallback: "Metin kopyalandı — paylaşmak için platform seçin",
    downloadPosterBtn: "📥 Görseli İndir",
    sharePosterBtn: "📤 Sosyal Medyada Doğrudan Paylaş",
    shareFallbackHint: "Doğrudan paylaşım için platform seçin (metin otomatik kopyalandı):",
    whatsappBtn: "WhatsApp",
    facebookBtn: "Facebook",
  },
  zh: {
    title: "一键生成商品宣传海报",
    desc: "带有您店铺 Logo 与 Hadjer Global Mall 品牌标识的成片海报，适用于 Instagram、Facebook 与 WhatsApp 快拍。",
    formatSquare: "Instagram / Facebook (1:1)",
    formatStory: "WhatsApp / Instagram 快拍 (9:16)",
    platforms: {
      instagram: "Instagram",
      facebook: "Facebook",
      tiktok: "TikTok / 短视频",
      whatsapp: "WhatsApp",
    },
    tones: {
      arabic: "典雅标准阿语",
      darija: "阿尔及利亚方言",
      french: "法语",
      turkish: "土耳其语",
      chinese: "简体中文",
    },
    canvasBrandHeadline: "✦  Hadjer Global Mall  ✦",
    canvasBrandSub: "精致购物与精选品牌的全球商城",
    canvasNoPhoto: "商品主图",
    canvasWholesaleHint: (n) => `批发价 • 整手含 ${n} 件`,
    canvasBothHint: "支持零售与批发 • 立即订购",
    canvasRetailHint: "品质优选 • 支持配送上门",
    canvasFooter: (shop) => `${shop} 专柜有售 • Hadjer Global Mall`,
    themeObsidian: "皇家黑金尊享",
    themeCream: "奢华奶油大理石",
    logoEnabled: "店铺 Logo 已显示在海报上",
    logoInitialHint: "当前显示首字母 — 您可以上传店铺 Logo",
    changeLogoBtn: "更换 Logo",
    uploadLogoBtn: "上传店铺 Logo",
    removeLogoAria: "删除店铺 Logo",
    logoUpdatedToast: "店铺 Logo 已更新并展示在海报上",
    logoUpdateError: "无法更新店铺 Logo",
    logoRemovedToast: "已恢复金色首字母徽章",
    aiStudioTitle: "Gemini 智能营销工作室",
    badgeActiveBtn: "✓ 促销角标已开启",
    badgeShowBtn: "在海报上显示角标",
    offerHintPlaceholder: "活动卖点（可选）：包邮、限量发售...",
    generateCampaignBtn: "生成营销方案",
    hookPrefix: "吸睛开头：",
    copyShortBtn: "复制",
    hookCopiedToast: "已复制吸睛开头",
    campaignIdeasTitle: "3 天推广创意：",
    tagCopiedToast: (tag) => `已复制 ${tag}`,
    captionTitle: "可直接复制的推广文案",
    resetCaptionBtn: "恢复默认",
    copiedBtn: "已复制",
    copyTextBtn: "复制文案",
    captionCopiedToast: "推广文案复制成功",
    captionManualHint: "请从文本框手动复制文案",
    copyManualHint: "请手动复制",
    aiLoginRequired: "请先登录商家面板以使用智能营销生成器。",
    aiGeneratedToast: "智能营销活动方案已准备就绪",
    aiErrorToast: "暂时无法生成营销方案",
    imageLoadError: "无法在画布中加载此外部商品图片，您可下载海报或前往影棚更新照片。",
    exportErrorToast: "受外部链接保护限制，无法导出图片。",
    downloadedToast: "宣传海报已下载",
    shareCopiedFallback: "文案已复制 — 请选择平台分享",
    downloadPosterBtn: "📥 下载海报图片",
    sharePosterBtn: "📤 直接分享到社交平台",
    shareFallbackHint: "选择直接分享的平台（文案已自动复制）：",
    whatsappBtn: "WhatsApp",
    facebookBtn: "Facebook",
  },
};

const FORMAT_DIMENSIONS: Record<PosterFormat, { width: number; height: number }> = {
  square: { width: 1080, height: 1080 },
  story: { width: 1080, height: 1920 },
};

const PLATFORM_IDS: readonly MarketingPlatform[] = ["instagram", "facebook", "tiktok", "whatsapp"];
const TONE_IDS: readonly MarketingTone[] = ["arabic", "darija", "french", "turkish", "chinese"];

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function truncateToWidth(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  const clean = text.trim();
  if (!clean) return "";
  if (ctx.measureText(clean).width <= maxWidth) return clean;
  let result = clean;
  while (result.length > 3 && ctx.measureText(`${result}…`).width > maxWidth) {
    result = result.slice(0, -1);
  }
  return `${result}…`;
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      if (lines.length === maxLines - 1) {
        current = word;
        break;
      }
      current = word;
    }
  }
  const consumed = lines.join(" ").split(/\s+/).filter(Boolean).length;
  const remaining = words.slice(consumed).join(" ");
  if (remaining) {
    lines.push(truncateToWidth(ctx, remaining, maxWidth));
  } else if (current) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

export function buildAdCaption(
  product: Product,
  shopName: string,
  productUrl: string,
  locale: AppLocale = "ar",
): string {
  const priceText = formatMarketPrice(product.unit_price, "DZD", locale);
  const localizedName = localizeProductName(product, locale);
  if (locale === "fr") {
    const modeHint =
      product.sale_mode === "wholesale" && product.pieces_per_series > 1
        ? `Série complète (${product.pieces_per_series} pièces)`
        : product.sale_mode === "both"
          ? "Disponible en détail et en gros"
          : "Disponible maintenant";
    return [
      `✨ Nouveauté ${shopName} chez Hadjer Global Mall ✨`,
      localizedName,
      `🔖 Réf. modèle : ${product.code}`,
      `💎 Prix : ${priceText} (${modeHint})`,
      "🚚 Livraison disponible dans toutes les wilayas",
      `🛒 Commander : ${productUrl}`,
      "#HadjerGlobalMall #Mode #Shopping",
    ].join("\n");
  }
  if (locale === "en") {
    const modeHint =
      product.sale_mode === "wholesale" && product.pieces_per_series > 1
        ? `Full series (${product.pieces_per_series} pcs)`
        : product.sale_mode === "both"
          ? "Available retail & wholesale"
          : "Available now";
    return [
      `✨ New from ${shopName} at Hadjer Global Mall ✨`,
      localizedName,
      `🔖 Model Code: ${product.code}`,
      `💎 Price: ${priceText} (${modeHint})`,
      "🚚 Delivery available across all wilayas",
      `🛒 Order directly: ${productUrl}`,
      "#HadjerGlobalMall #Fashion #Shopping",
    ].join("\n");
  }
  if (locale === "tr") {
    const modeHint =
      product.sale_mode === "wholesale" && product.pieces_per_series > 1
        ? `Tam seri (${product.pieces_per_series} adet)`
        : product.sale_mode === "both"
          ? "Perakende ve toptan mevcut"
          : "Şimdi stokta";
    return [
      `✨ Hadjer Global Mall — ${shopName} Yeni Koleksiyon ✨`,
      localizedName,
      `🔖 Model Kodu: ${product.code}`,
      `💎 Fiyat: ${priceText} (${modeHint})`,
      "🚚 Tüm illere teslimat mevcuttur",
      `🛒 Hemen sipariş verin: ${productUrl}`,
      "#HadjerGlobalMall #Moda #Alisveris",
    ].join("\n");
  }
  if (locale === "zh") {
    const modeHint =
      product.sale_mode === "wholesale" && product.pieces_per_series > 1
        ? `整手批发（${product.pieces_per_series} 件）`
        : product.sale_mode === "both"
          ? "支持零售与批发"
          : "现货发售";
    return [
      `✨ Hadjer Global Mall · ${shopName} 新品上架 ✨`,
      localizedName,
      `🔖 型号代码：${product.code}`,
      `💎 价格：${priceText}（${modeHint}）`,
      "🚚 支持全境配送",
      `🛒 立即下单：${productUrl}`,
      "#HadjerGlobalMall #时尚 #优选好物",
    ].join("\n");
  }
  const modeHint =
    product.sale_mode === "wholesale" && product.pieces_per_series > 1
      ? `سيري كامل (${product.pieces_per_series} قطع)`
      : product.sale_mode === "both"
        ? "متوفر بالتجزئة والجملة"
        : "متوفر الآن";
  return [
    `✨ جديد ${shopName} في هاجر مول العالمي ✨`,
    localizedName,
    `🔖 كود الموديل: ${product.code}`,
    `💎 السعر: ${priceText} (${modeHint})`,
    "🚚 التوصيل متوفر لجميع الولايات",
    `🛒 للطلب المباشر: ${productUrl}`,
    "#هاجر_مول_العالمي #موضة #تسوق_الجزائر #عروض",
  ].join("\n");
}

function drawShopLogoBadge(
  ctx: CanvasRenderingContext2D,
  options: {
    cx: number;
    cy: number;
    radius: number;
    shopName: string;
    logoImg: HTMLImageElement | null;
    isDark: boolean;
    fontFamily: string;
    maxNameWidth: number;
    nameFontSize: number;
  },
) {
  const { cx, cy, radius, shopName, logoImg, isDark, fontFamily, maxNameWidth, nameFontSize } =
    options;
  const gold = "#C6A15B";
  const champagne = "#E4C98B";

  // Soft elevation shadow behind the circular gold frame
  ctx.save();
  ctx.shadowColor = isDark ? "rgba(0, 0, 0, 0.55)" : "rgba(44, 32, 16, 0.22)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
  const ringGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
  ringGrad.addColorStop(0, "#F3DFAD");
  ringGrad.addColorStop(0.5, gold);
  ringGrad.addColorStop(1, "#8F6C2B");
  ctx.fillStyle = ringGrad;
  ctx.fill();
  ctx.restore();

  // Inner circular fill or clipped logo image
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();
  if (logoImg) {
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
    const iw = logoImg.naturalWidth || logoImg.width || 1;
    const ih = logoImg.naturalHeight || logoImg.height || 1;
    const scale = Math.max((radius * 2) / iw, (radius * 2) / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    ctx.drawImage(logoImg, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    const initialBg = ctx.createRadialGradient(
      cx - radius * 0.25,
      cy - radius * 0.25,
      radius * 0.1,
      cx,
      cy,
      radius,
    );
    if (isDark) {
      initialBg.addColorStop(0, "#382C1B");
      initialBg.addColorStop(1, "#14110C");
    } else {
      initialBg.addColorStop(0, "#2A2217");
      initialBg.addColorStop(1, "#120F0B");
    }
    ctx.fillStyle = initialBg;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = champagne;
    ctx.font = `800 ${Math.round(radius * 0.95)}px ${fontFamily}`;
    ctx.fillText(getShopInitial(shopName), cx, cy + 2);
  }
  ctx.restore();

  // Delicate inner champagne ring highlight
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 1.5, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 240, 200, 0.55)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // Clear shop name centered right below the circular logo
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = /[\u0600-\u06FF]/.test(shopName) ? "rtl" : "ltr";
  ctx.fillStyle = isDark ? "#F9F4EA" : "#18140F";
  ctx.font = `700 ${nameFontSize}px ${fontFamily}`;
  const fittedName = truncateToWidth(ctx, shopName, maxNameWidth);
  ctx.fillText(fittedName, cx, cy + radius + nameFontSize * 1.18);
  ctx.restore();
}

function drawPosterCanvas(
  canvas: HTMLCanvasElement,
  params: {
    product: Product;
    shopName: string;
    format: PosterFormat;
    theme: PosterTheme;
    img: HTMLImageElement | null;
    logoImg: HTMLImageElement | null;
    promoBadge?: string | undefined;
    locale: AppLocale;
  },
) {
  const { product, shopName, format, theme, img, logoImg, promoBadge, locale } = params;
  const copy = POST_COPY[locale] ?? POST_COPY.ar;
  const canvasDir: CanvasDirection = locale === "ar" ? "rtl" : "ltr";
  const { width, height } = FORMAT_DIMENSIONS[format];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isDark = theme === "obsidian";
  const isStory = format === "story";
  const gold = "#C6A15B";
  const champagne = "#E4C98B";
  const fontFamily =
    '"Noto Sans", "Noto Sans SC", "PingFang SC", "Microsoft YaHei", "Tajawal", "Cairo", Arial, sans-serif';

  // Background gradient
  if (isDark) {
    const bg = ctx.createRadialGradient(
      width * 0.5,
      height * 0.34,
      width * 0.08,
      width * 0.5,
      height * 0.5,
      height * 0.72,
    );
    bg.addColorStop(0, "#2B2216");
    bg.addColorStop(0.5, "#15120D");
    bg.addColorStop(1, "#0B0907");
    ctx.fillStyle = bg;
  } else {
    const bg = ctx.createLinearGradient(0, 0, width, height);
    bg.addColorStop(0, "#FCF9F3");
    bg.addColorStop(0.55, "#F3ECE0");
    bg.addColorStop(1, "#E7DBCA");
    ctx.fillStyle = bg;
  }
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative double border
  const pad = isStory ? 44 : 34;
  ctx.save();
  drawRoundedRect(ctx, pad, pad, width - pad * 2, height - pad * 2, 32);
  ctx.strokeStyle = isDark ? "rgba(217, 180, 106, 0.52)" : "rgba(198, 161, 91, 0.65)";
  ctx.lineWidth = 3;
  ctx.stroke();
  drawRoundedRect(ctx, pad + 10, pad + 10, width - (pad + 10) * 2, height - (pad + 10) * 2, 26);
  ctx.strokeStyle = isDark ? "rgba(217, 180, 106, 0.18)" : "rgba(198, 161, 91, 0.28)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  // Top Header — Shop Logo + Name (top-right corner) alongside Hadjer Global Mall brand mark
  const logoRadius = isStory ? 52 : 38;
  const logoCx = isStory ? width - 166 : width - 148;
  const logoCy = isStory ? 142 : 104;
  drawShopLogoBadge(ctx, {
    cx: logoCx,
    cy: logoCy,
    radius: logoRadius,
    shopName,
    logoImg,
    isDark,
    fontFamily,
    maxNameWidth: isStory ? 260 : 210,
    nameFontSize: isStory ? 23 : 18,
  });

  // Mall brand mark aligned cleanly beside the shop logo
  const brandAreaLeft = pad + 42;
  const brandAreaRight = logoCx - (isStory ? 145 : 120);
  const brandCx = (brandAreaLeft + brandAreaRight) / 2;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = canvasDir;
  ctx.fillStyle = isDark ? champagne : "#8E6D2F";
  ctx.font = `800 ${isStory ? 34 : 26}px ${fontFamily}`;
  ctx.fillText(copy.canvasBrandHeadline, brandCx, isStory ? 136 : 98);
  ctx.fillStyle = isDark ? "rgba(228, 201, 139, 0.72)" : "#7B6849";
  ctx.font = `500 ${isStory ? 22 : 17}px ${fontFamily}`;
  ctx.fillText(copy.canvasBrandSub, brandCx, isStory ? 182 : 134);
  ctx.restore();

  // Subtle gold divider separating header from product showcase
  const dividerY = isStory ? 256 : 192;
  ctx.save();
  const lineGrad = ctx.createLinearGradient(pad + 36, 0, width - pad - 36, 0);
  lineGrad.addColorStop(0, "rgba(198, 161, 91, 0)");
  lineGrad.addColorStop(0.5, gold);
  lineGrad.addColorStop(1, "rgba(198, 161, 91, 0)");
  ctx.fillStyle = lineGrad;
  ctx.fillRect(pad + 36, dividerY, width - (pad + 36) * 2, 2.5);
  ctx.restore();

  // Product image frame
  const frameX = isStory ? 104 : 195;
  const frameY = isStory ? 290 : 214;
  const frameW = width - frameX * 2;
  const frameH = isStory ? 995 : 510;

  // Soft shadow behind product frame
  ctx.save();
  ctx.shadowColor = isDark ? "rgba(0,0,0,0.65)" : "rgba(44,32,16,0.22)";
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 18;
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 30);
  ctx.fillStyle = isDark ? "#1f1911" : "#ffffff";
  ctx.fill();
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 30);
  ctx.clip();
  if (img) {
    const iw = img.naturalWidth || img.width || 1;
    const ih = img.naturalHeight || img.height || 1;
    const scale = Math.max(frameW / iw, frameH / ih);
    const drawW = iw * scale;
    const drawH = ih * scale;
    const drawX = frameX + (frameW - drawW) / 2;
    const drawY = frameY + (frameH - drawH) * 0.25;
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  } else {
    ctx.fillStyle = isDark ? "#231d14" : "#ece5d9";
    ctx.fillRect(frameX, frameY, frameW, frameH);
    ctx.fillStyle = isDark ? champagne : "#8E6D2F";
    ctx.font = `700 32px ${fontFamily}`;
    ctx.textAlign = "center";
    ctx.fillText(copy.canvasNoPhoto, width / 2, frameY + frameH / 2);
  }
  ctx.restore();

  // Gold border on product frame
  ctx.save();
  drawRoundedRect(ctx, frameX, frameY, frameW, frameH, 30);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // Model code badge positioned on top-left corner of product photo (balancing top-right shop logo)
  const badgeW = isStory ? 210 : 172;
  const badgeH = isStory ? 62 : 50;
  const badgeX = frameX + 22;
  const badgeY = frameY + 22;
  ctx.save();
  drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 999);
  ctx.fillStyle = "rgba(20, 17, 13, 0.88)";
  ctx.fill();
  ctx.strokeStyle = gold;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = "ltr";
  ctx.fillStyle = champagne;
  ctx.font = `700 ${isStory ? 28 : 23}px ${fontFamily}`;
  ctx.fillText(product.code, badgeX + badgeW / 2, badgeY + badgeH / 2 + 1);
  ctx.restore();

  // Optional AI promo badge stamped cleanly on top-right corner of product photo
  const cleanPromo = promoBadge?.trim();
  if (cleanPromo) {
    ctx.save();
    ctx.font = `800 ${isStory ? 26 : 21}px ${fontFamily}`;
    ctx.direction = /[\u0600-\u06FF]/.test(cleanPromo) ? "rtl" : "ltr";
    const measured = Math.min(
      frameW * 0.56,
      ctx.measureText(cleanPromo).width + (isStory ? 56 : 44),
    );
    const promoW = Math.max(isStory ? 170 : 140, measured);
    const promoH = isStory ? 60 : 48;
    const promoX = frameX + frameW - promoW - 22;
    const promoY = frameY + 22;
    drawRoundedRect(ctx, promoX, promoY, promoW, promoH, 999);
    const promoGrad = ctx.createLinearGradient(promoX, promoY, promoX + promoW, promoY + promoH);
    promoGrad.addColorStop(0, "#E4C98B");
    promoGrad.addColorStop(0.55, "#C6A15B");
    promoGrad.addColorStop(1, "#A8823B");
    ctx.fillStyle = promoGrad;
    ctx.fill();
    ctx.strokeStyle = "#14110D";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#14110D";
    ctx.fillText(
      truncateToWidth(ctx, cleanPromo, promoW - 26),
      promoX + promoW / 2,
      promoY + promoH / 2 + 1,
    );
    ctx.restore();
  }

  // Product name
  const localizedProductName = localizeProductName(product, locale);
  const nameStartY = frameY + frameH + (isStory ? 88 : 50);
  ctx.save();
  ctx.textAlign = "center";
  ctx.direction = canvasDir;
  ctx.fillStyle = isDark ? "#F9F4EA" : "#18140F";
  ctx.font = `800 ${isStory ? 54 : 36}px ${fontFamily}`;
  const nameLines = wrapTextLines(ctx, localizedProductName, width - 150, 2);
  const nameLineGap = isStory ? 68 : 44;
  nameLines.forEach((line, index) => {
    ctx.fillText(line, width / 2, nameStartY + index * nameLineGap);
  });
  ctx.restore();

  // Price pill
  const priceY = nameStartY + (nameLines.length - 1) * nameLineGap + (isStory ? 72 : 30);
  const priceText = formatMarketPrice(product.unit_price, "DZD", locale);
  const pillW = isStory ? 520 : 390;
  const pillH = isStory ? 114 : 78;
  const pillX = (width - pillW) / 2;
  ctx.save();
  const pillGrad = ctx.createLinearGradient(pillX, priceY, pillX + pillW, priceY + pillH);
  if (isDark) {
    pillGrad.addColorStop(0, "#D9B872");
    pillGrad.addColorStop(0.5, "#C6A15B");
    pillGrad.addColorStop(1, "#A8823B");
  } else {
    pillGrad.addColorStop(0, "#241E16");
    pillGrad.addColorStop(1, "#120F0B");
  }
  drawRoundedRect(ctx, pillX, priceY, pillW, pillH, 999);
  ctx.fillStyle = pillGrad;
  ctx.fill();
  ctx.strokeStyle = isDark ? "#F4E2B6" : gold;
  ctx.lineWidth = 2.5;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.direction = canvasDir;
  ctx.fillStyle = isDark ? "#14110D" : champagne;
  ctx.font = `900 ${isStory ? 52 : 38}px ${fontFamily}`;
  ctx.fillText(priceText, width / 2, priceY + pillH / 2 + 2);
  ctx.restore();

  // Optional sale mode subline
  const subY = priceY + pillH + (isStory ? 54 : 34);
  const saleHint =
    product.sale_mode === "wholesale" && product.pieces_per_series > 1
      ? copy.canvasWholesaleHint(product.pieces_per_series)
      : product.sale_mode === "both"
        ? copy.canvasBothHint
        : copy.canvasRetailHint;
  ctx.save();
  ctx.textAlign = "center";
  ctx.direction = canvasDir;
  ctx.fillStyle = isDark ? "rgba(228, 201, 139, 0.85)" : "#6D562C";
  ctx.font = `600 ${isStory ? 28 : 21}px ${fontFamily}`;
  ctx.fillText(saleHint, width / 2, subY);
  ctx.restore();

  // Footer line with shop identity
  const footerY = height - (isStory ? 116 : 66);
  ctx.save();
  const footLineGrad = ctx.createLinearGradient(width * 0.16, 0, width * 0.84, 0);
  footLineGrad.addColorStop(0, "rgba(198, 161, 91, 0)");
  footLineGrad.addColorStop(0.5, isDark ? "rgba(217, 180, 106, 0.65)" : "rgba(198, 161, 91, 0.7)");
  footLineGrad.addColorStop(1, "rgba(198, 161, 91, 0)");
  ctx.fillStyle = footLineGrad;
  ctx.fillRect(width * 0.16, footerY - (isStory ? 44 : 26), width * 0.68, 2);

  ctx.textAlign = "center";
  ctx.direction = canvasDir;
  ctx.fillStyle = isDark ? "rgba(245, 238, 220, 0.88)" : "#5C4B2F";
  ctx.font = `600 ${isStory ? 26 : 19}px ${fontFamily}`;
  ctx.fillText(copy.canvasFooter(shopName), width / 2, footerY + 2);
  ctx.restore();
}

export function PostGeneratorDialog({
  open,
  onOpenChange,
  product,
  shopName,
  shopId,
  token,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
  shopName?: string | undefined;
  shopId?: string | null | undefined;
  token?: string | undefined;
}) {
  const { locale, dir, t } = useLanguage();
  const copy = POST_COPY[locale] ?? POST_COPY.ar;
  const generateCampaignFn = useServerFn(generateMarketingCampaignWithGemini);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const [format, setFormat] = useState<PosterFormat>("square");
  const [theme, setTheme] = useState<PosterTheme>("obsidian");
  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [loadingImage, setLoadingImage] = useState(false);
  const [shopLogoUrl, setShopLogoUrl] = useState<string | null>(null);
  const [loadedLogoImg, setLoadedLogoImg] = useState<HTMLImageElement | null>(null);
  const [updatingLogo, setUpdatingLogo] = useState(false);
  const [exportError, setExportError] = useState("");
  const [captionCopied, setCaptionCopied] = useState(false);
  const [showShareFallback, setShowShareFallback] = useState(false);
  const [busyAction, setBusyAction] = useState<"download" | "share" | null>(null);
  const [aiPlatform, setAiPlatform] = useState<MarketingPlatform>("instagram");
  const [aiTone, setAiTone] = useState<MarketingTone>(() =>
    locale === "fr"
      ? "french"
      : locale === "tr"
        ? "turkish"
        : locale === "zh"
          ? "chinese"
          : "arabic",
  );
  const [aiOfferHint, setAiOfferHint] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<MarketingCampaignResult | null>(null);
  const [customCaption, setCustomCaption] = useState<string | null>(null);
  const [stampPromoBadge, setStampPromoBadge] = useState(true);

  const resolvedShopName = useMemo(() => {
    if (shopName && shopName.trim()) return shopName.trim();
    if (product) {
      const fromMall = getProductShop(product.code)?.name;
      if (fromMall) return fromMall;
    }
    return t("mallName");
  }, [shopName, product, t]);

  const logoStorageKey = useMemo(
    () => normalizeShopLogoKey(shopId, resolvedShopName),
    [shopId, resolvedShopName],
  );

  // Sync shop logo from localStorage & cross-component updates
  useEffect(() => {
    setShopLogoUrl(readStoredShopLogo(logoStorageKey));
    return subscribeShopLogo(logoStorageKey, setShopLogoUrl);
  }, [logoStorageKey, open]);

  // Decode logo data URL for Canvas drawing
  useEffect(() => {
    if (!shopLogoUrl) {
      setLoadedLogoImg(null);
      return;
    }
    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (!cancelled) setLoadedLogoImg(img);
    };
    img.onerror = () => {
      if (!cancelled) setLoadedLogoImg(null);
    };
    img.src = shopLogoUrl;
    return () => {
      cancelled = true;
    };
  }, [shopLogoUrl]);

  const productUrl = useMemo(() => {
    if (!product) return "";
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    return `${origin}/p/${encodeURIComponent(product.code)}`;
  }, [product]);

  const defaultCaption = useMemo(() => {
    if (!product) return "";
    return buildAdCaption(product, resolvedShopName, productUrl, locale);
  }, [product, resolvedShopName, productUrl, locale]);

  const caption = customCaption ?? defaultCaption;

  useEffect(() => {
    if (!open || !product) return;
    setExportError("");
    setCaptionCopied(false);
    setShowShareFallback(false);
    setAiResult(null);
    setCustomCaption(null);
    setAiOfferHint("");
    setStampPromoBadge(true);
    const src = product.images[0] ?? "";
    if (!src) {
      setLoadedImage(null);
      setLoadingImage(false);
      return;
    }
    let cancelled = false;
    setLoadingImage(true);
    const img = new Image();
    const isLocal = src.startsWith("blob:") || src.startsWith("data:") || src.startsWith("/");
    if (!isLocal) img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      setLoadedImage(img);
      setLoadingImage(false);
    };
    img.onerror = () => {
      if (cancelled) return;
      setLoadedImage(null);
      setLoadingImage(false);
      setExportError(copy.imageLoadError);
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [open, product, copy.imageLoadError]);

  const activePromoBadge =
    stampPromoBadge && aiResult?.promoBadge ? aiResult.promoBadge : undefined;

  const renderPoster = useCallback(() => {
    if (!product || !canvasRef.current) return;
    drawPosterCanvas(canvasRef.current, {
      product,
      shopName: resolvedShopName,
      format,
      theme,
      img: loadedImage,
      logoImg: loadedLogoImg,
      promoBadge: activePromoBadge,
      locale,
    });
  }, [
    product,
    resolvedShopName,
    format,
    theme,
    loadedImage,
    loadedLogoImg,
    activePromoBadge,
    locale,
  ]);

  useEffect(() => {
    if (open && product) renderPoster();
  }, [open, product, renderPoster]);

  const handleLogoFileSelected = async (file: File | undefined) => {
    if (!file) return;
    setUpdatingLogo(true);
    try {
      const dataUrl = await processLogoFileToDataUrl(file, 256);
      saveStoredShopLogo(logoStorageKey, dataUrl);
      setShopLogoUrl(dataUrl);
      toast.success(copy.logoUpdatedToast);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.logoUpdateError);
    } finally {
      setUpdatingLogo(false);
    }
  };

  const handleRemoveLogo = () => {
    saveStoredShopLogo(logoStorageKey, null);
    setShopLogoUrl(null);
    toast.info(copy.logoRemovedToast);
  };

  const exportPosterBlob = async (): Promise<Blob | null> => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    try {
      return await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png", 1));
    } catch {
      return null;
    }
  };

  const handleCopyCaption = async () => {
    if (!caption) return;
    try {
      await navigator.clipboard?.writeText(caption);
      setCaptionCopied(true);
      toast.success(copy.captionCopiedToast);
      window.setTimeout(() => setCaptionCopied(false), 2200);
    } catch {
      toast.info(copy.captionManualHint);
    }
  };

  const handleGenerateAiCampaign = async () => {
    if (!product || aiLoading) return;
    if (!token) {
      toast.error(copy.aiLoginRequired);
      return;
    }
    setAiLoading(true);
    try {
      const result = await generateCampaignFn({
        data: {
          token,
          platform: aiPlatform,
          tone: aiTone,
          locale,
          shopName: resolvedShopName,
          productCode: product.code,
          productName: product.name,
          unitPrice: product.unit_price,
          saleMode: product.sale_mode,
          piecesPerSeries: product.pieces_per_series,
          fabric: product.fabric,
          ...(aiOfferHint.trim() ? { offerHint: aiOfferHint.trim() } : {}),
          productUrl,
        },
      });
      setAiResult(result);
      if (result.caption) {
        const hashLine = result.hashtags.length > 0 ? `\n\n${result.hashtags.join(" ")}` : "";
        setCustomCaption(`${result.caption}${hashLine}`);
      }
      setStampPromoBadge(Boolean(result.promoBadge));
      toast.success(copy.aiGeneratedToast);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.aiErrorToast);
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyText = async (text: string, successMessage: string) => {
    try {
      await navigator.clipboard?.writeText(text);
      toast.success(successMessage);
    } catch {
      toast.info(copy.copyManualHint);
    }
  };

  const handleDownload = async () => {
    if (!product) return;
    setBusyAction("download");
    setExportError("");
    try {
      const blob = await exportPosterBlob();
      if (!blob) {
        setExportError(copy.exportErrorToast);
        return;
      }
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `hadjer-mall-${product.code}-${format}.png`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast.success(copy.downloadedToast);
    } finally {
      setBusyAction(null);
    }
  };

  const handleShare = async () => {
    if (!product) return;
    setBusyAction("share");
    setExportError("");
    try {
      const blob = await exportPosterBlob();
      const file =
        blob && typeof File !== "undefined"
          ? new File([blob], `hadjer-mall-${product.code}-${format}.png`, { type: "image/png" })
          : null;

      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        const shareData: ShareData = {
          title: `${localizeProductName(product, locale)} — ${t("mallName")}`,
          text: caption,
        };
        if (file && (!navigator.canShare || navigator.canShare({ files: [file] }))) {
          shareData.files = [file];
        }
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err instanceof Error && err.name === "AbortError") return;
        }
      }

      try {
        await navigator.clipboard?.writeText(caption);
        setCaptionCopied(true);
        toast.success(copy.shareCopiedFallback);
      } catch {
        // Ignore clipboard denial on restricted iframes
      }
      setShowShareFallback(true);
    } finally {
      setBusyAction(null);
    }
  };

  if (!product) return null;

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(caption)}`;
  const facebookHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}&quote=${encodeURIComponent(caption)}`;
  const shopInitial = getShopInitial(resolvedShopName);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={dir}
        className="max-h-[92dvh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden border-gold/45 bg-background p-4 sm:max-w-3xl sm:p-6"
      >
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 text-lg font-bold text-ink">
            <Megaphone className="size-5 text-gold" />
            {copy.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {copy.desc}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 grid gap-5 md:grid-cols-[1fr_1fr]">
          {/* Poster Live Preview */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {(["square", "story"] as PosterFormat[]).map((key) => {
                const active = format === key;
                return (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFormat(key)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-[11px] font-bold transition",
                      active
                        ? "border-gold bg-ink text-champagne"
                        : "border-border bg-card text-muted-foreground hover:border-gold/55",
                    )}
                  >
                    {key === "square" ? copy.formatSquare : copy.formatStory}
                  </button>
                );
              })}
            </div>

            <div className="relative mx-auto flex max-w-sm items-center justify-center overflow-hidden rounded-2xl border border-gold/40 bg-ink/5 p-2">
              <canvas
                ref={canvasRef}
                className={cn(
                  "h-auto w-full rounded-xl shadow-md",
                  format === "story" ? "max-h-[380px] w-auto" : "aspect-square",
                )}
              />
              {loadingImage && (
                <div className="absolute inset-0 grid place-items-center bg-background/55 backdrop-blur-xs">
                  <LoaderCircle className="size-7 animate-spin text-gold" />
                </div>
              )}
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                aria-pressed={theme === "obsidian"}
                onClick={() => setTheme("obsidian")}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition",
                  theme === "obsidian"
                    ? "border-gold bg-ink text-champagne"
                    : "border-border text-muted-foreground",
                )}
              >
                <span className="size-3 rounded-full border border-gold bg-[#15120d]" />
                {copy.themeObsidian}
              </button>
              <button
                type="button"
                aria-pressed={theme === "cream"}
                onClick={() => setTheme("cream")}
                className={cn(
                  "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition",
                  theme === "cream"
                    ? "border-gold bg-champagne/40 text-ink"
                    : "border-border text-muted-foreground",
                )}
              >
                <span className="size-3 rounded-full border border-gold bg-[#f3ece0]" />
                {copy.themeCream}
              </button>
            </div>
          </div>

          {/* Shop Logo + Caption + Download/Share Controls */}
          <div className="flex flex-col gap-3.5">
            {/* Inline Shop Logo Upload / Change Control */}
            <div className="flex items-center gap-3 rounded-2xl border border-gold/40 bg-card p-3">
              <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-gold bg-ink text-lg font-extrabold text-champagne shadow-sm">
                {shopLogoUrl ? (
                  <img
                    src={shopLogoUrl}
                    alt={resolvedShopName}
                    className="size-full object-cover"
                  />
                ) : (
                  <span>{shopInitial}</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold text-ink">{resolvedShopName}</p>
                <p className="text-[10px] text-muted-foreground">
                  {shopLogoUrl ? copy.logoEnabled : copy.logoInitialHint}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={updatingLogo}
                  onClick={() => logoInputRef.current?.click()}
                  className="h-8 rounded-full border-gold/55 px-3 text-[11px] font-bold hover:bg-champagne/30"
                >
                  {updatingLogo ? (
                    <LoaderCircle className="size-3.5 animate-spin text-gold" />
                  ) : (
                    <ImagePlus className="size-3.5 text-gold" />
                  )}
                  {shopLogoUrl ? copy.changeLogoBtn : copy.uploadLogoBtn}
                </Button>
                {shopLogoUrl && (
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label={copy.removeLogoAria}
                    onClick={handleRemoveLogo}
                    className="size-8 rounded-full text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                )}
                <input
                  ref={logoInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/svg+xml"
                  className="sr-only"
                  onChange={(e) => {
                    void handleLogoFileSelected(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
              </div>
            </div>

            {/* Gemini AI Campaign Studio */}
            <div className="space-y-2.5 rounded-2xl border border-gold/45 bg-gradient-to-l from-champagne/25 via-champagne/10 to-card p-3.5">
              <div className="flex items-center justify-between gap-2">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
                  <Sparkles className="size-4 text-gold" />
                  <span>{copy.aiStudioTitle}</span>
                </p>
                {aiResult?.promoBadge && (
                  <button
                    type="button"
                    aria-pressed={stampPromoBadge}
                    onClick={() => setStampPromoBadge((prev) => !prev)}
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[10px] font-bold transition",
                      stampPromoBadge
                        ? "border-gold bg-ink text-champagne"
                        : "border-gold/40 bg-background text-muted-foreground",
                    )}
                  >
                    {stampPromoBadge ? copy.badgeActiveBtn : copy.badgeShowBtn}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {PLATFORM_IDS.map((platformId) => (
                  <button
                    key={platformId}
                    type="button"
                    onClick={() => setAiPlatform(platformId)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[10px] font-bold transition",
                      aiPlatform === platformId
                        ? "border-gold bg-ink text-champagne"
                        : "border-gold/35 bg-background text-muted-foreground hover:border-gold",
                    )}
                  >
                    {copy.platforms[platformId]}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {TONE_IDS.map((toneId) => (
                  <button
                    key={toneId}
                    type="button"
                    onClick={() => setAiTone(toneId)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[10px] font-bold transition",
                      aiTone === toneId
                        ? "border-gold bg-gold text-ink"
                        : "border-gold/35 bg-background text-muted-foreground hover:border-gold",
                    )}
                  >
                    {copy.tones[toneId]}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiOfferHint}
                  onChange={(e) => setAiOfferHint(e.target.value)}
                  maxLength={180}
                  placeholder={copy.offerHintPlaceholder}
                  className="h-9 min-w-0 flex-1 rounded-full border border-gold/40 bg-background px-3 text-[11px] text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none"
                />
                <Button
                  type="button"
                  size="sm"
                  disabled={aiLoading || !token}
                  data-testid="post-ai-generate-btn"
                  onClick={() => void handleGenerateAiCampaign()}
                  className="h-9 shrink-0 gap-1.5 rounded-full border border-gold bg-ink px-3.5 text-[11px] font-extrabold text-champagne hover:bg-ink/90 disabled:opacity-50"
                >
                  {aiLoading ? (
                    <LoaderCircle className="size-3.5 animate-spin text-gold" />
                  ) : (
                    <Sparkles className="size-3.5 text-gold" />
                  )}
                  <span>{copy.generateCampaignBtn}</span>
                </Button>
              </div>

              {aiResult && (
                <div
                  data-testid="post-ai-result-box"
                  className="space-y-2 rounded-xl border border-gold/35 bg-background/90 p-2.5 text-[11px]"
                >
                  {aiResult.hook && (
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-bold text-ink">
                        <span className="text-gold">{copy.hookPrefix}</span>
                        {aiResult.hook}
                      </p>
                      <button
                        type="button"
                        onClick={() => void handleCopyText(aiResult.hook, copy.hookCopiedToast)}
                        className="shrink-0 text-[10px] font-bold text-gold hover:underline"
                      >
                        {copy.copyShortBtn}
                      </button>
                    </div>
                  )}
                  {aiResult.campaignIdeas.length > 0 && (
                    <div className="space-y-1 border-t border-gold/20 pt-2">
                      <p className="text-[10px] font-extrabold text-gold">
                        {copy.campaignIdeasTitle}
                      </p>
                      <ul className="space-y-1 text-[10px] leading-4 text-foreground">
                        {aiResult.campaignIdeas.map((idea) => (
                          <li key={idea} className="flex items-start gap-1.5">
                            <span className="text-gold">✦</span>
                            <span>{idea}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {aiResult.hashtags.length > 0 && (
                    <div className="flex flex-wrap gap-1 border-t border-gold/20 pt-2">
                      {aiResult.hashtags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => void handleCopyText(tag, copy.tagCopiedToast(tag))}
                          className="rounded-full border border-gold/35 bg-champagne/20 px-2 py-0.5 text-[10px] font-semibold text-ink hover:bg-gold/25"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-2 rounded-2xl border border-gold/30 bg-card p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-ink">{copy.captionTitle}</span>
                <div className="flex items-center gap-1.5">
                  {customCaption !== null && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setCustomCaption(null)}
                      className="h-8 rounded-full px-2.5 text-[10px] text-muted-foreground hover:text-ink"
                    >
                      <RotateCcw className="size-3" /> {copy.resetCaptionBtn}
                    </Button>
                  )}
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => void handleCopyCaption()}
                    className="h-8 rounded-full border-gold/45 px-3 text-[11px] hover:bg-champagne/30"
                  >
                    {captionCopied ? (
                      <>
                        <Check className="size-3.5 text-success" /> {copy.copiedBtn}
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5 text-gold" /> {copy.copyTextBtn}
                      </>
                    )}
                  </Button>
                </div>
              </div>
              <textarea
                value={caption}
                onChange={(e) => setCustomCaption(e.target.value)}
                rows={7}
                className="w-full resize-none rounded-xl border border-border bg-background p-3 text-xs leading-6 text-foreground focus:border-gold focus:outline-none"
              />
            </div>

            {exportError && (
              <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200">
                {exportError}
              </p>
            )}

            <div className="grid gap-2.5">
              <Button
                type="button"
                size="lg"
                disabled={busyAction !== null || loadingImage}
                onClick={() => void handleDownload()}
                className="h-12 w-full rounded-full border border-gold/60 bg-ink text-xs font-bold text-champagne hover:bg-ink/90"
              >
                {busyAction === "download" ? (
                  <LoaderCircle className="size-4 animate-spin text-gold" />
                ) : (
                  <Download className="size-4 text-gold" />
                )}
                {copy.downloadPosterBtn}
              </Button>
              <Button
                type="button"
                size="lg"
                disabled={busyAction !== null || loadingImage}
                onClick={() => void handleShare()}
                className="h-12 w-full rounded-full border border-gold bg-gold text-xs font-bold text-ink hover:bg-gold/90"
              >
                {busyAction === "share" ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  <Share2 className="size-4" />
                )}
                {copy.sharePosterBtn}
              </Button>
            </div>

            {showShareFallback && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gold/35 bg-champagne/20 p-3">
                <span className="w-full text-[11px] font-semibold text-ink">
                  {copy.shareFallbackHint}
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[#1f8a4c] px-4 text-xs font-bold text-white hover:opacity-90"
                >
                  {copy.whatsappBtn}
                </a>
                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[#1877F2] px-4 text-xs font-bold text-white hover:opacity-90"
                >
                  {copy.facebookBtn}
                </a>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
