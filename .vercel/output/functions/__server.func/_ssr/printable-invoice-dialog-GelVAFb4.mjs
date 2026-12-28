import { o as __toESM } from "../_runtime.mjs";
import { E as getShopById, T as getProductShop } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { V as localizeShop } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { t as Download } from "../_libs/lucide-react21.mjs";
import { t as FileText } from "../_libs/lucide-react24.mjs";
import { n as Printer, r as Image$1, t as ReceiptText } from "../_libs/lucide-react26.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, r as DialogDescription, t as Dialog } from "./input-De4MNM-t.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as PopoverContent, r as PopoverTrigger, t as Popover } from "./popover-CliGhJek.mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
import { t as require_lib } from "../_libs/qrcode.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/printable-invoice-dialog-GelVAFb4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var import_jspdf_node_min = require_jspdf_node_min();
var import_lib = /* @__PURE__ */ __toESM(require_lib());
var INVOICE_COPY = {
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
		thankYouNote: "شكراً لتسوقكم من هاجر مول العالمي — هذه الفاتورة صادرة إلكترونياً ومعتمدة للتوصيل.",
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
		seriesLabel: "سيري"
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
		seriesLabel: "série"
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
		seriesLabel: "series"
	},
	tr: {
		triggerBtn: "Faturayı Yazdır / İndir 🖨️",
		dialogTitle: "Resmi Fatura Önizlemesi",
		dialogDesc: "A4 veya 80 mm termal yazıcı ile yazdırmaya ya da PDF / görsel olarak kaydetmeye hazır.",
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
		thankYouNote: "Hadjer Global Mall'dan alışveriş yaptığınız için teşekkürler — Resmi sipariş faturası.",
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
		seriesLabel: "seri"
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
		seriesLabel: "手批"
	}
};
function formatInvoiceMoney(amount, currency) {
	return `${new Intl.NumberFormat("fr-DZ", {
		minimumFractionDigits: currency === "DZD" ? 0 : 2,
		maximumFractionDigits: 2
	}).format(amount).replace(/[\u00A0\u202F]/g, " ")} ${currency}`;
}
function formatInvoiceDateTime(iso, locale) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return iso;
	const tag = locale === "fr" ? "fr-FR" : locale === "en" ? "en-GB" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "ar-DZ";
	return date.toLocaleString(tag, {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit"
	});
}
function buildOfficialInvoiceFromReceipt(receipt, locale) {
	const copy = INVOICE_COPY[locale];
	const currency = receipt.currency ?? "DZD";
	const shippingCost = Math.max(0, receipt.shipping_cost ?? 0);
	const grandTotal = receipt.grand_total ?? receipt.total_amount + shippingCost;
	const firstCode = receipt.items[0]?.code;
	const fallbackShop = firstCode ? getProductShop(firstCode) : void 0;
	const localizedFallback = fallbackShop ? localizeShop(fallbackShop, locale) : void 0;
	const addressParts = [
		receipt.country,
		receipt.wilaya,
		receipt.commune,
		receipt.city,
		receipt.district,
		receipt.postal_code
	].map((p) => p?.trim()).filter((p) => Boolean(p));
	const uniqueAddress = Array.from(new Set(addressParts)).join(" — ") || receipt.wilaya;
	const items = receipt.items.map((item) => {
		const unitLabel = item.sale_mode === "retail" ? `${item.total_pieces} ${copy.pieceLabel}` : `${item.quantity} ${copy.seriesLabel} (${item.total_pieces} ${copy.pieceLabel})`;
		const effectiveUnitPrice = item.quantity > 0 ? Number((item.total_amount / item.quantity).toFixed(2)) : item.unit_price;
		return {
			code: item.code,
			name: item.name,
			quantity: item.quantity,
			unitLabel,
			unitPrice: effectiveUnitPrice,
			lineTotal: item.total_amount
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
		paymentMethodLabel: receipt.payment_mode === "manual_admin_confirmation" ? copy.manualPayment : copy.codPayment
	};
}
function buildOfficialInvoiceFromTracking(order, locale) {
	const copy = INVOICE_COPY[locale];
	const shopFromCatalog = order.shop_id ? getShopById(order.shop_id) : void 0;
	const localizedCatalogShop = shopFromCatalog ? localizeShop(shopFromCatalog, locale) : void 0;
	const rawItems = order.items ?? [];
	const items = rawItems.length > 0 ? rawItems.map((item) => ({
		code: item.code,
		name: item.name,
		quantity: item.quantity,
		unitPrice: item.quantity > 0 ? Number((item.total_amount / item.quantity).toFixed(2)) : item.unit_price,
		lineTotal: item.total_amount
	})) : [{
		code: order.order_number,
		name: `${copy.orderNumberLabel} ${order.order_number}`,
		quantity: 1,
		unitPrice: Math.max(0, order.grand_total - order.shipping_cost),
		lineTotal: Math.max(0, order.grand_total - order.shipping_cost)
	}];
	const itemsSubtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
	const addressParts = [
		order.country,
		order.wilaya,
		order.commune,
		order.city,
		order.district,
		order.postal_code
	].map((p) => p?.trim()).filter((p) => Boolean(p));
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
		paymentMethodLabel: order.payment_mode === "manual_admin_confirmation" ? copy.manualPayment : copy.codPayment
	};
}
function wrapCanvasText(ctx, text, maxWidth, maxLines = 3) {
	const clean = text.replace(/\s+/g, " ").trim() || "-";
	if (ctx.measureText(clean).width <= maxWidth) return [clean];
	const words = clean.split(" ");
	const lines = [];
	let current = "";
	for (const word of words) {
		const next = current ? `${current} ${word}` : word;
		if (ctx.measureText(next).width <= maxWidth) current = next;
		else if (current) {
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
async function renderOfficialInvoiceCanvas(invoice, locale, qrDataUrl) {
	if (typeof document === "undefined") return null;
	if ("fonts" in document) try {
		await Promise.race([document.fonts.ready, new Promise((resolve) => window.setTimeout(resolve, 1e3))]);
	} catch {}
	const copy = INVOICE_COPY[locale];
	const isRtl = locale === "ar";
	const W = 794;
	const scale = 2;
	const pad = 42;
	const contentW = 710;
	const font = "\"Tajawal\", \"Noto Sans\", \"Noto Sans SC\", \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", \"Noto Sans Arabic\", \"Segoe UI\", Tahoma, Arial, sans-serif";
	const mctx = document.createElement("canvas").getContext("2d");
	if (!mctx) return null;
	mctx.font = `700 13px ${font}`;
	const addressLines = wrapCanvasText(mctx, invoice.fullAddress, 674, 3);
	mctx.font = `600 13px ${font}`;
	const rows = invoice.items.map((item) => {
		const label = item.unitLabel ? `${item.name} (${item.unitLabel})` : item.name;
		const lines = wrapCanvasText(mctx, label, 300, 3);
		return {
			item,
			lines,
			height: Math.max(36, lines.length * 18 + 16)
		};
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
	ctx.fillStyle = "#14110e";
	ctx.fillRect(0, 0, W, 148);
	ctx.fillStyle = "#c6a15b";
	ctx.fillRect(0, 144, W, 4);
	const emblemX = isRtl ? 696 : pad;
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
		invoice.shopPhone ?? ""
	].filter(Boolean).join("  •  ");
	if (subMeta) {
		ctx.fillStyle = "#d4c5aa";
		ctx.font = `500 11.5px ${font}`;
		ctx.fillText(subMeta, textStartX, 82);
	}
	ctx.restore();
	const metaEdgeX = isRtl ? pad : 752;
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
	const cardH = 128 + addressLines.length * 18;
	ctx.fillStyle = "#faf7f0";
	ctx.strokeStyle = "#e2cfa9";
	ctx.lineWidth = 1.5;
	ctx.beginPath();
	ctx.roundRect(pad, y, contentW, cardH, 16);
	ctx.fill();
	ctx.stroke();
	const qrSize = qrDataUrl ? 92 : 0;
	const infoX = isRtl ? 732 : 62;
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
		await new Promise((resolve) => {
			qrImg.onload = () => resolve();
			qrImg.onerror = () => resolve();
			qrImg.src = qrDataUrl;
		});
		const qrX = isRtl ? 60 : 752 - qrSize - 18;
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(qrX - 4, y + 16, qrSize + 8, qrSize + 8);
		ctx.drawImage(qrImg, qrX, y + 20, qrSize, qrSize);
	}
	y += cardH + 24;
	ctx.fillStyle = "#14110e";
	ctx.beginPath();
	ctx.roundRect(pad, y, contentW, 38, 10);
	ctx.fill();
	const cProdX = isRtl ? 736 : 58;
	const cQtyX = isRtl ? 347 : 447;
	const cUnitX = isRtl ? 237 : 557;
	const cTotalX = isRtl ? 58 : 736;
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
		ctx.lineTo(752, y);
		ctx.stroke();
	});
	y += 22;
	const sumW = 340;
	const sumX = isRtl ? pad : 412;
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
	ctx.fillText(invoice.shippingCost > 0 ? formatInvoiceMoney(invoice.shippingCost, invoice.currency) : copy.freeDelivery, sValX, y + 48);
	ctx.fillStyle = "#14110e";
	ctx.beginPath();
	ctx.roundRect(sumX + 10, y + 78, 320, 44, 10);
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
	ctx.save();
	ctx.direction = isRtl ? "rtl" : "ltr";
	const noteX = isRtl ? 752 : pad;
	ctx.textAlign = isRtl ? "right" : "left";
	ctx.fillStyle = "#6c6356";
	ctx.font = `600 12px ${font}`;
	ctx.fillText(`${copy.paymentLabel}: ${invoice.paymentMethodLabel}`, noteX, y + 20);
	if (invoice.carrier) ctx.fillText(invoice.carrier, noteX, y + 46);
	ctx.restore();
	ctx.strokeStyle = "#e2cfa9";
	ctx.beginPath();
	ctx.moveTo(pad, H - 62);
	ctx.lineTo(752, H - 62);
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
async function downloadOfficialInvoiceFile(invoice, locale, format, qrDataUrl) {
	const safeCode = invoice.invoiceNumber.replace(/[^a-zA-Z0-9-_]/g, "-");
	const canvas = await renderOfficialInvoiceCanvas(invoice, locale, qrDataUrl);
	if (!canvas) throw new Error(INVOICE_COPY[locale].saveFailedToast);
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
	const doc = new import_jspdf_node_min.jsPDF({
		orientation: "portrait",
		unit: "mm",
		format: "a4"
	});
	const pageWidth = 210;
	const pageHeight = Number((canvas.height / canvas.width * pageWidth).toFixed(2));
	doc.addImage(dataUrl, "PNG", 0, 0, pageWidth, Math.min(297, pageHeight), void 0, "FAST");
	doc.save(`Invoice-${safeCode}.pdf`);
}
/**
* Generates a unique numeric model code with prefix `HM-` (e.g. `HM-1042`).
* Starts at HM-1042 when no HM-#### codes exist yet, otherwise increments past the highest existing HM number.
*/
function generateAutoModelCode(existingCodes) {
	const taken = new Set(existingCodes.map((c) => c.trim().toUpperCase()));
	let maxNumber = 1041;
	for (const raw of taken) {
		const match = raw.match(/^HM-(\d{4,6})$/);
		if (match?.[1]) {
			const parsed = Number.parseInt(match[1], 10);
			if (Number.isFinite(parsed) && parsed > maxNumber) maxNumber = parsed;
		}
	}
	let candidateNum = maxNumber + 1;
	while (taken.has(`HM-${candidateNum}`)) candidateNum += 1;
	return `HM-${candidateNum}`;
}
/**
* Generates a random unused HM-#### code for the "regenerate" button inside the product form.
*/
function generateRandomModelCode(existingCodes) {
	const taken = new Set(existingCodes.map((c) => c.trim().toUpperCase()));
	for (let attempt = 0; attempt < 40; attempt += 1) {
		const code = `HM-${1e3 + Math.floor(Math.random() * 9e3)}`;
		if (!taken.has(code)) return code;
	}
	return generateAutoModelCode(existingCodes);
}
/**
* Extracts a clean uppercase product code from a raw QR / barcode payload or product URL.
*/
function extractScannedProductCode(rawValue) {
	const cleaned = rawValue.trim();
	if (!cleaned) return "";
	const urlMatch = cleaned.match(/\/p\/([^/?#]+)/i);
	if (urlMatch?.[1]) try {
		return decodeURIComponent(urlMatch[1]).trim().toUpperCase();
	} catch {
		return urlMatch[1].trim().toUpperCase();
	}
	const prefixed = cleaned.match(/^HMALL:([^|\s]+)/i);
	if (prefixed?.[1]) return prefixed[1].trim().toUpperCase();
	return cleaned.toUpperCase();
}
/**
* ISO/IEC 15417 Code 128B module patterns (11 modules each, except Stop code 106 with 13 modules).
* Each digit is the width of alternating bar/space starting with a bar.
*/
var CODE128_PATTERNS = [
	"212222",
	"222122",
	"222221",
	"121223",
	"121322",
	"131222",
	"122213",
	"122312",
	"132212",
	"221213",
	"221312",
	"231212",
	"112232",
	"122132",
	"122231",
	"113222",
	"123122",
	"123221",
	"223211",
	"221132",
	"221231",
	"213212",
	"223112",
	"312131",
	"311222",
	"321122",
	"321221",
	"312212",
	"322112",
	"322211",
	"212123",
	"212321",
	"232121",
	"111323",
	"131123",
	"131321",
	"112313",
	"132113",
	"132311",
	"211313",
	"231113",
	"231311",
	"112133",
	"112331",
	"132131",
	"113123",
	"113321",
	"133121",
	"313121",
	"211331",
	"231131",
	"213113",
	"213311",
	"213131",
	"311123",
	"311321",
	"331121",
	"312113",
	"312311",
	"332111",
	"314111",
	"221411",
	"431111",
	"111224",
	"111422",
	"121124",
	"121421",
	"141122",
	"141221",
	"112214",
	"112412",
	"122114",
	"122411",
	"142112",
	"142211",
	"241211",
	"221114",
	"413111",
	"241112",
	"134111",
	"111242",
	"121142",
	"121241",
	"114212",
	"124112",
	"124211",
	"411212",
	"421112",
	"421211",
	"212141",
	"214121",
	"412121",
	"111143",
	"111341",
	"131141",
	"114113",
	"114311",
	"411113",
	"411311",
	"113141",
	"114131",
	"311141",
	"411131",
	"211412",
	"211214",
	"211232",
	"2331112"
];
/**
* Encodes an ASCII string (codes 32..126) into a Code 128B bitstring ("1" = black bar, "0" = white space).
*/
function encodeCode128B(input) {
	const sanitized = input.replace(/[^\x20-\x7E]/g, "").trim() || "HM-1042";
	const values = [104];
	let checksum = 104;
	for (let i = 0; i < sanitized.length; i += 1) {
		const val = sanitized.charCodeAt(i) - 32;
		values.push(val);
		checksum += val * (i + 1);
	}
	values.push(checksum % 103);
	values.push(106);
	let bits = "";
	for (const val of values) {
		const pattern = CODE128_PATTERNS[val];
		if (!pattern) continue;
		for (let j = 0; j < pattern.length; j += 1) {
			const width = Number.parseInt(pattern[j] ?? "1", 10);
			const isBar = j % 2 === 0;
			bits += (isBar ? "1" : "0").repeat(width);
		}
	}
	return bits;
}
/**
* Converts a Code 128B bitstring into merged bar rectangles `{ x, w }` for crisp SVG/Canvas drawing.
*/
function getCode128Bars(input) {
	const bits = encodeCode128B(input);
	const bars = [];
	let start = -1;
	for (let i = 0; i <= bits.length; i += 1) {
		const on = bits[i] === "1";
		if (on && start === -1) start = i;
		else if (!on && start !== -1) {
			bars.push({
				x: start,
				w: i - start
			});
			start = -1;
		}
	}
	return {
		bars,
		totalWidth: bits.length
	};
}
/**
* Generates a high-contrast QR code data URL encoding the product code.
*/
async function buildQrDataUrl(value, options) {
	const normalized = value.trim().toUpperCase() || "HM-1042";
	return import_lib.toDataURL(normalized, {
		width: options?.width ?? 280,
		margin: options?.margin ?? 1,
		errorCorrectionLevel: "M",
		color: {
			dark: "#14110e",
			light: "#ffffff"
		}
	});
}
function loadImage(src) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		img.onload = () => resolve(img);
		img.onerror = () => reject(/* @__PURE__ */ new Error("Failed to render QR image"));
		img.src = src;
	});
}
function roundRectPath(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.arcTo(x + w, y, x + w, y + h, r);
	ctx.arcTo(x + w, y + h, x, y + h, r);
	ctx.arcTo(x, y + h, x, y, r);
	ctx.arcTo(x, y, x + w, y, r);
	ctx.closePath();
}
var LABEL_FOOTER_BY_LOCALE = {
	ar: "هاجر مول العالمي · امسح بالكاسة السريعة POS",
	fr: "Hadjer Global Mall · Scanner avec caisse POS",
	en: "Hadjer Global Mall · Scan with Quick POS",
	tr: "Hadjer Global Mall · Hızlı POS ile tara",
	zh: "Hadjer Global Mall · 使用快捷 POS 扫码"
};
/**
* Draws a crisp, high-resolution printable barcode/QR label card as PNG data URL.
*/
async function renderBarcodeLabelPng(params) {
	const locale = params.locale ?? "ar";
	const dir = locale === "ar" ? "rtl" : "ltr";
	const fontStack = "\"Noto Sans\", \"Noto Sans SC\", \"PingFang SC\", \"Microsoft YaHei\", system-ui, -apple-system, sans-serif";
	const width = 640;
	const height = 520;
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error(locale === "ar" ? "تعذر إنشاء صورة الملصق" : "Could not generate label image");
	ctx.fillStyle = "#ffffff";
	ctx.fillRect(0, 0, width, height);
	roundRectPath(ctx, 14, 14, 612, 492, 28);
	ctx.lineWidth = 4;
	ctx.strokeStyle = "#c6a15b";
	ctx.stroke();
	roundRectPath(ctx, 26, 26, 588, 64, 18);
	ctx.fillStyle = "#18140f";
	ctx.fill();
	ctx.direction = dir;
	ctx.textAlign = "center";
	ctx.textBaseline = "middle";
	ctx.fillStyle = "#f2dfb8";
	ctx.font = `bold 26px ${fontStack}`;
	ctx.fillText(params.shopName.slice(0, 32), width / 2, 58);
	ctx.fillStyle = "#18140f";
	ctx.font = `bold 30px ${fontStack}`;
	ctx.fillText(params.productName.slice(0, 30), width / 2, 132);
	roundRectPath(ctx, width / 2 - 150, 162, 300, 56, 28);
	ctx.fillStyle = "#f7f1e3";
	ctx.fill();
	ctx.lineWidth = 2;
	ctx.strokeStyle = "#c6a15b";
	ctx.stroke();
	ctx.fillStyle = "#18140f";
	ctx.font = `900 30px ${fontStack}`;
	ctx.fillText(params.priceText, width / 2, 191);
	const qrImg = await loadImage(params.qrDataUrl || await buildQrDataUrl(params.code, {
		width: 220,
		margin: 1
	}));
	const qrSize = 188;
	const qrX = 394;
	const qrY = 248;
	ctx.fillStyle = "#ffffff";
	roundRectPath(ctx, 386, 240, 204, 204, 14);
	ctx.fill();
	ctx.lineWidth = 1.5;
	ctx.strokeStyle = "#e6dcc8";
	ctx.stroke();
	ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
	const { bars, totalWidth } = getCode128Bars(params.code);
	const areaX = 52;
	const areaW = 310;
	const barcodeTop = 270;
	const barcodeHeight = 112;
	const moduleW = areaW / Math.max(totalWidth, 1);
	ctx.fillStyle = "#14110e";
	for (const bar of bars) ctx.fillRect(areaX + bar.x * moduleW, barcodeTop, Math.max(bar.w * moduleW, .8), barcodeHeight);
	ctx.direction = "ltr";
	ctx.textAlign = "center";
	ctx.fillStyle = "#18140f";
	ctx.font = "bold 28px ui-monospace, SFMono-Regular, Menlo, monospace";
	ctx.fillText(params.code.toUpperCase(), 207, 416);
	ctx.direction = dir;
	ctx.fillStyle = "#8a7a60";
	ctx.font = `bold 16px ${fontStack}`;
	ctx.fillText(LABEL_FOOTER_BY_LOCALE[locale] ?? LABEL_FOOTER_BY_LOCALE.ar, width / 2, 482);
	return canvas.toDataURL("image/png");
}
var _jsxFileName = "/app/applet/src/components/printable-invoice-dialog.tsx";
function PrintableInvoiceDialog({ open, invoice, onOpenChange }) {
	const { locale, dir } = useLanguage();
	const copy = INVOICE_COPY[locale];
	const [paperMode, setPaperMode] = (0, import_react.useState)("a4");
	const [qrDataUrl, setQrDataUrl] = (0, import_react.useState)("");
	const [exportOpen, setExportOpen] = (0, import_react.useState)(false);
	const [exporting, setExporting] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!open || !invoice) {
			setQrDataUrl("");
			setExportOpen(false);
			return;
		}
		let active = true;
		const origin = typeof window !== "undefined" ? window.location.origin : "https://hadjer-mall.global";
		buildQrDataUrl(invoice.trackingNumber ? `${origin}/?track=${encodeURIComponent(invoice.trackingNumber)}` : `${origin}/?order=${encodeURIComponent(invoice.orderNumber)}`, {
			width: 160,
			margin: 1
		}).then((url) => {
			if (active) setQrDataUrl(url);
		}).catch(() => {
			if (active) setQrDataUrl("");
		});
		return () => {
			active = false;
		};
	}, [open, invoice]);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return void 0;
		const clearPrintAttr = () => {
			document.body.removeAttribute("data-print-mode");
		};
		window.addEventListener("afterprint", clearPrintAttr);
		return () => {
			window.removeEventListener("afterprint", clearPrintAttr);
			clearPrintAttr();
		};
	}, []);
	if (!invoice) return null;
	const handlePrintNow = () => {
		if (typeof window === "undefined") return;
		document.body.setAttribute("data-print-mode", paperMode === "thermal" ? "official-invoice-80mm" : "official-invoice");
		window.print();
		window.setTimeout(() => {
			document.body.removeAttribute("data-print-mode");
		}, 500);
	};
	const handleDownload = async (format) => {
		setExporting(format);
		setExportOpen(false);
		try {
			await downloadOfficialInvoiceFile(invoice, locale, format, qrDataUrl || void 0);
			toast.success(format === "pdf" ? copy.savedPdfToast : copy.savedPngToast);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.saveFailedToast);
		} finally {
			setExporting(null);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
			dir,
			className: "max-h-[94svh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden rounded-3xl p-4 sm:max-w-3xl sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, {
					className: "no-print text-start",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pe-6",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
							className: "flex items-center gap-2 text-lg font-extrabold text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ReceiptText, { className: "size-5 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 116,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copy.dialogTitle }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 117,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 115,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
							className: "mt-0.5 text-xs",
							children: copy.dialogDesc
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 119,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 114,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "inline-flex rounded-full border border-gold/45 bg-muted/50 p-1 text-[11px] font-bold",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"data-testid": "invoice-format-a4",
								onClick: () => setPaperMode("a4"),
								className: cn("rounded-full px-3 py-1 transition-colors", paperMode === "a4" ? "bg-ink text-champagne" : "text-muted-foreground hover:text-foreground"),
								children: copy.paperA4
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 122,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"data-testid": "invoice-format-thermal",
								onClick: () => setPaperMode("thermal"),
								className: cn("rounded-full px-3 py-1 transition-colors", paperMode === "thermal" ? "bg-ink text-champagne" : "text-muted-foreground hover:text-foreground"),
								children: copy.paperThermal
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 135,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 121,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 113,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 112,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
					id: "official-invoice-sheet",
					"data-testid": "official-invoice-sheet",
					dir,
					className: cn("mx-auto w-full rounded-2xl border border-gold/50 bg-white text-ink shadow-md print:border-0 print:shadow-none", paperMode === "thermal" ? "max-w-[312px] p-4 text-[11px]" : "p-5 text-xs sm:p-7"),
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
							className: cn("rounded-2xl bg-ink text-champagne", paperMode === "thermal" ? "space-y-2.5 p-3 text-center" : "flex flex-wrap items-start justify-between gap-4 p-4 sm:p-5"),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: cn("flex items-center gap-3", paperMode === "thermal" && "flex-col justify-center"),
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
									src: "/icon.svg",
									alt: copy.mallTitle,
									className: "size-12 shrink-0 rounded-xl border border-gold/60 bg-ink object-contain p-1"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 177,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-base font-extrabold tracking-tight text-champagne sm:text-lg",
											children: copy.mallTitle
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 183,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "text-xs font-bold text-gold",
											children: [
												copy.shopLabel,
												": ",
												invoice.shopName
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 186,
											columnNumber: 17
										}, this),
										invoice.commercialRegister && /* @__PURE__ */ (void 0)("p", {
											className: "mt-0.5 text-[11px] font-medium text-champagne/85",
											children: [
												copy.rcLabel,
												":",
												" ",
												/* @__PURE__ */ (void 0)("span", {
													dir: "ltr",
													className: "font-mono font-bold text-gold",
													children: invoice.commercialRegister
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 192,
													columnNumber: 21
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 190,
											columnNumber: 19
										}, this),
										(invoice.shopCity || invoice.shopPhone) && /* @__PURE__ */ (void 0)("p", {
											className: "mt-0.5 text-[10px] text-champagne/75",
											children: [invoice.shopCity, invoice.shopPhone].filter(Boolean).join(" • ")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 198,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 182,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 171,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: cn(paperMode === "thermal" ? "border-t border-gold/30 pt-2" : "text-end"),
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-[11px] font-extrabold uppercase tracking-wider text-gold",
										children: copy.invoiceHeading
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 208,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										dir: "ltr",
										className: "mt-0.5 font-mono text-base font-black text-white tabular-nums",
										children: ["#", invoice.invoiceNumber]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 211,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-1 text-[10px] text-champagne/80 tabular-nums",
										children: [
											copy.dateTimeLabel,
											": ",
											formatInvoiceDateTime(invoice.createdAt, locale)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 217,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-[10px] text-champagne/80",
										children: [
											copy.orderNumberLabel,
											":",
											" ",
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												dir: "ltr",
												className: "font-mono font-semibold text-champagne",
												children: invoice.orderNumber
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 222,
												columnNumber: 17
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 220,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 205,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 163,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: cn("mt-4 rounded-xl border border-gold/35 bg-champagne/15 p-3.5", paperMode === "a4" && "flex flex-wrap items-center justify-between gap-4"),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "min-w-0 flex-1 space-y-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-[10px] font-extrabold uppercase tracking-wide text-gold",
										children: copy.customerSection
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 237,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: cn("grid gap-x-4 gap-y-1.5", paperMode === "a4" ? "sm:grid-cols-2" : "grid-cols-1"),
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-neutral-600",
												children: [copy.customerNameLabel, ": "]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 247,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
												className: "font-bold text-ink",
												children: invoice.customerName
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 248,
												columnNumber: 19
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 246,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-neutral-600",
												children: [copy.phoneLabel, ": "]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 251,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
												dir: "ltr",
												className: "font-bold text-ink tabular-nums",
												children: invoice.customerPhone
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 252,
												columnNumber: 19
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 250,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-neutral-600",
												children: [copy.wilayaLabel, ": "]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 257,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
												className: "font-semibold text-ink",
												children: invoice.wilaya
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 258,
												columnNumber: 19
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 256,
												columnNumber: 17
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: "text-neutral-600",
												children: [copy.paymentLabel, ": "]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 261,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
												className: "font-semibold text-ink",
												children: invoice.paymentMethodLabel
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 262,
												columnNumber: 19
											}, this)] }, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 260,
												columnNumber: 17
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 240,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "pt-0.5 leading-5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-neutral-600",
											children: [copy.addressLabel, ": "]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 266,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold text-ink",
											children: invoice.fullAddress
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 267,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 265,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 236,
								columnNumber: 13
							}, this), qrDataUrl && paperMode === "a4" && /* @__PURE__ */ (void 0)("div", {
								className: "shrink-0 rounded-xl border border-gold/35 bg-white p-1.5 text-center",
								children: [/* @__PURE__ */ (void 0)("img", {
									src: qrDataUrl,
									alt: `QR ${invoice.invoiceNumber}`,
									className: "size-20 object-contain"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 273,
									columnNumber: 17
								}, this), invoice.trackingNumber && /* @__PURE__ */ (void 0)("p", {
									dir: "ltr",
									className: "mt-1 font-mono text-[9px] font-bold text-ink",
									children: invoice.trackingNumber
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 279,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 272,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 230,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "mt-4 overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("table", {
								className: "w-full border-collapse text-start tabular-nums",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("thead", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", {
									className: "bg-ink text-champagne",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
											className: "rounded-s-lg px-2.5 py-2 text-start text-[11px] font-bold",
											children: copy.colProduct
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 292,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
											className: "px-2 py-2 text-center text-[11px] font-bold",
											children: copy.colQty
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 295,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
											className: "px-2 py-2 text-center text-[11px] font-bold",
											children: copy.colUnitPrice
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 296,
											columnNumber: 19
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
											className: "rounded-e-lg px-2.5 py-2 text-end text-[11px] font-bold",
											children: copy.colTotal
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 299,
											columnNumber: 19
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 291,
									columnNumber: 17
								}, this) }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 290,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tbody", { children: invoice.items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", {
									className: "border-b border-gold/25 last:border-b-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
											className: "px-2.5 py-2.5",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "font-bold text-ink",
												children: item.name
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 311,
												columnNumber: 23
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "mt-0.5 text-[10px] text-neutral-600",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													dir: "ltr",
													className: "font-mono",
													children: item.code
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 313,
													columnNumber: 25
												}, this), item.unitLabel ? ` • ${item.unitLabel}` : ""]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 312,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 310,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
											className: "px-2 py-2.5 text-center font-semibold",
											children: item.quantity
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 319,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
											className: "px-2 py-2.5 text-center",
											children: formatInvoiceMoney(item.unitPrice, invoice.currency)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 320,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
											className: "px-2.5 py-2.5 text-end font-extrabold text-ink",
											children: formatInvoiceMoney(item.lineTotal, invoice.currency)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 323,
											columnNumber: 21
										}, this)
									]
								}, `${item.code}-${idx}`, true, {
									fileName: _jsxFileName,
									lineNumber: 306,
									columnNumber: 19
								}, this)) }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 304,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 289,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 288,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: cn("mt-4 rounded-xl border border-gold/45 bg-champagne/15 p-3.5 tabular-nums", paperMode === "a4" && "ms-auto sm:max-w-xs"),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5 text-xs",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center justify-between gap-2 text-neutral-700",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copy.subtotalLabel }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 341,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold text-ink",
											children: formatInvoiceMoney(invoice.itemsSubtotal, invoice.currency)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 342,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 340,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center justify-between gap-2 text-neutral-700",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [copy.deliveryLabel, invoice.carrier ? ` (${invoice.carrier})` : ""] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 347,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "font-semibold text-ink",
											children: invoice.shippingCost > 0 ? formatInvoiceMoney(invoice.shippingCost, invoice.currency) : copy.freeDelivery
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 351,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 346,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-2 flex items-center justify-between gap-2 rounded-xl bg-ink px-3 py-2.5 text-champagne",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-xs font-bold",
											children: copy.grandTotalLabel
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 358,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-sm font-black text-gold sm:text-base",
											children: formatInvoiceMoney(invoice.grandTotal, invoice.currency)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 359,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 357,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 339,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 333,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("footer", {
							className: "mt-4 border-t border-gold/30 pt-3 text-center text-[10px] font-medium text-neutral-600",
							children: copy.thankYouNote
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 366,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 153,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "no-print mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						type: "button",
						"data-testid": "invoice-print-now-btn",
						onClick: handlePrintNow,
						className: "h-11 rounded-full border border-gold bg-ink text-xs font-extrabold text-champagne hover:bg-ink/90",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Printer, { className: "size-4 text-gold" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 379,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copy.printNowBtn }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 380,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 373,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Popover, {
						open: exportOpen,
						onOpenChange: setExportOpen,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverTrigger, {
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "button",
								variant: "outline",
								disabled: exporting !== null,
								"data-testid": "invoice-save-file-btn",
								className: "h-11 rounded-full border-gold bg-champagne/30 text-xs font-extrabold text-ink hover:bg-champagne/60",
								children: [exporting ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin text-gold" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 393,
									columnNumber: 19
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, { className: "size-4 text-gold" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 395,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copy.saveAsBtn }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 397,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 385,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 384,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PopoverContent, {
							align: "center",
							sideOffset: 8,
							dir,
							className: "w-64 rounded-2xl border border-gold/55 bg-ink p-2 text-champagne shadow-2xl",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex flex-col gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									"data-testid": "invoice-download-pdf-btn",
									onClick: () => void handleDownload("pdf"),
									className: "flex items-center gap-2.5 rounded-xl bg-gold px-3 py-2.5 text-xs font-extrabold text-ink transition hover:opacity-95",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileText, { className: "size-4 shrink-0" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 413,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copy.savePdfOption }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 414,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 407,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									"data-testid": "invoice-download-png-btn",
									onClick: () => void handleDownload("png"),
									className: "flex items-center gap-2.5 rounded-xl border border-gold/40 bg-white/5 px-3 py-2.5 text-xs font-bold text-champagne transition hover:bg-white/10",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Image$1, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 422,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: copy.savePngOption }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 423,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 416,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 406,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 400,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 383,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 372,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 108,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 107,
		columnNumber: 5
	}, this);
}
//#endregion
export { buildQrDataUrl as a, generateRandomModelCode as c, buildOfficialInvoiceFromTracking as i, getCode128Bars as l, PrintableInvoiceDialog as n, extractScannedProductCode as o, buildOfficialInvoiceFromReceipt as r, generateAutoModelCode as s, INVOICE_COPY as t, renderBarcodeLabelPng as u };
