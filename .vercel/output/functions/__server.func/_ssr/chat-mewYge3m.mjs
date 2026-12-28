import { c as string, o as number, s as object, t as _enum } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat-mewYge3m.js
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
var sendCustomerMessageInputSchema = object({
	shopId: string().trim().min(1).max(80),
	shopName: string().trim().min(1).max(120),
	customerId: string().trim().min(6).max(80),
	customerName: string().trim().min(1).max(80).default("زبون"),
	text: string().trim().max(2e3).default(""),
	imageUrl: chatImageUrlSchema.optional(),
	clientMessageId: string().trim().max(80).optional(),
	product: chatProductContextSchema.nullable().optional()
}).refine((data) => Boolean(data.text.trim() || data.imageUrl), { message: "اكتب رسالة أو أرفق صورة" });
var getCustomerThreadInputSchema = object({
	shopId: string().trim().min(1).max(80),
	customerId: string().trim().min(6).max(80),
	productCode: string().trim().max(40).optional()
});
var adminTokenInputSchema = object({ token: string().trim().min(1) });
var adminReplyThreadInputSchema = object({
	token: string().trim().min(1),
	threadId: string().trim().min(1).max(220),
	text: string().trim().max(2e3).default(""),
	imageUrl: chatImageUrlSchema.optional(),
	clientMessageId: string().trim().max(80).optional()
}).refine((data) => Boolean(data.text.trim() || data.imageUrl), { message: "اكتب رداً أو أرفق صورة" });
var adminMarkThreadReadInputSchema = object({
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
export { adminTokenInputSchema as a, formatChatTime as c, getStoredChatCustomerName as d, notifyChatUpdated as f, subscribeChatUpdated as g, sendCustomerMessageInputSchema as h, adminReplyThreadInputSchema as i, getCustomerThreadInputSchema as l, saveStoredChatCustomerName as m, SELLER_QUICK_REPLIES_I18N as n, compressChatImageFile as o, parseInvoiceMessage as p, adminMarkThreadReadInputSchema as r, encodeInvoiceMessage as s, CUSTOMER_QUICK_REPLIES_I18N as t, getOrCreateChatCustomerId as u };
