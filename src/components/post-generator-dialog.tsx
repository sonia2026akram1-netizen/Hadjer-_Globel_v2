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
import { formatPrice, type Product } from "@/lib/catalog";
import { getProductShop } from "@/lib/mall";
import {
  getShopInitial,
  normalizeShopLogoKey,
  processLogoFileToDataUrl,
  readStoredShopLogo,
  saveStoredShopLogo,
  subscribeShopLogo,
} from "@/lib/shop-logo";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";

type PosterFormat = "square" | "story";
type PosterTheme = "obsidian" | "cream";

const FORMAT_DIMENSIONS: Record<PosterFormat, { width: number; height: number; label: string }> = {
  square: { width: 1080, height: 1080, label: "إنستغرام / فيسبوك (1:1)" },
  story: { width: 1080, height: 1920, label: "ستوري واتساب / إنستغرام (9:16)" },
};

const PLATFORM_OPTIONS: Array<{ id: MarketingPlatform; label: string }> = [
  { id: "instagram", label: "إنستغرام" },
  { id: "facebook", label: "فيسبوك" },
  { id: "tiktok", label: "تيك توك / ريلز" },
  { id: "whatsapp", label: "واتساب" },
];

const TONE_OPTIONS: Array<{ id: MarketingTone; label: string }> = [
  { id: "arabic", label: "فصحى راقية" },
  { id: "darija", label: "دارجة جزائرية" },
  { id: "french", label: "فرنسي" },
];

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

export function buildAdCaption(product: Product, shopName: string, productUrl: string): string {
  const priceText = formatPrice(product.unit_price);
  const modeHint =
    product.sale_mode === "wholesale" && product.pieces_per_series > 1
      ? `سيري كامل (${product.pieces_per_series} قطع)`
      : product.sale_mode === "both"
        ? "متوفر بالتجزئة والجملة"
        : "متوفر الآن";
  return [
    `✨ جديد ${shopName} في هاجر مول العالمي ✨`,
    `${product.name}`,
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
  ctx.direction = "rtl";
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
  },
) {
  const { product, shopName, format, theme, img, logoImg, promoBadge } = params;
  const { width, height } = FORMAT_DIMENSIONS[format];
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const isDark = theme === "obsidian";
  const isStory = format === "story";
  const gold = "#C6A15B";
  const champagne = "#E4C98B";
  const fontFamily = '"Tajawal", "Cairo", "Segoe UI", Arial, sans-serif';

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
  ctx.direction = "rtl";
  ctx.fillStyle = isDark ? champagne : "#8E6D2F";
  ctx.font = `800 ${isStory ? 34 : 26}px ${fontFamily}`;
  ctx.fillText("✦  هاجر مول العالمي  ✦", brandCx, isStory ? 136 : 98);
  ctx.fillStyle = isDark ? "rgba(228, 201, 139, 0.72)" : "#7B6849";
  ctx.font = `500 ${isStory ? 22 : 17}px ${fontFamily}`;
  ctx.fillText("وجهتك للتسوق الراقي والماركات المختارة", brandCx, isStory ? 182 : 134);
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
    ctx.fillText("صورة الموديل", width / 2, frameY + frameH / 2);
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
    ctx.direction = "rtl";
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
  const nameStartY = frameY + frameH + (isStory ? 88 : 50);
  ctx.save();
  ctx.textAlign = "center";
  ctx.direction = "rtl";
  ctx.fillStyle = isDark ? "#F9F4EA" : "#18140F";
  ctx.font = `800 ${isStory ? 54 : 36}px ${fontFamily}`;
  const nameLines = wrapTextLines(ctx, product.name, width - 150, 2);
  const nameLineGap = isStory ? 68 : 44;
  nameLines.forEach((line, index) => {
    ctx.fillText(line, width / 2, nameStartY + index * nameLineGap);
  });
  ctx.restore();

  // Price pill
  const priceY = nameStartY + (nameLines.length - 1) * nameLineGap + (isStory ? 72 : 30);
  const priceText = formatPrice(product.unit_price);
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
  ctx.direction = "rtl";
  ctx.fillStyle = isDark ? "#14110D" : champagne;
  ctx.font = `900 ${isStory ? 52 : 38}px ${fontFamily}`;
  ctx.fillText(priceText, width / 2, priceY + pillH / 2 + 2);
  ctx.restore();

  // Optional sale mode subline
  const subY = priceY + pillH + (isStory ? 54 : 34);
  const saleHint =
    product.sale_mode === "wholesale" && product.pieces_per_series > 1
      ? `سعر الجملة • السيري يحتوي ${product.pieces_per_series} قطع`
      : product.sale_mode === "both"
        ? "متوفر بالتجزئة والجملة • اطلب الآن"
        : "جودة عالية • اطلب الآن والتوصيل متوفر";
  ctx.save();
  ctx.textAlign = "center";
  ctx.direction = "rtl";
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
  ctx.direction = "rtl";
  ctx.fillStyle = isDark ? "rgba(245, 238, 220, 0.88)" : "#5C4B2F";
  ctx.font = `600 ${isStory ? 26 : 19}px ${fontFamily}`;
  ctx.fillText(`متوفر لدى ${shopName} • هاجر مول العالمي`, width / 2, footerY + 2);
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
  const [aiTone, setAiTone] = useState<MarketingTone>("arabic");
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
    return "هاجر مول العالمي";
  }, [shopName, product]);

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
    return buildAdCaption(product, resolvedShopName, productUrl);
  }, [product, resolvedShopName, productUrl]);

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
      setExportError(
        "تعذر تحميل صورة المنتج الخارجية داخل التصميم. يمكنك تحميل التصميم أو تحديث الصورة من الاستوديو.",
      );
    };
    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [open, product]);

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
    });
  }, [product, resolvedShopName, format, theme, loadedImage, loadedLogoImg, activePromoBadge]);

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
      toast.success("تم تحديث شعار المحل وإظهاره على المنشور");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "تعذر تحديث شعار المحل");
    } finally {
      setUpdatingLogo(false);
    }
  };

  const handleRemoveLogo = () => {
    saveStoredShopLogo(logoStorageKey, null);
    setShopLogoUrl(null);
    toast.info("تمت العودة إلى الحرف الأول داخل دائرة ذهبية");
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
      toast.success("تم نسخ النص الإعلاني بنجاح");
      window.setTimeout(() => setCaptionCopied(false), 2200);
    } catch {
      toast.info("يرجى نسخ النص يدوياً من المربع");
    }
  };

  const handleGenerateAiCampaign = async () => {
    if (!product || aiLoading) return;
    if (!token) {
      toast.error("يرجى تسجيل الدخول إلى لوحة التاجر لاستخدام منشئ الحملات الذكي.");
      return;
    }
    setAiLoading(true);
    try {
      const result = await generateCampaignFn({
        data: {
          token,
          platform: aiPlatform,
          tone: aiTone,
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
      toast.success("تم تجهيز الحملة الإعلانية الذكية بنجاح");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "تعذر توليد الحملة الإعلانية حالياً");
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyText = async (text: string, successMessage: string) => {
    try {
      await navigator.clipboard?.writeText(text);
      toast.success(successMessage);
    } catch {
      toast.info("يرجى النسخ يدوياً");
    }
  };

  const handleDownload = async () => {
    if (!product) return;
    setBusyAction("download");
    setExportError("");
    try {
      const blob = await exportPosterBlob();
      if (!blob) {
        setExportError("تعذر تصدير الصورة بسبب حماية الرابط الخارجي.");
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
      toast.success("تم تحميل المنشور الإعلاني");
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
          title: `${product.name} — هاجر مول العالمي`,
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
        toast.success("تم نسخ النص الإعلاني — اختر المنصة للمشاركة");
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
        dir="rtl"
        className="max-h-[92dvh] max-w-3xl overflow-y-auto border-gold/45 bg-background p-4 sm:p-6"
      >
        <DialogHeader className="text-right">
          <DialogTitle className="flex items-center gap-2 text-lg font-bold text-ink">
            <Megaphone className="size-5 text-gold" />
            صانع المنشورات الإعلانية الجاهزة
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            بطاقة إعلانية جاهزة للنشر على إنستغرام وفيسبوك وستوري واتساب بشعار محلك وهوية «هاجر مول
            العالمي».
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
                    {FORMAT_DIMENSIONS[key].label}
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
                أسود وذهبي ملكي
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
                كريمي رخامي فاخر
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
                  {shopLogoUrl
                    ? "شعار المحل مفعّل داخل المنشور"
                    : "يظهر الحرف الأول حالياً — يمكنك رفع شعارك"}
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
                  {shopLogoUrl ? "تغيير الشعار" : "رفع شعار المحل"}
                </Button>
                {shopLogoUrl && (
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    aria-label="حذف شعار المحل"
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
                  <span>استوديو الحملات الذكي بـ Gemini</span>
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
                    {stampPromoBadge ? "✓ شارة العرض مفعّلة" : "إظهار الشارة على التصميم"}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {PLATFORM_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAiPlatform(item.id)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[10px] font-bold transition",
                      aiPlatform === item.id
                        ? "border-gold bg-ink text-champagne"
                        : "border-gold/35 bg-background text-muted-foreground hover:border-gold",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {TONE_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAiTone(item.id)}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[10px] font-bold transition",
                      aiTone === item.id
                        ? "border-gold bg-gold text-ink"
                        : "border-gold/35 bg-background text-muted-foreground hover:border-gold",
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={aiOfferHint}
                  onChange={(e) => setAiOfferHint(e.target.value)}
                  maxLength={180}
                  placeholder="زاوية العرض (اختياري): توصيل مجاني، كمية محدودة..."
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
                  <span>توليد الحملة</span>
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
                        <span className="text-gold">جملة الجذب: </span>
                        {aiResult.hook}
                      </p>
                      <button
                        type="button"
                        onClick={() => void handleCopyText(aiResult.hook, "تم نسخ جملة الجذب")}
                        className="shrink-0 text-[10px] font-bold text-gold hover:underline"
                      >
                        نسخ
                      </button>
                    </div>
                  )}
                  {aiResult.campaignIdeas.length > 0 && (
                    <div className="space-y-1 border-t border-gold/20 pt-2">
                      <p className="text-[10px] font-extrabold text-gold">أفكار حملة لـ 3 أيام:</p>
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
                          onClick={() => void handleCopyText(tag, `تم نسخ ${tag}`)}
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
                <span className="text-xs font-bold text-ink">نص إعلاني جاهز للنسخ</span>
                <div className="flex items-center gap-1.5">
                  {customCaption !== null && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => setCustomCaption(null)}
                      className="h-8 rounded-full px-2.5 text-[10px] text-muted-foreground hover:text-ink"
                    >
                      <RotateCcw className="size-3" /> الافتراضي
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
                        <Check className="size-3.5 text-success" /> تم النسخ
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5 text-gold" /> نسخ النص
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
                📥 تحميل الصورة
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
                📤 مشاركة مباشرة على مواقع التواصل
              </Button>
            </div>

            {showShareFallback && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gold/35 bg-champagne/20 p-3">
                <span className="w-full text-[11px] font-semibold text-ink">
                  اختر المنصة للمشاركة المباشرة (تم نسخ النص تلقائياً):
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[#1f8a4c] px-4 text-xs font-bold text-white hover:opacity-90"
                >
                  واتساب
                </a>
                <a
                  href={facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[#1877F2] px-4 text-xs font-bold text-white hover:opacity-90"
                >
                  فيسبوك
                </a>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
