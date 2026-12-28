import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Camera,
  CameraOff,
  CheckCircle2,
  LoaderCircle,
  Minus,
  Plus,
  Printer,
  ScanLine,
  Search,
  Share2,
  TrendingUp,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { getAdminProductCostMap } from "@/lib/admin.functions";
import { extractScannedProductCode } from "@/lib/barcode";
import type { Product } from "@/lib/catalog";
import { createDirectShopSale } from "@/lib/commerce.functions";
import { formatMarketPrice } from "@/lib/pricing";
import { localizeProductName, type AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";

type PosCopy = {
  title: string;
  desc: string;
  cameraUnavailable: string;
  cameraNoDetector: string;
  scannedSuccess: (code: string) => string;
  scannedNotFound: (code: string) => string;
  cameraPermissionHint: string;
  codeNotFoundToast: string;
  selectProductError: string;
  walkInCustomer: string;
  posWilaya: string;
  posNote: string;
  saleSuccess: (orderNum: string) => string;
  saleError: string;
  shareTitle: (shop: string) => string;
  shareReceiptNum: (num: string) => string;
  shareProduct: (name: string, code: string) => string;
  shareQty: (pcs: number) => string;
  shareTotal: (total: string) => string;
  shareThanks: string;
  shareSubject: (num?: string) => string;
  copiedToast: string;
  shareWhatsappHint: string;
  confirmedTitle: string;
  productLabel: string;
  qtyDeductedLabel: string;
  piecesUnit: (n: number) => string;
  amountPaidLabel: string;
  profitAddedLabel: string;
  printReceiptBtn: string;
  shareReceiptBtn: string;
  sendWaBtn: string;
  newSaleBtn: string;
  stopCameraBtn: string;
  startCameraBtn: string;
  codePlaceholder: string;
  codeAria: string;
  searchBtn: string;
  inStockLabel: string;
  retailBtn: string;
  wholesaleBtn: (n: number) => string;
  qtyWithPieces: (n: number) => string;
  amountDueLabel: string;
  netProfitLabel: string;
  outOfStockBtn: string;
  confirmSaleBtn: (total: string) => string;
};

const POS_COPY: Record<AppLocale, PosCopy> = {
  ar: {
    title: "الكاسة السريعة (بيع بالكود بار)",
    desc: "امسح كود بار / QR بالكاميرا أو اكتب كود الموديل لإتمام البيع وخصم المخزون وتحديث كاسة اليوم فوراً.",
    cameraUnavailable: "الكاميرا غير متاحة على هذا الجهاز — يمكنك كتابة كود الموديل يدوياً.",
    cameraNoDetector:
      "تم تشغيل الكاميرا، لكن هذا المتصفح لا يدعم القراءة التلقائية للباركود — أدخل الكود يدوياً بالأسفل.",
    scannedSuccess: (code) => `تمت قراءة الموديل: ${code}`,
    scannedNotFound: (code) => `تم مسح الكود «${code}» لكن لم يُعثر على موديل مطابق.`,
    cameraPermissionHint: "يرجى السماح بالوصول إلى الكاميرا أو كتابة كود الموديل يدوياً.",
    codeNotFoundToast: "لم يتم العثور على موديل بهذا الكود",
    selectProductError: "اختر منتجاً أولاً",
    walkInCustomer: "زبون المحل",
    posWilaya: "بيع مباشر — كاسة سريعة",
    posNote: "بيع سريع بالكود بار (POS)",
    saleSuccess: (num) => `تم تسجيل البيع السريع (${num}) وإضافته لكاسة اليوم`,
    saleError: "تعذر تسجيل عملية البيع",
    shareTitle: (shop) => `🧾 وصل بيع سريع — ${shop}`,
    shareReceiptNum: (num) => `رقم الوصل: ${num}`,
    shareProduct: (name, code) => `المنتج: ${name} (${code})`,
    shareQty: (pcs) => `الكمية: ${pcs} قطعة`,
    shareTotal: (total) => `المبلغ الإجمالي: ${total}`,
    shareThanks: "شكراً لتسوقكم معنا! ✨",
    shareSubject: (num) => `وصل ${num ?? ""}`,
    copiedToast: "تم نسخ تفاصيل الوصل للمشاركة",
    shareWhatsappHint: "يمكنك مشاركة الوصل عبر واتساب",
    confirmedTitle: "تم تأكيد البيع بنجاح",
    productLabel: "المنتج",
    qtyDeductedLabel: "الكمية المخصومة",
    piecesUnit: (n) => `${n} قطعة`,
    amountPaidLabel: "المبلغ المقبوض",
    profitAddedLabel: "الفائدة المضافة للكاسة",
    printReceiptBtn: "طباعة وصل بيع",
    shareReceiptBtn: "مشاركة الوصل",
    sendWaBtn: "إرسال الوصل عبر واتساب",
    newSaleBtn: "عملية بيع سريعة جديدة",
    stopCameraBtn: "إيقاف الكاميرا",
    startCameraBtn: "فتح كاميرا الهاتف لمسح كود بار / QR",
    codePlaceholder: "أو اكتب كود الموديل أو باركود المصنع (مثل HM-1042)...",
    codeAria: "كود الموديل",
    searchBtn: "بحث",
    inStockLabel: "المتوفر في المخزون:",
    retailBtn: "قطعة (تجزئة)",
    wholesaleBtn: (n) => `سيري (${n})`,
    qtyWithPieces: (n) => `الكمية (${n} قطعة)`,
    amountDueLabel: "المبلغ المطلوب",
    netProfitLabel: "صافي الفائدة",
    outOfStockBtn: "الكمية غير متوفرة في المخزون",
    confirmSaleBtn: (total) => `تأكيد البيع السريع · ${total}`,
  },
  fr: {
    title: "Caisse Rapide (Vente par Code-barres)",
    desc: "Scannez le code-barres / QR par caméra ou saisissez le code modèle pour encaisser, déduire le stock et mettre à jour la caisse.",
    cameraUnavailable:
      "Caméra indisponible sur cet appareil — saisissez le code modèle manuellement.",
    cameraNoDetector:
      "Caméra activée, mais ce navigateur ne prend pas en charge la lecture auto des codes-barres — saisissez le code ci-dessous.",
    scannedSuccess: (code) => `Modèle lu : ${code}`,
    scannedNotFound: (code) => `Code « ${code} » scanné mais aucun modèle correspondant trouvé.`,
    cameraPermissionHint:
      "Veuillez autoriser l'accès caméra ou saisir le code modèle manuellement.",
    codeNotFoundToast: "Aucun modèle trouvé avec ce code",
    selectProductError: "Veuillez d'abord sélectionner un produit",
    walkInCustomer: "Client boutique",
    posWilaya: "Vente directe — Caisse rapide",
    posNote: "Vente rapide code-barres (POS)",
    saleSuccess: (num) => `Vente rapide (${num}) enregistrée et ajoutée à la caisse du jour`,
    saleError: "Impossible d'enregistrer la vente",
    shareTitle: (shop) => `🧾 Reçu caisse rapide — ${shop}`,
    shareReceiptNum: (num) => `N° de reçu : ${num}`,
    shareProduct: (name, code) => `Produit : ${name} (${code})`,
    shareQty: (pcs) => `Quantité : ${pcs} pcs`,
    shareTotal: (total) => `Montant total : ${total}`,
    shareThanks: "Merci pour votre achat ! ✨",
    shareSubject: (num) => `Reçu ${num ?? ""}`,
    copiedToast: "Détails du reçu copiés pour le partage",
    shareWhatsappHint: "Vous pouvez partager le reçu via WhatsApp",
    confirmedTitle: "Vente confirmée avec succès",
    productLabel: "Produit",
    qtyDeductedLabel: "Quantité déduite",
    piecesUnit: (n) => `${n} pcs`,
    amountPaidLabel: "Montant encaissé",
    profitAddedLabel: "Bénéfice ajouté en caisse",
    printReceiptBtn: "Imprimer le reçu",
    shareReceiptBtn: "Partager le reçu",
    sendWaBtn: "Envoyer sur WhatsApp",
    newSaleBtn: "Nouvelle vente rapide",
    stopCameraBtn: "Arrêter la caméra",
    startCameraBtn: "Ouvrir la caméra pour scanner Code-barres / QR",
    codePlaceholder: "Ou tapez le code modèle ou code-barres (ex : HM-1042)...",
    codeAria: "Code modèle",
    searchBtn: "Chercher",
    inStockLabel: "Stock disponible :",
    retailBtn: "Pièce (Détail)",
    wholesaleBtn: (n) => `Série (${n})`,
    qtyWithPieces: (n) => `Quantité (${n} pcs)`,
    amountDueLabel: "Montant dû",
    netProfitLabel: "Bénéfice net",
    outOfStockBtn: "Quantité indisponible en stock",
    confirmSaleBtn: (total) => `Confirmer la vente · ${total}`,
  },
  en: {
    title: "Quick POS (Barcode Checkout)",
    desc: "Scan a barcode / QR code with the camera or type the model code to complete the sale, deduct stock, and update today's register.",
    cameraUnavailable: "Camera is unavailable on this device — enter the model code manually.",
    cameraNoDetector:
      "Camera started, but this browser doesn't support automatic barcode reading — enter the code below.",
    scannedSuccess: (code) => `Model scanned: ${code}`,
    scannedNotFound: (code) => `Scanned «${code}» but no matching model was found.`,
    cameraPermissionHint: "Please allow camera access or type the model code manually.",
    codeNotFoundToast: "No model found with this code",
    selectProductError: "Please select a product first",
    walkInCustomer: "Walk-in Customer",
    posWilaya: "Direct Sale — Quick POS",
    posNote: "Quick barcode sale (POS)",
    saleSuccess: (num) => `Quick sale (${num}) recorded and added to today's register`,
    saleError: "Could not record the sale",
    shareTitle: (shop) => `🧾 Quick Sale Receipt — ${shop}`,
    shareReceiptNum: (num) => `Receipt No.: ${num}`,
    shareProduct: (name, code) => `Product: ${name} (${code})`,
    shareQty: (pcs) => `Quantity: ${pcs} pcs`,
    shareTotal: (total) => `Total Amount: ${total}`,
    shareThanks: "Thank you for shopping with us! ✨",
    shareSubject: (num) => `Receipt ${num ?? ""}`,
    copiedToast: "Receipt details copied for sharing",
    shareWhatsappHint: "You can share the receipt via WhatsApp",
    confirmedTitle: "Sale Confirmed Successfully",
    productLabel: "Product",
    qtyDeductedLabel: "Stock Deducted",
    piecesUnit: (n) => `${n} pcs`,
    amountPaidLabel: "Amount Collected",
    profitAddedLabel: "Profit Added to Register",
    printReceiptBtn: "Print Receipt",
    shareReceiptBtn: "Share Receipt",
    sendWaBtn: "Send via WhatsApp",
    newSaleBtn: "New Quick Sale",
    stopCameraBtn: "Stop Camera",
    startCameraBtn: "Open Camera to Scan Barcode / QR",
    codePlaceholder: "Or type model code / factory barcode (e.g. HM-1042)...",
    codeAria: "Model code",
    searchBtn: "Search",
    inStockLabel: "In stock:",
    retailBtn: "Piece (Retail)",
    wholesaleBtn: (n) => `Series (${n})`,
    qtyWithPieces: (n) => `Quantity (${n} pcs)`,
    amountDueLabel: "Amount Due",
    netProfitLabel: "Net Profit",
    outOfStockBtn: "Insufficient stock",
    confirmSaleBtn: (total) => `Confirm Quick Sale · ${total}`,
  },
  tr: {
    title: "Hızlı Kasa POS (Barkodlu Satış)",
    desc: "Satışı tamamlamak, stoktan düşmek ve günlük kasayı anında güncellemek için kamerayla barkod / QR okutun veya model kodunu yazın.",
    cameraUnavailable: "Bu cihazda kamera kullanılamıyor — model kodunu elle yazabilirsiniz.",
    cameraNoDetector:
      "Kamera açıldı ancak bu tarayıcı otomatik barkod okumayı desteklemiyor — kodu aşağıya elle girin.",
    scannedSuccess: (code) => `Model okundu: ${code}`,
    scannedNotFound: (code) => `«${code}» kodu okundu ancak eşleşen model bulunamadı.`,
    cameraPermissionHint: "Lütfen kamera erişimine izin verin veya model kodunu elle yazın.",
    codeNotFoundToast: "Bu koda sahip model bulunamadı",
    selectProductError: "Önce bir ürün seçin",
    walkInCustomer: "Mağaza Müşterisi",
    posWilaya: "Doğrudan Satış — Hızlı POS",
    posNote: "Barkodlu hızlı satış (POS)",
    saleSuccess: (num) => `Hızlı satış (${num}) kaydedildi ve günlük kasaya eklendi`,
    saleError: "Satış işlemi kaydedilemedi",
    shareTitle: (shop) => `🧾 Hızlı Satış Fişi — ${shop}`,
    shareReceiptNum: (num) => `Fiş No: ${num}`,
    shareProduct: (name, code) => `Ürün: ${name} (${code})`,
    shareQty: (pcs) => `Adet: ${pcs} adet`,
    shareTotal: (total) => `Toplam Tutar: ${total}`,
    shareThanks: "Bizimle alışveriş yaptığınız için teşekkürler! ✨",
    shareSubject: (num) => `Fiş ${num ?? ""}`,
    copiedToast: "Fiş detayları paylaşım için kopyalandı",
    shareWhatsappHint: "Fişi WhatsApp üzerinden paylaşabilirsiniz",
    confirmedTitle: "Satış Başarıyla Onaylandı",
    productLabel: "Ürün",
    qtyDeductedLabel: "Stoktan Düşülen",
    piecesUnit: (n) => `${n} adet`,
    amountPaidLabel: "Tahsil Edilen Tutar",
    profitAddedLabel: "Kasaya Eklenen Kâr",
    printReceiptBtn: "Fişi Yazdır",
    shareReceiptBtn: "Fişi Paylaş",
    sendWaBtn: "WhatsApp ile Gönder",
    newSaleBtn: "Yeni Hızlı Satış",
    stopCameraBtn: "Kamerayı Durdur",
    startCameraBtn: "Barkod / QR Okutmak İçin Kamerayı Aç",
    codePlaceholder: "Veya model ya da fabrika barkodunu yazın (ör. HM-1042)...",
    codeAria: "Model kodu",
    searchBtn: "Ara",
    inStockLabel: "Mevcut stok:",
    retailBtn: "Adet (Perakende)",
    wholesaleBtn: (n) => `Seri (${n})`,
    qtyWithPieces: (n) => `Miktar (${n} adet)`,
    amountDueLabel: "Ödenecek Tutar",
    netProfitLabel: "Net Kâr",
    outOfStockBtn: "Stokta yeterli miktar yok",
    confirmSaleBtn: (total) => `Hızlı Satışı Onayla · ${total}`,
  },
  zh: {
    title: "快捷 POS 收银（扫码销售）",
    desc: "使用相机扫描条形码/二维码，或输入型号代码，立即完成收银、扣减库存并更新今日收银台。",
    cameraUnavailable: "此设备无法使用相机 — 请手动输入型号代码。",
    cameraNoDetector: "相机已开启，但此浏览器不支持自动识别条形码 — 请在下方手动输入代码。",
    scannedSuccess: (code) => `已识别型号：${code}`,
    scannedNotFound: (code) => `已扫描 «${code}»，但未找到匹配型号。`,
    cameraPermissionHint: "请允许访问相机或手动输入型号代码。",
    codeNotFoundToast: "未找到该代码的型号",
    selectProductError: "请先选择商品",
    walkInCustomer: "到店顾客",
    posWilaya: "门店直售 — 快捷 POS",
    posNote: "快捷扫码销售 (POS)",
    saleSuccess: (num) => `已记录快捷销售 (${num}) 并计入今日收银台`,
    saleError: "无法记录此次销售",
    shareTitle: (shop) => `🧾 快捷销售小票 — ${shop}`,
    shareReceiptNum: (num) => `单号：${num}`,
    shareProduct: (name, code) => `商品：${name} (${code})`,
    shareQty: (pcs) => `数量：${pcs} 件`,
    shareTotal: (total) => `总金额：${total}`,
    shareThanks: "感谢惠顾！✨",
    shareSubject: (num) => `小票 ${num ?? ""}`,
    copiedToast: "已复制小票详情以供分享",
    shareWhatsappHint: "您可以通过 WhatsApp 分享小票",
    confirmedTitle: "销售确认成功",
    productLabel: "商品",
    qtyDeductedLabel: "已扣减库存",
    piecesUnit: (n) => `${n} 件`,
    amountPaidLabel: "实收金额",
    profitAddedLabel: "计入收银台利润",
    printReceiptBtn: "打印小票",
    shareReceiptBtn: "分享小票",
    sendWaBtn: "通过 WhatsApp 发送",
    newSaleBtn: "开始新快捷销售",
    stopCameraBtn: "关闭相机",
    startCameraBtn: "打开手机相机扫描条形码 / 二维码",
    codePlaceholder: "或输入型号代码 / 厂商条形码（如 HM-1042）...",
    codeAria: "型号代码",
    searchBtn: "搜索",
    inStockLabel: "当前库存：",
    retailBtn: "单件（零售）",
    wholesaleBtn: (n) => `整手（${n} 件）`,
    qtyWithPieces: (n) => `数量（${n} 件）`,
    amountDueLabel: "应收金额",
    netProfitLabel: "净利润",
    outOfStockBtn: "库存数量不足",
    confirmSaleBtn: (total) => `确认快捷收银 · ${total}`,
  },
};

type BarcodeDetectorLike = {
  detect: (source: ImageBitmapSource) => Promise<Array<{ rawValue?: string }>>;
};

type CompletedReceipt = {
  orderNumber: string;
  productName: string;
  productCode: string;
  quantity: number;
  saleMode: "retail" | "wholesale";
  totalPieces: number;
  totalAmountDzd: number;
  netProfitDzd: number | null;
};

export function QuickBarcodePosDialog({
  open,
  onOpenChange,
  token,
  products,
  shopName,
  canViewProfitAndCost = false,
  onSaleCompleted,
  onOpenPrintReceipt,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  token: string;
  products: Product[];
  shopName?: string | undefined;
  canViewProfitAndCost?: boolean;
  onSaleCompleted: (result: { orderNumber: string; products: Product[] }) => void;
  onOpenPrintReceipt: (orderNumber: string) => void;
}) {
  const { locale, dir, t } = useLanguage();
  const copy = POS_COPY[locale] ?? POS_COPY.ar;
  const fmtDzd = (amount: number) => formatMarketPrice(amount, "DZD", locale);

  const costMapFn = useServerFn(getAdminProductCostMap);
  const saleFn = useServerFn(createDirectShopSale);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scanTimerRef = useRef<number | null>(null);

  const [invMap, setInvMap] = useState<
    Record<string, { stockQty: number; purchaseCostDzd: number | null }>
  >({});
  const [codeInput, setCodeInput] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [saleMode, setSaleMode] = useState<"retail" | "wholesale">("retail");
  const [quantity, setQuantity] = useState(1);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraNote, setCameraNote] = useState("");
  const [receipt, setReceipt] = useState<CompletedReceipt | null>(null);

  const stopCamera = useCallback(() => {
    if (scanTimerRef.current !== null) {
      window.clearInterval(scanTimerRef.current);
      scanTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    if (!open) {
      stopCamera();
      setCodeInput("");
      setSelectedProduct(null);
      setQuantity(1);
      setCameraNote("");
      setReceipt(null);
      return;
    }
    let active = true;
    void costMapFn({ data: { token } })
      .then((map) => {
        if (active) setInvMap(map);
      })
      .catch(() => {
        // Ignore gracefully; fallback defaults will be used
      });
    return () => {
      active = false;
      stopCamera();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, token]);

  const matchProductByCode = useCallback(
    (rawValue: string): Product | null => {
      const cleaned = rawValue.trim();
      if (!cleaned) return null;
      const candidate = extractScannedProductCode(cleaned);
      return (
        products.find((p) => p.code.toUpperCase() === candidate) ??
        products.find((p) => p.code.toUpperCase() === cleaned.toUpperCase()) ??
        products.find((p) => p.id === cleaned) ??
        null
      );
    },
    [products],
  );

  const selectMatchedProduct = useCallback((product: Product) => {
    setSelectedProduct(product);
    setCodeInput(product.code);
    setSaleMode(product.sale_mode === "wholesale" ? "wholesale" : "retail");
    setQuantity(1);
    setReceipt(null);
  }, []);

  const startCameraScan = async () => {
    setCameraNote("");
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
      setCameraNote(copy.cameraUnavailable);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      const DetectorCtor = (
        window as unknown as {
          BarcodeDetector?: new (opts?: { formats?: string[] }) => BarcodeDetectorLike;
        }
      ).BarcodeDetector;

      if (!DetectorCtor) {
        setCameraNote(copy.cameraNoDetector);
        return;
      }

      let detector: BarcodeDetectorLike;
      try {
        detector = new DetectorCtor({
          formats: ["qr_code", "ean_13", "ean_8", "code_128", "code_39", "upc_a", "upc_e"],
        });
      } catch {
        detector = new DetectorCtor();
      }
      scanTimerRef.current = window.setInterval(() => {
        const video = videoRef.current;
        if (!video || video.readyState < 2) return;
        void detector
          .detect(video)
          .then((barcodes) => {
            const first = barcodes.find((b) => b.rawValue && b.rawValue.trim());
            if (!first?.rawValue) return;
            const found = matchProductByCode(first.rawValue);
            if (found) {
              stopCamera();
              selectMatchedProduct(found);
              toast.success(copy.scannedSuccess(found.code));
            } else {
              setCodeInput(first.rawValue.trim());
              setCameraNote(copy.scannedNotFound(first.rawValue));
            }
          })
          .catch(() => {
            // Skip frame read errors
          });
      }, 450);
    } catch {
      stopCamera();
      setCameraNote(copy.cameraPermissionHint);
    }
  };

  const suggestions = useMemo(() => {
    const q = codeInput.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products
      .filter((p) => p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [codeInput, products]);

  const handleLookupSubmit = (event: FormEvent) => {
    event.preventDefault();
    const matched = matchProductByCode(codeInput);
    if (matched) {
      selectMatchedProduct(matched);
      return;
    }
    if (suggestions.length === 1) {
      selectMatchedProduct(suggestions[0]!);
      return;
    }
    toast.error(copy.codeNotFoundToast);
  };

  const invEntry = selectedProduct
    ? (invMap[selectedProduct.code.toUpperCase()] ?? {
        stockQty: selectedProduct.status === "out_of_stock" ? 0 : 24,
        purchaseCostDzd: canViewProfitAndCost
          ? Math.round(selectedProduct.unit_price * 0.65)
          : null,
      })
    : null;

  const showProfit = Boolean(
    canViewProfitAndCost &&
    invEntry?.purchaseCostDzd !== null &&
    invEntry?.purchaseCostDzd !== undefined,
  );
  const allowSwitchMode = selectedProduct?.sale_mode === "both";
  const effectiveUnitPrice = selectedProduct
    ? saleMode === "wholesale"
      ? (selectedProduct.wholesale_price ??
        selectedProduct.unit_price * Math.max(1, selectedProduct.pieces_per_series))
      : (selectedProduct.retail_price ?? selectedProduct.unit_price)
    : 0;
  const piecesPerUnit =
    selectedProduct && saleMode === "wholesale"
      ? Math.max(1, selectedProduct.pieces_per_series)
      : 1;
  const totalPieces = quantity * piecesPerUnit;
  const totalAmountDzd = Math.round(effectiveUnitPrice * quantity);
  const totalCostDzd = showProfit ? Math.round((invEntry?.purchaseCostDzd ?? 0) * totalPieces) : 0;
  const netProfitDzd = showProfit ? totalAmountDzd - totalCostDzd : null;
  const maxStock = invEntry?.stockQty ?? 0;

  const saleMutation = useMutation({
    mutationFn: async () => {
      if (!selectedProduct) throw new Error(copy.selectProductError);
      return saleFn({
        data: {
          token,
          sale: {
            customerName: copy.walkInCustomer,
            customerPhone: "",
            wilaya: copy.posWilaya,
            paidAmount: totalAmountDzd,
            note: copy.posNote,
            items: [{ code: selectedProduct.code, saleMode, quantity }],
          },
        },
      });
    },
    onSuccess: (res) => {
      if (!selectedProduct) return;
      const localizedName = localizeProductName(selectedProduct, locale);
      setReceipt({
        orderNumber: res.orderNumber,
        productName: localizedName,
        productCode: selectedProduct.code,
        quantity,
        saleMode,
        totalPieces,
        totalAmountDzd,
        netProfitDzd,
      });
      setInvMap((prev) => {
        const key = selectedProduct.code.toUpperCase();
        const curr = prev[key];
        if (!curr) return prev;
        return {
          ...prev,
          [key]: { ...curr, stockQty: Math.max(0, curr.stockQty - totalPieces) },
        };
      });
      onSaleCompleted({ orderNumber: res.orderNumber, products: res.products });
      toast.success(copy.saleSuccess(res.orderNumber));
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : copy.saleError);
    },
  });

  const shareReceiptText = receipt
    ? [
        copy.shareTitle(shopName ?? t("mallName")),
        copy.shareReceiptNum(receipt.orderNumber),
        copy.shareProduct(receipt.productName, receipt.productCode),
        copy.shareQty(receipt.totalPieces),
        copy.shareTotal(fmtDzd(receipt.totalAmountDzd)),
        copy.shareThanks,
      ].join("\n")
    : "";

  const handleShareReceipt = async () => {
    if (!shareReceiptText) return;
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: copy.shareSubject(receipt?.orderNumber),
          text: shareReceiptText,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard?.writeText(shareReceiptText);
      toast.success(copy.copiedToast);
    } catch {
      toast.info(copy.shareWhatsappHint);
    }
  };

  const selectedLocalizedName = selectedProduct ? localizeProductName(selectedProduct, locale) : "";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={dir}
        className="max-h-[92dvh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl border-gold/50 bg-background p-4 sm:max-w-lg sm:p-6"
      >
        <DialogHeader className="text-start">
          <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-ink">
            <ScanLine className="size-5 text-gold" />
            {copy.title}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            {copy.desc}
          </DialogDescription>
        </DialogHeader>

        {receipt ? (
          <div className="mt-3 space-y-4 rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
            <CheckCircle2 className="mx-auto size-11 text-emerald-600" />
            <div>
              <p className="text-base font-extrabold text-ink">{copy.confirmedTitle}</p>
              <p dir="ltr" className="mt-1 text-xs font-bold tracking-wider text-gold">
                {receipt.orderNumber}
              </p>
            </div>
            <div className="space-y-1.5 rounded-xl border bg-card p-3.5 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{copy.productLabel}</span>
                <span className="font-bold">{receipt.productName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{copy.qtyDeductedLabel}</span>
                <span className="font-bold tabular-nums">
                  {copy.piecesUnit(receipt.totalPieces)}
                </span>
              </div>
              <div className="flex justify-between border-t pt-1.5">
                <span className="font-bold">{copy.amountPaidLabel}</span>
                <span className="font-extrabold text-ink tabular-nums">
                  {fmtDzd(receipt.totalAmountDzd)}
                </span>
              </div>
              {showProfit && receipt.netProfitDzd !== null && (
                <div className="flex justify-between">
                  <span className="text-emerald-700 dark:text-emerald-300">
                    {copy.profitAddedLabel}
                  </span>
                  <span className="font-extrabold text-emerald-600 tabular-nums dark:text-emerald-400">
                    {fmtDzd(receipt.netProfitDzd)}
                  </span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                onClick={() => {
                  onOpenChange(false);
                  onOpenPrintReceipt(receipt.orderNumber);
                }}
                className="h-11 rounded-full bg-ink text-xs font-bold text-champagne hover:bg-ink/90"
              >
                <Printer className="size-4 text-gold" /> {copy.printReceiptBtn}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => void handleShareReceipt()}
                className="h-11 rounded-full border-gold text-xs font-bold text-ink hover:bg-champagne/30"
              >
                <Share2 className="size-4 text-gold" /> {copy.shareReceiptBtn}
              </Button>
            </div>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(shareReceiptText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center justify-center rounded-full bg-[#1f8a4c] px-5 text-xs font-bold text-white hover:opacity-90"
            >
              {copy.sendWaBtn}
            </a>

            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setReceipt(null);
                setSelectedProduct(null);
                setCodeInput("");
                setQuantity(1);
              }}
              className="w-full rounded-full text-xs font-bold"
            >
              {copy.newSaleBtn}
            </Button>
          </div>
        ) : (
          <div className="mt-2 space-y-4">
            {/* Camera Scanner Area */}
            <div className="overflow-hidden rounded-2xl border border-gold/40 bg-ink text-champagne">
              {cameraActive ? (
                <div className="relative">
                  <video ref={videoRef} playsInline muted className="h-48 w-full object-cover" />
                  <div className="pointer-events-none absolute inset-6 rounded-xl border-2 border-gold/85 shadow-[0_0_0_999px_rgba(0,0,0,0.28)]" />
                  <Button
                    type="button"
                    size="sm"
                    onClick={stopCamera}
                    className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-gold/60 bg-ink/90 text-xs text-champagne"
                  >
                    <CameraOff className="size-3.5 text-gold" /> {copy.stopCameraBtn}
                  </Button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => void startCameraScan()}
                  className="flex w-full items-center justify-center gap-2.5 px-4 py-4 text-xs font-bold text-champagne transition hover:bg-white/5"
                >
                  <Camera className="size-5 text-gold" />
                  <span>{copy.startCameraBtn}</span>
                </button>
              )}
            </div>

            {cameraNote && (
              <p className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200">
                {cameraNote}
              </p>
            )}

            {/* Manual Code Lookup */}
            <form onSubmit={handleLookupSubmit} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder={copy.codePlaceholder}
                  aria-label={copy.codeAria}
                  className="h-11 rounded-full border-gold/50 pe-10 text-xs font-semibold"
                />
              </div>
              <Button
                type="submit"
                className="h-11 rounded-full bg-ink px-4 text-xs font-bold text-champagne hover:bg-ink/90"
              >
                {copy.searchBtn}
              </Button>
            </form>

            {/* Quick Suggestion Chips */}
            {!selectedProduct && suggestions.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectMatchedProduct(item)}
                    className="rounded-full border border-gold/40 bg-champagne/20 px-3 py-1 text-[11px] font-bold text-ink transition hover:bg-champagne/50"
                  >
                    <span dir="ltr">{item.code}</span> ·{" "}
                    {localizeProductName(item, locale).slice(0, 18)}
                  </button>
                ))}
              </div>
            )}

            {/* Selected Product Quick Sale Card */}
            {selectedProduct && invEntry && (
              <div className="space-y-3 rounded-2xl border-2 border-gold/55 bg-card p-3.5 shadow-sm">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedProduct.images[0]}
                    alt={selectedLocalizedName}
                    className="size-16 shrink-0 rounded-xl border border-gold/35 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p dir="ltr" className="text-[10px] font-bold text-gold">
                      {selectedProduct.code}
                    </p>
                    <h3 className="truncate text-sm font-extrabold text-ink">
                      {selectedLocalizedName}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">
                      {copy.inStockLabel}{" "}
                      <strong className={maxStock > 0 ? "text-foreground" : "text-destructive"}>
                        {copy.piecesUnit(maxStock)}
                      </strong>
                    </p>
                  </div>
                </div>

                {allowSwitchMode && (
                  <div className="grid grid-cols-2 gap-2">
                    {(["retail", "wholesale"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setSaleMode(m);
                          setQuantity(1);
                        }}
                        className={cn(
                          "h-9 rounded-xl border text-xs font-bold transition",
                          saleMode === m
                            ? "border-gold bg-ink text-champagne"
                            : "border-border text-muted-foreground",
                        )}
                      >
                        {m === "retail"
                          ? copy.retailBtn
                          : copy.wholesaleBtn(selectedProduct.pieces_per_series)}
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between rounded-xl bg-muted/60 px-3 py-2">
                  <span className="text-xs font-bold">{copy.qtyWithPieces(totalPieces)}</span>
                  <div className="flex items-center gap-2" dir="ltr">
                    <Button
                      type="button"
                      size="icon-sm"
                      variant="outline"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="size-8 rounded-full"
                    >
                      <Minus className="size-3.5" />
                    </Button>
                    <span className="w-7 text-center text-sm font-extrabold tabular-nums">
                      {quantity}
                    </span>
                    <Button
                      type="button"
                      size="icon-sm"
                      variant="outline"
                      onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                      disabled={totalPieces + piecesPerUnit > maxStock}
                      className="size-8 rounded-full"
                    >
                      <Plus className="size-3.5" />
                    </Button>
                  </div>
                </div>

                <div
                  className={cn("grid gap-2 text-xs", showProfit ? "grid-cols-2" : "grid-cols-1")}
                >
                  <div className="rounded-xl border bg-background p-2.5 text-center">
                    <p className="text-[10px] text-muted-foreground">{copy.amountDueLabel}</p>
                    <p className="mt-0.5 text-base font-extrabold text-ink tabular-nums">
                      {fmtDzd(totalAmountDzd)}
                    </p>
                  </div>
                  {showProfit && netProfitDzd !== null && (
                    <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-2.5 text-center">
                      <p className="flex items-center justify-center gap-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                        <TrendingUp className="size-3" /> {copy.netProfitLabel}
                      </p>
                      <p className="mt-0.5 text-base font-black text-emerald-600 tabular-nums dark:text-emerald-400">
                        {fmtDzd(netProfitDzd)}
                      </p>
                    </div>
                  )}
                </div>

                <Button
                  type="button"
                  size="lg"
                  disabled={saleMutation.isPending || maxStock < totalPieces}
                  onClick={() => saleMutation.mutate()}
                  className="h-12 w-full rounded-full border-2 border-gold bg-ink text-sm font-extrabold text-champagne shadow-md hover:bg-ink/90"
                >
                  {saleMutation.isPending ? (
                    <LoaderCircle className="size-4 animate-spin text-gold" />
                  ) : maxStock < totalPieces ? (
                    copy.outOfStockBtn
                  ) : (
                    copy.confirmSaleBtn(fmtDzd(totalAmountDzd))
                  )}
                </Button>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
