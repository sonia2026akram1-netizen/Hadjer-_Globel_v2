import { jsPDF } from "jspdf";
import type { OrderReceipt } from "./catalog";
import type { TrackingRecord } from "./commerce-shared";
import { getProductShop, getShopById } from "./mall";
import { localizeShop, type AppLocale } from "./translations";

export type OfficialInvoiceItem = {
  code: string;
  name: string;
  quantity: number;
  unitLabel?: string | undefined;
  unitPrice: number;
  lineTotal: number;
};

export type OfficialInvoiceData = {
  invoiceNumber: string;
  orderNumber: string;
  trackingNumber?: string | undefined;
  createdAt: string;
  shopName: string;
  commercialRegister?: string | undefined;
  shopPhone?: string | undefined;
  shopCity?: string | undefined;
  customerName: string;
  customerPhone: string;
  wilaya: string;
  fullAddress: string;
  items: OfficialInvoiceItem[];
  itemsSubtotal: number;
  shippingCost: number;
  grandTotal: number;
  currency: string;
  carrier?: string | undefined;
  paymentMethodLabel: string;
};

export const INVOICE_COPY = {
  ar: {
    triggerBtn: "طباعة / تحميل الفاتورة 🖨️",
    dialogTitle: "معاينة الفاتورة الرسمية",
    dialogDesc: "جاهزة للطباعة بمقاس A4 أو الورق الحراري 80mm أو الحفظ كملف PDF / صورة.",
    paperA4: "مقاس A4 رسمي",
    paperThermal: "حراري 80mm",
    mallTitle: "هاجر مول العالمي",
    mallSubtitle: "Hadjer Global Mall",
    invoiceHeading: "فاتورة طلب رسمية",
    invoiceNumberLabel: "رقم الفاتورة",
    orderNumberLabel: "رقم الطلب",
    dateTimeLabel: "التاريخ والوقت",
    shopLabel: "المحل التجاري",
    rcLabel: "السجل التجاري",
    customerSection: "بيانات الزبون والتوصيل",
    customerNameLabel: "الاسم الكامل",
    phoneLabel: "رقم الهاتف",
    wilayaLabel: "الولاية / المدينة",
    addressLabel: "العنوان الكامل",
    paymentLabel: "طريقة الدفع",
    colProduct: "المنتج",
    colQty: "الكمية",
    colUnitPrice: "سعر الوحدة",
    colTotal: "الإجمالي",
    subtotalLabel: "مجموع السلع",
    deliveryLabel: "تكلفة التوصيل",
    freeDelivery: "مجاني",
    grandTotalLabel: "المبلغ الإجمالي المستحق للدفع",
    thankYouNote:
      "شكراً لتسوقكم من هاجر مول العالمي — هذه الفاتورة صادرة إلكترونياً ومعتمدة للتوصيل.",
    printNowBtn: "طباعة الآن",
    saveAsBtn: "حفظ كـ PDF / صورة",
    savePdfOption: "حفظ كملف PDF (A4)",
    savePngOption: "حفظ كصورة عالية الدقة (PNG)",
    savedPdfToast: "تم تحميل الفاتورة بصيغة PDF ✓",
    savedPngToast: "تم تحميل الفاتورة كصورة PNG ✓",
    saveFailedToast: "تعذر تجهيز ملف الفاتورة، يرجى استخدام خيار الطباعة.",
    codPayment: "الدفع عند الاستلام",
    manualPayment: "دفع / تأكيد إلكتروني مسبق",
    pieceLabel: "قطعة",
    seriesLabel: "سيري",
  },
  fr: {
    triggerBtn: "Imprimer / Télécharger la facture 🖨️",
    dialogTitle: "Aperçu de la facture officielle",
    dialogDesc: "Prête à imprimer (A4 ou ticket thermique 80mm) ou enregistrer en PDF / image.",
    paperA4: "Format A4",
    paperThermal: "Thermique 80mm",
    mallTitle: "Hadjer Global Mall",
    mallSubtitle: "هاجر مول العالمي",
    invoiceHeading: "FACTURE OFFICIELLE",
    invoiceNumberLabel: "N° Facture",
    orderNumberLabel: "N° Commande",
    dateTimeLabel: "Date et heure",
    shopLabel: "Boutique",
    rcLabel: "Registre de commerce",
    customerSection: "Coordonnées client & livraison",
    customerNameLabel: "Nom complet",
    phoneLabel: "Téléphone",
    wilayaLabel: "Wilaya / Ville",
    addressLabel: "Adresse complète",
    paymentLabel: "Paiement",
    colProduct: "Produit",
    colQty: "Qté",
    colUnitPrice: "Prix unitaire",
    colTotal: "Total",
    subtotalLabel: "Sous-total articles",
    deliveryLabel: "Frais de livraison",
    freeDelivery: "Gratuit",
    grandTotalLabel: "Total général à payer",
    thankYouNote: "Merci pour votre confiance — Facture générée par Hadjer Global Mall.",
    printNowBtn: "Imprimer maintenant",
    saveAsBtn: "Enregistrer PDF / Image",
    savePdfOption: "Enregistrer en PDF (A4)",
    savePngOption: "Enregistrer en Image (PNG)",
    savedPdfToast: "Facture PDF téléchargée ✓",
    savedPngToast: "Facture image PNG téléchargée ✓",
    saveFailedToast: "Impossible de générer le fichier. Utilisez l'impression directe.",
    codPayment: "Paiement à la livraison",
    manualPayment: "Paiement / confirmation préalable",
    pieceLabel: "pièce",
    seriesLabel: "série",
  },
  en: {
    triggerBtn: "Print / Download Invoice 🖨️",
    dialogTitle: "Official Invoice Preview",
    dialogDesc: "Ready to print (A4 or 80mm thermal) or save as a PDF / image.",
    paperA4: "A4 Format",
    paperThermal: "80mm Thermal",
    mallTitle: "Hadjer Global Mall",
    mallSubtitle: "هاجر مول العالمي",
    invoiceHeading: "OFFICIAL INVOICE",
    invoiceNumberLabel: "Invoice No.",
    orderNumberLabel: "Order No.",
    dateTimeLabel: "Date & Time",
    shopLabel: "Merchant Shop",
    rcLabel: "Commercial Reg.",
    customerSection: "Customer & Delivery Details",
    customerNameLabel: "Full Name",
    phoneLabel: "Phone",
    wilayaLabel: "Province / City",
    addressLabel: "Full Address",
    paymentLabel: "Payment Method",
    colProduct: "Product",
    colQty: "Qty",
    colUnitPrice: "Unit Price",
    colTotal: "Total",
    subtotalLabel: "Items Subtotal",
    deliveryLabel: "Delivery Fee",
    freeDelivery: "Free",
    grandTotalLabel: "Total Amount Due",
    thankYouNote: "Thank you for shopping with Hadjer Global Mall — Official order invoice.",
    printNowBtn: "Print Now",
    saveAsBtn: "Save as PDF / Image",
    savePdfOption: "Save as PDF (A4)",
    savePngOption: "Save as Image (PNG)",
    savedPdfToast: "Invoice PDF downloaded ✓",
    savedPngToast: "Invoice PNG downloaded ✓",
    saveFailedToast: "Could not export invoice file. Please use Print.",
    codPayment: "Cash on Delivery",
    manualPayment: "Prepaid / Manual confirmation",
    pieceLabel: "pcs",
    seriesLabel: "series",
  },
  tr: {
    triggerBtn: "Faturayı Yazdır / İndir 🖨️",
    dialogTitle: "Resmi Fatura Önizlemesi",
    dialogDesc:
      "A4 veya 80 mm termal yazıcı ile yazdırmaya ya da PDF / görsel olarak kaydetmeye hazır.",
    paperA4: "A4 Formatı",
    paperThermal: "80mm Termal",
    mallTitle: "Hadjer Global Mall",
    mallSubtitle: "هاجر مول العالمي",
    invoiceHeading: "RESMİ FATURA",
    invoiceNumberLabel: "Fatura No",
    orderNumberLabel: "Sipariş No",
    dateTimeLabel: "Tarih ve Saat",
    shopLabel: "Mağaza",
    rcLabel: "Ticaret Sicili",
    customerSection: "Müşteri ve Teslimat Bilgileri",
    customerNameLabel: "Ad Soyad",
    phoneLabel: "Telefon",
    wilayaLabel: "İl / Şehir",
    addressLabel: "Açık Adres",
    paymentLabel: "Ödeme Yöntemi",
    colProduct: "Ürün",
    colQty: "Adet",
    colUnitPrice: "Birim Fiyat",
    colTotal: "Toplam",
    subtotalLabel: "Ürün Ara Toplamı",
    deliveryLabel: "Teslimat Ücreti",
    freeDelivery: "Ücretsiz",
    grandTotalLabel: "Ödenecek Toplam Tutar",
    thankYouNote:
      "Hadjer Global Mall'dan alışveriş yaptığınız için teşekkürler — Resmi sipariş faturası.",
    printNowBtn: "Şimdi Yazdır",
    saveAsBtn: "PDF / Görsel Kaydet",
    savePdfOption: "PDF Olarak Kaydet (A4)",
    savePngOption: "PNG Görsel Olarak Kaydet",
    savedPdfToast: "Fatura PDF olarak indirildi ✓",
    savedPngToast: "Fatura PNG olarak indirildi ✓",
    saveFailedToast: "Fatura dosyası oluşturulamadı. Lütfen Yazdır seçeneğini kullanın.",
    codPayment: "Kapıda Ödeme",
    manualPayment: "Ön Ödeme / Manuel Onay",
    pieceLabel: "adet",
    seriesLabel: "seri",
  },
  zh: {
    triggerBtn: "打印 / 下载发票 🖨️",
    dialogTitle: "官方发票预览",
    dialogDesc: "支持 A4 或 80mm 热敏纸打印，或保存为 PDF / 图片。",
    paperA4: "A4 标准版",
    paperThermal: "80mm 热敏纸",
    mallTitle: "Hadjer Global Mall",
    mallSubtitle: "هاجر مول العالمي",
    invoiceHeading: "官方订单发票",
    invoiceNumberLabel: "发票编号",
    orderNumberLabel: "订单号",
    dateTimeLabel: "日期与时间",
    shopLabel: "商家店铺",
    rcLabel: "商业注册号",
    customerSection: "客户与配送信息",
    customerNameLabel: "姓名",
    phoneLabel: "联系电话",
    wilayaLabel: "省 / 市",
    addressLabel: "详细地址",
    paymentLabel: "付款方式",
    colProduct: "商品",
    colQty: "数量",
    colUnitPrice: "单价",
    colTotal: "小计",
    subtotalLabel: "商品小计",
    deliveryLabel: "运费",
    freeDelivery: "免运费",
    grandTotalLabel: "应付总额",
    thankYouNote: "感谢您在 Hadjer Global Mall 购物 — 本发票为官方电子订单凭证。",
    printNowBtn: "立即打印",
    saveAsBtn: "保存为 PDF / 图片",
    savePdfOption: "保存为 PDF (A4)",
    savePngOption: "保存为高清图片 (PNG)",
    savedPdfToast: "发票 PDF 已下载 ✓",
    savedPngToast: "发票 PNG 已下载 ✓",
    saveFailedToast: "无法生成发票文件，请使用直接打印功能。",
    codPayment: "货到付款",
    manualPayment: "预付 / 人工确认",
    pieceLabel: "件",
    seriesLabel: "手批",
  },
} as const;

export function formatInvoiceMoney(amount: number, currency: string): string {
  const formatted = new Intl.NumberFormat("fr-DZ", {
    minimumFractionDigits: currency === "DZD" ? 0 : 2,
    maximumFractionDigits: 2,
  })
    .format(amount)
    .replace(/[\u00A0\u202F]/g, " ");
  return `${formatted} ${currency}`;
}

export function formatInvoiceDateTime(iso: string, locale: AppLocale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const tag =
    locale === "fr"
      ? "fr-FR"
      : locale === "en"
        ? "en-GB"
        : locale === "tr"
          ? "tr-TR"
          : locale === "zh"
            ? "zh-CN"
            : "ar-DZ";
  return date.toLocaleString(tag, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function buildOfficialInvoiceFromReceipt(
  receipt: OrderReceipt,
  locale: AppLocale,
): OfficialInvoiceData {
  const copy = INVOICE_COPY[locale];
  const currency = receipt.currency ?? "DZD";
  const shippingCost = Math.max(0, receipt.shipping_cost ?? 0);
  const grandTotal = receipt.grand_total ?? receipt.total_amount + shippingCost;
  const firstCode = receipt.items[0]?.code;
  const fallbackShop = firstCode ? getProductShop(firstCode) : undefined;
  const localizedFallback = fallbackShop ? localizeShop(fallbackShop, locale) : undefined;

  const addressParts = [
    receipt.country,
    receipt.wilaya,
    receipt.commune,
    receipt.city,
    receipt.district,
    receipt.postal_code,
  ]
    .map((p) => p?.trim())
    .filter((p): p is string => Boolean(p));

  const uniqueAddress = Array.from(new Set(addressParts)).join(" — ") || receipt.wilaya;

  const items: OfficialInvoiceItem[] = receipt.items.map((item) => {
    const unitLabel =
      item.sale_mode === "retail"
        ? `${item.total_pieces} ${copy.pieceLabel}`
        : `${item.quantity} ${copy.seriesLabel} (${item.total_pieces} ${copy.pieceLabel})`;
    const effectiveUnitPrice =
      item.quantity > 0 ? Number((item.total_amount / item.quantity).toFixed(2)) : item.unit_price;
    return {
      code: item.code,
      name: item.name,
      quantity: item.quantity,
      unitLabel,
      unitPrice: effectiveUnitPrice,
      lineTotal: item.total_amount,
    };
  });

  return {
    invoiceNumber: receipt.facture_number || receipt.order_number,
    orderNumber: receipt.order_number,
    trackingNumber: receipt.tracking_number,
    createdAt: receipt.created_at,
    shopName: receipt.seller_shop_name || localizedFallback?.name || copy.mallTitle,
    commercialRegister: receipt.seller_commercial_register,
    shopPhone: receipt.seller_phone,
    shopCity: receipt.seller_city || localizedFallback?.city,
    customerName: receipt.shop_name,
    customerPhone: receipt.phone,
    wilaya: receipt.wilaya,
    fullAddress: uniqueAddress,
    items,
    itemsSubtotal: receipt.total_amount,
    shippingCost,
    grandTotal,
    currency,
    carrier: receipt.carrier,
    paymentMethodLabel:
      receipt.payment_mode === "manual_admin_confirmation" ? copy.manualPayment : copy.codPayment,
  };
}

export function buildOfficialInvoiceFromTracking(
  order: TrackingRecord,
  locale: AppLocale,
): OfficialInvoiceData {
  const copy = INVOICE_COPY[locale];
  const shopFromCatalog = order.shop_id ? getShopById(order.shop_id) : undefined;
  const localizedCatalogShop = shopFromCatalog ? localizeShop(shopFromCatalog, locale) : undefined;

  const rawItems = order.items ?? [];
  const items: OfficialInvoiceItem[] =
    rawItems.length > 0
      ? rawItems.map((item) => ({
          code: item.code,
          name: item.name,
          quantity: item.quantity,
          unitPrice:
            item.quantity > 0
              ? Number((item.total_amount / item.quantity).toFixed(2))
              : item.unit_price,
          lineTotal: item.total_amount,
        }))
      : [
          {
            code: order.order_number,
            name: `${copy.orderNumberLabel} ${order.order_number}`,
            quantity: 1,
            unitPrice: Math.max(0, order.grand_total - order.shipping_cost),
            lineTotal: Math.max(0, order.grand_total - order.shipping_cost),
          },
        ];

  const itemsSubtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const addressParts = [
    order.country,
    order.wilaya,
    order.commune,
    order.city,
    order.district,
    order.postal_code,
  ]
    .map((p) => p?.trim())
    .filter((p): p is string => Boolean(p));

  return {
    invoiceNumber: order.facture_number || order.order_number,
    orderNumber: order.order_number,
    trackingNumber: order.tracking_number,
    createdAt: order.created_at,
    shopName: order.sender_name || localizedCatalogShop?.name || copy.mallTitle,
    commercialRegister: order.sender_commercial_register,
    shopPhone: order.sender_phone,
    shopCity: order.sender_city || localizedCatalogShop?.city,
    customerName: order.shop_name,
    customerPhone: order.phone,
    wilaya: order.wilaya,
    fullAddress: Array.from(new Set(addressParts)).join(" — ") || order.wilaya,
    items,
    itemsSubtotal,
    shippingCost: Math.max(0, order.shipping_cost),
    grandTotal: order.grand_total,
    currency: order.currency || "DZD",
    carrier: order.carrier,
    paymentMethodLabel:
      order.payment_mode === "manual_admin_confirmation" ? copy.manualPayment : copy.codPayment,
  };
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3,
): string[] {
  const clean = text.replace(/\s+/g, " ").trim() || "-";
  if (ctx.measureText(clean).width <= maxWidth) return [clean];
  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
    } else if (current) {
      lines.push(current);
      if (lines.length >= maxLines - 1) {
        current = word;
        break;
      }
      current = word;
    } else {
      lines.push(word);
      current = "";
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

async function renderOfficialInvoiceCanvas(
  invoice: OfficialInvoiceData,
  locale: AppLocale,
  qrDataUrl?: string,
): Promise<HTMLCanvasElement | null> {
  if (typeof document === "undefined") return null;
  if ("fonts" in document) {
    try {
      await Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => window.setTimeout(resolve, 1000)),
      ]);
    } catch {
      // Proceed with system fonts
    }
  }

  const copy = INVOICE_COPY[locale];
  const isRtl = locale === "ar";
  const W = 794; // A4 width at 96 DPI
  const scale = 2; // Crisp 192 DPI export
  const pad = 42;
  const contentW = W - pad * 2;
  const font =
    '"Tajawal", "Noto Sans", "Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans Arabic", "Segoe UI", Tahoma, Arial, sans-serif';

  const measure = document.createElement("canvas");
  const mctx = measure.getContext("2d");
  if (!mctx) return null;

  mctx.font = `700 13px ${font}`;
  const addressLines = wrapCanvasText(mctx, invoice.fullAddress, contentW - 36, 3);

  mctx.font = `600 13px ${font}`;
  const rows = invoice.items.map((item) => {
    const label = item.unitLabel ? `${item.name} (${item.unitLabel})` : item.name;
    const lines = wrapCanvasText(mctx, label, 300, 3);
    const height = Math.max(36, lines.length * 18 + 16);
    return { item, lines, height };
  });

  const rowsHeight = rows.reduce((s, r) => s + r.height, 0);
  const H = Math.max(1020, 480 + addressLines.length * 18 + rowsHeight + 170);

  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.scale(scale, scale);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = "top";

  // Top Header Band (#14110e ink + #c6a15b gold)
  ctx.fillStyle = "#14110e";
  ctx.fillRect(0, 0, W, 148);
  ctx.fillStyle = "#c6a15b";
  ctx.fillRect(0, 144, W, 4);

  // Emblem Badge
  const emblemX = isRtl ? W - pad - 56 : pad;
  ctx.fillStyle = "#221c16";
  ctx.strokeStyle = "#c6a15b";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(emblemX, 26, 56, 56, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#c6a15b";
  ctx.font = `800 24px ${font}`;
  ctx.textAlign = "center";
  ctx.fillText("HM", emblemX + 28, 41);

  const textStartX = isRtl ? emblemX - 18 : emblemX + 74;
  ctx.save();
  ctx.direction = isRtl ? "rtl" : "ltr";
  ctx.textAlign = isRtl ? "right" : "left";
  ctx.fillStyle = "#e6d2ab";
  ctx.font = `800 22px ${font}`;
  ctx.fillText(copy.mallTitle, textStartX, 26);

  ctx.fillStyle = "#c6a15b";
  ctx.font = `600 13px ${font}`;
  ctx.fillText(invoice.shopName, textStartX, 58);

  const subMeta = [
    invoice.commercialRegister ? `${copy.rcLabel}: ${invoice.commercialRegister}` : "",
    invoice.shopCity ?? "",
    invoice.shopPhone ?? "",
  ]
    .filter(Boolean)
    .join("  •  ");
  if (subMeta) {
    ctx.fillStyle = "#d4c5aa";
    ctx.font = `500 11.5px ${font}`;
    ctx.fillText(subMeta, textStartX, 82);
  }
  ctx.restore();

  // Right/Left Invoice Title & Serial Number inside header
  const metaEdgeX = isRtl ? pad : W - pad;
  ctx.save();
  ctx.direction = isRtl ? "rtl" : "ltr";
  ctx.textAlign = isRtl ? "left" : "right";
  ctx.fillStyle = "#c6a15b";
  ctx.font = `800 14px ${font}`;
  ctx.fillText(copy.invoiceHeading, metaEdgeX, 28);
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 18px ${font}`;
  ctx.fillText(`# ${invoice.invoiceNumber}`, metaEdgeX, 54);
  ctx.fillStyle = "#d4c5aa";
  ctx.font = `500 11.5px ${font}`;
  ctx.fillText(formatInvoiceDateTime(invoice.createdAt, locale), metaEdgeX, 84);
  ctx.fillText(`${copy.orderNumberLabel}: ${invoice.orderNumber}`, metaEdgeX, 105);
  ctx.restore();

  let y = 172;

  // Customer & Delivery Card
  const cardH = 128 + addressLines.length * 18;
  ctx.fillStyle = "#faf7f0";
  ctx.strokeStyle = "#e2cfa9";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(pad, y, contentW, cardH, 16);
  ctx.fill();
  ctx.stroke();

  const qrSize = qrDataUrl ? 92 : 0;
  const infoX = isRtl ? W - pad - 20 : pad + 20;
  ctx.save();
  ctx.direction = isRtl ? "rtl" : "ltr";
  ctx.textAlign = isRtl ? "right" : "left";

  ctx.fillStyle = "#a37b36";
  ctx.font = `800 12px ${font}`;
  ctx.fillText(copy.customerSection, infoX, y + 16);

  ctx.fillStyle = "#14110e";
  ctx.font = `700 14px ${font}`;
  ctx.fillText(`${copy.customerNameLabel}: ${invoice.customerName}`, infoX, y + 40);

  ctx.font = `600 13px ${font}`;
  ctx.fillText(`${copy.phoneLabel}: ${invoice.customerPhone}`, infoX, y + 65);
  ctx.fillText(`${copy.wilayaLabel}: ${invoice.wilaya}`, infoX, y + 89);

  let addrY = y + 113;
  for (const line of addressLines) {
    ctx.fillStyle = "#4b443a";
    ctx.font = `500 12.5px ${font}`;
    ctx.fillText(line, infoX, addrY);
    addrY += 18;
  }
  ctx.restore();

  if (qrDataUrl && qrSize > 0) {
    const qrImg = new Image();
    await new Promise<void>((resolve) => {
      qrImg.onload = () => resolve();
      qrImg.onerror = () => resolve();
      qrImg.src = qrDataUrl;
    });
    const qrX = isRtl ? pad + 18 : W - pad - qrSize - 18;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(qrX - 4, y + 16, qrSize + 8, qrSize + 8);
    ctx.drawImage(qrImg, qrX, y + 20, qrSize, qrSize);
  }

  y += cardH + 24;

  // Items Table Header
  ctx.fillStyle = "#14110e";
  ctx.beginPath();
  ctx.roundRect(pad, y, contentW, 38, 10);
  ctx.fill();

  const cProdX = isRtl ? W - pad - 16 : pad + 16;
  const cQtyX = isRtl ? pad + 305 : W - pad - 305;
  const cUnitX = isRtl ? pad + 195 : W - pad - 195;
  const cTotalX = isRtl ? pad + 16 : W - pad - 16;

  ctx.save();
  ctx.fillStyle = "#e6d2ab";
  ctx.font = `700 12.5px ${font}`;
  ctx.direction = isRtl ? "rtl" : "ltr";
  ctx.textAlign = isRtl ? "right" : "left";
  ctx.fillText(copy.colProduct, cProdX, y + 11);
  ctx.textAlign = "center";
  ctx.fillText(copy.colQty, cQtyX, y + 11);
  ctx.fillText(copy.colUnitPrice, cUnitX, y + 11);
  ctx.textAlign = isRtl ? "left" : "right";
  ctx.fillText(copy.colTotal, cTotalX, y + 11);
  ctx.restore();

  y += 46;

  // Items Rows
  rows.forEach((row, idx) => {
    if (idx % 2 === 1) {
      ctx.fillStyle = "#fbf9f4";
      ctx.fillRect(pad, y, contentW, row.height);
    }
    ctx.save();
    ctx.direction = isRtl ? "rtl" : "ltr";
    ctx.fillStyle = "#14110e";
    ctx.font = `600 13px ${font}`;
    ctx.textAlign = isRtl ? "right" : "left";
    let lineY = y + 9;
    for (const line of row.lines) {
      ctx.fillText(line, cProdX, lineY);
      lineY += 18;
    }

    ctx.textAlign = "center";
    ctx.font = `600 13px ${font}`;
    ctx.fillText(String(row.item.quantity), cQtyX, y + 10);
    ctx.fillText(formatInvoiceMoney(row.item.unitPrice, invoice.currency), cUnitX, y + 10);

    ctx.textAlign = isRtl ? "left" : "right";
    ctx.font = `800 13px ${font}`;
    ctx.fillText(formatInvoiceMoney(row.item.lineTotal, invoice.currency), cTotalX, y + 10);
    ctx.restore();

    y += row.height;
    ctx.strokeStyle = "#eadec5";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(W - pad, y);
    ctx.stroke();
  });

  y += 22;

  // Totals Summary Box
  const sumW = 340;
  const sumX = isRtl ? pad : W - pad - sumW;
  ctx.fillStyle = "#faf7f0";
  ctx.strokeStyle = "#c6a15b";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(sumX, y, sumW, 132, 14);
  ctx.fill();
  ctx.stroke();

  const sLabelX = isRtl ? sumX + sumW - 18 : sumX + 18;
  const sValX = isRtl ? sumX + 18 : sumX + sumW - 18;
  ctx.save();
  ctx.direction = isRtl ? "rtl" : "ltr";

  ctx.fillStyle = "#5a5246";
  ctx.font = `600 13px ${font}`;
  ctx.textAlign = isRtl ? "right" : "left";
  ctx.fillText(copy.subtotalLabel, sLabelX, y + 18);
  ctx.textAlign = isRtl ? "left" : "right";
  ctx.fillStyle = "#14110e";
  ctx.fillText(formatInvoiceMoney(invoice.itemsSubtotal, invoice.currency), sValX, y + 18);

  ctx.fillStyle = "#5a5246";
  ctx.textAlign = isRtl ? "right" : "left";
  ctx.fillText(copy.deliveryLabel, sLabelX, y + 48);
  ctx.textAlign = isRtl ? "left" : "right";
  ctx.fillStyle = "#14110e";
  ctx.fillText(
    invoice.shippingCost > 0
      ? formatInvoiceMoney(invoice.shippingCost, invoice.currency)
      : copy.freeDelivery,
    sValX,
    y + 48,
  );

  // Grand total highlight strip
  ctx.fillStyle = "#14110e";
  ctx.beginPath();
  ctx.roundRect(sumX + 10, y + 78, sumW - 20, 44, 10);
  ctx.fill();

  ctx.fillStyle = "#e6d2ab";
  ctx.font = `700 13px ${font}`;
  ctx.textAlign = isRtl ? "right" : "left";
  ctx.fillText(copy.grandTotalLabel, sLabelX, y + 92);

  ctx.fillStyle = "#c6a15b";
  ctx.font = `800 16px ${font}`;
  ctx.textAlign = isRtl ? "left" : "right";
  ctx.fillText(formatInvoiceMoney(invoice.grandTotal, invoice.currency), sValX, y + 91);
  ctx.restore();

  // Payment method note opposite totals
  ctx.save();
  ctx.direction = isRtl ? "rtl" : "ltr";
  const noteX = isRtl ? W - pad : pad;
  ctx.textAlign = isRtl ? "right" : "left";
  ctx.fillStyle = "#6c6356";
  ctx.font = `600 12px ${font}`;
  ctx.fillText(`${copy.paymentLabel}: ${invoice.paymentMethodLabel}`, noteX, y + 20);
  if (invoice.carrier) {
    ctx.fillText(invoice.carrier, noteX, y + 46);
  }
  ctx.restore();

  // Footer
  ctx.strokeStyle = "#e2cfa9";
  ctx.beginPath();
  ctx.moveTo(pad, H - 62);
  ctx.lineTo(W - pad, H - 62);
  ctx.stroke();

  ctx.save();
  ctx.fillStyle = "#6c6356";
  ctx.font = `600 11.5px ${font}`;
  ctx.textAlign = "center";
  ctx.direction = isRtl ? "rtl" : "ltr";
  ctx.fillText(copy.thankYouNote, W / 2, H - 44);
  ctx.restore();

  return canvas;
}

export async function downloadOfficialInvoiceFile(
  invoice: OfficialInvoiceData,
  locale: AppLocale,
  format: "pdf" | "png",
  qrDataUrl?: string,
): Promise<void> {
  const safeCode = invoice.invoiceNumber.replace(/[^a-zA-Z0-9-_]/g, "-");
  const canvas = await renderOfficialInvoiceCanvas(invoice, locale, qrDataUrl);
  if (!canvas) {
    throw new Error(INVOICE_COPY[locale].saveFailedToast);
  }

  const dataUrl = canvas.toDataURL("image/png");
  if (format === "png") {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `Invoice-${safeCode}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return;
  }

  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = 210;
  const pageHeight = Number(((canvas.height / canvas.width) * pageWidth).toFixed(2));
  doc.addImage(dataUrl, "PNG", 0, 0, pageWidth, Math.min(297, pageHeight), undefined, "FAST");
  doc.save(`Invoice-${safeCode}.pdf`);
}
