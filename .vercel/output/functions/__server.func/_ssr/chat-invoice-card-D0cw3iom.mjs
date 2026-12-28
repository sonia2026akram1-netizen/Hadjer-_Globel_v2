import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { o as formatMarketPrice } from "./pricing-TrW4S6XA.mjs";
import { c as string, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
import { a as useLanguage, r as cn } from "./button-CI5K_LGF.mjs";
import { l as createServerFn } from "./createServerFn-yTfeHp1H.mjs";
import { t as createSsrRpc } from "./createSsrRpc-Wk1qECDc.mjs";
import { r as CircleCheck, t as Receipt } from "../_libs/lucide-react10.mjs";
import { t as Check } from "../_libs/lucide-react11.mjs";
import { t as FileText } from "../_libs/lucide-react24.mjs";
import { t as Truck } from "../_libs/lucide-react47.mjs";
import { a as adminTokenInputSchema, h as sendCustomerMessageInputSchema, i as adminReplyThreadInputSchema, l as getCustomerThreadInputSchema, r as adminMarkThreadReadInputSchema } from "./chat-mewYge3m.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat-invoice-card-D0cw3iom.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var tokenSchema = string().trim().min(16).max(256);
var translateInputSchema = object({
	text: string().trim().min(1).max(1500),
	targetLocale: _enum([
		"ar",
		"fr",
		"en",
		"tr",
		"zh"
	])
});
var historyMessageSchema = object({
	role: _enum(["customer", "seller"]),
	text: string().trim().max(1e3)
});
var suggestSellerReplyInputSchema = object({
	token: tokenSchema,
	shopName: string().trim().max(120).optional(),
	productCode: string().trim().max(60).optional(),
	productName: string().trim().max(200).optional(),
	productPrice: number().min(0).optional(),
	messages: array(historyMessageSchema).min(1).max(20),
	locale: _enum([
		"ar",
		"fr",
		"en",
		"tr",
		"zh"
	]).default("ar")
});
var buyerAssistantInputSchema = object({
	shopName: string().trim().max(120).optional(),
	productCode: string().trim().max(60).optional(),
	productName: string().trim().max(200).optional(),
	productPrice: number().min(0).optional(),
	question: string().trim().min(2).max(500),
	locale: _enum([
		"ar",
		"fr",
		"en",
		"tr",
		"zh"
	]).default("ar")
});
var translateChatMessageWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => translateInputSchema.parse(data)).handler(createSsrRpc("4ca6a5d0eb6136d3cb425592965aaefa5d438e7c19ae28b87618a8ac5ffed763"));
var suggestSellerReplyWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => suggestSellerReplyInputSchema.parse(data)).handler(createSsrRpc("bb30d4c2c06c0dce02d87aa6fb3204682715e003870f21ef88cfe43d19092454"));
var askBuyerAssistantWithGemini = createServerFn({ method: "POST" }).inputValidator((data) => buyerAssistantInputSchema.parse(data)).handler(createSsrRpc("4141a77f14639189fa060840070d1149065c16b33ebbdfcb4db837be6f3361e2"));
var sendCustomerChatMessage = createServerFn({ method: "POST" }).inputValidator(sendCustomerMessageInputSchema).handler(createSsrRpc("835db27737356843fc9592cede0d968726844d8ed4a865aead6909dd1b925bb5"));
var getCustomerChatThread = createServerFn({ method: "GET" }).inputValidator(getCustomerThreadInputSchema).handler(createSsrRpc("28a38238030f7a87fe03a6728d1dbe4b641a4e4bf4b9950a35bd2f4eb39118d4"));
var listAdminChatThreads = createServerFn({ method: "POST" }).inputValidator(adminTokenInputSchema).handler(createSsrRpc("6372318e05b57bf1b34052e88156184f0346d0b63ada10986311ea9ed27bed14"));
var getAdminChatUnreadCount = createServerFn({ method: "POST" }).inputValidator(adminTokenInputSchema).handler(createSsrRpc("8bb11deec1ec97536742008a7b26c87535a59707a213a2e7efaeeb1ef2c02d06"));
var replyAdminChatThread = createServerFn({ method: "POST" }).inputValidator(adminReplyThreadInputSchema).handler(createSsrRpc("d8d4629d0bea7bb487853e6ef02f8da792db1c81898ce4316bcf9e916082d85c"));
var markAdminChatThreadRead = createServerFn({ method: "POST" }).inputValidator(adminMarkThreadReadInputSchema).handler(createSsrRpc("11e8de4f21ff33bc4e44e06cc02e81ee603eb944894aa1660dc6b783e2006499"));
var STORAGE_PREFIX = "hadjer-shop-logo:";
var LOGO_EVENT_NAME = "hadjer-shop-logo-updated";
function normalizeShopLogoKey(shopId, shopName) {
	return `${STORAGE_PREFIX}${shopId && shopId.trim() || shopName && shopName.trim() || "default"}`;
}
function getShopInitial(shopName) {
	const clean = (shopName ?? "").trim();
	if (!clean) return "ه";
	const first = Array.from(clean)[0] ?? "ه";
	return /[a-z]/i.test(first) ? first.toUpperCase() : first;
}
function readStoredShopLogo(shopKey) {
	if (typeof window === "undefined") return null;
	try {
		const value = window.localStorage.getItem(shopKey);
		return value && value.startsWith("data:image/") ? value : null;
	} catch {
		return null;
	}
}
function saveStoredShopLogo(shopKey, dataUrl) {
	if (typeof window === "undefined") return;
	try {
		if (dataUrl) window.localStorage.setItem(shopKey, dataUrl);
		else window.localStorage.removeItem(shopKey);
		window.dispatchEvent(new CustomEvent(LOGO_EVENT_NAME, { detail: {
			shopKey,
			dataUrl
		} }));
	} catch {}
}
function subscribeShopLogo(shopKey, callback) {
	if (typeof window === "undefined") return () => {};
	const onCustom = (event) => {
		const detail = event.detail;
		if (detail?.shopKey === shopKey) callback(detail.dataUrl ?? null);
	};
	const onStorage = (event) => {
		if (event.key === shopKey) callback(event.newValue && event.newValue.startsWith("data:image/") ? event.newValue : null);
	};
	window.addEventListener(LOGO_EVENT_NAME, onCustom);
	window.addEventListener("storage", onStorage);
	return () => {
		window.removeEventListener(LOGO_EVENT_NAME, onCustom);
		window.removeEventListener("storage", onStorage);
	};
}
/**
* Compresses an uploaded logo file into a crisp square data URL (max 256×256)
* so it persists reliably in localStorage and renders cleanly on Canvas without CORS taint.
*/
async function processLogoFileToDataUrl(file, maxSize = 256) {
	if (typeof window === "undefined" || typeof document === "undefined") throw new Error("غير مدعوم في هذه البيئة");
	const objectUrl = URL.createObjectURL(file);
	try {
		const img = await new Promise((resolve, reject) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => reject(/* @__PURE__ */ new Error("تعذر قراءة ملف الشعار"));
			el.src = objectUrl;
		});
		const iw = img.naturalWidth || img.width || 1;
		const ih = img.naturalHeight || img.height || 1;
		const side = Math.min(iw, ih);
		const sx = Math.floor((iw - side) / 2);
		const sy = Math.floor((ih - side) / 2);
		const canvas = document.createElement("canvas");
		canvas.width = maxSize;
		canvas.height = maxSize;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("تعذر تجهيز الشعار");
		ctx.drawImage(img, sx, sy, side, side, 0, 0, maxSize, maxSize);
		const webp = canvas.toDataURL("image/webp", .9);
		if (webp.startsWith("data:image/webp")) return webp;
		return canvas.toDataURL("image/png");
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
}
var _jsxFileName = "/app/applet/src/components/chat-invoice-card.tsx";
var INVOICE_CARD_COPY = {
	ar: {
		header: "بطاقة تأكيد طلب / فاتورة",
		confirmed: "مؤكد",
		pending: "بانتظار التأكيد",
		qtyXPrice: "الكمية × السعر",
		subtotal: "مجموع السلع",
		delivery: "التوصيل",
		freeOrLater: "مجاني / يحدد لاحقاً",
		totalDue: "الإجمالي المستحق",
		notePrefix: "ملاحظة:",
		confirming: "جارٍ تأكيد الطلب...",
		confirmBtn: "تأكيد الطلب الآن ✓",
		confirmedBanner: "تم تأكيد هذا الطلب بنجاح"
	},
	fr: {
		header: "Bon de confirmation / Facture",
		confirmed: "Confirmée",
		pending: "En attente",
		qtyXPrice: "Qté × Prix",
		subtotal: "Sous-total",
		delivery: "Livraison",
		freeOrLater: "Gratuite / à convenir",
		totalDue: "Total à payer",
		notePrefix: "Note :",
		confirming: "Confirmation...",
		confirmBtn: "Confirmer la commande ✓",
		confirmedBanner: "Cette commande a été confirmée avec succès"
	},
	en: {
		header: "Order Confirmation / Invoice",
		confirmed: "Confirmed",
		pending: "Pending confirmation",
		qtyXPrice: "Qty × Price",
		subtotal: "Items subtotal",
		delivery: "Delivery",
		freeOrLater: "Free / TBD",
		totalDue: "Total due",
		notePrefix: "Note:",
		confirming: "Confirming order...",
		confirmBtn: "Confirm Order Now ✓",
		confirmedBanner: "Order confirmed successfully"
	},
	tr: {
		header: "Sipariş Onayı / Fatura",
		confirmed: "Onaylandı",
		pending: "Onay bekliyor",
		qtyXPrice: "Adet × Fiyat",
		subtotal: "Ürün toplamı",
		delivery: "Teslimat",
		freeOrLater: "Ücretsiz / Sonra belirlenecek",
		totalDue: "Ödenecek toplam",
		notePrefix: "Not:",
		confirming: "Sipariş onaylanıyor...",
		confirmBtn: "Siparişi Şimdi Onayla ✓",
		confirmedBanner: "Bu sipariş başarıyla onaylandı"
	},
	zh: {
		header: "订单确认卡 / 发票",
		confirmed: "已确认",
		pending: "待确认",
		qtyXPrice: "数量 × 单价",
		subtotal: "商品小计",
		delivery: "配送费",
		freeOrLater: "免费 / 稍后确认",
		totalDue: "应付总额",
		notePrefix: "备注：",
		confirming: "正在确认订单...",
		confirmBtn: "立即确认订单 ✓",
		confirmedBanner: "此订单已成功确认"
	}
};
function ChatInvoiceCard({ invoice, viewerRole, confirmed = false, onConfirmOrder, confirming = false }) {
	const { locale } = useLanguage();
	const copy = INVOICE_CARD_COPY[locale];
	const subtotal = invoice.quantity * invoice.unitPrice;
	const total = subtotal + (invoice.shippingCost ?? 0);
	const isConfirmed = confirmed || invoice.status === "confirmed";
	const fmt = (amount) => formatMarketPrice(amount, "DZD", locale);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-testid": "chat-invoice-card",
		className: "w-full min-w-[235px] max-w-[300px] overflow-hidden rounded-2xl border-2 border-gold/70 bg-background text-foreground shadow-lg",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center justify-between gap-2 border-b border-gold/40 bg-ink px-3 py-2 text-champagne",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex min-w-0 items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Receipt, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 124,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "truncate text-[11px] font-extrabold",
					children: copy.header
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 125,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 123,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				dir: "ltr",
				className: "shrink-0 rounded-full border border-gold/50 bg-gold/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-gold",
				children: ["#", invoice.orderRef]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 127,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 122,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "space-y-2 p-3 text-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "font-extrabold leading-snug text-ink",
							children: invoice.productName
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 138,
							columnNumber: 13
						}, this), invoice.productCode && /* @__PURE__ */ (void 0)("p", {
							dir: "ltr",
							className: "text-[10px] font-mono text-muted-foreground",
							children: invoice.productCode
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 140,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 137,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-extrabold", isConfirmed ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-700" : "border border-gold/50 bg-champagne/35 text-ink"),
						children: isConfirmed ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleCheck, { className: "size-3" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 155,
								columnNumber: 17
							}, this),
							" ",
							copy.confirmed
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 154,
							columnNumber: 15
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FileText, { className: "size-3 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 159,
								columnNumber: 17
							}, this),
							" ",
							copy.pending
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 158,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 145,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 136,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "space-y-1 rounded-xl border border-gold/25 bg-muted/35 p-2.5 text-[11px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-muted-foreground",
								children: copy.qtyXPrice
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 167,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-bold text-ink tabular-nums",
								children: [
									invoice.quantity,
									" × ",
									fmt(invoice.unitPrice)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 168,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 166,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "text-muted-foreground",
								children: copy.subtotal
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 173,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-semibold tabular-nums",
								children: fmt(subtotal)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 174,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 172,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "inline-flex items-center gap-1 text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Truck, { className: "size-3 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 178,
										columnNumber: 15
									}, this),
									" ",
									copy.delivery
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 177,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-semibold tabular-nums",
								children: invoice.shippingCost > 0 ? fmt(invoice.shippingCost) : copy.freeOrLater
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 180,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 176,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between gap-2 border-t border-gold/30 pt-1.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-extrabold text-ink",
								children: copy.totalDue
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 185,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "font-extrabold text-gold tabular-nums",
								children: fmt(total)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 186,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 184,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 165,
					columnNumber: 9
				}, this),
				invoice.note && /* @__PURE__ */ (void 0)("p", {
					className: "rounded-lg bg-champagne/20 px-2.5 py-1.5 text-[10.5px] leading-4 text-ink",
					children: [
						/* @__PURE__ */ (void 0)("strong", { children: copy.notePrefix }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 192,
							columnNumber: 13
						}, this),
						" ",
						invoice.note
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 191,
					columnNumber: 11
				}, this),
				viewerRole === "customer" && !isConfirmed && onConfirmOrder && /* @__PURE__ */ (void 0)("button", {
					type: "button",
					disabled: confirming,
					onClick: () => onConfirmOrder(invoice),
					className: "flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-60",
					children: [/* @__PURE__ */ (void 0)(Check, {
						className: "size-4",
						strokeWidth: 2.5
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 203,
						columnNumber: 13
					}, this), /* @__PURE__ */ (void 0)("span", { children: confirming ? copy.confirming : copy.confirmBtn }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 204,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 197,
					columnNumber: 11
				}, this),
				isConfirmed && /* @__PURE__ */ (void 0)("div", {
					className: "flex items-center justify-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 py-1.5 text-[11px] font-bold text-emerald-700",
					children: [/* @__PURE__ */ (void 0)(CircleCheck, { className: "size-3.5" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 210,
						columnNumber: 13
					}, this), /* @__PURE__ */ (void 0)("span", { children: copy.confirmedBanner }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 211,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 209,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 135,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 118,
		columnNumber: 5
	}, this);
}
//#endregion
export { getShopInitial as a, normalizeShopLogoKey as c, replyAdminChatThread as d, saveStoredShopLogo as f, translateChatMessageWithGemini as g, suggestSellerReplyWithGemini as h, getCustomerChatThread as i, processLogoFileToDataUrl as l, subscribeShopLogo as m, askBuyerAssistantWithGemini as n, listAdminChatThreads as o, sendCustomerChatMessage as p, getAdminChatUnreadCount as r, markAdminChatThreadRead as s, ChatInvoiceCard as t, readStoredShopLogo as u };
