import { Et as require_jsx_runtime, J as cn, Tt as createLucideIcon, rt as useLanguage } from "./dist-CVSYuQSx.js";
import { a as createClientRpc, t as createServerFn } from "./createServerFn-qEt8mvKK.js";
import { r as QueryObserver, t as useBaseQuery } from "./useBaseQuery-DQPDJCKx.js";
import { i as Check, n as formatMarketPrice } from "./pricing-DzMaewXv.js";
import { t as FileText } from "./file-text-KRE8Go9Q.js";
import { _ as string, g as object, h as number, m as _enum } from "./supabase-chat-DT7dGsVW.js";
import { N as Truck } from "./index-BCCYsoId.js";
//#region node_modules/@tanstack/react-query/build/modern/useQuery.js
function useQuery(options, queryClient) {
	return useBaseQuery(options, QueryObserver, queryClient);
}
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CheckCheck = createLucideIcon("check-check", [["path", {
	d: "M18 6 7 17l-5-5",
	key: "116fxf"
}], ["path", {
	d: "m22 10-7.5 7.5L13 16",
	key: "ke71qq"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Languages = createLucideIcon("languages", [
	["path", {
		d: "m5 8 6 6",
		key: "1wu5hv"
	}],
	["path", {
		d: "m4 14 6-6 2-3",
		key: "1k1g8d"
	}],
	["path", {
		d: "M2 5h12",
		key: "or177f"
	}],
	["path", {
		d: "M7 2h1",
		key: "1t2jsx"
	}],
	["path", {
		d: "m22 22-5-10-5 10",
		key: "don7ne"
	}],
	["path", {
		d: "M14 18h6",
		key: "1m8k6r"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Receipt = createLucideIcon("receipt", [
	["path", {
		d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
		key: "q3az6g"
	}],
	["path", {
		d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",
		key: "1h4pet"
	}],
	["path", {
		d: "M12 17.5v-11",
		key: "1jc1ny"
	}]
]);
//#endregion
//#region src/lib/ai-chat.functions.ts
var translateChatMessageWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("4ca6a5d0eb6136d3cb425592965aaefa5d438e7c19ae28b87618a8ac5ffed763"));
var suggestSellerReplyWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("bb30d4c2c06c0dce02d87aa6fb3204682715e003870f21ef88cfe43d19092454"));
var askBuyerAssistantWithGemini = createServerFn({ method: "POST" }).handler(createClientRpc("4141a77f14639189fa060840070d1149065c16b33ebbdfcb4db837be6f3361e2"));
//#endregion
//#region src/lib/chat.ts
var CUSTOMER_QUICK_REPLIES_I18N = {
	ar: [
		"هل يتوفر هذا اللون؟",
		"كم سعر الجملة؟",
		"هل يتوفر مقاس آخر؟",
		"كم مدة التوصيل؟"
	],
	fr: [
		"Cette couleur est-elle disponible ?",
		"Quel est le prix de gros ?",
		"Y a-t-il d'autres tailles ?",
		"Quel est le délai de livraison ?"
	],
	en: [
		"Is this color available?",
		"What is the wholesale price?",
		"Are other sizes available?",
		"How long does delivery take?"
	],
	tr: [
		"Bu renk mevcut mu?",
		"Toptan fiyatı nedir?",
		"Başka bedenler var mı?",
		"Teslimat süresi ne kadar?"
	],
	zh: [
		"这个颜色有货吗？",
		"批发价是多少？",
		"还有其他尺码吗？",
		"配送需要几天？"
	]
};
var SELLER_QUICK_REPLIES_I18N = {
	ar: [
		"نعم، متوفر حالياً ✓",
		"التوصيل متوفر لجميع الولايات (1-3 أيام)",
		"تفضل بتأكيد المقاس واللون وسنجهز لك الطلب فوراً"
	],
	fr: [
		"Oui, disponible actuellement ✓",
		"Livraison vers toutes les wilayas (1 à 3 jours)",
		"Confirmez la taille et la couleur pour préparer votre commande"
	],
	en: [
		"Yes, currently in stock ✓",
		"Delivery available across all provinces (1-3 days)",
		"Please confirm your size and color and we will prepare it right away"
	],
	tr: [
		"Evet, şu anda stokta mevcut ✓",
		"Tüm illere teslimat mevcuttur (1-3 gün)",
		"Beden ve rengi onaylayın, siparişinizi hemen hazırlayalım"
	],
	zh: [
		"是的，目前现货供应 ✓",
		"支持全国各省配送（1-3 天送达）",
		"请确认您的尺码和颜色，我们将立即为您备货"
	]
};
CUSTOMER_QUICK_REPLIES_I18N.ar;
SELLER_QUICK_REPLIES_I18N.ar;
var chatProductContextSchema = object({
	code: string().trim().min(1).max(40),
	name: string().trim().min(1).max(160),
	image: string().trim().max(500).default(""),
	unitPrice: number().nonnegative().optional()
});
var INVOICE_MARKER_PREFIX = "[[HM_INVOICE:";
var chatInvoicePayloadSchema = object({
	orderRef: string().trim().min(1).max(40),
	productName: string().trim().min(1).max(160),
	productCode: string().trim().max(40).optional(),
	quantity: number().int().positive().max(1e4),
	unitPrice: number().nonnegative(),
	shippingCost: number().nonnegative().default(0),
	note: string().trim().max(240).optional(),
	status: _enum(["pending", "confirmed"]).default("pending"),
	createdAt: string().optional()
});
function encodeInvoiceMessage(payload) {
	return `${INVOICE_MARKER_PREFIX}${JSON.stringify(payload)}]]`;
}
function parseInvoiceMessage(text) {
	const trimmed = text.trim();
	if (!trimmed.startsWith("[[HM_INVOICE:") || !trimmed.endsWith("]]")) return null;
	const rawJson = trimmed.slice(13, -2);
	try {
		const parsed = JSON.parse(rawJson);
		const validated = chatInvoicePayloadSchema.safeParse(parsed);
		return validated.success ? validated.data : null;
	} catch {
		return null;
	}
}
var chatImageUrlSchema = string().trim().max(12e5, "حجم الصورة كبير جداً").refine((val) => /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(val), "صيغة الصورة غير مدعومة");
object({
	shopId: string().trim().min(1).max(80),
	shopName: string().trim().min(1).max(120),
	customerId: string().trim().min(6).max(80),
	customerName: string().trim().min(1).max(80).default("زبون"),
	text: string().trim().max(2e3).default(""),
	imageUrl: chatImageUrlSchema.optional(),
	clientMessageId: string().trim().max(80).optional(),
	product: chatProductContextSchema.nullable().optional()
}).refine((data) => Boolean(data.text.trim() || data.imageUrl), { message: "اكتب رسالة أو أرفق صورة" });
object({
	shopId: string().trim().min(1).max(80),
	customerId: string().trim().min(6).max(80),
	productCode: string().trim().max(40).optional()
});
object({ token: string().trim().min(1) });
object({
	token: string().trim().min(1),
	threadId: string().trim().min(1).max(220),
	text: string().trim().max(2e3).default(""),
	imageUrl: chatImageUrlSchema.optional(),
	clientMessageId: string().trim().max(80).optional()
}).refine((data) => Boolean(data.text.trim() || data.imageUrl), { message: "اكتب رداً أو أرفق صورة" });
object({
	token: string().trim().min(1),
	threadId: string().trim().min(1).max(220)
});
var CUSTOMER_ID_KEY = "hadjer-chat-customer-id";
var CUSTOMER_NAME_KEY = "hadjer-chat-customer-name";
var CHAT_CHANNEL_NAME = "hadjer-mall-live-chat";
var CHAT_STORAGE_PING_KEY = "hadjer-mall-chat-ping";
function getOrCreateChatCustomerId() {
	if (typeof window === "undefined") return "server-guest";
	try {
		const existing = window.localStorage.getItem(CUSTOMER_ID_KEY);
		if (existing && existing.length >= 8) return existing;
		const generated = typeof crypto !== "undefined" && typeof crypto.randomUUID === "function" ? `cust-${crypto.randomUUID()}` : `cust-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
		window.localStorage.setItem(CUSTOMER_ID_KEY, generated);
		return generated;
	} catch {
		return `cust-mem-${Date.now()}`;
	}
}
function getStoredChatCustomerName() {
	if (typeof window === "undefined") return "";
	try {
		return window.localStorage.getItem(CUSTOMER_NAME_KEY) ?? "";
	} catch {
		return "";
	}
}
function saveStoredChatCustomerName(name) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(CUSTOMER_NAME_KEY, name.trim().slice(0, 80));
	} catch {}
}
/**
* Broadcasts a lightweight invalidation signal across open browser tabs
* so customer & merchant views refresh instantly from the server.
*/
function notifyChatUpdated(shopId) {
	if (typeof window === "undefined") return;
	const payload = {
		shopId: shopId ?? "*",
		ts: Date.now()
	};
	try {
		if (typeof BroadcastChannel !== "undefined") {
			const ch = new BroadcastChannel(CHAT_CHANNEL_NAME);
			ch.postMessage(payload);
			ch.close();
		}
	} catch {}
	try {
		window.localStorage.setItem(CHAT_STORAGE_PING_KEY, JSON.stringify(payload));
	} catch {}
}
function subscribeChatUpdated(callback) {
	if (typeof window === "undefined") return () => {};
	let ch = null;
	try {
		if (typeof BroadcastChannel !== "undefined") {
			ch = new BroadcastChannel(CHAT_CHANNEL_NAME);
			ch.onmessage = () => callback();
		}
	} catch {
		ch = null;
	}
	const onStorage = (event) => {
		if (event.key === CHAT_STORAGE_PING_KEY) callback();
	};
	window.addEventListener("storage", onStorage);
	return () => {
		ch?.close();
		window.removeEventListener("storage", onStorage);
	};
}
function formatChatTime(iso, locale = "ar") {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return "";
	const tag = locale === "fr" ? "fr-FR" : locale === "en" ? "en-GB" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "ar-DZ";
	return date.toLocaleTimeString(tag, {
		hour: "2-digit",
		minute: "2-digit"
	});
}
/**
* Resizes and compresses a user-selected chat image to a crisp, lightweight JPEG data URL.
*/
async function compressChatImageFile(file, maxDimension = 960, locale = "ar") {
	if (!file.type.startsWith("image/")) throw new Error(locale === "fr" ? "Veuillez choisir un fichier image valide" : locale === "en" ? "Please select a valid image file" : locale === "tr" ? "Lütfen geçerli bir görsel dosyası seçin" : locale === "zh" ? "请选择有效的图片文件" : "يرجى اختيار ملف صورة صالح");
	const objectUrl = URL.createObjectURL(file);
	try {
		const img = await new Promise((resolve, reject) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => reject(/* @__PURE__ */ new Error(locale === "fr" ? "Impossible de lire l'image sélectionnée" : locale === "en" ? "Could not read the selected image" : locale === "tr" ? "Seçilen görsel okunamadı" : locale === "zh" ? "无法读取所选图片" : "تعذر قراءة الصورة المختارة"));
			el.src = objectUrl;
		});
		const ratio = Math.min(1, maxDimension / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
		const width = Math.max(1, Math.round((img.naturalWidth || maxDimension) * ratio));
		const height = Math.max(1, Math.round((img.naturalHeight || maxDimension) * ratio));
		const canvas = document.createElement("canvas");
		canvas.width = width;
		canvas.height = height;
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error(locale === "fr" ? "Impossible de traiter l'image" : locale === "en" ? "Could not process the image" : locale === "tr" ? "Görsel işlenemedi" : locale === "zh" ? "无法处理图片" : "تعذر معالجة الصورة");
		ctx.fillStyle = "#ffffff";
		ctx.fillRect(0, 0, width, height);
		ctx.drawImage(img, 0, 0, width, height);
		return canvas.toDataURL("image/jpeg", .78);
	} finally {
		URL.revokeObjectURL(objectUrl);
	}
}
//#endregion
//#region src/lib/chat.functions.ts
var sendCustomerChatMessage = createServerFn({ method: "POST" }).handler(createClientRpc("835db27737356843fc9592cede0d968726844d8ed4a865aead6909dd1b925bb5"));
var getCustomerChatThread = createServerFn({ method: "GET" }).handler(createClientRpc("28a38238030f7a87fe03a6728d1dbe4b641a4e4bf4b9950a35bd2f4eb39118d4"));
var listAdminChatThreads = createServerFn({ method: "POST" }).handler(createClientRpc("6372318e05b57bf1b34052e88156184f0346d0b63ada10986311ea9ed27bed14"));
var getAdminChatUnreadCount = createServerFn({ method: "POST" }).handler(createClientRpc("8bb11deec1ec97536742008a7b26c87535a59707a213a2e7efaeeb1ef2c02d06"));
var replyAdminChatThread = createServerFn({ method: "POST" }).handler(createClientRpc("d8d4629d0bea7bb487853e6ef02f8da792db1c81898ce4316bcf9e916082d85c"));
var markAdminChatThreadRead = createServerFn({ method: "POST" }).handler(createClientRpc("11e8de4f21ff33bc4e44e06cc02e81ee603eb944894aa1660dc6b783e2006499"));
//#endregion
//#region src/lib/shop-logo.ts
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
//#endregion
//#region src/components/chat-invoice-card.tsx
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "chat-invoice-card",
		className: "w-full min-w-[235px] max-w-[300px] overflow-hidden rounded-2xl border-2 border-gold/70 bg-background text-foreground shadow-lg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-2 border-b border-gold/40 bg-ink px-3 py-2 text-champagne",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-center gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "truncate text-[11px] font-extrabold",
					children: copy.header
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				dir: "ltr",
				className: "shrink-0 rounded-full border border-gold/50 bg-gold/15 px-2 py-0.5 font-mono text-[9.5px] font-bold text-gold",
				children: ["#", invoice.orderRef]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2 p-3 text-xs",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-extrabold leading-snug text-ink",
							children: invoice.productName
						}), invoice.productCode && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "ltr",
							className: "text-[10px] font-mono text-muted-foreground",
							children: invoice.productCode
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-extrabold", isConfirmed ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-700" : "border border-gold/50 bg-champagne/35 text-ink"),
						children: isConfirmed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3" }),
							" ",
							copy.confirmed
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "size-3 text-gold" }),
							" ",
							copy.pending
						] })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1 rounded-xl border border-gold/25 bg-muted/35 p-2.5 text-[11px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: copy.qtyXPrice
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "font-bold text-ink tabular-nums",
								children: [
									invoice.quantity,
									" × ",
									fmt(invoice.unitPrice)
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-muted-foreground",
								children: copy.subtotal
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold tabular-nums",
								children: fmt(subtotal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-1 text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-3 text-gold" }),
									" ",
									copy.delivery
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold tabular-nums",
								children: invoice.shippingCost > 0 ? fmt(invoice.shippingCost) : copy.freeOrLater
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2 border-t border-gold/30 pt-1.5 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold text-ink",
								children: copy.totalDue
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-extrabold text-gold tabular-nums",
								children: fmt(total)
							})]
						})
					]
				}),
				invoice.note && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "rounded-lg bg-champagne/20 px-2.5 py-1.5 text-[10.5px] leading-4 text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: copy.notePrefix }),
						" ",
						invoice.note
					]
				}),
				viewerRole === "customer" && !isConfirmed && onConfirmOrder && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: confirming,
					onClick: () => onConfirmOrder(invoice),
					className: "flex h-9 w-full items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-60",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
						className: "size-4",
						strokeWidth: 2.5
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: confirming ? copy.confirming : copy.confirmBtn })]
				}),
				isConfirmed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 py-1.5 text-[11px] font-bold text-emerald-700",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.confirmedBanner })]
				})
			]
		})]
	});
}
//#endregion
export { CircleCheck as A, saveStoredChatCustomerName as C, translateChatMessageWithGemini as D, suggestSellerReplyWithGemini as E, useQuery as M, Receipt as O, parseInvoiceMessage as S, askBuyerAssistantWithGemini as T, encodeInvoiceMessage as _, readStoredShopLogo as a, getStoredChatCustomerName as b, getAdminChatUnreadCount as c, markAdminChatThreadRead as d, replyAdminChatThread as f, compressChatImageFile as g, SELLER_QUICK_REPLIES_I18N as h, processLogoFileToDataUrl as i, CheckCheck as j, Languages as k, getCustomerChatThread as l, CUSTOMER_QUICK_REPLIES_I18N as m, getShopInitial as n, saveStoredShopLogo as o, sendCustomerChatMessage as p, normalizeShopLogoKey as r, subscribeShopLogo as s, ChatInvoiceCard as t, listAdminChatThreads as u, formatChatTime as v, subscribeChatUpdated as w, notifyChatUpdated as x, getOrCreateChatCustomerId as y };
