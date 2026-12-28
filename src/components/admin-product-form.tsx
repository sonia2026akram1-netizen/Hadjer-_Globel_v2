import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Camera,
  ImagePlus,
  LoaderCircle,
  Mic,
  Plus,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Square,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { useVoiceRecorder } from "@/hooks/use-voice-recorder";
import {
  analyzeProductImageWithGemini,
  analyzeProductVoiceWithGemini,
  auditProductQualityWithGemini,
  generateProductDescriptionWithGemini,
  type QualityAuditResult,
} from "@/lib/ai-listing.functions";
import {
  getAdminProductCostMap,
  upsertAdminProduct,
  uploadAdminProductImage,
} from "@/lib/admin.functions";
import {
  categoryOptions,
  clothingSubcategoryOptions,
  highlightOptions,
  saleModeLabels,
  statusLabels,
  type Product,
  type SaleMode,
} from "@/lib/catalog";
import { buildQrDataUrl, generateRandomModelCode } from "@/lib/barcode";
import { compressImageFile, formatBytesCompact } from "@/lib/image-compress";
import { getDefaultProductWeightKg } from "@/lib/shipping";
import {
  localizeCategory,
  localizeHighlightTag,
  localizeSaleMode,
  localizeStatus,
  type AppLocale,
} from "@/lib/translations";
import { cn } from "@/lib/utils";

const FORM_COPY: Record<
  AppLocale,
  {
    smartFillToast: string;
    readPhotoError: string;
    analyzePhotoError: string;
    voiceFillToast: string;
    voiceFillError: string;
    auditReadyToast: (score: number) => string;
    auditReviewToast: (score: number) => string;
    auditError: string;
    enterNameFirst: string;
    descGenToast: string;
    descGenError: string;
    smartTitle: string;
    smartDesc: string;
    analyzingPhoto: string;
    smartPhotoBtn: string;
    convertingVoice: string;
    stopVoicePrefix: string;
    secUnit: string;
    voiceBtn: string;
    barcodeLabelSuffix: string;
    autoGenerateBtn: string;
    barcodeHint: string;
    multilingualTitle: string;
    nameFrLabel: string;
    nameEnLabel: string;
    descSectionLabel: string;
    writingDesc: string;
    writeWithAiBtn: string;
    descPlaceholder: string;
    descFrLabel: string;
    descEnLabel: string;
    qrPreviewTitle: string;
    purchaseCostLabel: string;
    purchaseCostPlaceholder: string;
    netProfitLabel: string;
    currencyDzd: string;
    primaryPhotoBadge: string;
    studioEnhanceBtn: string;
    auditTitle: string;
    auditDesc: string;
    auditingBtn: string;
    auditBtn: string;
    auditReadyBadge: string;
    auditReviewBadge: string;
    auditFixesHeading: string;
  }
> = {
  ar: {
    smartFillToast: "تمت التعبئة الذكية بـ Gemini ✓ — يمكنك مراجعة الحقول والأسعار قبل الحفظ",
    readPhotoError: "تعذر قراءة الصورة",
    analyzePhotoError: "تعذر تحليل صورة المنتج بـ Gemini حالياً.",
    voiceFillToast: "تمت تعبئة المنتج من تسجيلك الصوتي بـ Gemini ✓",
    voiceFillError: "تعذر تحويل التسجيل الصوتي إلى بيانات منتج.",
    auditReadyToast: (s) => `فحص الجودة: ممتاز (${s}/100) — جاهز للنشر ✓`,
    auditReviewToast: (s) => `فحص الجودة: ${s}/100 — يُنصح بمراجعة الملاحظات قبل النشر`,
    auditError: "تعذر إتمام فحص الجودة حالياً.",
    enterNameFirst: "يرجى إدخال اسم المنتج أولاً ليتمكن الذكاء الاصطناعي من كتابة الوصف.",
    descGenToast: "تمت كتابة الوصف التسويقي باللغات الثلاث (العربية، الفرنسية، الإنجليزية) ✓",
    descGenError: "تعذر كتابة الوصف بالذكاء الاصطناعي حالياً.",
    smartTitle: "تعبئة ذكية بـ Gemini من صورة واحدة",
    smartDesc:
      "ارفع صورة واحدة فقط ليمتلئ الاسم بـ 3 لغات والفئة والألوان والخامة والوزن التقريبي تلقائياً.",
    analyzingPhoto: "جارٍ تحليل الصورة...",
    smartPhotoBtn: "اختر صورة للتعبئة الذكية",
    convertingVoice: "جارٍ تحويل الصوت...",
    stopVoicePrefix: "إيقاف",
    secUnit: "ث",
    voiceBtn: "أضف بالصوت 🎙️",
    barcodeLabelSuffix: "الباركود",
    autoGenerateBtn: "توليد تلقائي",
    barcodeHint: "يُولّد تلقائياً — يمكنك تعديله لوضع باركود المصنع إذا وُجد.",
    multilingualTitle: "الأسماء بلغات أخرى (اختياري) — إن تُركت فارغة يظهر الاسم الأصلي",
    nameFrLabel: "اسم المنتج بالفرنسية (اختياري)",
    nameEnLabel: "اسم المنتج بالإنجليزية (اختياري)",
    descSectionLabel: "وصف المنتج التسويقي",
    writingDesc: "جارٍ الكتابة...",
    writeWithAiBtn: "اكتب الوصف بالذكاء الاصطناعي ✨",
    descPlaceholder: "اكتب وصفاً جذاباً للمنتج أو اضغط الزر أعلاه ليكتبه Gemini باللغات الثلاث...",
    descFrLabel: "الوصف بالفرنسية (اختياري)",
    descEnLabel: "الوصف بالإنجليزية (اختياري)",
    qrPreviewTitle: "معاينة الباركود و QR الجاهز للكاسة السريعة",
    purchaseCostLabel: "سعر الشراء / التكلفة (دج)",
    purchaseCostPlaceholder: "مثال: 1500",
    netProfitLabel: "صافي الربح للقطعة:",
    currencyDzd: "دج",
    primaryPhotoBadge: "رئيسية",
    studioEnhanceBtn: "✨ تحسين خلفية الصورة",
    auditTitle: "فحص جودة الصورة والمنتج قبل النشر",
    auditDesc:
      "يكشف ضعف الإضاءة أو تشتت الخلفية أو عدم تناسق السعر أو البيانات الناقصة قبل ظهور المنتج للزبائن.",
    auditingBtn: "جارٍ الفحص...",
    auditBtn: "افحص الجودة قبل النشر",
    auditReadyBadge: "✅ جاهز للنشر",
    auditReviewBadge: "⚠️ يُنصح بمراجعة الملاحظات",
    auditFixesHeading: "تحسينات مقترحة:",
  },
  fr: {
    smartFillToast:
      "Remplissage Gemini terminé ✓ — vérifiez les champs et prix avant d'enregistrer",
    readPhotoError: "Impossible de lire l'image",
    analyzePhotoError: "Impossible d'analyser l'image avec Gemini pour le moment.",
    voiceFillToast: "Produit rempli depuis votre note vocale via Gemini ✓",
    voiceFillError: "Impossible de convertir l'enregistrement vocal en fiche produit.",
    auditReadyToast: (s) => `Audit qualité : Excellent (${s}/100) — prêt à publier ✓`,
    auditReviewToast: (s) => `Audit qualité : ${s}/100 — vérifiez les remarques avant publication`,
    auditError: "Impossible d'effectuer l'audit qualité pour le moment.",
    enterNameFirst: "Veuillez d'abord saisir le nom du produit.",
    descGenToast: "Description marketing générée en 3 langues ✓",
    descGenError: "Impossible de générer la description pour le moment.",
    smartTitle: "Remplissage intelligent par Gemini (1 photo)",
    smartDesc:
      "Téléversez une photo et Gemini remplit le nom (AR/FR/EN), la catégorie, les couleurs, la matière et le poids.",
    analyzingPhoto: "Analyse de l'image...",
    smartPhotoBtn: "Analyser une photo",
    convertingVoice: "Conversion audio...",
    stopVoicePrefix: "Stop",
    secUnit: "s",
    voiceBtn: "Dicter le produit 🎙️",
    barcodeLabelSuffix: "Code-barres",
    autoGenerateBtn: "Générer",
    barcodeHint: "Généré automatiquement — modifiable pour saisir le code-barres d'usine.",
    multilingualTitle:
      "Noms multilingues optionnels (Français & Anglais) — s'ils sont vides, le nom original s'affiche",
    nameFrLabel: "Nom en français (optionnel)",
    nameEnLabel: "Nom en anglais (optionnel)",
    descSectionLabel: "Description du produit (AR / FR / EN)",
    writingDesc: "Rédaction...",
    writeWithAiBtn: "Écrire la description avec l'IA ✨",
    descPlaceholder: "Description principale (ou cliquez ci-dessus pour générer avec Gemini)...",
    descFrLabel: "Description en français (optionnel)",
    descEnLabel: "Description en anglais (optionnel)",
    qrPreviewTitle: "Aperçu Code-barres & QR prêt pour la caisse rapide",
    purchaseCostLabel: "Prix d'achat / Coût (DZD)",
    purchaseCostPlaceholder: "Ex : 1500",
    netProfitLabel: "Marge nette / pièce :",
    currencyDzd: "DZD",
    primaryPhotoBadge: "Principale",
    studioEnhanceBtn: "✨ Améliorer le fond photo",
    auditTitle: "Contrôle qualité photo & fiche avant publication",
    auditDesc:
      "Détecte faible luminosité, arrière-plan chargé, incohérence de prix ou champs manquants avant publication.",
    auditingBtn: "Analyse...",
    auditBtn: "Vérifier la qualité",
    auditReadyBadge: "✅ Prêt à publier",
    auditReviewBadge: "⚠️ Remarques à vérifier",
    auditFixesHeading: "Améliorations suggérées :",
  },
  en: {
    smartFillToast: "Gemini Smart Fill done ✓ — review fields & prices before saving",
    readPhotoError: "Could not read image",
    analyzePhotoError: "Could not analyze product image with Gemini right now.",
    voiceFillToast: "Product filled from your voice note via Gemini ✓",
    voiceFillError: "Could not convert voice recording into product details.",
    auditReadyToast: (s) => `Quality audit: Great (${s}/100) — ready to publish ✓`,
    auditReviewToast: (s) => `Quality audit: ${s}/100 — review suggestions before publishing`,
    auditError: "Could not complete quality audit right now.",
    enterNameFirst: "Please enter the product name first.",
    descGenToast: "Marketing description generated in 3 languages ✓",
    descGenError: "Could not generate description right now.",
    smartTitle: "One-Photo Smart Listing with Gemini",
    smartDesc:
      "Upload one photo to auto-fill names (AR/FR/EN), category, colors, fabric, and shipping weight.",
    analyzingPhoto: "Analyzing image...",
    smartPhotoBtn: "Smart Fill from Photo",
    convertingVoice: "Processing voice...",
    stopVoicePrefix: "Stop",
    secUnit: "s",
    voiceBtn: "Voice Fill 🎙️",
    barcodeLabelSuffix: "Barcode",
    autoGenerateBtn: "Auto-generate",
    barcodeHint: "Auto-generated — edit anytime to match a factory barcode.",
    multilingualTitle:
      "Optional multilingual names (French & English) — if left blank, original name displays",
    nameFrLabel: "Product name in French (optional)",
    nameEnLabel: "Product name in English (optional)",
    descSectionLabel: "Product Description (AR / FR / EN)",
    writingDesc: "Writing...",
    writeWithAiBtn: "Write description with AI ✨",
    descPlaceholder: "Primary product description (or click above to write with Gemini)...",
    descFrLabel: "French description (optional)",
    descEnLabel: "English description (optional)",
    qrPreviewTitle: "Barcode & QR Preview ready for Quick POS",
    purchaseCostLabel: "Purchase Cost (DZD)",
    purchaseCostPlaceholder: "e.g. 1500",
    netProfitLabel: "Net profit per piece:",
    currencyDzd: "DZD",
    primaryPhotoBadge: "Primary",
    studioEnhanceBtn: "✨ Enhance Photo Background",
    auditTitle: "Pre-Publish Photo & Listing Quality Audit",
    auditDesc:
      "Detects dim lighting, cluttered background, pricing mismatch, or missing details before publishing.",
    auditingBtn: "Auditing...",
    auditBtn: "Audit Quality Now",
    auditReadyBadge: "✅ Ready to Publish",
    auditReviewBadge: "⚠️ Review Recommended",
    auditFixesHeading: "Suggested fixes:",
  },
  tr: {
    smartFillToast: "Gemini akıllı doldurma tamamlandı ✓ — kaydetmeden önce alanları kontrol edin",
    readPhotoError: "Görsel okunamadı",
    analyzePhotoError: "Ürün görseli şu anda Gemini ile analiz edilemedi.",
    voiceFillToast: "Ürün bilgileriniz ses kaydınızdan Gemini ile dolduruldu ✓",
    voiceFillError: "Ses kaydı ürün bilgilerine dönüştürülemedi.",
    auditReadyToast: (s) => `Kalite denetimi: Mükemmel (${s}/100) — yayına hazır ✓`,
    auditReviewToast: (s) => `Kalite denetimi: ${s}/100 — yayınlamadan önce notları inceleyin`,
    auditError: "Kalite denetimi şu anda tamamlanamadı.",
    enterNameFirst: "Yapay zekanın açıklama yazabilmesi için lütfen önce ürün adını girin.",
    descGenToast: "Pazarlama açıklaması 3 dilde oluşturuldu ✓",
    descGenError: "Açıklama şu anda oluşturulamadı.",
    smartTitle: "Tek Fotoğrafla Gemini Akıllı Listeleme",
    smartDesc:
      "Sadece bir fotoğraf yükleyin; ad (AR/FR/EN), kategori, renkler, kumaş ve tahmini ağırlık otomatik dolsun.",
    analyzingPhoto: "Görsel analiz ediliyor...",
    smartPhotoBtn: "Fotoğrafla Doldur",
    convertingVoice: "Ses işleniyor...",
    stopVoicePrefix: "Durdur",
    secUnit: "sn",
    voiceBtn: "Sesle Ekle 🎙️",
    barcodeLabelSuffix: "Barkod",
    autoGenerateBtn: "Otomatik oluştur",
    barcodeHint: "Otomatik oluşturulur — fabrika barkodu girmek için düzenleyebilirsiniz.",
    multilingualTitle:
      "İsteğe bağlı çok dilli adlar (Fransızca & İngilizce) — boş bırakılırsa orijinal ad görünür",
    nameFrLabel: "Fransızca ürün adı (isteğe bağlı)",
    nameEnLabel: "İngilizce ürün adı (isteğe bağlı)",
    descSectionLabel: "Ürün Açıklaması (AR / FR / EN)",
    writingDesc: "Yazılıyor...",
    writeWithAiBtn: "Yapay Zeka ile Açıklama Yaz ✨",
    descPlaceholder: "Etkileyici bir açıklama yazın veya yukarıdaki Gemini düğmesine basın...",
    descFrLabel: "Fransızca açıklama (isteğe bağlı)",
    descEnLabel: "İngilizce açıklama (isteğe bağlı)",
    qrPreviewTitle: "Hızlı Kasa için Barkod ve QR Önizlemesi",
    purchaseCostLabel: "Alış Fiyatı / Maliyet (DZD)",
    purchaseCostPlaceholder: "Örn: 1500",
    netProfitLabel: "Parça başı net kâr:",
    currencyDzd: "DZD",
    primaryPhotoBadge: "Ana görsel",
    studioEnhanceBtn: "✨ Fotoğraf Arka Planını İyileştir",
    auditTitle: "Yayın Öncesi Fotoğraf ve Ürün Kalite Denetimi",
    auditDesc:
      "Müşterilere görünmeden önce düşük ışığı, dağınık arka planı, fiyat tutarsızlığını veya eksik bilgileri tespit eder.",
    auditingBtn: "Denetleniyor...",
    auditBtn: "Kaliteyi Kontrol Et",
    auditReadyBadge: "✅ Yayına Hazır",
    auditReviewBadge: "⚠️ İnceleme Önerilir",
    auditFixesHeading: "Önerilen iyileştirmeler:",
  },
  zh: {
    smartFillToast: "Gemini 智能填写完成 ✓ — 保存前可核对各项与价格",
    readPhotoError: "无法读取图片",
    analyzePhotoError: "暂时无法使用 Gemini 分析商品图片。",
    voiceFillToast: "已根据您的语音通过 Gemini 自动填写商品信息 ✓",
    voiceFillError: "无法将语音转换为商品信息。",
    auditReadyToast: (s) => `质量检测：优秀 (${s}/100) — 可立即发布 ✓`,
    auditReviewToast: (s) => `质量检测：${s}/100 — 建议发布前检查优化建议`,
    auditError: "暂时无法完成质量检测。",
    enterNameFirst: "请先输入商品名称，以便 AI 生成描述。",
    descGenToast: "已生成三语（阿/法/英）营销描述 ✓",
    descGenError: "暂时无法使用 AI 生成描述。",
    smartTitle: "Gemini 单图智能建品",
    smartDesc: "只需上传一张图片，即可自动填写三语名称、分类、颜色、面料与预估重量。",
    analyzingPhoto: "正在分析图片...",
    smartPhotoBtn: "选图智能填写",
    convertingVoice: "正在识别语音...",
    stopVoicePrefix: "停止",
    secUnit: "秒",
    voiceBtn: "语音建品 🎙️",
    barcodeLabelSuffix: "条形码",
    autoGenerateBtn: "自动生成",
    barcodeHint: "系统自动生成 — 如需使用工厂原条码可直接修改。",
    multilingualTitle: "可选多语言名称（法语与英语）— 留空则显示原始名称",
    nameFrLabel: "法语商品名称（可选）",
    nameEnLabel: "英语商品名称（可选）",
    descSectionLabel: "商品营销描述",
    writingDesc: "正在生成...",
    writeWithAiBtn: "使用 AI 生成描述 ✨",
    descPlaceholder: "输入吸引人的商品描述，或点击上方按钮由 Gemini 生成...",
    descFrLabel: "法语描述（可选）",
    descEnLabel: "英语描述（可选）",
    qrPreviewTitle: "条形码与二维码预览（支持快速收银）",
    purchaseCostLabel: "采购成本 / 进价 (DZD)",
    purchaseCostPlaceholder: "例如：1500",
    netProfitLabel: "单件净利润：",
    currencyDzd: "DZD",
    primaryPhotoBadge: "主图",
    studioEnhanceBtn: "✨ AI 美化商品背景",
    auditTitle: "发布前图片与商品质量检测",
    auditDesc: "在商品上架展示前，自动检测光线不足、背景杂乱、价格异常或信息缺失。",
    auditingBtn: "正在检测...",
    auditBtn: "发布前质量检测",
    auditReadyBadge: "✅ 可发布",
    auditReviewBadge: "⚠️ 建议复核优化",
    auditFixesHeading: "建议改进项：",
  },
};
import { Code128BarcodeSvg } from "./barcode-label-dialog";
import { CameraCaptureDialog } from "./camera-capture-dialog";
import { useLanguage } from "./language-provider";
import { ProductPhotoStudioDialog } from "./product-photo-studio-dialog";
import { useShippingConfig } from "./shipping-config-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";

const colorDefaults: Record<string, string> = {
  أسود: "#252525",
  أبيض: "#f7f5ef",
  بيج: "#c7b494",
  كريمي: "#eee7d8",
  كحلي: "#202d54",
  عنابي: "#701f35",
  وردي: "#c88f8b",
  زيتي: "#687354",
  رمادي: "#a8a8a6",
  جملي: "#a9794f",
  ذهبي: "#c6a15b",
  زمردي: "#12634f",
  فحمي: "#444644",
  بني: "#8c623d",
  ليلكي: "#a58aad",
  شامبين: "#d5bc8c",
};

const VALID_CATEGORIES = ["clothing", "cosmetics", "kitchenware", "home_decor"] as const;
const LEGACY_CLOTHING_SUBS = ["women", "kids", "pajamas", "aprons"] as const;

type ProductCategory = (typeof VALID_CATEGORIES)[number];

type FormState = {
  code: string;
  name: string;
  name_fr: string;
  name_en: string;
  description: string;
  description_fr: string;
  description_en: string;
  category: ProductCategory;
  subcategory: string;
  fabric: string;
  colorsText: string;
  series_sizes: string;
  pieces_per_series: string;
  sale_mode: SaleMode;
  unit_price: string;
  purchase_cost_dzd: string;
  retail_price: string;
  wholesale_price: string;
  status: "new" | "available" | "out_of_stock";
  tags: Array<"new" | "bestseller" | "series" | "season">;
  images: string[];
  sort_order: string;
  weight_kg: string;
};

function normalizeCategoryAndSub(product: Product): {
  category: ProductCategory;
  subcategory: string;
} {
  if ((VALID_CATEGORIES as readonly string[]).includes(product.category)) {
    return {
      category: product.category as ProductCategory,
      subcategory: product.subcategory ?? "",
    };
  }
  if ((LEGACY_CLOTHING_SUBS as readonly string[]).includes(product.category)) {
    return {
      category: "clothing",
      subcategory: product.category,
    };
  }
  return { category: "clothing", subcategory: "women" };
}

function makeForm(
  product: Product | null,
  nextCode: string,
  nextOrder: number,
  existingWeightKg?: number,
): FormState {
  if (!product) {
    return {
      code: nextCode,
      name: "",
      name_fr: "",
      name_en: "",
      description: "",
      description_fr: "",
      description_en: "",
      category: "clothing",
      subcategory: "women",
      fabric: "",
      colorsText: "",
      series_sizes: "S / M / L / XL / 2XL / 3XL",
      pieces_per_series: "6",
      sale_mode: "wholesale",
      unit_price: "",
      purchase_cost_dzd: "",
      retail_price: "",
      wholesale_price: "",
      status: "new",
      tags: ["new", "series"],
      images: [],
      sort_order: String(nextOrder),
      weight_kg: String(getDefaultProductWeightKg("clothing", "women")),
    };
  }
  const { category, subcategory } = normalizeCategoryAndSub(product);
  const derivedWholesale =
    product.wholesale_price ??
    (product.unit_price > 0 ? product.unit_price * Math.max(1, product.pieces_per_series) : null);
  return {
    code: product.code,
    name: product.name,
    name_fr: product.name_fr ?? "",
    name_en: product.name_en ?? "",
    description: product.description ?? "",
    description_fr: product.description_fr ?? "",
    description_en: product.description_en ?? "",
    category,
    subcategory,
    fabric: product.fabric,
    colorsText: product.colors
      .map((color, index) => `${color}:${product.color_values[index] ?? "#c7b494"}`)
      .join(", "),
    series_sizes: product.series_sizes,
    pieces_per_series: String(product.pieces_per_series),
    sale_mode: product.sale_mode,
    unit_price: String(product.unit_price),
    purchase_cost_dzd: "",
    retail_price: product.retail_price ? String(product.retail_price) : "",
    wholesale_price: derivedWholesale ? String(derivedWholesale) : "",
    status: product.status,
    tags: product.tags as FormState["tags"],
    images: product.images,
    sort_order: String(product.sort_order),
    weight_kg: String(existingWeightKg ?? getDefaultProductWeightKg(category, subcategory)),
  };
}

export function AdminProductForm({
  open,
  product,
  nextCode,
  nextOrder,
  token,
  canViewProfitAndCost = false,
  existingCodes = [],
  onOpenChange,
  onSaved,
}: {
  open: boolean;
  product: Product | null;
  nextCode: string;
  nextOrder: number;
  token: string;
  canViewProfitAndCost?: boolean;
  existingCodes?: string[];
  onOpenChange: (open: boolean) => void;
  onSaved: (product: Product) => void;
}) {
  const { dir, locale, t } = useLanguage();
  const ui = FORM_COPY[locale];
  const { getProductMeta, refreshConfig } = useShippingConfig();
  const initialWeight = product ? getProductMeta(product).weightKg : undefined;
  const [form, setForm] = useState<FormState>(() =>
    makeForm(product, nextCode, nextOrder, initialWeight),
  );
  const [imageLink, setImageLink] = useState("");
  const [localError, setLocalError] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [compressing, setCompressing] = useState(false);
  const [compressionNote, setCompressionNote] = useState("");
  const [qrPreviewUrl, setQrPreviewUrl] = useState("");
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiVoiceLoading, setAiVoiceLoading] = useState(false);
  const [aiDescribing, setAiDescribing] = useState(false);
  const [aiAuditing, setAiAuditing] = useState(false);
  const [qualityAudit, setQualityAudit] = useState<QualityAuditResult | null>(null);
  const [aiListingNote, setAiListingNote] = useState("");
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const smartPhotoInputRef = useRef<HTMLInputElement | null>(null);
  const saveAsPrimaryRef = useRef(false);
  const lastImageDataUrlRef = useRef<string>("");

  useEffect(() => {
    const cleaned = form.code.trim().toUpperCase();
    if (!open || cleaned.length < 2) {
      setQrPreviewUrl("");
      return undefined;
    }
    let active = true;
    void buildQrDataUrl(cleaned, { width: 160, margin: 1 })
      .then((url) => {
        if (active) setQrPreviewUrl(url);
      })
      .catch(() => {
        if (active) setQrPreviewUrl("");
      });
    return () => {
      active = false;
    };
  }, [open, form.code]);

  const saveFn = useServerFn(upsertAdminProduct);
  const uploadFn = useServerFn(uploadAdminProductImage);
  const costMapFn = useServerFn(getAdminProductCostMap);
  const analyzeListingFn = useServerFn(analyzeProductImageWithGemini);
  const analyzeVoiceFn = useServerFn(analyzeProductVoiceWithGemini);
  const generateDescriptionFn = useServerFn(generateProductDescriptionWithGemini);
  const auditQualityFn = useServerFn(auditProductQualityWithGemini);
  const save = useMutation({
    mutationFn: saveFn,
    onSuccess: (savedProduct) => {
      void refreshConfig();
      onSaved(savedProduct);
    },
  });
  const upload = useMutation({
    mutationFn: uploadFn,
    onSuccess: (result) => {
      const asPrimary = saveAsPrimaryRef.current;
      saveAsPrimaryRef.current = false;
      setForm((current) => ({
        ...current,
        images: asPrimary ? [result.url, ...current.images] : [...current.images, result.url],
      }));
    },
    onError: () => {
      saveAsPrimaryRef.current = false;
    },
  });

  useEffect(() => {
    if (open) {
      const weightKg = product ? getProductMeta(product).weightKg : undefined;
      setForm(makeForm(product, nextCode, nextOrder, weightKg));
      setImageLink("");
      setLocalError("");
      setCompressionNote("");
      setCameraOpen(false);
      setStudioOpen(false);
      setAiAnalyzing(false);
      setAiVoiceLoading(false);
      setAiDescribing(false);
      setAiAuditing(false);
      setQualityAudit(null);
      setAiListingNote("");
      saveAsPrimaryRef.current = false;
      lastImageDataUrlRef.current = "";
      save.reset();
      upload.reset();
      if (product && canViewProfitAndCost) {
        let active = true;
        void costMapFn({ data: { token } })
          .then((map) => {
            if (!active) return;
            const entry = map[product.code.toUpperCase()];
            if (entry && entry.purchaseCostDzd !== null && Number.isFinite(entry.purchaseCostDzd)) {
              setForm((prev) => ({
                ...prev,
                purchase_cost_dzd: String(entry.purchaseCostDzd),
              }));
            }
          })
          .catch(() => {
            // Leave empty gracefully if fetch fails
          });
        return () => {
          active = false;
        };
      }
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, product, nextCode, nextOrder]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const uploadProcessedFile = (file: File, note: string, asPrimary = false) => {
    setLocalError("");
    setCompressionNote(note);
    saveAsPrimaryRef.current = asPrimary;
    const data = new FormData();
    data.set("token", token);
    data.set("file", file);
    upload.mutate({ data });
  };

  const handleFileSelected = async (rawFile: File | undefined) => {
    if (!rawFile) return;
    setLocalError("");
    setCompressing(true);
    try {
      const result = await compressImageFile(rawFile, { maxDimension: 1280, quality: 0.82 });
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          lastImageDataUrlRef.current = reader.result;
        }
      };
      reader.readAsDataURL(result.file);
      const note = result.wasCompressed
        ? `${formatBytesCompact(result.originalBytes)} → ${formatBytesCompact(result.compressedBytes)}`
        : `${formatBytesCompact(result.compressedBytes)}`;
      uploadProcessedFile(result.file, note);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : t("uploadingLabel"));
    } finally {
      setCompressing(false);
    }
  };

  const applySmartListingData = (result: Awaited<ReturnType<typeof analyzeListingFn>>) => {
    setForm((current) => ({
      ...current,
      name: result.name || current.name,
      name_fr: result.name_fr || current.name_fr,
      name_en: result.name_en || current.name_en,
      category: result.category,
      subcategory: result.category === "clothing" ? result.subcategory || "women" : "",
      fabric: result.fabric || current.fabric,
      colorsText:
        result.colors.length > 0
          ? result.colors.map((c) => `${c.name}:${c.hex}`).join(", ")
          : current.colorsText,
      series_sizes: result.series_sizes || current.series_sizes,
      weight_kg: String(result.estimated_weight_kg),
      tags: result.suggested_tags.length > 0 ? result.suggested_tags : current.tags,
      retail_price:
        !current.retail_price.trim() && result.suggested_retail_price_dzd
          ? String(result.suggested_retail_price_dzd)
          : current.retail_price,
    }));
    setAiListingNote(result.marketing_note || "");
    toast.success(ui.smartFillToast);
  };

  const handleSmartPhotoFill = async (rawFile: File | undefined) => {
    if (!rawFile) return;
    setLocalError("");
    setAiListingNote("");
    setAiAnalyzing(true);
    try {
      const compressed = await compressImageFile(rawFile, { maxDimension: 1080, quality: 0.82 });
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
          typeof reader.result === "string"
            ? resolve(reader.result)
            : reject(new Error(ui.readPhotoError));
        reader.onerror = () => reject(new Error(ui.readPhotoError));
        reader.readAsDataURL(compressed.file);
      });

      lastImageDataUrlRef.current = dataUrl;
      const note = compressed.wasCompressed
        ? `${formatBytesCompact(compressed.originalBytes)} → ${formatBytesCompact(compressed.compressedBytes)}`
        : `${formatBytesCompact(compressed.compressedBytes)}`;
      uploadProcessedFile(compressed.file, note, true);

      const aiResult = await analyzeListingFn({
        data: {
          token,
          imageDataUrl: dataUrl,
          ...(form.name.trim() ? { hint: form.name.trim() } : {}),
        },
      });
      applySmartListingData(aiResult);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : ui.analyzePhotoError);
    } finally {
      setAiAnalyzing(false);
    }
  };

  const handleVoiceProductFill = async (audioDataUrl: string) => {
    setLocalError("");
    setAiListingNote("");
    setAiVoiceLoading(true);
    try {
      const res = await analyzeVoiceFn({ data: { token, audioDataUrl } });
      setForm((current) => ({
        ...current,
        name: res.name || current.name,
        name_fr: res.name_fr || current.name_fr,
        name_en: res.name_en || current.name_en,
        description: res.description || current.description,
        description_fr: res.description_fr || current.description_fr,
        description_en: res.description_en || current.description_en,
        category: res.category,
        subcategory: res.category === "clothing" ? res.subcategory || "women" : "",
        fabric: res.fabric || current.fabric,
        colorsText:
          res.colors.length > 0
            ? res.colors.map((c) => `${c.name}:${c.hex}`).join(", ")
            : current.colorsText,
        series_sizes: res.series_sizes || current.series_sizes,
        weight_kg: String(res.estimated_weight_kg),
        tags: res.suggested_tags.length > 0 ? res.suggested_tags : current.tags,
        ...(res.sale_mode ? { sale_mode: res.sale_mode } : {}),
        ...(res.pieces_per_series ? { pieces_per_series: String(res.pieces_per_series) } : {}),
        retail_price: res.retail_price_dzd
          ? String(res.retail_price_dzd)
          : !current.retail_price.trim() && res.suggested_retail_price_dzd
            ? String(res.suggested_retail_price_dzd)
            : current.retail_price,
        wholesale_price: res.wholesale_price_dzd
          ? String(res.wholesale_price_dzd)
          : current.wholesale_price,
        unit_price:
          !current.unit_price.trim() && (res.retail_price_dzd ?? res.suggested_retail_price_dzd)
            ? String(res.retail_price_dzd ?? res.suggested_retail_price_dzd)
            : current.unit_price,
      }));
      setAiListingNote(res.transcript ? `🎙️ «${res.transcript}»` : res.marketing_note);
      toast.success(ui.voiceFillToast);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : ui.voiceFillError);
    } finally {
      setAiVoiceLoading(false);
    }
  };

  const productVoice = useVoiceRecorder({
    maxDurationMs: 25_000,
    locale,
    onRecorded: (dataUrl) => void handleVoiceProductFill(dataUrl),
    onError: (msg) => setLocalError(msg),
  });

  const handleQualityAudit = async () => {
    setLocalError("");
    setAiAuditing(true);
    try {
      const colorsCount = form.colorsText
        .split(/[,،\n]/)
        .map((p) => p.trim())
        .filter(Boolean).length;
      const firstImage = form.images[0] ?? "";
      const imageForAudit = firstImage.startsWith("data:image/")
        ? firstImage
        : lastImageDataUrlRef.current || undefined;
      const res = await auditQualityFn({
        data: {
          token,
          name: form.name.trim(),
          ...(form.description.trim() ? { description: form.description.trim() } : {}),
          category: form.category,
          ...(form.fabric.trim() ? { fabric: form.fabric.trim() } : {}),
          colorsCount,
          ...(form.series_sizes.trim() ? { seriesSizes: form.series_sizes.trim() } : {}),
          saleMode: form.sale_mode,
          unitPrice: Math.max(0, Number(form.unit_price) || 0),
          retailPrice: form.retail_price.trim() ? Number(form.retail_price) : null,
          wholesalePrice: form.wholesale_price.trim() ? Number(form.wholesale_price) : null,
          purchaseCostDzd:
            canViewProfitAndCost && form.purchase_cost_dzd.trim()
              ? Number(form.purchase_cost_dzd)
              : null,
          piecesPerSeries: Math.max(1, Math.round(Number(form.pieces_per_series) || 1)),
          imageCount: form.images.length,
          ...(imageForAudit ? { imageDataUrl: imageForAudit } : {}),
        },
      });
      setQualityAudit(res);
      toast.success(
        res.verdict === "ready" ? ui.auditReadyToast(res.score) : ui.auditReviewToast(res.score),
      );
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : ui.auditError);
    } finally {
      setAiAuditing(false);
    }
  };

  const handleGenerateMagicDescription = async () => {
    const productName = form.name.trim();
    if (!productName) {
      setLocalError(ui.enterNameFirst);
      return;
    }
    setLocalError("");
    setAiDescribing(true);
    try {
      const colors = form.colorsText
        .split(/[,،\n]/)
        .map((part) => part.split(":")[0]?.trim() ?? "")
        .filter(Boolean)
        .slice(0, 8);
      const firstImage = form.images[0] ?? "";
      const result = await generateDescriptionFn({
        data: {
          token,
          name: productName,
          category: form.category,
          ...(form.fabric.trim() ? { fabric: form.fabric.trim() } : {}),
          ...(colors.length > 0 ? { colors } : {}),
          ...(form.series_sizes.trim() ? { seriesSizes: form.series_sizes.trim() } : {}),
          saleMode: form.sale_mode,
          ...(form.description.trim() ? { existingDescription: form.description.trim() } : {}),
          ...(firstImage.startsWith("data:image/") ? { imageDataUrl: firstImage } : {}),
        },
      });
      setForm((current) => ({
        ...current,
        description: result.description || current.description,
        description_fr: result.description_fr || current.description_fr,
        description_en: result.description_en || current.description_en,
      }));
      toast.success(ui.descGenToast);
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : ui.descGenError);
    } finally {
      setAiDescribing(false);
    }
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setLocalError("");
    const colorParts = form.colorsText
      .split(/[,،\n]/)
      .map((part) => part.trim())
      .filter(Boolean);
    const colors = colorParts.map((part) => part.split(":")[0]!.trim());
    const colorValues = colorParts.map((part) => {
      const explicit = part.match(/#[0-9a-fA-F]{6}/)?.[0];
      return explicit ?? colorDefaults[part.trim()] ?? "#c7b494";
    });
    const imageLinks = imageLink
      .split(/\n/)
      .map((link) => link.trim())
      .filter(Boolean);

    const pieces = Math.max(1, Math.round(Number(form.pieces_per_series) || 1));
    const unitPriceRaw = Math.max(0, Math.round(Number(form.unit_price) || 0));
    const retailPriceNum = form.retail_price.trim()
      ? Math.round(Number(form.retail_price))
      : form.sale_mode !== "wholesale" && unitPriceRaw > 0
        ? unitPriceRaw
        : null;
    const wholesalePriceNum = form.wholesale_price.trim()
      ? Math.round(Number(form.wholesale_price))
      : form.sale_mode !== "retail" && unitPriceRaw > 0
        ? unitPriceRaw * pieces
        : null;

    const parsedWeight = Number(form.weight_kg);
    const weightKg =
      Number.isFinite(parsedWeight) && parsedWeight >= 0.05
        ? Math.min(50, Number(parsedWeight.toFixed(2)))
        : getDefaultProductWeightKg(form.category, form.subcategory);

    const parsedCost =
      canViewProfitAndCost && form.purchase_cost_dzd.trim()
        ? Math.max(0, Math.round(Number(form.purchase_cost_dzd) || 0))
        : undefined;

    save.mutate({
      data: {
        token,
        product: {
          ...(product ? { id: product.id } : {}),
          code: form.code,
          name: form.name,
          name_fr: form.name_fr.trim() ? form.name_fr.trim() : null,
          name_en: form.name_en.trim() ? form.name_en.trim() : null,
          description: form.description.trim() ? form.description.trim() : null,
          description_fr: form.description_fr.trim() ? form.description_fr.trim() : null,
          description_en: form.description_en.trim() ? form.description_en.trim() : null,
          category: form.category,
          subcategory: form.category === "clothing" ? form.subcategory : "",
          fabric: form.fabric,
          colors,
          color_values: colorValues,
          series_sizes: form.series_sizes,
          pieces_per_series: pieces,
          unit_price:
            unitPriceRaw ||
            (wholesalePriceNum ? Math.round(wholesalePriceNum / pieces) : (retailPriceNum ?? 0)),
          retail_price: form.sale_mode === "wholesale" ? null : retailPriceNum,
          wholesale_price: form.sale_mode === "retail" ? null : wholesalePriceNum,
          sale_mode: form.sale_mode,
          status: form.status,
          tags: form.tags,
          images: [...form.images, ...imageLinks],
          sort_order: Math.max(0, Math.round(Number(form.sort_order) || 0)),
          weight_kg: weightKg,
          ...(parsedCost !== undefined ? { purchase_cost_dzd: parsedCost } : {}),
        },
      },
    });
  };

  const isBusyImage = compressing || upload.isPending;
  const error =
    localError ||
    (save.error instanceof Error ? save.error.message : "") ||
    (upload.error instanceof Error ? upload.error.message : "");

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-5 sm:max-w-3xl sm:p-7"
          dir={dir}
        >
          <DialogHeader className="text-start">
            <DialogTitle>
              {product ? `${t("productFormEditTitle")} ${product.code}` : t("productFormAddTitle")}
            </DialogTitle>
            <DialogDescription>{t("productFormDesc")}</DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
            {/* Gemini One-Photo Smart Listing */}
            <div className="col-span-full flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/55 bg-champagne/20 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
                  <Sparkles className="size-4 shrink-0 text-gold" />
                  <span>{ui.smartTitle}</span>
                </p>
                <p className="mt-0.5 text-[11px] leading-5 text-muted-foreground">
                  {aiListingNote ? `💡 ${aiListingNote}` : ui.smartDesc}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  disabled={aiAnalyzing || aiVoiceLoading || isBusyImage}
                  data-testid="smart-listing-btn"
                  onClick={() => smartPhotoInputRef.current?.click()}
                  className="h-10 shrink-0 rounded-full border border-gold bg-ink px-4 text-xs font-extrabold text-champagne hover:bg-ink/90"
                >
                  {aiAnalyzing ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin text-gold" />
                      <span>{ui.analyzingPhoto}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="size-4 text-gold" />
                      <span>{ui.smartPhotoBtn}</span>
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  disabled={aiAnalyzing || aiVoiceLoading}
                  data-testid="voice-listing-btn"
                  onClick={() => void productVoice.start()}
                  className={cn(
                    "h-10 shrink-0 rounded-full border px-4 text-xs font-extrabold",
                    productVoice.recording
                      ? "animate-pulse border-destructive bg-destructive text-white hover:bg-destructive/90"
                      : "border-gold/70 bg-champagne/40 text-ink hover:bg-champagne/70",
                  )}
                >
                  {aiVoiceLoading ? (
                    <>
                      <LoaderCircle className="size-4 animate-spin text-gold" />
                      <span>{ui.convertingVoice}</span>
                    </>
                  ) : productVoice.recording ? (
                    <>
                      <Square className="size-3.5 fill-current" />
                      <span>
                        {ui.stopVoicePrefix} ({productVoice.seconds} {ui.secUnit})
                      </span>
                    </>
                  ) : (
                    <>
                      <Mic className="size-4 text-gold" />
                      <span>{ui.voiceBtn}</span>
                    </>
                  )}
                </Button>
              </div>
              <input
                ref={smartPhotoInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                disabled={aiAnalyzing || isBusyImage}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  void handleSmartPhotoFill(file);
                  event.target.value = "";
                }}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Label htmlFor="product-code">
                  {t("productCodeField")} / {ui.barcodeLabelSuffix}
                </Label>
                <button
                  type="button"
                  onClick={() => set("code", generateRandomModelCode(existingCodes))}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-gold hover:underline"
                >
                  <RefreshCw className="size-3" /> {ui.autoGenerateBtn}
                </button>
              </div>
              <Input
                id="product-code"
                dir="ltr"
                required
                value={form.code}
                onChange={(event) => set("code", event.target.value)}
                placeholder="HM-1042"
              />
              <p className="text-[10px] text-muted-foreground">{ui.barcodeHint}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="product-name">{t("productNameField")}</Label>
              <Input
                id="product-name"
                required
                value={form.name}
                onChange={(event) => set("name", event.target.value)}
              />
            </div>
            <div className="space-y-3 sm:col-span-2 rounded-2xl border border-gold/25 bg-muted/30 p-3.5">
              <p className="text-xs font-bold text-foreground">{ui.multilingualTitle}</p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="product-name-fr" className="text-xs text-muted-foreground">
                    {ui.nameFrLabel}
                  </Label>
                  <Input
                    id="product-name-fr"
                    placeholder="Ex: Robe de soirée en satin"
                    value={form.name_fr}
                    onChange={(event) => set("name_fr", event.target.value)}
                    className="text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="product-name-en" className="text-xs text-muted-foreground">
                    {ui.nameEnLabel}
                  </Label>
                  <Input
                    id="product-name-en"
                    placeholder="Ex: Satin Evening Dress"
                    value={form.name_en}
                    onChange={(event) => set("name_en", event.target.value)}
                    className="text-xs"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-3 sm:col-span-2 rounded-2xl border border-gold/40 bg-champagne/10 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label htmlFor="product-description" className="text-xs font-bold text-foreground">
                  {ui.descSectionLabel}
                </Label>
                <Button
                  type="button"
                  size="sm"
                  disabled={aiDescribing || aiAnalyzing}
                  data-testid="ai-magic-description-btn"
                  onClick={() => void handleGenerateMagicDescription()}
                  className="h-8 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90"
                >
                  {aiDescribing ? (
                    <>
                      <LoaderCircle className="size-3.5 animate-spin text-gold" />
                      <span>{ui.writingDesc}</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="size-3.5 text-gold" />
                      <span>{ui.writeWithAiBtn}</span>
                    </>
                  )}
                </Button>
              </div>
              <Textarea
                id="product-description"
                rows={3}
                value={form.description}
                onChange={(event) => set("description", event.target.value)}
                placeholder={ui.descPlaceholder}
                className="text-xs leading-6"
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="product-description-fr"
                    className="text-[11px] text-muted-foreground"
                  >
                    {ui.descFrLabel}
                  </Label>
                  <Textarea
                    id="product-description-fr"
                    rows={2}
                    dir="ltr"
                    value={form.description_fr}
                    onChange={(event) => set("description_fr", event.target.value)}
                    placeholder="Description élégante en français..."
                    className="text-xs leading-5"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="product-description-en"
                    className="text-[11px] text-muted-foreground"
                  >
                    {ui.descEnLabel}
                  </Label>
                  <Textarea
                    id="product-description-en"
                    rows={2}
                    dir="ltr"
                    value={form.description_en}
                    onChange={(event) => set("description_en", event.target.value)}
                    placeholder="Compelling English description..."
                    className="text-xs leading-5"
                  />
                </div>
              </div>
            </div>
            {form.code.trim().length >= 2 && (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-gold/40 bg-champagne/15 px-3.5 py-2.5 sm:col-span-2">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-bold text-ink">{ui.qrPreviewTitle}</p>
                  <div className="mt-1.5 max-w-[220px] rounded-lg border border-gold/30 bg-white px-2.5 py-1.5">
                    <Code128BarcodeSvg
                      code={form.code.trim().toUpperCase()}
                      className="h-9 w-full"
                    />
                    <p
                      dir="ltr"
                      className="mt-0.5 text-center font-mono text-[10px] font-bold tracking-wider text-ink"
                    >
                      {form.code.trim().toUpperCase()}
                    </p>
                  </div>
                </div>
                <div className="grid size-16 shrink-0 place-items-center overflow-hidden rounded-xl border border-gold/40 bg-white p-1">
                  {qrPreviewUrl ? (
                    <img
                      src={qrPreviewUrl}
                      alt={`QR ${form.code}`}
                      className="size-full object-contain"
                    />
                  ) : (
                    <QrCode className="size-7 text-ink/40" />
                  )}
                </div>
              </div>
            )}
            <div className="space-y-2">
              <Label>{t("mainCategoryField")}</Label>
              <Select
                value={form.category}
                onValueChange={(value) => {
                  const nextCat = value as ProductCategory;
                  setForm((cur) => ({
                    ...cur,
                    category: nextCat,
                    subcategory: nextCat === "clothing" ? cur.subcategory || "women" : "",
                  }));
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categoryOptions
                    .filter((item) => item.value !== "all")
                    .map((item) => (
                      <SelectItem key={item.value} value={item.value}>
                        {localizeCategory(item.value, locale)}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
            {form.category === "clothing" ? (
              <div className="space-y-2">
                <Label>{t("clothingSubcategoryField")}</Label>
                <Select
                  value={form.subcategory || "women"}
                  onValueChange={(value) => set("subcategory", value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {clothingSubcategoryOptions
                      .filter((item) => item.value !== "")
                      .map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                          {localizeCategory(item.value, locale)}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor="product-fabric">{t("materialTypeField")}</Label>
                <Input
                  id="product-fabric"
                  value={form.fabric}
                  onChange={(event) => set("fabric", event.target.value)}
                />
              </div>
            )}
            {form.category === "clothing" && (
              <div className="space-y-2">
                <Label htmlFor="product-fabric">{t("fabricTypeField")}</Label>
                <Input
                  id="product-fabric"
                  required
                  value={form.fabric}
                  onChange={(event) => set("fabric", event.target.value)}
                />
              </div>
            )}
            <div className="space-y-2">
              <Label>{t("saleModeField")}</Label>
              <Select
                value={form.sale_mode}
                onValueChange={(value) => set("sale_mode", value as SaleMode)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(saleModeLabels) as SaleMode[]).map((value) => (
                    <SelectItem key={value} value={value}>
                      {localizeSaleMode(value, locale)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="unit-price">{t("refUnitPriceField")}</Label>
              <Input
                id="unit-price"
                required
                type="number"
                min="1"
                inputMode="numeric"
                value={form.unit_price}
                onChange={(event) => set("unit_price", event.target.value)}
              />
            </div>
            {canViewProfitAndCost && (
              <div className="space-y-2">
                <Label htmlFor="purchase-cost" className="text-ink font-semibold">
                  {ui.purchaseCostLabel}
                </Label>
                <Input
                  id="purchase-cost"
                  type="number"
                  min="0"
                  inputMode="numeric"
                  value={form.purchase_cost_dzd}
                  onChange={(event) => set("purchase_cost_dzd", event.target.value)}
                  placeholder={ui.purchaseCostPlaceholder}
                />
                {Number(form.unit_price) > 0 && form.purchase_cost_dzd.trim() !== "" && (
                  <p
                    className={cn(
                      "text-[10px] font-bold tabular-nums",
                      Number(form.unit_price) - Number(form.purchase_cost_dzd) > 0
                        ? "text-emerald-600"
                        : "text-amber-600",
                    )}
                  >
                    {ui.netProfitLabel}{" "}
                    {new Intl.NumberFormat(
                      locale === "en"
                        ? "en-US"
                        : locale === "fr"
                          ? "fr-FR"
                          : locale === "tr"
                            ? "tr-TR"
                            : locale === "zh"
                              ? "zh-CN"
                              : "fr-DZ",
                    ).format(Number(form.unit_price) - Number(form.purchase_cost_dzd))}{" "}
                    {ui.currencyDzd}
                  </p>
                )}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="pieces">{t("piecesPerSeriesField")}</Label>
              <Input
                id="pieces"
                required
                type="number"
                min="1"
                max="100"
                inputMode="numeric"
                value={form.pieces_per_series}
                onChange={(event) => set("pieces_per_series", event.target.value)}
              />
            </div>
            {form.sale_mode !== "wholesale" && (
              <div className="space-y-2">
                <Label htmlFor="retail-price">{t("retailPriceField")}</Label>
                <Input
                  id="retail-price"
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={form.retail_price}
                  onChange={(event) => set("retail_price", event.target.value)}
                  placeholder={form.unit_price || "2500"}
                />
              </div>
            )}
            {form.sale_mode !== "retail" && (
              <div className="space-y-2">
                <Label htmlFor="wholesale-price">{t("wholesalePriceField")}</Label>
                <Input
                  id="wholesale-price"
                  type="number"
                  min="1"
                  inputMode="numeric"
                  value={form.wholesale_price}
                  onChange={(event) => set("wholesale_price", event.target.value)}
                  placeholder={
                    form.unit_price && form.pieces_per_series
                      ? String(Number(form.unit_price) * Number(form.pieces_per_series))
                      : t("autoPlaceholder")
                  }
                />
              </div>
            )}
            <div className="col-span-full space-y-2">
              <Label htmlFor="sizes">{t("sizesDetailsField")}</Label>
              <Input
                id="sizes"
                value={form.series_sizes}
                onChange={(event) => set("series_sizes", event.target.value)}
                placeholder="S / M / L / XL / 2XL / 3XL"
              />
            </div>
            <div className="col-span-full space-y-2">
              <Label htmlFor="colors">{t("colorsField")}</Label>
              <Input
                id="colors"
                value={form.colorsText}
                onChange={(event) => set("colorsText", event.target.value)}
                placeholder="Noir:#252525, Beige:#c7b494"
              />
              <p className="text-[10px] text-muted-foreground">{t("colorsHelpNote")}</p>
            </div>
            <div className="space-y-2">
              <Label>{t("availabilityStatusField")}</Label>
              <Select
                value={form.status}
                onValueChange={(value) => set("status", value as FormState["status"])}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(statusLabels) as Array<Product["status"]>).map((value) => (
                    <SelectItem key={value} value={value}>
                      {localizeStatus(value, locale)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sort-order">{t("sortOrderField")}</Label>
              <Input
                id="sort-order"
                type="number"
                min="0"
                value={form.sort_order}
                onChange={(event) => set("sort_order", event.target.value)}
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="product-weight">{t("estWeightField")}</Label>
              <Input
                id="product-weight"
                dir="ltr"
                type="number"
                min="0.05"
                max="50"
                step="0.05"
                inputMode="decimal"
                value={form.weight_kg}
                onChange={(event) => set("weight_kg", event.target.value)}
                placeholder="0.45"
              />
              <p className="text-[10px] text-muted-foreground">{t("estWeightHelp")}</p>
            </div>
            <div className="col-span-full space-y-2">
              <Label>{t("storyHighlightsField")}</Label>
              <div className="flex flex-wrap gap-2">
                {highlightOptions.map((tag) => {
                  const active = form.tags.includes(tag.value);
                  return (
                    <button
                      key={tag.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        set(
                          "tags",
                          active
                            ? form.tags.filter((item) => item !== tag.value)
                            : [...form.tags, tag.value],
                        )
                      }
                      className={cn(
                        "rounded-full border px-3 py-2 text-[11px]",
                        active ? "border-gold bg-champagne/40" : "text-muted-foreground",
                      )}
                    >
                      {localizeHighlightTag(tag.value, locale)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="col-span-full space-y-3 rounded-2xl border border-gold/35 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Label>{t("productImagesField")}</Label>
                <span className="text-[10px] text-muted-foreground">{t("autoCompressHint")}</span>
              </div>
              {form.images.length > 0 && (
                <div className="flex flex-wrap gap-3">
                  {form.images.map((image, index) => (
                    <div key={`${image}-${index}`} className="relative">
                      <img
                        src={image}
                        alt={`${form.code} ${index + 1}`}
                        className={cn(
                          "h-24 w-20 rounded-lg object-cover",
                          index === 0 && "ring-2 ring-gold",
                        )}
                      />
                      {index === 0 && (
                        <span className="absolute inset-x-1 bottom-1 rounded bg-ink/90 px-1 py-0.5 text-center text-[9px] font-bold text-champagne">
                          {ui.primaryPhotoBadge}
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label={`${t("removeItem")} ${index + 1}`}
                        onClick={() =>
                          set(
                            "images",
                            form.images.filter((_, itemIndex) => itemIndex !== index),
                          )
                        }
                        className="absolute -start-1 -top-1 grid size-5 place-items-center rounded-full bg-ink text-ink-foreground"
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2.5">
                <Button
                  type="button"
                  disabled={isBusyImage}
                  onClick={() => setCameraOpen(true)}
                  className="h-11 rounded-xl border border-gold/55 bg-ink px-4 text-xs font-semibold text-champagne hover:bg-ink/90"
                >
                  <Camera className="size-4 text-gold" />
                  {t("takeCameraPhotoBtn")}
                </Button>
                <Button
                  type="button"
                  disabled={isBusyImage}
                  onClick={() => setStudioOpen(true)}
                  className="h-11 rounded-xl border border-gold bg-champagne/45 px-4 text-xs font-bold text-ink hover:bg-champagne/65"
                >
                  <Sparkles className="size-4 text-gold" />
                  {ui.studioEnhanceBtn}
                </Button>
                <Label
                  htmlFor="image-upload"
                  className={cn(
                    "flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed px-4 text-xs font-normal hover:bg-muted",
                    isBusyImage && "pointer-events-none opacity-60",
                  )}
                >
                  <ImagePlus className="size-4" />
                  {compressing
                    ? t("compressingLabel")
                    : upload.isPending
                      ? t("uploadingLabel")
                      : t("uploadFromDeviceBtn")}
                </Label>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  disabled={isBusyImage}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    void handleFileSelected(file);
                    event.target.value = "";
                  }}
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="sr-only"
                  disabled={isBusyImage}
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    void handleFileSelected(file);
                    event.target.value = "";
                  }}
                />
                {isBusyImage && <LoaderCircle className="size-4 animate-spin text-gold" />}
              </div>
              {compressionNote && (
                <p className="rounded-lg border border-gold/35 bg-champagne/20 px-3 py-1.5 text-[11px] font-medium text-ink">
                  {compressionNote}
                </p>
              )}
              <Textarea
                dir="ltr"
                value={imageLink}
                onChange={(event) => setImageLink(event.target.value)}
                placeholder={t("pasteImageLinksPlaceholder")}
                rows={2}
              />
            </div>

            <div className="col-span-full space-y-2.5 rounded-2xl border border-gold/40 bg-champagne/10 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
                    <ShieldCheck className="size-4 text-gold" />
                    <span>{ui.auditTitle}</span>
                  </p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">{ui.auditDesc}</p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  disabled={aiAuditing || aiAnalyzing || aiVoiceLoading}
                  data-testid="quality-audit-btn"
                  onClick={() => void handleQualityAudit()}
                  className="h-9 shrink-0 rounded-full border border-gold bg-ink px-3.5 text-[11px] font-bold text-champagne hover:bg-ink/90"
                >
                  {aiAuditing ? (
                    <>
                      <LoaderCircle className="size-3.5 animate-spin text-gold" />
                      <span>{ui.auditingBtn}</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="size-3.5 text-gold" />
                      <span>{ui.auditBtn}</span>
                    </>
                  )}
                </Button>
              </div>
              {qualityAudit && (
                <div
                  data-testid="quality-audit-result"
                  className={cn(
                    "space-y-2 rounded-xl border p-3 text-xs",
                    qualityAudit.verdict === "ready"
                      ? "border-emerald-500/40 bg-emerald-500/5"
                      : "border-amber-500/45 bg-amber-500/5",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-ink">
                      {qualityAudit.verdict === "ready" ? ui.auditReadyBadge : ui.auditReviewBadge}
                    </span>
                    <span className="rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-extrabold text-gold tabular-nums">
                      {qualityAudit.score}/100
                    </span>
                  </div>
                  {qualityAudit.summary && (
                    <p className="text-[11px] leading-5 text-foreground">{qualityAudit.summary}</p>
                  )}
                  {qualityAudit.issues.length > 0 && (
                    <ul className="space-y-1">
                      {qualityAudit.issues.map((issue, idx) => (
                        <li
                          key={`${issue.area}-${idx}`}
                          className="flex items-start gap-1.5 text-[11px] text-foreground"
                        >
                          <span
                            className={cn(
                              "mt-1 size-2 shrink-0 rounded-full",
                              issue.severity === "high"
                                ? "bg-destructive"
                                : issue.severity === "medium"
                                  ? "bg-amber-500"
                                  : "bg-sky-500",
                            )}
                          />
                          <span>
                            <strong>{issue.area}:</strong> {issue.message}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {qualityAudit.fixes.length > 0 && (
                    <div className="rounded-lg bg-background/80 p-2">
                      <p className="text-[10px] font-extrabold text-gold">{ui.auditFixesHeading}</p>
                      <ul className="mt-1 space-y-0.5 text-[11px] text-muted-foreground">
                        {qualityAudit.fixes.map((fix) => (
                          <li key={fix}>• {fix}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {error && (
              <p
                role="alert"
                className="col-span-full rounded-xl bg-destructive/10 p-3 text-xs text-destructive"
              >
                {error}
              </p>
            )}
            <div className="col-span-full flex gap-3 pt-2">
              <Button
                type="submit"
                size="lg"
                disabled={save.isPending || isBusyImage}
                className="flex-1 rounded-full"
              >
                {save.isPending ? (
                  <>
                    <LoaderCircle className="animate-spin" /> {t("savingLabel")}
                  </>
                ) : (
                  <>
                    <Plus /> {t("saveModelBtn")}
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="rounded-full"
                onClick={() => onOpenChange(false)}
              >
                {t("cancelBtn")}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <CameraCaptureDialog
        open={cameraOpen}
        onOpenChange={setCameraOpen}
        onCapture={(file, info) => uploadProcessedFile(file, info)}
        onFallbackToFileInput={() => cameraInputRef.current?.click()}
      />

      <ProductPhotoStudioDialog
        open={studioOpen}
        onOpenChange={setStudioOpen}
        imageSrc={form.images[0] ?? ""}
        availableImages={form.images}
        productName={form.name}
        token={token}
        onSave={(file, info) => uploadProcessedFile(file, info, true)}
      />
    </>
  );
}
