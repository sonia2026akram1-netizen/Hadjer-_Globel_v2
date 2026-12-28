import { r as __exportAll } from "../_runtime.mjs";
import { t as __exportAll$1 } from "./rolldown-runtime-D7D4PA-g.mjs";
import { a as mockProducts, r as mockImages, s as sortProducts, t as hasSupabaseAdminEnv } from "./mock-store.server-CktrpiC0.mjs";
import { t as bcryptjs_default } from "../_libs/bcryptjs.mjs";
import { c as string, i as boolean, l as uuid, o as number, r as array, s as object, t as _enum } from "../_libs/zod.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { createHash, randomBytes } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/phone-C2wui3WT.js
var PHONE_MESSAGES = {
	ar: {
		required: "يرجى إدخال رقم الهاتف",
		dz: "أدخل رقم هاتف جزائري صحيح (10 أرقام تبدأ بـ 05 أو 06 أو 07، أو بصيغة +213)",
		tn: "أدخل رقم هاتف تونسي صحيح (8 أرقام أو بصيغة +216)",
		fr: "أدخل رقم هاتف فرنسي صحيح بصيغة +33 أو 06/07 (10 أرقام)",
		tr: "أدخل رقم هاتف تركي صحيح بصيغة +90 أو 05 (11 رقماً)",
		intl: "أدخل رقم هاتف دولي صحيح يتضمن رمز الدولة (مثال: +33 أو +90)"
	},
	fr: {
		required: "Veuillez saisir votre numéro de téléphone",
		dz: "Numéro algérien invalide (10 chiffres commençant par 05, 06 ou 07, ou +213)",
		tn: "Numéro tunisien invalide (8 chiffres ou format +216)",
		fr: "Numéro français invalide (format +33 ou 06/07 à 10 chiffres)",
		tr: "Numéro turc invalide (format +90 ou 05 à 11 chiffres)",
		intl: "Saisissez un numéro international valide avec l'indicatif pays (ex. +33 ou +90)"
	},
	en: {
		required: "Please enter a phone number",
		dz: "Enter a valid Algerian phone number (10 digits starting with 05/06/07 or +213)",
		tn: "Enter a valid Tunisian phone number (8 digits or +216)",
		fr: "Enter a valid French phone number (+33 or 06/07, 10 digits)",
		tr: "Enter a valid Turkish phone number (+90 or 05, 11 digits)",
		intl: "Enter a valid international phone number with country code (e.g. +33 or +90)"
	},
	tr: {
		required: "Lütfen telefon numarasını girin",
		dz: "Geçerli bir Cezayir telefon numarası girin (05/06/07 ile başlayan 10 hane veya +213)",
		tn: "Geçerli bir Tunus telefon numarası girin (8 hane veya +216)",
		fr: "Geçerli bir Fransa telefon numarası girin (+33 veya 06/07, 10 hane)",
		tr: "Geçerli bir Türkiye telefon numarası girin (+90 veya 05, 11 hane)",
		intl: "Ülke kodunu içeren geçerli bir uluslararası telefon numarası girin (örn. +33 veya +90)"
	},
	zh: {
		required: "请输入手机号码",
		dz: "请输入有效的阿尔及利亚手机号码（05/06/07 开头的 10 位数字或 +213 格式）",
		tn: "请输入有效的突尼斯电话号码（8 位数字或 +216 格式）",
		fr: "请输入有效的法国电话号码（+33 或 06/07 开头的 10 位数字）",
		tr: "请输入有效的土耳其电话号码（+90 或 05 开头的 11 位数字）",
		intl: "请输入包含国家区号的有效国际电话号码（例如 +33 或 +90）"
	}
};
function stripPhoneNoise(raw) {
	return raw.replace(/[\s\-().]/g, "").trim();
}
function normalizePhoneKey(raw, country = "DZ") {
	let cleaned = stripPhoneNoise(raw);
	if (cleaned.startsWith("00")) cleaned = `+${cleaned.slice(2)}`;
	const upper = country.toUpperCase();
	if (upper === "DZ") {
		if (cleaned.startsWith("+2130")) return `+213${cleaned.slice(5)}`;
		if (/^0[567][0-9]{8}$/.test(cleaned)) return `+213${cleaned.slice(1)}`;
		if (/^[567][0-9]{8}$/.test(cleaned)) return `+213${cleaned}`;
	} else if (upper === "TN") {
		if (cleaned.startsWith("+2160")) return `+216${cleaned.slice(5)}`;
		if (/^[24579][0-9]{7}$/.test(cleaned)) return `+216${cleaned}`;
	} else if (upper === "FR") {
		if (cleaned.startsWith("+330")) return `+33${cleaned.slice(4)}`;
		if (/^0[1-9][0-9]{8}$/.test(cleaned)) return `+33${cleaned.slice(1)}`;
	} else if (upper === "TR") {
		if (cleaned.startsWith("+900")) return `+90${cleaned.slice(4)}`;
		if (/^05[0-9]{9}$/.test(cleaned)) return `+90${cleaned.slice(1)}`;
		if (/^5[0-9]{9}$/.test(cleaned)) return `+90${cleaned}`;
	}
	return cleaned;
}
function validatePhoneForCountry(raw, country = "DZ", locale = "ar") {
	const msg = PHONE_MESSAGES[locale];
	const cleaned = stripPhoneNoise(raw);
	if (!cleaned) return {
		valid: false,
		message: msg.required
	};
	const normalized = normalizePhoneKey(cleaned, country);
	const upper = country.toUpperCase();
	if (upper === "DZ") {
		if (/^\+213[567][0-9]{8}$/.test(normalized)) return {
			valid: true,
			normalized
		};
		return {
			valid: false,
			message: msg.dz
		};
	}
	if (upper === "TN") {
		if (/^\+216[24579][0-9]{7}$/.test(normalized)) return {
			valid: true,
			normalized
		};
		return {
			valid: false,
			message: msg.tn
		};
	}
	if (upper === "FR") {
		if (/^\+33[1-9][0-9]{8}$/.test(normalized)) return {
			valid: true,
			normalized
		};
		return {
			valid: false,
			message: msg.fr
		};
	}
	if (upper === "TR") {
		if (/^\+90[2-5][0-9]{9}$/.test(normalized)) return {
			valid: true,
			normalized
		};
		return {
			valid: false,
			message: msg.tr
		};
	}
	if (/^\+[1-9][0-9]{7,14}$/.test(normalized) || /^[0-9]{8,15}$/.test(normalized)) return {
		valid: true,
		normalized
	};
	return {
		valid: false,
		message: msg.intl
	};
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/index.js
var ssr_exports = /* @__PURE__ */ __exportAll({
	A: () => attachProductDescriptions,
	B: () => loadCustomShops,
	C: () => claimInitialAdminPassword,
	D: () => resolveProductOwnerShopId,
	E: () => isPreviewAdminBypassEnabled,
	F: () => getAlgerianDeliveryType,
	G: () => ADMIN_WHATSAPP_NUMBER,
	H: () => saveCustomShops,
	I: () => getPavilionInfo,
	J: () => orderInputSchema,
	K: () => MANAGED_SHOP_STAFF_ROLES,
	L: () => getProductPavilion,
	M: () => INITIAL_MALL_SHOPS,
	N: () => MALL_PAVILIONS,
	O: () => saveAdminProduct,
	P: () => RENTAL_PLANS,
	R: () => getProductShop,
	S: () => changeProductVisibility,
	T: () => getAdminAuthStatusSnapshot,
	U: () => sortShopsVipFirst,
	V: () => normalizeProductImages,
	W: () => ADMIN_WHATSAPP_DISPLAY,
	X: () => productSchema,
	Y: () => productInputSchema,
	Z: () => isAbortError,
	_: () => updateShopCommissionSchema,
	a: () => assertShopTrialNotExpired,
	b: () => postOrderToGoogleSheets,
	c: () => commerce_repository_server_exports,
	d: () => recordCommissionPaymentSchema,
	default: () => server_default,
	f: () => recordPaymentSchema,
	g: () => updateInvoiceVersementSchema,
	h: () => resolveOrderSubtotalsByShop,
	i: () => assertShopSession,
	j: () => ALGERIAN_DELIVERY_OPTIONS,
	k: () => uploadAdminImage,
	l: () => createShopWithManagerSchema,
	m: () => resolveOrderShopId,
	n: () => DEFAULT_SHOP_ID,
	o: () => assignShopManagerSchema,
	p: () => registerPendingShopSchema,
	q: () => isShopTrialExpired,
	r: () => assertMallOwnerSession,
	s: () => commerceRepo,
	t: () => renderErrorPage,
	u: () => createStaffSchema,
	v: () => updateStaffSchema,
	w: () => fetchAdminProducts,
	x: () => validateSheetsWebhookUrl,
	y: () => buildSheetsPayloadFromReceipt,
	z: () => getShopById
});
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
function isAbortError(error) {
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (typeof current !== "object") return false;
		const err = current;
		if (err.name === "AbortError" || err.message === "aborted" || err.message === "The request was aborted." || err.code === "ABORT_ERR" || err.code === "ECONNRESET" || err.code === "ERR_STREAM_PREMATURE_CLOSE") return true;
		current = err.cause;
	}
	return false;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	const errorArgs = args.filter(isErrorLike);
	if (errorArgs.length > 0 && errorArgs.every((arg) => isAbortError(arg))) return;
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => {
		const err = event.error ?? event;
		if (!isAbortError(err)) record(err);
	});
	globalThis.addEventListener("unhandledrejection", (event) => {
		const reason = event.reason;
		if (!isAbortError(reason)) record(reason);
	});
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
var saleModeSchema = _enum([
	"retail",
	"wholesale",
	"both"
]);
var cartSaleModeSchema = _enum(["retail", "wholesale"]);
var productSchema = object({
	id: uuid(),
	code: string(),
	name: string(),
	name_fr: string().optional().nullable(),
	name_en: string().optional().nullable(),
	description: string().optional().nullable(),
	description_fr: string().optional().nullable(),
	description_en: string().optional().nullable(),
	category: string(),
	subcategory: string(),
	fabric: string(),
	colors: array(string()),
	color_values: array(string()),
	series_sizes: string(),
	pieces_per_series: number().int(),
	unit_price: number().int(),
	retail_price: number().int().nullable(),
	wholesale_price: number().int().nullable(),
	sale_mode: saleModeSchema,
	status: _enum([
		"new",
		"available",
		"out_of_stock"
	]),
	tags: array(string()),
	images: array(string()),
	is_active: boolean(),
	sort_order: number().int(),
	created_at: string(),
	updated_at: string()
});
var orderInputSchema = object({
	shop_name: string().trim().min(2, "اكتب الاسم أو اسم المحل").max(100),
	phone: string().trim().regex(/^\+?[0-9\s-]{8,20}$/, "أدخل رقم هاتف صحيح"),
	country: string().trim().min(2).max(10).default("DZ"),
	currency: _enum([
		"DZD",
		"TRY",
		"USD",
		"EUR",
		"TND"
	]).optional(),
	wilaya: string().trim().min(2).max(120),
	commune: string().trim().max(80).optional(),
	city: string().trim().max(80).optional(),
	district: string().trim().max(80).optional(),
	postal_code: string().trim().max(20).optional(),
	delivery_method: _enum(["shared", "standard"]).optional(),
	intl_shipping_method: _enum(["qoffa_traveler", "intl_cargo"]).optional(),
	intl_payment_method: _enum(["intl_card", "mall_escrow"]).optional(),
	source: _enum([
		"facebook",
		"tiktok",
		"direct"
	]).optional(),
	items: array(object({
		product_id: uuid(),
		quantity: number().int().min(1).max(99),
		sale_mode: cartSaleModeSchema.default("wholesale")
	})).min(1, "السلة فارغة").max(50).refine((items) => new Set(items.map((item) => `${item.product_id}:${item.sale_mode}`)).size === items.length, "يوجد منتج مكرر بنفس طريقة الشراء")
}).superRefine((data, ctx) => {
	const result = validatePhoneForCountry(data.phone, data.country);
	if (!result.valid) ctx.addIssue({
		code: "custom",
		path: ["phone"],
		message: result.message
	});
});
var imageUrlSchema = string().trim().max(1200).refine((value) => /^https:\/\//.test(value) || value.startsWith("/__l5e/assets-v1/") || /^\/api\/images\/products\/[a-f0-9-]+\.(webp|png|jpe?g)$/.test(value), "رابط الصورة غير صالح");
var productInputSchema = object({
	id: uuid().optional(),
	code: string().trim().toUpperCase().regex(/^[A-Z0-9][A-Z0-9\-_]{1,19}$/, "استخدم كوداً من حروف إنجليزية وأرقام (مثل HM-1042 أو باركود المصنع)"),
	name: string().trim().min(2).max(120),
	name_fr: string().trim().max(120).optional().nullable(),
	name_en: string().trim().max(120).optional().nullable(),
	description: string().trim().max(1200).optional().nullable(),
	description_fr: string().trim().max(1200).optional().nullable(),
	description_en: string().trim().max(1200).optional().nullable(),
	category: _enum([
		"clothing",
		"cosmetics",
		"kitchenware",
		"home_decor"
	]),
	subcategory: string().trim().max(40),
	fabric: string().trim().max(120),
	colors: array(string().trim().min(1).max(40)).max(8),
	color_values: array(string().regex(/^#[0-9a-fA-F]{6}$/)).max(8),
	series_sizes: string().trim().max(180),
	pieces_per_series: number().int().min(1).max(100),
	unit_price: number().int().min(0).max(1e7),
	retail_price: number().int().min(1).max(1e7).nullable(),
	wholesale_price: number().int().min(1).max(1e7).nullable(),
	sale_mode: saleModeSchema,
	status: _enum([
		"new",
		"available",
		"out_of_stock"
	]),
	tags: array(_enum([
		"new",
		"bestseller",
		"series",
		"season"
	])).max(4),
	images: array(imageUrlSchema).min(1, "أضف صورة واحدة على الأقل").max(8),
	sort_order: number().int().min(0).max(1e5),
	weight_kg: number().min(.05).max(50).optional(),
	purchase_cost_dzd: number().min(0).max(1e7).optional()
}).refine((product) => product.colors.length === product.color_values.length, { message: "لكل لون يجب إدخال درجة لون مطابقة" }).superRefine((product, context) => {
	if (product.sale_mode !== "wholesale" && !product.retail_price) context.addIssue({
		code: "custom",
		path: ["retail_price"],
		message: "أدخل سعر الحبة"
	});
	if (product.sale_mode !== "retail" && !product.wholesale_price) context.addIssue({
		code: "custom",
		path: ["wholesale_price"],
		message: "أدخل سعر السيري كاملاً"
	});
	if (product.category === "clothing" && product.subcategory && ![
		"women",
		"kids",
		"pajamas",
		"aprons"
	].includes(product.subcategory)) context.addIssue({
		code: "custom",
		path: ["subcategory"],
		message: "اختر فئة ملابس صحيحة"
	});
});
string().min(10).max(200);
var MANAGED_SHOP_STAFF_ROLES = [
	"shop_manager",
	"order_agent",
	"accountant"
];
var ADMIN_WHATSAPP_NUMBER = "213656950534";
var ADMIN_WHATSAPP_DISPLAY = "+213 656 95 05 34";
var SHOP_PACKAGE_TYPES = [
	"free_trial",
	"monthly",
	"lifetime"
];
function isShopTrialExpired(shop, nowMs = Date.now()) {
	if (shop.packageType !== "free_trial") return false;
	if (!shop.trialEndsAt) return false;
	const endMs = Date.parse(shop.trialEndsAt);
	if (!Number.isFinite(endMs)) return false;
	return nowMs >= endMs;
}
var COMMISSION_TYPES = ["percentage", "fixed_per_order"];
var MALL_PAVILIONS = [
	{
		id: "all",
		label: "الكل",
		shortLabel: "الكل",
		flag: "🌍",
		country: "كل الأجنحة",
		description: "تصفّح جميع الأجنحة الدولية والمحلات المؤجرة داخل هاجر مول العالمي.",
		accentLabel: "5 أجنحة دولية"
	},
	{
		id: "dz",
		label: "الجناح الجزائري",
		shortLabel: "الجزائري",
		flag: "🇩🇿",
		country: "الجزائر",
		description: "أزياء جزائرية فاخرة وورشات محلية موثوقة بالجملة والتجزئة.",
		accentLabel: "إنتاج وتوزيع محلي"
	},
	{
		id: "cn",
		label: "الجناح الصيني",
		shortLabel: "الصيني",
		flag: "🇨🇳",
		country: "الصين",
		description: "استيراد مباشر من غوانغتشو وإيوو بأسعار جملة تنافسية للتجار.",
		accentLabel: "استيراد مباشر"
	},
	{
		id: "tr",
		label: "الجناح التركي",
		shortLabel: "التركي",
		flag: "🇹🇷",
		country: "تركيا",
		description: "موديلات تركية راقية من إسطنبول وبورصة بأقمشة عالية الجودة.",
		accentLabel: "أناقة وجودة تركية"
	},
	{
		id: "fr",
		label: "الجناح الفرنسي",
		shortLabel: "الفرنسي",
		flag: "🇫🇷",
		country: "فرنسا",
		description: "لمسات باريسية وأقمشة ناعمة مختارة بعناية من باريس وليون.",
		accentLabel: "ذوق فرنسي راقٍ"
	},
	{
		id: "tn",
		label: "الجناح التونسي",
		shortLabel: "التونسي",
		flag: "🇹🇳",
		country: "تونس",
		description: "أقطان تونسية طبيعية وتشكيلات أطفال متقنة من سوسة والمنستير.",
		accentLabel: "قطن تونسي أصيل"
	}
];
var RENTAL_PLANS = [
	{
		id: "free_trial",
		name: `الباقة المجانية — هدية الترحيب (30 يوماً)`,
		price: 0,
		period: `مجانية لمدة 30 يوماً`,
		maxProducts: 30,
		trialDays: 30,
		note: `إيجار المحل مجاني لمدة 30 يوماً، وتُطبق عمولة المول المعتادة (5%) على المبيعات المسلَّمة فقط. بعد انتهاء المدة يتوقف استقبال الطلبات حتى الترقية إلى باقة مدفوعة.`,
		features: [
			`منتجات حتى 30 منتجاً كحد أقصى`,
			"إدارة الطلبات",
			"محادثة مع الزبون",
			"إدارة المخزون",
			"فواتير أساسية"
		]
	},
	{
		id: "monthly",
		name: "الباقة الشهرية",
		price: 15e3,
		period: "شهرياً",
		features: [
			"اشتراك شهري مرن",
			"عدد سلع غير محدود",
			"محادثة ذكية مدمجة مع الزبائن",
			"نظام طلبات فورية"
		]
	},
	{
		id: "lifetime",
		name: "الباقة التأسيسية (ترخيص مدى الحياة)",
		price: 49e3,
		period: "دفع لمرة واحدة فقط",
		features: [
			"بدون رسوم شهرية مستقبلية",
			"أولوية الظهور في الصفحة الرئيسية",
			"شارة تاجر موثق مجاناً",
			"عدد سلع غير محدود"
		]
	},
	{
		id: "quarterly",
		name: "الباقة الفصلية",
		price: 39e3,
		period: "كل 3 أشهر",
		features: [
			"مساحة عرض حتى 80 منتجاً",
			"أولوية ظهور في واجهة الجناح",
			"دعم تحديث الصور والأسعار"
		]
	},
	{
		id: "annual",
		name: "الباقة السنوية",
		price: 12e4,
		period: "سنوياً",
		features: [
			"منتجات غير محدودة",
			"واجهة محل مميزة في الرئيسية",
			"شارة تاجر موثوق في المول"
		]
	}
];
var ALGERIAN_DELIVERY_OPTIONS = {
	shared: {
		id: "shared",
		label: "اقتصادي (مسافرين / تشاركي)",
		shortLabel: "اقتصادي (مسافرين)",
		description: "توصيل اقتصادي تشاركي مع مسافر أو سائق لنفس الولاية",
		priceDzd: 450,
		duration: "2 – 4 أيام عمل"
	},
	standard: {
		id: "standard",
		label: "قياسي (شركة شحن)",
		shortLabel: "قياسي (شركة شحن)",
		description: "توصيل قياسي مباشر عبر شركة الشحن المعتمدة إلى 58 ولاية",
		priceDzd: 800,
		duration: "1 – 3 أيام عمل"
	}
};
function sortShopsVipFirst(shops) {
	return [...shops].sort((a, b) => Number(Boolean(b.isVip)) - Number(Boolean(a.isVip)));
}
var INITIAL_MALL_SHOPS = [
	{
		id: "dar-hadjer-dz",
		name: "دار هاجر للأزياء",
		owner: "هاجر بن علي",
		pavilion: "dz",
		city: "وهران — الجزائر",
		specialty: "فساتين سهرة وإطلالات رسمية",
		category: "clothing",
		description: "تشكيلة نسائية منتقاة بعناية من الساتان والكريب الفاخر جاهزة للمحلات والزبائن.",
		phone: ADMIN_WHATSAPP_DISPLAY,
		image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-01",
			"HH-02",
			"HH-03",
			"HH-04"
		],
		planId: "annual",
		rentedAt: "2026-01-10",
		deliveryType: "standard",
		isVip: true,
		isVerified: true,
		isLifetimeLicense: true
	},
	{
		id: "atelier-djurdjura-dz",
		name: "أتيليه جرجرة للمآزر والورشات",
		owner: "كريم آيت أحمد",
		pavilion: "dz",
		city: "الجزائر العاصمة — الجزائر",
		specialty: "مآزر قطنية للمقاهي والورشات",
		category: "clothing",
		description: "تصنيع محلي متين من القطن والكانفاس الثقيل للورشات، المطاعم والمقاهي.",
		phone: "+213 550 12 34 56",
		image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-25",
			"HH-26",
			"HH-27",
			"HH-28"
		],
		planId: "quarterly",
		rentedAt: "2026-02-18",
		deliveryType: "shared"
	},
	{
		id: "guangzhou-kids-cn",
		name: "محل غوانغتشو للأطفال",
		owner: "مؤسسة لي تشين للاستيراد",
		pavilion: "cn",
		city: "غوانغتشو — الصين",
		specialty: "أطقم أطفال عصرية بالجملة",
		category: "clothing",
		description: "سيريات أطفال متكاملة من المصنع مباشرة بألوان الموسم وأسعار تنافسية.",
		phone: "+213 661 88 20 11",
		image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-09",
			"HH-10",
			"HH-11",
			"HH-12"
		],
		planId: "annual",
		rentedAt: "2026-01-25"
	},
	{
		id: "yiwu-workwear-cn",
		name: "بيت إيوو للأقمشة والعمل",
		owner: "شركة إيوو للتوزيع",
		pavilion: "cn",
		city: "إيوو — الصين",
		specialty: "مآزر باريستا وكانفاس مقاوم",
		category: "clothing",
		description: "مستلزمات عمل احترافية ومآزر بخامات ثقيلة متوفرة بكميات كبيرة للتجار.",
		phone: "+213 558 40 77 12",
		image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-29",
			"HH-30",
			"HH-31",
			"HH-32"
		],
		planId: "quarterly",
		rentedAt: "2026-03-04"
	},
	{
		id: "istanbul-couture-tr",
		name: "بوتيك إسطنبول الراقي",
		owner: "يوسف ديمير",
		pavilion: "tr",
		city: "إسطنبول — تركيا",
		specialty: "أطقم بليزر وتريكو تركي",
		category: "clothing",
		description: "قصّات تركية أنيقة وخياطة متقنة مباشرة من أشهر ورشات لاليلي بإسطنبول.",
		phone: "+213 770 45 90 22",
		image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-05",
			"HH-06",
			"HH-07",
			"HH-08"
		],
		planId: "annual",
		rentedAt: "2026-01-14",
		isVip: true,
		isVerified: true,
		isDemo: true
	},
	{
		id: "bursa-sleepwear-tr",
		name: "دار بورصة للبيجامات والساتان",
		owner: "أمينة أرسلان",
		pavilion: "tr",
		city: "بورصة — تركيا",
		specialty: "بيجامات ساتان وقطن 100%",
		category: "clothing",
		description: "أقمشة منزلية ناعمة بألوان هادئة ومقاسات كاملة تناسب كل المواسم.",
		phone: "+213 662 33 19 80",
		image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-17",
			"HH-18",
			"HH-19",
			"HH-20"
		],
		planId: "quarterly",
		rentedAt: "2026-02-09"
	},
	{
		id: "maison-lumiere-fr",
		name: "ميزون لوميير باريس",
		owner: "نادية منصوري",
		pavilion: "fr",
		city: "باريس — فرنسا",
		specialty: "بيجامات قطيفة وقطن فاخر",
		category: "clothing",
		description: "تصاميم هادئة بطابع باريسي رقيق وخامات مختارة لعشاق الأناقة المنزلية.",
		phone: "+213 552 91 44 08",
		image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80",
		productCodes: ["HH-21", "HH-22"],
		planId: "annual",
		rentedAt: "2026-02-22",
		isVip: true,
		isVerified: true
	},
	{
		id: "atelier-lyon-fr",
		name: "أتيليه ليون للأقمشة الناعمة",
		owner: "كلير بونوا",
		pavilion: "fr",
		city: "ليون — فرنسا",
		specialty: "ساتان وقطن وافل كلاسيكي",
		category: "clothing",
		description: "إبداعات نسيجية من مدينة ليون بجودة أوروبية وتغليف مرتب للمحلات.",
		phone: "+213 668 17 65 40",
		image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1000&q=80",
		productCodes: ["HH-23", "HH-24"],
		planId: "monthly",
		rentedAt: "2026-03-11"
	},
	{
		id: "carthage-kids-tn",
		name: "دار قرطاج لملابس الأطفال",
		owner: "سلمى بن سالم",
		pavilion: "tn",
		city: "سوسة — تونس",
		specialty: "فساتين بناتي وقطن منقوش",
		category: "clothing",
		description: "تفاصيل تونسية ناعمة وأقمشة قطنية مسامية مريحة للأطفال في كل المناسبات.",
		phone: "+213 554 76 31 09",
		image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80",
		productCodes: ["HH-13", "HH-14"],
		planId: "quarterly",
		rentedAt: "2026-02-27"
	},
	{
		id: "el-jem-coton-tn",
		name: "ورشة الجم للقطن التونسي",
		owner: "مهدي العياري",
		pavilion: "tn",
		city: "المنستير — تونس",
		specialty: "تريكو ناعم ودنيم للأطفال",
		category: "clothing",
		description: "ملابس أطفال عملية ومرتبة من أشهر ورشات الساحل التونسي.",
		phone: "+213 664 52 80 14",
		image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1000&q=80",
		productCodes: ["HH-15", "HH-16"],
		planId: "monthly",
		rentedAt: "2026-03-19"
	}
];
var CUSTOM_SHOPS_STORAGE_KEY = "hadjer-mall-custom-shops";
var PRODUCT_SHOP_MAP = new Map(INITIAL_MALL_SHOPS.flatMap((shop) => shop.productCodes.map((code) => [code, shop])));
function getPavilionInfo(id) {
	return MALL_PAVILIONS.find((pavilion) => pavilion.id === id) ?? MALL_PAVILIONS[0];
}
function getShopById(id, shops = INITIAL_MALL_SHOPS) {
	return shops.find((shop) => shop.id === id);
}
function getProductShop(code, shops = INITIAL_MALL_SHOPS) {
	return shops.find((shop) => shop.productCodes.includes(code)) ?? PRODUCT_SHOP_MAP.get(code);
}
function getProductPavilion(code, shops = INITIAL_MALL_SHOPS) {
	return getProductShop(code, shops)?.pavilion ?? "dz";
}
var ALGERIAN_PRODUCT_DELIVERY_OVERRIDES = {
	"HH-01": "standard",
	"HH-02": "standard",
	"HH-03": "shared",
	"HH-04": "shared",
	"HH-25": "shared",
	"HH-26": "shared",
	"HH-27": "standard",
	"HH-28": "shared"
};
function getAlgerianDeliveryType(code, shops = INITIAL_MALL_SHOPS) {
	const override = ALGERIAN_PRODUCT_DELIVERY_OVERRIDES[code];
	if (override) return override;
	return getProductShop(code, shops)?.deliveryType ?? "standard";
}
function loadCustomShops() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(CUSTOM_SHOPS_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveCustomShops(shops) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(CUSTOM_SHOPS_STORAGE_KEY, JSON.stringify(shops));
	} catch {}
}
function getDefaultShopImage(category) {
	switch (category) {
		case "cosmetics": return "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80";
		case "kitchenware": return "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80";
		case "home_decor": return "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80";
		default: return "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80";
	}
}
var PRODUCT_UNSPLASH_IMAGES = {
	"HH-01": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
	"HH-02": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
	"HH-03": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
	"HH-04": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
	"HH-05": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
	"HH-06": "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
	"HH-07": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
	"HH-08": "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=800&q=80",
	"HH-09": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
	"HH-10": "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80",
	"HH-11": "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
	"HH-12": "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
	"HH-13": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
	"HH-14": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80",
	"HH-15": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
	"HH-16": "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=800&q=80",
	"HH-17": "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?auto=format&fit=crop&w=800&q=80",
	"HH-18": "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80",
	"HH-19": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
	"HH-20": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
	"HH-21": "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
	"HH-22": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
	"HH-23": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
	"HH-24": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
	"HH-25": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
	"HH-26": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
	"HH-27": "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=800&q=80",
	"HH-28": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
	"HH-29": "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
	"HH-30": "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
	"HH-31": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
	"HH-32": "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=800&q=80"
};
function resolveProductImageUrl(url, code, category) {
	if (!url || url.startsWith("/__l5e/")) return PRODUCT_UNSPLASH_IMAGES[code] ?? getDefaultShopImage(category || "clothing");
	return url;
}
function normalizeProductImages(product) {
	const images = product.images.map((url) => resolveProductImageUrl(url, product.code, product.category));
	if (images.length === 0) images.push(resolveProductImageUrl("", product.code, product.category));
	return {
		...product,
		images
	};
}
var descriptionsStore = /* @__PURE__ */ new Map();
function saveProductDescriptions(code, fields) {
	const key = code.trim().toUpperCase();
	if (!key) return;
	const cleaned = {
		description: fields.description?.trim() ? fields.description.trim() : null,
		description_fr: fields.description_fr?.trim() ? fields.description_fr.trim() : null,
		description_en: fields.description_en?.trim() ? fields.description_en.trim() : null
	};
	if (!cleaned.description && !cleaned.description_fr && !cleaned.description_en) {
		descriptionsStore.delete(key);
		return;
	}
	descriptionsStore.set(key, cleaned);
}
function attachProductDescriptions(product) {
	const saved = descriptionsStore.get(product.code.trim().toUpperCase());
	if (!saved) return product;
	return {
		...product,
		description: product.description ?? saved.description ?? null,
		description_fr: product.description_fr ?? saved.description_fr ?? null,
		description_en: product.description_en ?? saved.description_en ?? null
	};
}
var productShopOverrides = /* @__PURE__ */ new Map();
var claimedAdminPasswordHash = null;
var cachedEnvPasscode = null;
function hashPasscodeBcrypt(value) {
	return bcryptjs_default.hashSync(value, 10);
}
function verifyPasscodeBcrypt(value, storedHash) {
	if (!storedHash || !storedHash.startsWith("$2")) return false;
	return bcryptjs_default.compareSync(value, storedHash);
}
function getConfiguredAdminPasscode() {
	return (process.env["ADMIN_PANEL"] || process.env["ADMIN_PANEL_PASSWORD"] || "").trim();
}
function isPreviewAdminBypassEnabled() {
	return true;
}
function getAdminAuthStatusSnapshot() {
	const envConfigured = Boolean(getConfiguredAdminPasscode());
	const previewBypassEnabled = isPreviewAdminBypassEnabled();
	const hasSupabase = hasSupabaseAdminEnv();
	return {
		demoMode: !hasSupabase,
		previewBypassEnabled,
		envPasswordConfigured: envConfigured,
		passwordClaimed: previewBypassEnabled ? Boolean(claimedAdminPasswordHash) : false,
		optionalServices: {
			supabase: hasSupabase,
			telegram: Boolean(process.env["TELEGRAM_BOT_TOKEN"] && process.env["TELEGRAM_CHAT_ID"]),
			resend: Boolean(process.env["RESEND_API_KEY"] && process.env["ORDER_NOTIFY_EMAIL"]),
			sheets: Boolean(process.env["SHEETS_WEBHOOK_URL"])
		}
	};
}
function claimInitialAdminPassword(password) {
	if (!isPreviewAdminBypassEnabled()) throw new Error("تعيين كلمة سر المدير من الواجهة معطل في النسخة المنشورة؛ يجب ضبطها في متغيرات البيئة (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD).");
	if (getConfiguredAdminPasscode()) throw new Error("كلمة سر الإدارة مضبوطة بالفعل في إعدادات الخادم (ADMIN_PANEL)");
	if (claimedAdminPasswordHash) throw new Error("تم تعيين كلمة سر الإدارة مسبقاً، يرجى تسجيل الدخول بها");
	if (password.trim().length < 8) throw new Error("كلمة سر الإدارة يجب أن تكون 8 أحرف على الأقل");
	claimedAdminPasswordHash = hashPasscodeBcrypt(password);
}
function resolveProductOwnerShopId(code) {
	return productShopOverrides.get(code.toUpperCase()) ?? getProductShop(code)?.id;
}
function assertAdminPassword(password) {
	const expected = getConfiguredAdminPasscode();
	if (expected) {
		if (!cachedEnvPasscode || cachedEnvPasscode.raw !== expected) cachedEnvPasscode = {
			raw: expected,
			hash: hashPasscodeBcrypt(expected)
		};
		if (!verifyPasscodeBcrypt(password, cachedEnvPasscode.hash)) throw new Error("كلمة سر الإدارة غير صحيحة");
		return;
	}
	if (!isPreviewAdminBypassEnabled()) throw new Error("الدخول مغلق: لم يتم ضبط كلمة سر المدير في متغيرات البيئة (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD).");
	if (!claimedAdminPasswordHash) throw new Error("يرجى تعيين كلمة سر الإدارة (ADMIN_PANEL) أولاً من النموذج الظاهر أمامك");
	if (!verifyPasscodeBcrypt(password, claimedAdminPasswordHash)) throw new Error("كلمة سر الإدارة غير صحيحة");
}
async function fetchAdminProducts(shopId) {
	let all;
	if (!hasSupabaseAdminEnv()) all = sortProducts(mockProducts);
	else {
		const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
		const { data, error } = await supabaseAdmin.from("products").select("*").order("sort_order", { ascending: true }).order("code", { ascending: true }).range(0, 499);
		if (error) {
			console.error("Admin catalog read failed", error.message);
			throw new Error("تعذر تحميل المنتجات");
		}
		all = productSchema.array().parse(data ?? []).map(normalizeProductImages);
	}
	const withDescriptions = all.map(attachProductDescriptions);
	if (!shopId) return withDescriptions;
	return withDescriptions.filter((product) => resolveProductOwnerShopId(product.code) === shopId);
}
async function saveAdminProduct(input, shopId) {
	const { id, weight_kg: _weightKg, description, description_fr: descriptionFr, description_en: descriptionEn, ...values } = input;
	const descPayload = {
		description: description ?? null,
		description_fr: descriptionFr ?? null,
		description_en: descriptionEn ?? null
	};
	const now = (/* @__PURE__ */ new Date()).toISOString();
	if (shopId) {
		const { assertShopTrialNotExpired } = await Promise.resolve().then(() => commerce_repository_server_exports);
		const shop = await assertShopTrialNotExpired(shopId);
		if (!id && shop.packageType === "free_trial") {
			const maxProducts = shop.maxProducts ?? 30;
			if ((await fetchAdminProducts(shopId)).length >= maxProducts) throw new Error("وصلت للحد الأقصى للباقة المجانية، قم بالترقية لإضافة المزيد");
		}
	}
	if (!hasSupabaseAdminEnv()) {
		if (mockProducts.some((item) => item.code === values.code && item.id !== id)) throw new Error("كود الموديل مستعمل بالفعل");
		if (id) {
			const index = mockProducts.findIndex((item) => item.id === id);
			if (index === -1) throw new Error("تعذر حفظ المنتج");
			const existing = mockProducts[index];
			if (shopId && resolveProductOwnerShopId(existing.code) !== shopId) throw new Error("لا يمكنك تعديل منتج تابع لمحل آخر");
			const updated = {
				...existing,
				...values,
				...descPayload,
				updated_at: now
			};
			mockProducts[index] = updated;
			saveProductDescriptions(updated.code, descPayload);
			if (shopId) productShopOverrides.set(updated.code.toUpperCase(), shopId);
			return updated;
		}
		const created = {
			id: crypto.randomUUID(),
			...values,
			...descPayload,
			is_active: true,
			created_at: now,
			updated_at: now
		};
		mockProducts.push(created);
		saveProductDescriptions(created.code, descPayload);
		if (shopId) productShopOverrides.set(created.code.toUpperCase(), shopId);
		return created;
	}
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	if (id && shopId) {
		const { data: current } = await supabaseAdmin.from("products").select("code").eq("id", id).single();
		if (current?.code && resolveProductOwnerShopId(current.code) !== shopId) throw new Error("لا يمكنك تعديل منتج تابع لمحل آخر");
	}
	const { purchase_cost_dzd: _purchaseCostDzd, ...productFields } = values;
	const payload = {
		...productFields,
		updated_at: now
	};
	const { data, error } = await (id ? supabaseAdmin.from("products").update(payload).eq("id", id) : supabaseAdmin.from("products").insert(payload)).select("*").single();
	if (error) {
		console.error("Product save failed", error.message);
		if (error.code === "23505") throw new Error("كود الموديل مستعمل بالفعل");
		throw new Error("تعذر حفظ المنتج");
	}
	const saved = productSchema.parse(data);
	saveProductDescriptions(saved.code, descPayload);
	if (shopId) productShopOverrides.set(saved.code.toUpperCase(), shopId);
	return attachProductDescriptions({
		...saved,
		...descPayload
	});
}
async function changeProductVisibility(id, isActive, shopId) {
	if (shopId) {
		const { assertShopTrialNotExpired } = await Promise.resolve().then(() => commerce_repository_server_exports);
		await assertShopTrialNotExpired(shopId);
	}
	if (!hasSupabaseAdminEnv()) {
		const product = mockProducts.find((item) => item.id === id);
		if (!product) throw new Error("تعذر تغيير ظهور المنتج");
		if (shopId && resolveProductOwnerShopId(product.code) !== shopId) throw new Error("لا يمكنك تعديل ظهور منتج تابع لمحل آخر");
		product.is_active = isActive;
		product.updated_at = (/* @__PURE__ */ new Date()).toISOString();
		return {
			id,
			is_active: isActive
		};
	}
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	if (shopId) {
		const { data: current } = await supabaseAdmin.from("products").select("code").eq("id", id).single();
		if (current?.code && resolveProductOwnerShopId(current.code) !== shopId) throw new Error("لا يمكنك تعديل ظهور منتج تابع لمحل آخر");
	}
	const { error } = await supabaseAdmin.from("products").update({
		is_active: isActive,
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", id);
	if (error) {
		console.error("Product visibility failed", error.message);
		throw new Error("تعذر تغيير ظهور المنتج");
	}
	return {
		id,
		is_active: isActive
	};
}
async function uploadAdminImage(file) {
	const extension = file.type === "image/png" ? "png" : file.type === "image/jpeg" ? "jpg" : "webp";
	const path = `products/${crypto.randomUUID()}.${extension}`;
	if (!hasSupabaseAdminEnv()) {
		const buffer = new Uint8Array(await file.arrayBuffer());
		mockImages.set(path, {
			data: buffer,
			type: file.type || "image/webp"
		});
		return { url: `/api/images/${path}` };
	}
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.storage.from("product-images").upload(path, file, {
		contentType: file.type,
		upsert: false
	});
	if (error) {
		console.error("Product image upload failed", error.message);
		throw new Error("تعذر رفع الصورة");
	}
	return { url: `/api/images/${path}` };
}
var ALLOWED_SHEETS_HOSTS = /* @__PURE__ */ new Set(["script.google.com", "script.googleusercontent.com"]);
function validateSheetsWebhookUrl(rawUrl) {
	const trimmed = rawUrl.trim();
	if (!trimmed) return {
		valid: true,
		url: ""
	};
	let parsed;
	try {
		parsed = new URL(trimmed);
	} catch {
		return {
			valid: false,
			error: "صيغة رابط Google Apps Script غير صالحة"
		};
	}
	if (parsed.protocol !== "https:") return {
		valid: false,
		error: "يجب أن يستخدم رابط Google Sheets بروتوكول HTTPS الآمن"
	};
	const host = parsed.hostname.toLowerCase();
	if (!ALLOWED_SHEETS_HOSTS.has(host)) return {
		valid: false,
		error: "يُسمح فقط بروابط Google Apps Script الرسمية (script.google.com)"
	};
	return {
		valid: true,
		url: parsed.toString()
	};
}
async function postOrderToGoogleSheets(webhookUrl, payload) {
	const check = validateSheetsWebhookUrl(webhookUrl);
	if (!check.valid) return {
		ok: false,
		error: check.error
	};
	if (!check.url) return {
		ok: false,
		error: "لم يُضبط رابط Google Sheets بعد"
	};
	const controller = new AbortController();
	const timeout = setTimeout(() => controller.abort(), 8e3);
	try {
		const response = await fetch(check.url, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
			redirect: "follow",
			signal: controller.signal
		});
		if (!response.ok) return {
			ok: false,
			error: `استجابة غير ناجحة (${response.status})`
		};
		return { ok: true };
	} catch (err) {
		return {
			ok: false,
			error: err instanceof Error ? err.message : "تعذر الاتصال بـ Google Sheets"
		};
	} finally {
		clearTimeout(timeout);
	}
}
function buildSheetsPayloadFromReceipt(receipt, source, factureNumber) {
	return {
		event: "order_created",
		order_number: receipt.order_number,
		facture_number: factureNumber,
		created_at: receipt.created_at,
		shop_name: receipt.shop_name,
		phone: receipt.phone,
		country: receipt.country ?? "الجزائر",
		wilaya: receipt.wilaya,
		source,
		items_summary: receipt.items.map((item) => `${item.name} (x${item.quantity})`).join(" | "),
		total_pieces: receipt.total_pieces,
		items_total: receipt.total_amount,
		shipping_cost: receipt.shipping_cost ?? 0,
		grand_total: receipt.grand_total ?? receipt.total_amount + (receipt.shipping_cost ?? 0),
		currency: receipt.currency ?? "DZD",
		status: receipt.shipment_status ?? "new"
	};
}
var STAFF_PUBLIC_COLUMNS = "id, shop_id, username, display_name, role, is_active, created_at, updated_at";
var SHOP_COLUMNS = "id, name, phone, pavilion, city, is_active, commission_type, commission_value, commission_currency, data, created_at, updated_at";
function isNewSupabaseApiKey(value) {
	return value.startsWith("sb_publishable_") || value.startsWith("sb_secret_");
}
function createSupabaseFetch(supabaseKey) {
	return (input, init) => {
		const headers = new Headers(typeof Request !== "undefined" && input instanceof Request ? input.headers : void 0);
		if (init?.headers) new Headers(init.headers).forEach((value, key) => headers.set(key, value));
		if (isNewSupabaseApiKey(supabaseKey) && headers.get("Authorization") === `Bearer ${supabaseKey}`) headers.delete("Authorization");
		headers.set("apikey", supabaseKey);
		return fetch(input, {
			...init,
			headers
		});
	};
}
var cachedClient = null;
var cachedEnvSignature = "";
function getSupabaseShopsClient() {
	const supabaseUrl = (process.env["SUPABASE_URL"] ?? "").trim();
	const serviceRoleKey = (process.env["SUPABASE_SERVICE_ROLE_KEY"] ?? "").trim();
	if (!supabaseUrl || !serviceRoleKey) throw new Error("Missing Supabase server configuration: SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required.");
	const signature = `${supabaseUrl}::${serviceRoleKey.slice(0, 12)}`;
	if (!cachedClient || cachedEnvSignature !== signature) {
		cachedClient = createClient(supabaseUrl, serviceRoleKey, {
			global: { fetch: createSupabaseFetch(serviceRoleKey) },
			auth: {
				storage: void 0,
				persistSession: false,
				autoRefreshToken: false
			}
		});
		cachedEnvSignature = signature;
	}
	return cachedClient;
}
function toPublicStaff(row) {
	return {
		id: row.id,
		shopId: row.shop_id,
		username: row.username,
		displayName: row.display_name,
		role: row.role,
		isActive: row.is_active,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
var supabaseShopsDal = {
	async listShops() {
		const { data, error } = await getSupabaseShopsClient().from("shops").select(SHOP_COLUMNS).order("created_at", { ascending: true });
		if (error) {
			console.error("[Supabase DAL] listShops failed:", error.message);
			throw new Error("تعذر قراءة قائمة المحلات من قاعدة البيانات");
		}
		return data ?? [];
	},
	async getShopById(shopId) {
		const { data, error } = await getSupabaseShopsClient().from("shops").select(SHOP_COLUMNS).eq("id", shopId).maybeSingle();
		if (error) {
			console.error("[Supabase DAL] getShopById failed:", error.message);
			throw new Error("تعذر التحقق من بيانات المحل");
		}
		return data ?? null;
	},
	async insertShop(input) {
		const { data, error } = await getSupabaseShopsClient().from("shops").insert(input).select(SHOP_COLUMNS).single();
		if (error || !data) {
			console.error("[Supabase DAL] insertShop failed:", error?.message);
			if (error?.code === "23505") throw new Error("معرّف المحل مستعمل مسبقاً");
			throw new Error("تعذر حفظ المحل في قاعدة البيانات");
		}
		return data;
	},
	async updateShop(shopId, patch) {
		const { data, error } = await getSupabaseShopsClient().from("shops").update(patch).eq("id", shopId).select(SHOP_COLUMNS).maybeSingle();
		if (error) {
			console.error("[Supabase DAL] updateShop failed:", error.message);
			throw new Error("تعذر تحديث بيانات المحل");
		}
		if (!data) throw new Error("المحل غير موجود");
		return data;
	},
	async deleteShop(shopId) {
		const { error } = await getSupabaseShopsClient().from("shops").delete().eq("id", shopId);
		if (error) {
			console.error("[Supabase DAL] deleteShop failed:", error.message);
			throw new Error("تعذر التراجع عن إنشاء المحل");
		}
	},
	async listAllPublicStaff() {
		const { data, error } = await getSupabaseShopsClient().from("staff_accounts").select(STAFF_PUBLIC_COLUMNS).order("created_at", { ascending: true });
		if (error) {
			console.error("[Supabase DAL] listAllPublicStaff failed:", error.message);
			throw new Error("تعذر قراءة حسابات الطاقم");
		}
		return (data ?? []).map((row) => toPublicStaff(row));
	},
	async listShopPublicStaff(shopId) {
		const { data, error } = await getSupabaseShopsClient().from("staff_accounts").select(STAFF_PUBLIC_COLUMNS).eq("shop_id", shopId).order("created_at", { ascending: true });
		if (error) {
			console.error("[Supabase DAL] listShopPublicStaff failed:", error.message);
			throw new Error("تعذر قراءة حسابات موظفي المحل");
		}
		return (data ?? []).map((row) => toPublicStaff(row));
	},
	async findPublicStaffByUsername(username) {
		const { data, error } = await getSupabaseShopsClient().from("staff_accounts").select(STAFF_PUBLIC_COLUMNS).eq("username", username.trim().toLowerCase()).maybeSingle();
		if (error) {
			console.error("[Supabase DAL] findPublicStaffByUsername failed:", error.message);
			throw new Error("تعذر التحقق من اسم المستخدم");
		}
		return data ? toPublicStaff(data) : null;
	},
	async findStaffForAuth(username) {
		const { data, error } = await getSupabaseShopsClient().from("staff_accounts").select("id, shop_id, username, display_name, role, password_hash, is_active, created_at, updated_at").eq("username", username.trim().toLowerCase()).maybeSingle();
		if (error) {
			console.error("[Supabase DAL] findStaffForAuth failed:", error.message);
			throw new Error("تعذر التحقق من بيانات الدخول");
		}
		return data ?? null;
	},
	async findMallOwnerForAuth() {
		const { data, error } = await getSupabaseShopsClient().from("staff_accounts").select("id, shop_id, username, display_name, role, password_hash, is_active, created_at, updated_at").eq("role", "mall_owner").is("shop_id", null).order("created_at", { ascending: true }).limit(1).maybeSingle();
		if (error) {
			console.error("[Supabase DAL] findMallOwnerForAuth failed:", error.message);
			throw new Error("تعذر التحقق من حساب صاحب المول");
		}
		return data ?? null;
	},
	async findShopOwnerByShopId(shopId) {
		const { data, error } = await getSupabaseShopsClient().from("staff_accounts").select(STAFF_PUBLIC_COLUMNS).eq("shop_id", shopId).in("role", ["shop_owner", "shop_manager"]).order("created_at", { ascending: true });
		if (error) {
			console.error("[Supabase DAL] findShopOwnerByShopId failed:", error.message);
			throw new Error("تعذر قراءة بيانات مسؤول المحل");
		}
		const rows = data ?? [];
		const preferred = rows.find((r) => r.role === "shop_owner") ?? rows.find((r) => r.role === "shop_manager");
		return preferred ? toPublicStaff(preferred) : null;
	},
	async insertStaffAccount(input) {
		const { data, error } = await getSupabaseShopsClient().from("staff_accounts").insert({
			...input,
			username: input.username.trim().toLowerCase()
		}).select(STAFF_PUBLIC_COLUMNS).single();
		if (error || !data) {
			console.error("[Supabase DAL] insertStaffAccount failed:", error?.message);
			if (error?.code === "23505") throw new Error("اسم المستخدم مسجل مسبقاً");
			throw new Error("تعذر إنشاء الحساب في قاعدة البيانات");
		}
		return toPublicStaff(data);
	},
	async updateStaffAccount(id, patch, shopId) {
		const client = getSupabaseShopsClient();
		const cleanPatch = {
			...patch,
			...patch.username ? { username: patch.username.trim().toLowerCase() } : {}
		};
		let query = client.from("staff_accounts").update(cleanPatch).eq("id", id);
		if (shopId) query = query.eq("shop_id", shopId);
		const { data, error } = await query.select(STAFF_PUBLIC_COLUMNS).maybeSingle();
		if (error) {
			console.error("[Supabase DAL] updateStaffAccount failed:", error.message);
			if (error.code === "23505") throw new Error("اسم المستخدم مستعمل مسبقاً");
			throw new Error("تعذر تحديث بيانات الحساب");
		}
		if (!data) throw new Error("الموظف غير موجود ضمن هذا المحل");
		return toPublicStaff(data);
	},
	async setShopStaffActive(shopId, isActive, roleFilter) {
		let query = getSupabaseShopsClient().from("staff_accounts").update({ is_active: isActive }).eq("shop_id", shopId);
		if (roleFilter) query = query.eq("role", roleFilter);
		const { error } = await query;
		if (error) {
			console.error("[Supabase DAL] setShopStaffActive failed:", error.message);
			throw new Error("تعذر تحديث حالة حساب صاحب المحل");
		}
	}
};
var commerce_repository_server_exports = /* @__PURE__ */ __exportAll$1({
	COMMISSION_TYPES: () => COMMISSION_TYPES,
	DEFAULT_MALL_COMMISSION_RATE: () => 5,
	DEFAULT_MONTHLY_PLAN_PRICE_DZD: () => DEFAULT_MONTHLY_PLAN_PRICE_DZD,
	DEFAULT_SHOP_ID: () => DEFAULT_SHOP_ID,
	FREE_TRIAL_DAYS: () => 30,
	FREE_TRIAL_MAX_PRODUCTS: () => 30,
	MANAGED_SHOP_STAFF_ROLES: () => MANAGED_SHOP_STAFF_ROLES,
	REFERRAL_DISCOUNT_PERCENT: () => 30,
	REFERRAL_TARGET_SHOPS: () => 3,
	SHOP_PACKAGE_TYPES: () => SHOP_PACKAGE_TYPES,
	assertAuthorizedSession: () => assertAuthorizedSession,
	assertMallOwnerSession: () => assertMallOwnerSession,
	assertShopSession: () => assertShopSession,
	assertShopTrialNotExpired: () => assertShopTrialNotExpired,
	assignShopManagerSchema: () => assignShopManagerSchema,
	commerceRepo: () => commerceRepo,
	computeCommissionAmount: () => computeCommissionAmount,
	computeMonthlyFeeWithReferral: () => computeMonthlyFeeWithReferral,
	computeNouveauSolde: () => computeNouveauSolde,
	createShopWithManagerSchema: () => createShopWithManagerSchema,
	createStaffSchema: () => createStaffSchema,
	ensureMallOwnerInitialized: () => ensureMallOwnerInitialized,
	getCurrentBillingMonth: () => getCurrentBillingMonth,
	hashStaffPassword: () => hashStaffPassword,
	isShopTrialExpired: () => isShopTrialExpired,
	recordCommissionPaymentSchema: () => recordCommissionPaymentSchema,
	recordPaymentSchema: () => recordPaymentSchema,
	registerPendingShopSchema: () => registerPendingShopSchema,
	resolveOrderShopId: () => resolveOrderShopId,
	resolveOrderSubtotalsByShop: () => resolveOrderSubtotalsByShop,
	updateInvoiceVersementSchema: () => updateInvoiceVersementSchema,
	updateShopCommissionSchema: () => updateShopCommissionSchema,
	updateStaffSchema: () => updateStaffSchema,
	verifyStaffPassword: () => verifyStaffPassword
});
var DEFAULT_MONTHLY_PLAN_PRICE_DZD = 15e3;
function getCurrentBillingMonth(referenceDate = /* @__PURE__ */ new Date()) {
	return referenceDate.toISOString().slice(0, 7);
}
function computeMonthlyFeeWithReferral(baseMonthlyFeeDzd, activeQualifiedReferrals) {
	const hasDiscount30 = activeQualifiedReferrals >= 3;
	return {
		hasDiscount30,
		discountPercent: hasDiscount30 ? 30 : 0,
		finalMonthlyFeeDzd: hasDiscount30 ? Number((baseMonthlyFeeDzd * (1 - 30 / 100)).toFixed(2)) : Number(baseMonthlyFeeDzd.toFixed(2))
	};
}
var DEFAULT_SHOP_ID = INITIAL_MALL_SHOPS[0]?.id ?? "dar-hadjer-dz";
var createShopWithManagerSchema = object({
	name: string().trim().min(2, "اكتب اسم المحل").max(100),
	phone: string().trim().min(6, "أدخل رقم هاتف صحيح").max(24),
	pavilion: _enum([
		"dz",
		"cn",
		"tr",
		"fr",
		"tn"
	]).default("dz"),
	city: string().trim().max(80).default(""),
	referredByCode: string().trim().toUpperCase().max(24).optional(),
	isVip: boolean().optional(),
	commissionType: _enum(COMMISSION_TYPES).default("percentage"),
	commissionValue: number().min(0, "قيمة العمولة يجب أن تكون موجبة").max(1e6),
	commissionCurrency: _enum([
		"DZD",
		"EUR",
		"USD",
		"TRY",
		"TND"
	]).default("DZD"),
	managerDisplayName: string().trim().min(2, "اكتب اسم صاحب المحل").max(80),
	managerUsername: string().trim().toLowerCase().regex(/^[a-z0-9_.-]{3,32}$/, "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً"),
	managerPassword: string().min(8, "كلمة المرور 8 أحرف على الأقل").max(120)
}).refine((val) => val.commissionType !== "percentage" || val.commissionValue <= 100, {
	message: "نسبة العمولة لا تتجاوز 100%",
	path: ["commissionValue"]
});
var registerPendingShopSchema = object({
	ownerName: string().trim().min(2, "يرجى إدخال الاسم الكامل للتاجر").max(80),
	shopName: string().trim().min(2, "يرجى إدخال اسم المحل (حرفان على الأقل)").max(100),
	pavilion: _enum([
		"dz",
		"cn",
		"tr",
		"fr",
		"tn"
	]).default("dz"),
	city: string().trim().max(80).default(""),
	specialty: string().trim().min(2, "يرجى إدخال تخصص المحل").max(100),
	phone: string().trim().regex(/^\+?[0-9\s-]{8,20}$/, "يرجى إدخال رقم هاتف / واتساب صحيح"),
	planId: _enum(SHOP_PACKAGE_TYPES).default("lifetime"),
	username: string().trim().toLowerCase().regex(/^[a-z0-9_.-]{3,32}$/, "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً"),
	password: string().min(8, "كلمة السر يجب أن تكون 8 أحرف على الأقل").max(120)
});
var updateShopCommissionSchema = object({
	shopId: string().trim().min(2).max(80),
	commissionType: _enum(COMMISSION_TYPES),
	commissionValue: number().min(0).max(1e6),
	commissionCurrency: _enum([
		"DZD",
		"EUR",
		"USD",
		"TRY",
		"TND"
	]).default("DZD")
}).refine((val) => val.commissionType !== "percentage" || val.commissionValue <= 100, {
	message: "نسبة العمولة لا تتجاوز 100%",
	path: ["commissionValue"]
});
var assignShopManagerSchema = object({
	shopId: string().trim().min(2).max(80),
	displayName: string().trim().min(2, "اكتب اسم صاحب المحل").max(80),
	username: string().trim().toLowerCase().regex(/^[a-z0-9_.-]{3,32}$/, "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً"),
	password: string().min(8, "كلمة المرور 8 أحرف على الأقل").max(120)
});
var recordCommissionPaymentSchema = object({
	shopId: string().trim().min(2).max(80),
	amount: number().positive("أدخل مبلغاً أكبر من صفر").max(5e7),
	note: string().trim().max(160).default("")
});
var createStaffSchema = object({
	username: string().trim().toLowerCase().regex(/^[a-z0-9_.-]{3,32}$/, "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً"),
	displayName: string().trim().min(2, "اكتب اسم الموظف").max(80),
	role: _enum(MANAGED_SHOP_STAFF_ROLES),
	password: string().min(8, "كلمة المرور 8 أحرف على الأقل").max(120)
});
var updateStaffSchema = object({
	id: string().trim().min(3).max(80),
	role: _enum(MANAGED_SHOP_STAFF_ROLES).optional(),
	isActive: boolean().optional(),
	newPassword: string().min(8).max(120).optional()
});
var recordPaymentSchema = object({
	phoneKey: string().trim().min(3).max(60),
	amount: number().positive("أدخل مبلغاً أكبر من صفر").max(5e7),
	invoiceNumber: string().trim().max(40).optional(),
	note: string().trim().max(160).default("")
});
var updateInvoiceVersementSchema = object({
	orderNumber: string().trim().min(3).max(40),
	versement: number().min(0).max(5e7),
	note: string().trim().max(160).default("")
});
function hashStaffPassword(password) {
	return bcryptjs_default.hashSync(password, 10);
}
function verifyStaffPassword(password, storedHash) {
	if (!storedHash || !storedHash.startsWith("$2")) return false;
	return bcryptjs_default.compareSync(password, storedHash);
}
function computeNouveauSolde(ancienSolde, totalAmount, versement) {
	return Number((ancienSolde + totalAmount - versement).toFixed(2));
}
function computeCommissionAmount(commissionType, commissionValue, deliveredSubtotal) {
	if (commissionType === "percentage") return Number((Math.max(0, deliveredSubtotal) * commissionValue / 100).toFixed(2));
	return Number(Math.max(0, commissionValue).toFixed(2));
}
function getSafePhoneKey(phone, countryHint) {
	const key = normalizePhoneKey(phone, countryHint ?? "DZ");
	if (key.length >= 6) return key;
	return phone.replace(/\D/g, "") || createHash("sha256").update(phone).digest("hex").slice(0, 12);
}
function customerMapKey(shopId, phoneKey) {
	return `${shopId}::${phoneKey}`;
}
function commissionMapKey(shopId, orderNumber) {
	return `${shopId}::${orderNumber.toUpperCase()}`;
}
function slugifyShopId(name) {
	const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 24);
	const suffix = randomBytes(3).toString("hex");
	return base ? `${base}-${suffix}` : `shop-${suffix}`;
}
function defaultReferralCodeForShopId(shopId) {
	return `HM-${createHash("sha256").update(shopId).digest("hex").slice(0, 6).toUpperCase()}`;
}
function resolveOrderShopId(receipt) {
	const firstCode = receipt.items[0]?.code;
	if (!firstCode) return DEFAULT_SHOP_ID;
	return resolveProductOwnerShopId(firstCode) ?? getProductShop(firstCode)?.id ?? DEFAULT_SHOP_ID;
}
function resolveOrderSubtotalsByShop(items) {
	const map = /* @__PURE__ */ new Map();
	for (const item of items) {
		const shopId = resolveProductOwnerShopId(item.code) ?? getProductShop(item.code)?.id ?? DEFAULT_SHOP_ID;
		map.set(shopId, Number(((map.get(shopId) ?? 0) + item.total_amount).toFixed(2)));
	}
	return map;
}
var SESSION_TTL_MS = 432e5;
var HybridCommerceRepository = class {
	shopExtraMeta = /* @__PURE__ */ new Map();
	fallbackShops = /* @__PURE__ */ new Map();
	fallbackStaff = /* @__PURE__ */ new Map();
	commissions = /* @__PURE__ */ new Map();
	commissionPayments = [];
	invoiceSeq = 0;
	invoices = /* @__PURE__ */ new Map();
	customers = /* @__PURE__ */ new Map();
	payments = [];
	attributions = /* @__PURE__ */ new Map();
	sessions = /* @__PURE__ */ new Map();
	sheetsWebhookUrls = /* @__PURE__ */ new Map();
	previewSeeded = false;
	constructor() {
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const currentMonth = getCurrentBillingMonth();
		const seedReferredBy = {
			"atelier-djurdjura-dz": {
				referredByCode: "HM-01",
				paidThisMonth: true
			},
			"istanbul-couture-tr": {
				referredByCode: "HM-01",
				paidThisMonth: true
			},
			"el-jem-coton-tn": {
				referredByCode: "HM-01",
				paidThisMonth: false
			}
		};
		INITIAL_MALL_SHOPS.forEach((seed, index) => {
			const code = `HM-${String(index + 1).padStart(2, "0")}`;
			const rel = seedReferredBy[seed.id];
			const planPrice = seed.planId === "annual" ? 1e4 : seed.planId === "quarterly" ? 13e3 : DEFAULT_MONTHLY_PLAN_PRICE_DZD;
			const isLifetime = Boolean(seed.isLifetimeLicense) || seed.planId === "annual";
			const planInfo = RENTAL_PLANS.find((p) => p.id === (isLifetime ? "lifetime" : "monthly"));
			this.fallbackShops.set(seed.id, {
				id: seed.id,
				name: seed.name,
				phone: seed.phone,
				pavilion: seed.pavilion,
				city: seed.city,
				isActive: true,
				isVip: Boolean(seed.isVip),
				isVerified: Boolean(seed.isVerified),
				isLifetimeLicense: isLifetime,
				packageType: isLifetime ? "lifetime" : "monthly",
				planName: planInfo?.name ?? "الباقة الشهرية",
				trialDays: 0,
				trialEndsAt: null,
				maxProducts: null,
				referralCode: code,
				...rel ? { referredByCode: rel.referredByCode } : {},
				subscriptionPaidMonth: rel ? rel.paidThisMonth ? currentMonth : null : currentMonth,
				monthlyPlanPriceDzd: planPrice,
				commissionType: "percentage",
				commissionValue: 5,
				commissionCurrency: "DZD",
				createdAt: seed.rentedAt ? `${seed.rentedAt}T08:00:00.000Z` : now,
				updatedAt: now
			});
		});
	}
	mapDbShopRow(row) {
		const extra = this.shopExtraMeta.get(row.id);
		const currentMonth = getCurrentBillingMonth();
		const rawData = row.data && typeof row.data === "object" ? row.data : null;
		const rawPkg = rawData?.package_type ?? extra?.packageType;
		const packageType = rawPkg === "free_trial" || rawPkg === "monthly" || rawPkg === "lifetime" ? rawPkg : extra?.isLifetimeLicense ? "lifetime" : "monthly";
		const fallbackPlan = RENTAL_PLANS.find((p) => p.id === packageType);
		const planName = rawData?.plan_name ?? extra?.planName ?? fallbackPlan?.name ?? "الباقة الشهرية";
		const trialDays = typeof rawData?.trial_days === "number" ? rawData.trial_days : typeof extra?.trialDays === "number" ? extra.trialDays : packageType === "free_trial" ? 30 : 0;
		const trialEndsAt = rawData && "trial_ends_at" in rawData ? rawData.trial_ends_at ?? null : extra?.trialEndsAt ?? null;
		const maxProducts = rawData && "max_products" in rawData ? rawData.max_products ?? null : extra && "maxProducts" in extra ? extra.maxProducts ?? null : packageType === "free_trial" ? 30 : null;
		return {
			id: row.id,
			name: row.name,
			phone: row.phone,
			pavilion: row.pavilion,
			city: row.city,
			isActive: row.is_active,
			isVip: extra?.isVip ?? false,
			isVerified: extra?.isVerified,
			commercialRegister: extra?.commercialRegister,
			nif: extra?.nif,
			activityProof: extra?.activityProof,
			isLifetimeLicense: extra?.isLifetimeLicense ?? packageType === "lifetime",
			packageType,
			planName,
			trialDays,
			trialEndsAt,
			maxProducts,
			...rawData?.specialty || extra?.specialty ? { specialty: rawData?.specialty ?? extra?.specialty } : {},
			...rawData?.owner_name || extra?.ownerName ? { ownerName: rawData?.owner_name ?? extra?.ownerName } : {},
			referralCode: extra?.referralCode ?? defaultReferralCodeForShopId(row.id),
			referredByCode: extra?.referredByCode,
			subscriptionPaidMonth: extra && "subscriptionPaidMonth" in extra ? extra.subscriptionPaidMonth ?? null : currentMonth,
			monthlyPlanPriceDzd: extra?.monthlyPlanPriceDzd ?? 15e3,
			commissionType: row.commission_type,
			commissionValue: Number(row.commission_value),
			commissionCurrency: row.commission_currency,
			...typeof rawData?.delivered_sales_total === "number" ? { deliveredSalesTotal: rawData.delivered_sales_total } : typeof extra?.deliveredSalesTotal === "number" ? { deliveredSalesTotal: extra.deliveredSalesTotal } : {},
			...typeof rawData?.due_commission_total === "number" ? { dueCommissionTotal: rawData.due_commission_total } : typeof extra?.dueCommissionTotal === "number" ? { dueCommissionTotal: extra.dueCommissionTotal } : {},
			...typeof rawData?.paid_commission_total === "number" ? { paidCommissionTotal: rawData.paid_commission_total } : typeof extra?.paidCommissionTotal === "number" ? { paidCommissionTotal: extra.paidCommissionTotal } : {},
			...Array.isArray(rawData?.commission_payments) ? { commissionPayments: rawData.commission_payments } : Array.isArray(extra?.commissionPayments) ? { commissionPayments: extra.commissionPayments } : {},
			createdAt: row.created_at,
			updatedAt: row.updated_at
		};
	}
	toShopDataJsonb(shop) {
		return {
			package_type: shop.packageType,
			plan_name: shop.planName,
			trial_days: shop.trialDays,
			trial_ends_at: shop.trialEndsAt,
			max_products: shop.maxProducts,
			commission_rate: Number(shop.commissionValue) || 5,
			...shop.specialty ? { specialty: shop.specialty } : {},
			...shop.ownerName ? { owner_name: shop.ownerName } : {},
			...typeof shop.deliveredSalesTotal === "number" ? { delivered_sales_total: shop.deliveredSalesTotal } : {},
			...typeof shop.dueCommissionTotal === "number" ? { due_commission_total: shop.dueCommissionTotal } : {},
			...typeof shop.paidCommissionTotal === "number" ? { paid_commission_total: shop.paidCommissionTotal } : {},
			...Array.isArray(shop.commissionPayments) ? { commission_payments: shop.commissionPayments } : {}
		};
	}
	toSubscriptionStatus(shop) {
		return {
			packageType: shop.packageType,
			planName: shop.planName,
			trialDays: shop.trialDays,
			trialEndsAt: shop.trialEndsAt,
			maxProducts: shop.maxProducts,
			commissionRate: Number(shop.commissionValue) || 5,
			isTrialExpired: isShopTrialExpired(shop)
		};
	}
	async getShopSubscriptionStatus(shopId) {
		const shop = await this.getShop(shopId);
		return shop ? this.toSubscriptionStatus(shop) : null;
	}
	async listAllShops() {
		if (hasSupabaseAdminEnv()) return (await supabaseShopsDal.listShops()).map((row) => this.mapDbShopRow(row));
		return [...this.fallbackShops.values()].sort((a, b) => a.createdAt.localeCompare(b.createdAt)).map((s) => ({ ...s }));
	}
	async getShop(shopId) {
		if (hasSupabaseAdminEnv()) {
			const row = await supabaseShopsDal.getShopById(shopId);
			return row ? this.mapDbShopRow(row) : null;
		}
		const found = this.fallbackShops.get(shopId);
		return found ? { ...found } : null;
	}
	async listActivePublicShops() {
		return (await this.listAllShops()).filter((s) => s.isActive);
	}
	async listPublicShopFlags() {
		return (await this.listAllShops()).map((s) => ({
			id: s.id,
			isActive: s.isActive,
			isVip: s.isVip,
			isTrialExpired: isShopTrialExpired(s)
		}));
	}
	async isShopActive(shopId) {
		return (await this.getShop(shopId))?.isActive === true;
	}
	getQualifiedReferralCount(allShops, referralCode, currentMonth = getCurrentBillingMonth()) {
		return allShops.filter((s) => s.referredByCode === referralCode && s.isActive && s.subscriptionPaidMonth === currentMonth).length;
	}
	async getShopReferralStatus(shopId) {
		const allShops = await this.listAllShops();
		const shop = allShops.find((s) => s.id === shopId);
		if (!shop) throw new Error("المحل غير موجود");
		const currentMonth = getCurrentBillingMonth();
		const invitedShops = allShops.filter((candidate) => candidate.referredByCode === shop.referralCode).map((candidate) => {
			const isPaidThisMonth = candidate.subscriptionPaidMonth === currentMonth;
			return {
				shopId: candidate.id,
				name: candidate.name,
				pavilion: candidate.pavilion,
				isActive: candidate.isActive,
				isPaidThisMonth,
				isQualified: candidate.isActive && isPaidThisMonth
			};
		});
		const activeCount = invitedShops.filter((item) => item.isQualified).length;
		const feeCalc = computeMonthlyFeeWithReferral(shop.monthlyPlanPriceDzd, activeCount);
		return {
			shopId: shop.id,
			shopName: shop.name,
			referralCode: shop.referralCode,
			targetCount: 3,
			activeCount,
			discountPercent: feeCalc.discountPercent,
			discountActive: feeCalc.hasDiscount30,
			currentMonth,
			baseMonthlyFeeDzd: shop.monthlyPlanPriceDzd,
			finalMonthlyFeeDzd: feeCalc.finalMonthlyFeeDzd,
			alertMessage: feeCalc.hasDiscount30 ? null : `لديك حالياً (${activeCount}/3) محلات نشطة، أضف محلاً ثالثاً لاستعادة خصم 30%`,
			invitedShops
		};
	}
	buildShopSummary(shop, allShops, allStaff) {
		let deliveredSales = 0;
		let dueCommission = 0;
		let hasInMemoryAccruals = false;
		for (const entry of this.commissions.values()) if (entry.shopId === shop.id && entry.status === "accrued") {
			hasInMemoryAccruals = true;
			deliveredSales += entry.deliveredSubtotal;
			dueCommission += entry.commissionAmount;
		}
		if (!hasInMemoryAccruals) {
			if (typeof shop.deliveredSalesTotal === "number") deliveredSales = shop.deliveredSalesTotal;
			if (typeof shop.dueCommissionTotal === "number") dueCommission = shop.dueCommissionTotal;
		}
		let paidCommission = 0;
		const inMemoryPayments = this.commissionPayments.filter((p) => p.shopId === shop.id);
		if (inMemoryPayments.length > 0) for (const pay of inMemoryPayments) paidCommission += pay.amount;
		else if (Array.isArray(shop.commissionPayments) && shop.commissionPayments.length > 0) for (const pay of shop.commissionPayments) paidCommission += pay.amount;
		else if (typeof shop.paidCommissionTotal === "number") paidCommission = shop.paidCommissionTotal;
		const due = Number(dueCommission.toFixed(2));
		const paid = Number(paidCommission.toFixed(2));
		const remaining = Number((due - paid).toFixed(2));
		const shopOwner = allStaff.find((s) => s.shopId === shop.id && s.role === "shop_owner") ?? allStaff.find((s) => s.shopId === shop.id && s.role === "shop_manager");
		const activeReferredCount = this.getQualifiedReferralCount(allShops, shop.referralCode);
		const feeCalc = computeMonthlyFeeWithReferral(shop.monthlyPlanPriceDzd, activeReferredCount);
		return {
			id: shop.id,
			name: shop.name,
			phone: shop.phone,
			pavilion: shop.pavilion,
			city: shop.city,
			isActive: shop.isActive,
			isVip: shop.isVip,
			isVerified: shop.isVerified,
			commercialRegister: shop.commercialRegister,
			nif: shop.nif,
			activityProof: shop.activityProof,
			isLifetimeLicense: shop.isLifetimeLicense,
			packageType: shop.packageType,
			planName: shop.planName,
			trialDays: shop.trialDays,
			trialEndsAt: shop.trialEndsAt,
			maxProducts: shop.maxProducts,
			isTrialExpired: isShopTrialExpired(shop),
			deliveredSalesTotal: Number(deliveredSales.toFixed(2)),
			referralCode: shop.referralCode,
			referredByCode: shop.referredByCode,
			subscriptionPaidMonth: shop.subscriptionPaidMonth,
			monthlyPlanPriceDzd: shop.monthlyPlanPriceDzd,
			activeReferredCount,
			hasReferralDiscount30: feeCalc.hasDiscount30,
			discountedMonthlyFeeDzd: feeCalc.finalMonthlyFeeDzd,
			commissionType: shop.commissionType,
			commissionValue: shop.commissionValue,
			commissionCurrency: shop.commissionCurrency,
			dueCommission: due,
			paidCommission: paid,
			remainingCommission: remaining,
			...shopOwner ? {
				managerUsername: shopOwner.username,
				managerDisplayName: shopOwner.displayName,
				managerActive: shopOwner.isActive
			} : {},
			createdAt: shop.createdAt,
			updatedAt: shop.updatedAt
		};
	}
	async getAllPublicStaff() {
		if (hasSupabaseAdminEnv()) return supabaseShopsDal.listAllPublicStaff();
		return [...this.fallbackStaff.values()].map(({ passwordHash: _ignored, ...pub }) => pub);
	}
	async getMallOwnerOverview() {
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		const shops = allShops.sort((a, b) => a.createdAt.localeCompare(b.createdAt)).map((s) => this.buildShopSummary(s, allShops, allStaff));
		let totalDue = 0;
		let totalPaid = 0;
		let totalRemaining = 0;
		for (const s of shops) {
			totalDue += s.dueCommission;
			totalPaid += s.paidCommission;
			totalRemaining += s.remainingCommission;
		}
		return {
			shops,
			supabaseConfigured: hasSupabaseAdminEnv(),
			totals: {
				totalDue: Number(totalDue.toFixed(2)),
				totalPaid: Number(totalPaid.toFixed(2)),
				totalRemaining: Number(totalRemaining.toFixed(2)),
				currency: "DZD"
			}
		};
	}
	async createShopWithManager(input) {
		const username = input.managerUsername.toLowerCase();
		const referredByCode = input.referredByCode?.trim().toUpperCase() || void 0;
		const allShops = await this.listAllShops();
		if (referredByCode && !allShops.some((s) => s.referralCode === referredByCode)) throw new Error("كود الإحالة المدخل غير موجود ضمن محلات المول");
		const id = slugifyShopId(input.name);
		const currentMonth = getCurrentBillingMonth();
		const referralCode = defaultReferralCodeForShopId(id);
		const monthlyPlanName = RENTAL_PLANS.find((p) => p.id === "monthly")?.name ?? "الباقة الشهرية";
		const createdShopData = {
			package_type: "monthly",
			plan_name: monthlyPlanName,
			trial_days: 0,
			trial_ends_at: null,
			max_products: null,
			commission_rate: Number(input.commissionValue.toFixed(2))
		};
		if (hasSupabaseAdminEnv()) {
			if (await supabaseShopsDal.findPublicStaffByUsername(username)) throw new Error("اسم المستخدم لصاحب المحل مستعمل مسبقاً");
			const insertedShop = await supabaseShopsDal.insertShop({
				id,
				name: input.name,
				phone: input.phone,
				pavilion: input.pavilion,
				city: input.city,
				is_active: true,
				commission_type: input.commissionType,
				commission_value: Number(input.commissionValue.toFixed(2)),
				commission_currency: input.commissionCurrency,
				data: createdShopData
			});
			try {
				await supabaseShopsDal.insertStaffAccount({
					shop_id: id,
					username,
					display_name: input.managerDisplayName,
					role: "shop_owner",
					password_hash: hashStaffPassword(input.managerPassword),
					is_active: true
				});
			} catch (err) {
				await supabaseShopsDal.deleteShop(id).catch(() => {});
				throw err;
			}
			this.shopExtraMeta.set(id, {
				isVip: Boolean(input.isVip),
				packageType: "monthly",
				planName: monthlyPlanName,
				trialDays: 0,
				trialEndsAt: null,
				maxProducts: null,
				referralCode,
				...referredByCode ? { referredByCode } : {},
				subscriptionPaidMonth: currentMonth,
				monthlyPlanPriceDzd: DEFAULT_MONTHLY_PLAN_PRICE_DZD
			});
			const shop = this.mapDbShopRow(insertedShop);
			const updatedAllShops = await this.listAllShops();
			const allStaff = await this.getAllPublicStaff();
			return this.buildShopSummary(shop, updatedAllShops, allStaff);
		}
		if ([...this.fallbackStaff.values()].some((s) => s.username === username)) throw new Error("اسم المستخدم لصاحب المحل مستعمل مسبقاً");
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const shop = {
			id,
			name: input.name,
			phone: input.phone,
			pavilion: input.pavilion,
			city: input.city,
			isActive: true,
			isVip: Boolean(input.isVip),
			packageType: "monthly",
			planName: monthlyPlanName,
			trialDays: 0,
			trialEndsAt: null,
			maxProducts: null,
			referralCode,
			...referredByCode ? { referredByCode } : {},
			subscriptionPaidMonth: currentMonth,
			monthlyPlanPriceDzd: DEFAULT_MONTHLY_PLAN_PRICE_DZD,
			commissionType: input.commissionType,
			commissionValue: Number(input.commissionValue.toFixed(2)),
			commissionCurrency: input.commissionCurrency,
			createdAt: now,
			updatedAt: now
		};
		this.fallbackShops.set(id, shop);
		const ownerRecord = {
			id: crypto.randomUUID(),
			shopId: id,
			username,
			displayName: input.managerDisplayName,
			role: "shop_owner",
			passwordHash: hashStaffPassword(input.managerPassword),
			isActive: true,
			createdAt: now,
			updatedAt: now
		};
		this.fallbackStaff.set(ownerRecord.id, ownerRecord);
		const updatedAllShops = await this.listAllShops();
		const allStaff = await this.getAllPublicStaff();
		return this.buildShopSummary(shop, updatedAllShops, allStaff);
	}
	async registerPendingShop(input) {
		const username = input.username.trim().toLowerCase();
		const id = slugifyShopId(input.shopName);
		const referralCode = defaultReferralCodeForShopId(id);
		const isFreeTrial = input.planId === "free_trial";
		const isLifetime = input.planId === "lifetime";
		const planName = (RENTAL_PLANS.find((p) => p.id === input.planId) ?? RENTAL_PLANS[0]).name;
		const trialDays = isFreeTrial ? 30 : 0;
		const maxProducts = isFreeTrial ? 30 : null;
		const city = input.city.trim();
		const shopData = {
			package_type: input.planId,
			plan_name: planName,
			trial_days: trialDays,
			trial_ends_at: null,
			max_products: maxProducts,
			commission_rate: 5,
			specialty: input.specialty,
			owner_name: input.ownerName
		};
		if (hasSupabaseAdminEnv()) {
			if (await supabaseShopsDal.findPublicStaffByUsername(username)) throw new Error("اسم المستخدم مستعمل مسبقاً، يرجى اختيار اسم مستخدم آخر");
			const insertedShop = await supabaseShopsDal.insertShop({
				id,
				name: input.shopName,
				phone: input.phone,
				pavilion: input.pavilion,
				city,
				is_active: false,
				commission_type: "percentage",
				commission_value: 5,
				commission_currency: "DZD",
				data: shopData
			});
			try {
				await supabaseShopsDal.insertStaffAccount({
					shop_id: id,
					username,
					display_name: input.ownerName,
					role: "shop_owner",
					password_hash: hashStaffPassword(input.password),
					is_active: false
				});
			} catch (err) {
				await supabaseShopsDal.deleteShop(id).catch(() => {});
				throw err;
			}
			this.shopExtraMeta.set(id, {
				isVip: isLifetime,
				isVerified: isLifetime,
				isLifetimeLicense: isLifetime,
				packageType: input.planId,
				planName,
				trialDays,
				trialEndsAt: null,
				maxProducts,
				specialty: input.specialty,
				ownerName: input.ownerName,
				referralCode,
				subscriptionPaidMonth: null,
				monthlyPlanPriceDzd: isFreeTrial ? 0 : DEFAULT_MONTHLY_PLAN_PRICE_DZD
			});
			return {
				shopId: insertedShop.id,
				shopName: insertedShop.name,
				ownerName: input.ownerName,
				phone: insertedShop.phone,
				pavilion: insertedShop.pavilion,
				city: insertedShop.city,
				specialty: input.specialty,
				planId: input.planId,
				planName,
				isActive: false,
				createdAt: insertedShop.created_at
			};
		}
		if ([...this.fallbackStaff.values()].some((s) => s.username === username)) throw new Error("اسم المستخدم مستعمل مسبقاً، يرجى اختيار اسم مستخدم آخر");
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const shop = {
			id,
			name: input.shopName,
			phone: input.phone,
			pavilion: input.pavilion,
			city,
			isActive: false,
			isVip: isLifetime,
			isVerified: isLifetime,
			isLifetimeLicense: isLifetime,
			packageType: input.planId,
			planName,
			trialDays,
			trialEndsAt: null,
			maxProducts,
			specialty: input.specialty,
			ownerName: input.ownerName,
			referralCode,
			subscriptionPaidMonth: null,
			monthlyPlanPriceDzd: isFreeTrial ? 0 : DEFAULT_MONTHLY_PLAN_PRICE_DZD,
			commissionType: "percentage",
			commissionValue: 5,
			commissionCurrency: "DZD",
			createdAt: now,
			updatedAt: now
		};
		this.fallbackShops.set(id, shop);
		try {
			const ownerRecord = {
				id: crypto.randomUUID(),
				shopId: id,
				username,
				displayName: input.ownerName,
				role: "shop_owner",
				passwordHash: hashStaffPassword(input.password),
				isActive: false,
				createdAt: now,
				updatedAt: now
			};
			this.fallbackStaff.set(ownerRecord.id, ownerRecord);
		} catch (err) {
			this.fallbackShops.delete(id);
			throw err;
		}
		return {
			shopId: shop.id,
			shopName: shop.name,
			ownerName: input.ownerName,
			phone: shop.phone,
			pavilion: shop.pavilion,
			city: shop.city,
			specialty: input.specialty,
			planId: input.planId,
			planName,
			isActive: false,
			createdAt: shop.createdAt
		};
	}
	async setShopActive(shopId, isActive) {
		if (hasSupabaseAdminEnv()) {
			const existing = await this.getShop(shopId);
			if (!existing) throw new Error("المحل غير موجود");
			let updatedData;
			if (isActive && existing.packageType === "free_trial" && !existing.trialEndsAt) {
				const trialDays = existing.trialDays || 30;
				const trialEndsAt = new Date(Date.now() + trialDays * 864e5).toISOString();
				existing.trialEndsAt = trialEndsAt;
				updatedData = this.toShopDataJsonb(existing);
				const extra = this.shopExtraMeta.get(shopId) ?? {};
				extra.trialEndsAt = trialEndsAt;
				this.shopExtraMeta.set(shopId, extra);
			}
			const updatedRow = await supabaseShopsDal.updateShop(shopId, {
				is_active: isActive,
				...updatedData ? { data: updatedData } : {}
			});
			if (isActive) await supabaseShopsDal.setShopStaffActive(shopId, true, "shop_owner");
			else {
				await supabaseShopsDal.setShopStaffActive(shopId, false);
				for (const [token, session] of this.sessions.entries()) if (session.shopId === shopId) this.sessions.delete(token);
			}
			const shop = this.mapDbShopRow(updatedRow);
			const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
			return this.buildShopSummary(shop, allShops, allStaff);
		}
		const shop = this.fallbackShops.get(shopId);
		if (!shop) throw new Error("المحل غير موجود");
		const now = (/* @__PURE__ */ new Date()).toISOString();
		shop.isActive = isActive;
		if (isActive && shop.packageType === "free_trial" && !shop.trialEndsAt) {
			const trialDays = shop.trialDays || 30;
			shop.trialEndsAt = new Date(Date.now() + trialDays * 864e5).toISOString();
		}
		shop.updatedAt = now;
		for (const staff of this.fallbackStaff.values()) {
			if (staff.shopId !== shopId) continue;
			if (isActive) {
				if (staff.role === "shop_owner") {
					staff.isActive = true;
					staff.updatedAt = now;
				}
			} else {
				staff.isActive = false;
				staff.updatedAt = now;
			}
		}
		if (!isActive) {
			for (const [token, session] of this.sessions.entries()) if (session.shopId === shopId) this.sessions.delete(token);
		}
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(shop, allShops, allStaff);
	}
	async extendShopTrial(shopId, extraDays = 30) {
		const cleanDays = Math.max(1, Math.min(365, Math.round(extraDays)));
		const shop = await this.getShop(shopId);
		if (!shop) throw new Error("المحل غير موجود");
		const existingEndMs = shop.trialEndsAt ? Date.parse(shop.trialEndsAt) : 0;
		const nextTrialEndsAt = new Date(Math.max(Date.now(), Number.isFinite(existingEndMs) ? existingEndMs : 0) + cleanDays * 864e5).toISOString();
		const freePlan = RENTAL_PLANS.find((p) => p.id === "free_trial");
		shop.packageType = "free_trial";
		shop.planName = shop.planName || freePlan?.name || `الباقة المجانية (30 يوماً)`;
		shop.trialDays = cleanDays;
		shop.trialEndsAt = nextTrialEndsAt;
		shop.maxProducts = shop.maxProducts ?? 30;
		shop.isActive = true;
		const extra = this.shopExtraMeta.get(shopId) ?? {};
		extra.packageType = "free_trial";
		extra.planName = shop.planName;
		extra.trialDays = shop.trialDays;
		extra.trialEndsAt = nextTrialEndsAt;
		extra.maxProducts = shop.maxProducts;
		this.shopExtraMeta.set(shopId, extra);
		if (hasSupabaseAdminEnv()) {
			const updatedRow = await supabaseShopsDal.updateShop(shopId, {
				is_active: true,
				data: this.toShopDataJsonb(shop)
			});
			await supabaseShopsDal.setShopStaffActive(shopId, true, "shop_owner");
			const mapped = this.mapDbShopRow(updatedRow);
			const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
			return this.buildShopSummary(mapped, allShops, allStaff);
		}
		const fallback = this.fallbackShops.get(shopId);
		Object.assign(fallback, shop, { updatedAt: (/* @__PURE__ */ new Date()).toISOString() });
		for (const staff of this.fallbackStaff.values()) if (staff.shopId === shopId && staff.role === "shop_owner") {
			staff.isActive = true;
			staff.updatedAt = fallback.updatedAt;
		}
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(fallback, allShops, allStaff);
	}
	async upgradeShopPackage(shopId, packageType) {
		const shop = await this.getShop(shopId);
		if (!shop) throw new Error("المحل غير موجود");
		const plan = RENTAL_PLANS.find((p) => p.id === packageType);
		const isLifetime = packageType === "lifetime";
		shop.packageType = packageType;
		shop.planName = plan?.name ?? (isLifetime ? "الباقة التأسيسية" : "الباقة الشهرية");
		shop.trialDays = 0;
		shop.trialEndsAt = null;
		shop.maxProducts = null;
		shop.isActive = true;
		shop.isLifetimeLicense = isLifetime;
		if (isLifetime) {
			shop.isVip = true;
			shop.isVerified = true;
		}
		const extra = this.shopExtraMeta.get(shopId) ?? {};
		extra.packageType = packageType;
		extra.planName = shop.planName;
		extra.trialDays = 0;
		extra.trialEndsAt = null;
		extra.maxProducts = null;
		extra.isLifetimeLicense = isLifetime;
		extra.monthlyPlanPriceDzd = DEFAULT_MONTHLY_PLAN_PRICE_DZD;
		if (isLifetime) {
			extra.isVip = true;
			extra.isVerified = true;
		}
		this.shopExtraMeta.set(shopId, extra);
		if (hasSupabaseAdminEnv()) {
			const updatedRow = await supabaseShopsDal.updateShop(shopId, {
				is_active: true,
				data: this.toShopDataJsonb(shop)
			});
			await supabaseShopsDal.setShopStaffActive(shopId, true, "shop_owner");
			const mapped = this.mapDbShopRow(updatedRow);
			const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
			return this.buildShopSummary(mapped, allShops, allStaff);
		}
		const fallback = this.fallbackShops.get(shopId);
		Object.assign(fallback, shop, {
			monthlyPlanPriceDzd: DEFAULT_MONTHLY_PLAN_PRICE_DZD,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		for (const staff of this.fallbackStaff.values()) if (staff.shopId === shopId && staff.role === "shop_owner") {
			staff.isActive = true;
			staff.updatedAt = fallback.updatedAt;
		}
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(fallback, allShops, allStaff);
	}
	async setShopVip(shopId, isVip) {
		if (!await this.getShop(shopId)) throw new Error("المحل غير موجود");
		const extra = this.shopExtraMeta.get(shopId) ?? {};
		extra.isVip = isVip;
		this.shopExtraMeta.set(shopId, extra);
		const fallback = this.fallbackShops.get(shopId);
		if (fallback) {
			fallback.isVip = isVip;
			fallback.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
		}
		const refreshed = await this.getShop(shopId);
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(refreshed, allShops, allStaff);
	}
	async setShopVerified(shopId, isVerified) {
		if (!await this.getShop(shopId)) throw new Error("المحل غير موجود");
		const extra = this.shopExtraMeta.get(shopId) ?? {};
		extra.isVerified = isVerified;
		this.shopExtraMeta.set(shopId, extra);
		const fallback = this.fallbackShops.get(shopId);
		if (fallback) {
			fallback.isVerified = isVerified;
			fallback.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
		}
		const refreshed = await this.getShop(shopId);
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(refreshed, allShops, allStaff);
	}
	async updateShopVerification(input) {
		if (!await this.getShop(input.shopId)) throw new Error("المحل غير موجود");
		const extra = this.shopExtraMeta.get(input.shopId) ?? {};
		if (input.commercialRegister !== void 0) extra.commercialRegister = input.commercialRegister;
		if (input.nif !== void 0) extra.nif = input.nif;
		if (input.activityProof !== void 0) extra.activityProof = input.activityProof;
		this.shopExtraMeta.set(input.shopId, extra);
		const fallback = this.fallbackShops.get(input.shopId);
		if (fallback) {
			if (input.commercialRegister !== void 0) fallback.commercialRegister = input.commercialRegister;
			if (input.nif !== void 0) fallback.nif = input.nif;
			if (input.activityProof !== void 0) fallback.activityProof = input.activityProof;
			fallback.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
		}
		const refreshed = await this.getShop(input.shopId);
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(refreshed, allShops, allStaff);
	}
	async setShopSubscriptionPaid(shopId, paidThisMonth) {
		if (!await this.getShop(shopId)) throw new Error("المحل غير موجود");
		const paidMonth = paidThisMonth ? getCurrentBillingMonth() : null;
		const extra = this.shopExtraMeta.get(shopId) ?? {};
		extra.subscriptionPaidMonth = paidMonth;
		this.shopExtraMeta.set(shopId, extra);
		const fallback = this.fallbackShops.get(shopId);
		if (fallback) {
			fallback.subscriptionPaidMonth = paidMonth;
			fallback.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
		}
		const refreshed = await this.getShop(shopId);
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(refreshed, allShops, allStaff);
	}
	async updateShopCommission(input) {
		const cleanValue = Number(input.commissionValue.toFixed(2));
		if (hasSupabaseAdminEnv()) {
			const updatedRow = await supabaseShopsDal.updateShop(input.shopId, {
				commission_type: input.commissionType,
				commission_value: cleanValue,
				commission_currency: input.commissionCurrency
			});
			const shop = this.mapDbShopRow(updatedRow);
			const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
			return this.buildShopSummary(shop, allShops, allStaff);
		}
		const shop = this.fallbackShops.get(input.shopId);
		if (!shop) throw new Error("المحل غير موجود");
		shop.commissionType = input.commissionType;
		shop.commissionValue = cleanValue;
		shop.commissionCurrency = input.commissionCurrency;
		shop.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(shop, allShops, allStaff);
	}
	async assignShopManager(input) {
		const username = input.username.toLowerCase();
		if (hasSupabaseAdminEnv()) {
			const shopRow = await supabaseShopsDal.getShopById(input.shopId);
			if (!shopRow) throw new Error("المحل غير موجود");
			const existingOwner = await supabaseShopsDal.findShopOwnerByShopId(shopRow.id);
			const conflict = await supabaseShopsDal.findPublicStaffByUsername(username);
			if (conflict && conflict.id !== existingOwner?.id) throw new Error("اسم المستخدم مستعمل مسبقاً");
			const passwordHash = hashStaffPassword(input.password);
			if (existingOwner) await supabaseShopsDal.updateStaffAccount(existingOwner.id, {
				username,
				display_name: input.displayName,
				role: "shop_owner",
				password_hash: passwordHash,
				is_active: true
			}, shopRow.id);
			else await supabaseShopsDal.insertStaffAccount({
				shop_id: shopRow.id,
				username,
				display_name: input.displayName,
				role: "shop_owner",
				password_hash: passwordHash,
				is_active: true
			});
			const shop = this.mapDbShopRow(shopRow);
			const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
			return this.buildShopSummary(shop, allShops, allStaff);
		}
		const shop = this.fallbackShops.get(input.shopId);
		if (!shop) throw new Error("المحل غير موجود");
		const existingOwner = [...this.fallbackStaff.values()].find((s) => s.shopId === shop.id && s.role === "shop_owner") ?? [...this.fallbackStaff.values()].find((s) => s.shopId === shop.id && s.role === "shop_manager");
		if ([...this.fallbackStaff.values()].find((s) => s.username === username && s.id !== existingOwner?.id)) throw new Error("اسم المستخدم مستعمل مسبقاً");
		const now = (/* @__PURE__ */ new Date()).toISOString();
		if (existingOwner) {
			existingOwner.username = username;
			existingOwner.displayName = input.displayName;
			existingOwner.role = "shop_owner";
			existingOwner.passwordHash = hashStaffPassword(input.password);
			existingOwner.isActive = true;
			existingOwner.updatedAt = now;
		} else {
			const created = {
				id: crypto.randomUUID(),
				shopId: shop.id,
				username,
				displayName: input.displayName,
				role: "shop_owner",
				passwordHash: hashStaffPassword(input.password),
				isActive: true,
				createdAt: now,
				updatedAt: now
			};
			this.fallbackStaff.set(created.id, created);
		}
		shop.updatedAt = now;
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return this.buildShopSummary(shop, allShops, allStaff);
	}
	async recordCommissionPayment(input, actor) {
		const shop = await this.getShop(input.shopId);
		if (!shop) throw new Error("المحل غير موجود");
		const payment = {
			id: crypto.randomUUID(),
			shopId: shop.id,
			amount: Number(input.amount.toFixed(2)),
			currency: shop.commissionCurrency,
			note: input.note || "دفعة عمولة",
			recordedBy: actor,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		this.commissionPayments.unshift(payment);
		if (hasSupabaseAdminEnv()) {
			const existingPayments = this.commissionPayments.filter((p) => p.shopId === shop.id);
			const mergedMap = /* @__PURE__ */ new Map();
			for (const p of [...existingPayments, ...shop.commissionPayments ?? []]) mergedMap.set(p.id, p);
			const mergedPayments = [...mergedMap.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
			const totalPaid = Number(mergedPayments.reduce((sum, p) => sum + p.amount, 0).toFixed(2));
			shop.commissionPayments = mergedPayments;
			shop.paidCommissionTotal = totalPaid;
			const extra = this.shopExtraMeta.get(shop.id) ?? {};
			extra.commissionPayments = mergedPayments;
			extra.paidCommissionTotal = totalPaid;
			this.shopExtraMeta.set(shop.id, extra);
			await supabaseShopsDal.updateShop(shop.id, { data: this.toShopDataJsonb(shop) });
		}
		const [allShops, allStaff] = await Promise.all([this.listAllShops(), this.getAllPublicStaff()]);
		return {
			payment: { ...payment },
			shop: this.buildShopSummary(shop, allShops, allStaff)
		};
	}
	listCommissionPayments(shopId) {
		const inMem = this.commissionPayments.filter((p) => p.shopId === shopId);
		const persisted = this.shopExtraMeta.get(shopId)?.commissionPayments ?? [];
		if (persisted.length === 0) return inMem.map((p) => ({ ...p }));
		const merged = /* @__PURE__ */ new Map();
		for (const p of [...inMem, ...persisted]) merged.set(p.id, { ...p });
		return [...merged.values()].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
	}
	syncOrderCommission(orderNumber, nextStatus, subtotalsByShop, currency = "DZD") {
		const normalizedOrder = orderNumber.toUpperCase();
		if (normalizedOrder.startsWith("POS-")) return;
		const now = (/* @__PURE__ */ new Date()).toISOString();
		if (nextStatus === "delivered") {
			for (const [shopId, subtotal] of subtotalsByShop.entries()) {
				const shop = this.fallbackShops.get(shopId);
				const commissionType = shop?.commissionType ?? "percentage";
				const commissionValue = shop?.commissionValue ?? 5;
				const commissionCurrency = shop?.commissionCurrency || currency;
				const amount = computeCommissionAmount(commissionType, commissionValue, subtotal);
				this.commissions.set(commissionMapKey(shopId, normalizedOrder), {
					shopId,
					orderNumber: normalizedOrder,
					deliveredSubtotal: Number(subtotal.toFixed(2)),
					commissionType,
					commissionRate: commissionValue,
					commissionAmount: amount,
					currency: commissionCurrency,
					status: "accrued",
					updatedAt: now
				});
			}
			return;
		}
		for (const [key, entry] of this.commissions.entries()) if (entry.orderNumber === normalizedOrder) {
			entry.status = "cancelled";
			entry.updatedAt = now;
			this.commissions.set(key, entry);
		}
	}
	async persistShopCommissionAccruals(orderNumber, nextStatus, subtotalsByShop, currency = "DZD") {
		const normalizedOrder = orderNumber.toUpperCase();
		if (normalizedOrder.startsWith("POS-")) return;
		if (!hasSupabaseAdminEnv()) return;
		const affectedShopIds = new Set(subtotalsByShop.keys());
		for (const entry of this.commissions.values()) if (entry.orderNumber === normalizedOrder) affectedShopIds.add(entry.shopId);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		for (const shopId of affectedShopIds) {
			const shop = await this.getShop(shopId);
			if (!shop) continue;
			if (nextStatus === "delivered" && subtotalsByShop.has(shopId)) {
				const subtotal = subtotalsByShop.get(shopId) ?? 0;
				const commissionCurrency = shop.commissionCurrency || currency;
				const amount = computeCommissionAmount(shop.commissionType, shop.commissionValue, subtotal);
				this.commissions.set(commissionMapKey(shopId, normalizedOrder), {
					shopId,
					orderNumber: normalizedOrder,
					deliveredSubtotal: Number(subtotal.toFixed(2)),
					commissionType: shop.commissionType,
					commissionRate: shop.commissionValue,
					commissionAmount: amount,
					currency: commissionCurrency,
					status: "accrued",
					updatedAt: now
				});
			}
			let deliveredSales = 0;
			let dueCommission = 0;
			for (const entry of this.commissions.values()) if (entry.shopId === shopId && entry.status === "accrued") {
				deliveredSales += entry.deliveredSubtotal;
				dueCommission += entry.commissionAmount;
			}
			const roundedSales = Number(deliveredSales.toFixed(2));
			const roundedDue = Number(dueCommission.toFixed(2));
			shop.deliveredSalesTotal = roundedSales;
			shop.dueCommissionTotal = roundedDue;
			const extra = this.shopExtraMeta.get(shopId) ?? {};
			extra.deliveredSalesTotal = roundedSales;
			extra.dueCommissionTotal = roundedDue;
			this.shopExtraMeta.set(shopId, extra);
			await supabaseShopsDal.updateShop(shopId, { data: this.toShopDataJsonb(shop) });
		}
	}
	seedPreviewDemoData() {
		if (hasSupabaseAdminEnv()) return;
		if (this.previewSeeded) return;
		this.previewSeeded = true;
		this.syncOrderCommission("HH-DEMO-101", "delivered", /* @__PURE__ */ new Map([["dar-hadjer-dz", 64e3]]), "DZD");
		this.syncOrderCommission("HH-DEMO-102", "delivered", /* @__PURE__ */ new Map([["dar-hadjer-dz", 48e3]]), "DZD");
		this.syncOrderCommission("HH-DEMO-103", "delivered", /* @__PURE__ */ new Map([["istanbul-couture-tr", 92e3]]), "DZD");
		this.syncOrderCommission("HH-DEMO-104", "delivered", /* @__PURE__ */ new Map([["guangzhou-kids-cn", 12e4]]), "DZD");
		this.syncOrderCommission("HH-DEMO-105", "delivered", /* @__PURE__ */ new Map([["maison-lumiere-fr", 54e3]]), "DZD");
		this.syncOrderCommission("HH-DEMO-106", "delivered", /* @__PURE__ */ new Map([["carthage-kids-tn", 38e3]]), "DZD");
		this.syncOrderCommission("HH-DEMO-107", "delivered", /* @__PURE__ */ new Map([["dar-hadjer-dz", 22e3]]), "DZD");
		this.syncOrderCommission("HH-DEMO-107", "returned", /* @__PURE__ */ new Map([["dar-hadjer-dz", 22e3]]), "DZD");
		if (this.fallbackShops.has("dar-hadjer-dz")) this.recordCommissionPayment({
			shopId: "dar-hadjer-dz",
			amount: 3e3,
			note: "دفعة عمولة تجريبية — تحويل بنكي"
		}, "صاحب المول (معاينة)");
		if (this.fallbackShops.has("guangzhou-kids-cn")) this.recordCommissionPayment({
			shopId: "guangzhou-kids-cn",
			amount: 4e3,
			note: "دفعة عمولة تجريبية — نقداً"
		}, "صاحب المول (معاينة)");
		if (this.fallbackShops.has("istanbul-couture-tr")) this.recordCommissionPayment({
			shopId: "istanbul-couture-tr",
			amount: 2500,
			note: "دفعة عمولة تجريبية"
		}, "صاحب المول (معاينة)");
	}
	nextFactureNumber() {
		this.invoiceSeq += 1;
		return `BV-${(/* @__PURE__ */ new Date()).getFullYear()}-${String(this.invoiceSeq).padStart(5, "0")}`;
	}
	getOrCreateCustomer(shopId, phone, fullName, wilaya, currency, countryHint) {
		const phoneKey = getSafePhoneKey(phone, countryHint);
		const key = customerMapKey(shopId, phoneKey);
		const existing = this.customers.get(key);
		if (existing) {
			existing.fullName = fullName || existing.fullName;
			existing.wilaya = wilaya || existing.wilaya;
			existing.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
			return existing;
		}
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const created = {
			shopId,
			phoneKey,
			displayPhone: phone,
			fullName,
			wilaya,
			currentBalance: 0,
			currency,
			createdAt: now,
			updatedAt: now
		};
		this.customers.set(key, created);
		return created;
	}
	createOrGetInvoiceFromOrder(receipt, actor = "system", explicitShopId) {
		const key = receipt.order_number.toUpperCase();
		const existing = this.invoices.get(key);
		if (existing) return { ...existing };
		const shopId = explicitShopId || resolveOrderShopId(receipt);
		const customer = this.getOrCreateCustomer(shopId, receipt.phone, receipt.shop_name, receipt.wilaya, receipt.currency ?? "DZD", receipt.country);
		const items = receipt.items.map((item) => ({
			code: item.code,
			name: item.name,
			qty: item.quantity,
			priceU: item.total_pieces > 0 ? Number((item.total_amount / item.quantity).toFixed(2)) : item.unit_price,
			total: item.total_amount
		}));
		const shippingCost = receipt.shipping_cost ?? 0;
		if (shippingCost > 0) items.push({
			code: "LIV",
			name: "Livraison",
			qty: 1,
			priceU: shippingCost,
			total: shippingCost
		});
		const totalAmount = Number((receipt.grand_total ?? receipt.total_amount + shippingCost).toFixed(2));
		const ancienSolde = customer.currentBalance;
		const versement = 0;
		const nouveauSolde = computeNouveauSolde(ancienSolde, totalAmount, versement);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const factureNumber = this.nextFactureNumber();
		const invoice = {
			id: crypto.randomUUID(),
			shopId,
			factureNumber,
			orderNumber: key,
			customerPhoneKey: customer.phoneKey,
			customerName: receipt.shop_name,
			customerPhone: receipt.phone,
			wilaya: receipt.wilaya,
			currency: receipt.currency ?? "DZD",
			items,
			ancienSolde,
			totalAmount,
			versement,
			nouveauSolde,
			createdBy: actor,
			createdAt: receipt.created_at || now,
			updatedAt: now
		};
		this.invoices.set(key, invoice);
		customer.currentBalance = nouveauSolde;
		customer.updatedAt = now;
		this.payments.unshift({
			id: crypto.randomUUID(),
			shopId,
			customerPhoneKey: customer.phoneKey,
			invoiceNumber: factureNumber,
			entryType: "invoice",
			amount: totalAmount,
			balanceAfter: nouveauSolde,
			currency: invoice.currency,
			note: `Facture ${factureNumber} (${invoice.orderNumber})`,
			recordedBy: actor,
			createdAt: now
		});
		return { ...invoice };
	}
	getInvoiceByOrderNumber(orderNumber, shopId) {
		const found = this.invoices.get(orderNumber.toUpperCase());
		if (!found) return null;
		if (shopId && found.shopId !== shopId) return null;
		return {
			...found,
			items: found.items.map((i) => ({ ...i }))
		};
	}
	listInvoices(shopId) {
		return [...this.invoices.values()].filter((inv) => inv.shopId === shopId).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((inv) => ({
			...inv,
			items: inv.items.map((i) => ({ ...i }))
		}));
	}
	updateInvoiceVersement(orderNumber, versement, note, actor, shopId) {
		const key = orderNumber.toUpperCase();
		const invoice = this.invoices.get(key);
		if (!invoice || shopId && invoice.shopId !== shopId) throw new Error("لم يتم العثور على الفاتورة");
		const customer = this.customers.get(customerMapKey(invoice.shopId, invoice.customerPhoneKey));
		if (!customer) throw new Error("لم يتم العثور على سجل الزبون");
		const cleanVersement = Number(Math.max(0, versement).toFixed(2));
		const deltaPaid = Number((cleanVersement - invoice.versement).toFixed(2));
		invoice.versement = cleanVersement;
		invoice.nouveauSolde = computeNouveauSolde(invoice.ancienSolde, invoice.totalAmount, cleanVersement);
		const now = (/* @__PURE__ */ new Date()).toISOString();
		invoice.updatedAt = now;
		customer.currentBalance = Number((customer.currentBalance - deltaPaid).toFixed(2));
		customer.updatedAt = now;
		if (Math.abs(deltaPaid) > 0) this.payments.unshift({
			id: crypto.randomUUID(),
			shopId: invoice.shopId,
			customerPhoneKey: customer.phoneKey,
			invoiceNumber: invoice.factureNumber,
			entryType: deltaPaid > 0 ? "versement" : "adjustment",
			amount: deltaPaid,
			balanceAfter: customer.currentBalance,
			currency: invoice.currency,
			note: note || `Versement sur ${invoice.factureNumber}`,
			recordedBy: actor,
			createdAt: now
		});
		return {
			...invoice,
			items: invoice.items.map((i) => ({ ...i }))
		};
	}
	recordCustomerPayment(input, actor, shopId = DEFAULT_SHOP_ID) {
		const customer = this.customers.get(customerMapKey(shopId, input.phoneKey));
		if (!customer) throw new Error("لم يتم العثور على سجل الزبون");
		const amount = Number(input.amount.toFixed(2));
		const now = (/* @__PURE__ */ new Date()).toISOString();
		customer.currentBalance = Number((customer.currentBalance - amount).toFixed(2));
		customer.updatedAt = now;
		this.payments.unshift({
			id: crypto.randomUUID(),
			shopId,
			customerPhoneKey: customer.phoneKey,
			invoiceNumber: input.invoiceNumber,
			entryType: "versement",
			amount,
			balanceAfter: customer.currentBalance,
			currency: customer.currency,
			note: input.note || "Versement manuel",
			recordedBy: actor,
			createdAt: now
		});
		if (input.invoiceNumber) {
			const inv = [...this.invoices.values()].find((item) => item.shopId === shopId && item.factureNumber === input.invoiceNumber);
			if (inv) {
				inv.versement = Number((inv.versement + amount).toFixed(2));
				inv.nouveauSolde = computeNouveauSolde(inv.ancienSolde, inv.totalAmount, inv.versement);
				inv.updatedAt = now;
			}
		}
		return this.getCustomerLedger(customer.phoneKey, shopId);
	}
	getCustomerLedger(phoneKey, shopId = DEFAULT_SHOP_ID) {
		const customer = this.customers.get(customerMapKey(shopId, phoneKey));
		if (!customer) return null;
		const invoices = [...this.invoices.values()].filter((i) => i.shopId === shopId && i.customerPhoneKey === phoneKey).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((i) => ({ ...i }));
		const payments = this.payments.filter((p) => p.shopId === shopId && p.customerPhoneKey === phoneKey).map((p) => ({ ...p }));
		return {
			...customer,
			invoices,
			payments
		};
	}
	listCustomerLedgers(shopId) {
		return [...this.customers.values()].filter((c) => c.shopId === shopId).sort((a, b) => b.currentBalance - a.currentBalance || b.updatedAt.localeCompare(a.updatedAt)).map((c) => this.getCustomerLedger(c.phoneKey, shopId)).filter(Boolean);
	}
	recordAttribution(orderNumber, source, shopId = DEFAULT_SHOP_ID) {
		const key = orderNumber.toUpperCase();
		const record = {
			shopId,
			orderNumber: key,
			source,
			sheetsSyncStatus: "idle",
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		};
		this.attributions.set(key, record);
		return { ...record };
	}
	getAttribution(orderNumber, shopId) {
		const found = this.attributions.get(orderNumber.toUpperCase());
		if (!found) return null;
		if (shopId && found.shopId !== shopId) return null;
		return { ...found };
	}
	listAttributions(shopId) {
		return [...this.attributions.values()].filter((r) => !shopId || r.shopId === shopId).map((r) => ({ ...r }));
	}
	updateSheetsSyncStatus(orderNumber, status, error) {
		const key = orderNumber.toUpperCase();
		const record = this.attributions.get(key);
		if (!record) return null;
		record.sheetsSyncStatus = status;
		record.sheetsSyncError = error;
		if (status === "synced") record.syncedAt = (/* @__PURE__ */ new Date()).toISOString();
		return { ...record };
	}
	getSheetsWebhookUrl(shopId) {
		return this.sheetsWebhookUrls.get(shopId) || "";
	}
	setSheetsWebhookUrl(shopId, rawUrl) {
		const check = validateSheetsWebhookUrl(rawUrl);
		if (!check.valid) throw new Error(check.error);
		this.sheetsWebhookUrls.set(shopId, check.url);
		return check.url;
	}
	toPublicStaff(record) {
		const { passwordHash: _ignored, ...pub } = record;
		return pub;
	}
	async listStaff(shopId) {
		if (hasSupabaseAdminEnv()) return (await supabaseShopsDal.listShopPublicStaff(shopId)).filter((s) => s.role !== "mall_owner");
		return [...this.fallbackStaff.values()].filter((s) => s.shopId === shopId && s.role !== "mall_owner").sort((a, b) => a.createdAt.localeCompare(b.createdAt)).map((s) => this.toPublicStaff(s));
	}
	async createStaff(input, shopId) {
		if (!MANAGED_SHOP_STAFF_ROLES.includes(input.role)) throw new Error("لا يمكن إنشاء هذا الدور من قائمة موظفي المحل");
		if (!await this.getShop(shopId)) throw new Error("المحل غير موجود");
		const username = input.username.toLowerCase();
		if (hasSupabaseAdminEnv()) {
			if (await supabaseShopsDal.findPublicStaffByUsername(username)) throw new Error("اسم المستخدم مسجل مسبقاً");
			return supabaseShopsDal.insertStaffAccount({
				shop_id: shopId,
				username,
				display_name: input.displayName,
				role: input.role,
				password_hash: hashStaffPassword(input.password),
				is_active: true
			});
		}
		if ([...this.fallbackStaff.values()].some((s) => s.username === username)) throw new Error("اسم المستخدم مسجل مسبقاً");
		const now = (/* @__PURE__ */ new Date()).toISOString();
		const record = {
			id: crypto.randomUUID(),
			shopId,
			username,
			displayName: input.displayName,
			role: input.role,
			passwordHash: hashStaffPassword(input.password),
			isActive: true,
			createdAt: now,
			updatedAt: now
		};
		this.fallbackStaff.set(record.id, record);
		return this.toPublicStaff(record);
	}
	async updateStaff(input, shopId) {
		if (input.role && !MANAGED_SHOP_STAFF_ROLES.includes(input.role)) throw new Error("لا يمكن ترقية الموظف إلى هذا الدور");
		if (hasSupabaseAdminEnv()) {
			const target = (await supabaseShopsDal.listShopPublicStaff(shopId)).find((s) => s.id === input.id);
			if (!target) throw new Error("الموظف غير موجود ضمن هذا المحل");
			if (target.role === "shop_owner" || target.role === "mall_owner") throw new Error("لا يمكن تعديل صلاحيات حساب صاحب المحل من قائمة الموظفين");
			const patch = {};
			if (input.role) patch.role = input.role;
			if (typeof input.isActive === "boolean") patch.is_active = input.isActive;
			if (input.newPassword) patch.password_hash = hashStaffPassword(input.newPassword);
			return supabaseShopsDal.updateStaffAccount(input.id, patch, shopId);
		}
		const record = this.fallbackStaff.get(input.id);
		if (!record || record.shopId !== shopId) throw new Error("الموظف غير موجود ضمن هذا المحل");
		if (record.role === "shop_owner" || record.role === "mall_owner") throw new Error("لا يمكن تعديل صلاحيات حساب صاحب المحل من قائمة الموظفين");
		if (input.role) record.role = input.role;
		if (typeof input.isActive === "boolean") record.isActive = input.isActive;
		if (input.newPassword) record.passwordHash = hashStaffPassword(input.newPassword);
		record.updatedAt = (/* @__PURE__ */ new Date()).toISOString();
		return this.toPublicStaff(record);
	}
	async authenticateStaff(username, password) {
		await ensureMallOwnerInitialized();
		const normalized = username.trim().toLowerCase();
		let account;
		if (hasSupabaseAdminEnv()) {
			const row = await supabaseShopsDal.findStaffForAuth(normalized);
			if (row) account = {
				id: row.id,
				shopId: row.shop_id,
				username: row.username,
				displayName: row.display_name,
				role: row.role,
				passwordHash: row.password_hash,
				isActive: row.is_active
			};
		} else account = [...this.fallbackStaff.values()].find((s) => s.username === normalized);
		if (!account || !verifyStaffPassword(password, account.passwordHash)) throw new Error("اسم المستخدم أو كلمة السر غير صحيحة");
		if (!account.isActive) throw new Error("حسابك بانتظار موافقة وتفعيل الإدارة أو معطل حالياً");
		let shopName;
		let subscription;
		if (account.role !== "mall_owner") {
			if (!account.shopId) throw new Error("هذا المحل بانتظار موافقة وتفعيل الإدارة أو موقوف حالياً");
			const shop = await this.getShop(account.shopId);
			if (!shop || !shop.isActive) throw new Error("هذا المحل بانتظار موافقة وتفعيل الإدارة أو موقوف حالياً");
			shopName = shop.name;
			subscription = this.toSubscriptionStatus(shop);
		}
		const token = randomBytes(32).toString("hex");
		const session = {
			token,
			userId: account.id,
			username: account.username,
			displayName: account.displayName,
			role: account.role,
			shopId: account.shopId,
			...shopName ? { shopName } : {},
			expiresAt: Date.now() + SESSION_TTL_MS
		};
		this.sessions.set(token, session);
		return {
			token,
			username: session.username,
			displayName: session.displayName,
			role: session.role,
			shopId: session.shopId,
			...shopName ? { shopName } : {},
			...subscription ? { subscription } : {}
		};
	}
	async authenticateMallOwner(password) {
		if (hasSupabaseAdminEnv()) {
			await ensureMallOwnerInitialized();
			const mallOwner = await supabaseShopsDal.findMallOwnerForAuth();
			if (!mallOwner) throw new Error("الدخول مغلق: لم يتم ضبط كلمة سر المدير في متغيرات البيئة (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD).");
			if (!mallOwner.is_active) throw new Error("حساب صاحب المول معطل");
			if (!verifyStaffPassword(password, mallOwner.password_hash)) throw new Error("كلمة سر الإدارة غير صحيحة");
			return this.createMallOwnerSession(mallOwner.display_name, mallOwner.id, mallOwner.username);
		}
		assertAdminPassword(password);
		return this.createMallOwnerSession("صاحب المول");
	}
	createMallOwnerSession(displayName = "صاحب المول", userId = "mall-owner-master", username = "mall_owner") {
		const token = randomBytes(32).toString("hex");
		const session = {
			token,
			userId,
			username,
			displayName,
			role: "mall_owner",
			shopId: null,
			expiresAt: Date.now() + SESSION_TTL_MS
		};
		this.sessions.set(token, session);
		return {
			token,
			username: session.username,
			displayName: session.displayName,
			role: session.role,
			shopId: null
		};
	}
	async verifySession(token) {
		if (!token) return null;
		const session = this.sessions.get(token);
		if (!session) return null;
		if (Date.now() > session.expiresAt) {
			this.sessions.delete(token);
			return null;
		}
		if (session.role === "mall_owner") {
			if (hasSupabaseAdminEnv() && session.userId !== "mall-owner-master") {
				const mallOwner = await supabaseShopsDal.findMallOwnerForAuth();
				if (!mallOwner || mallOwner.id !== session.userId || !mallOwner.is_active) {
					this.sessions.delete(token);
					return null;
				}
			}
			return session;
		}
		if (!session.shopId || !await this.isShopActive(session.shopId)) {
			this.sessions.delete(token);
			return null;
		}
		return session;
	}
	getSessionUserId(token) {
		return this.sessions.get(token)?.userId ?? null;
	}
	async restoreSessionFromPayload(payload) {
		if (Date.now() > payload.exp) return null;
		if (payload.r === "mall_owner") {
			if (payload.s !== null) return null;
			if (hasSupabaseAdminEnv()) {
				if (payload.u === "mall-owner-master") return null;
				const mallOwner = await supabaseShopsDal.findMallOwnerForAuth();
				if (!mallOwner || mallOwner.id !== payload.u || !mallOwner.is_active) return null;
				return this.createMallOwnerSession(mallOwner.display_name, mallOwner.id, mallOwner.username);
			}
			return this.createMallOwnerSession(payload.d, payload.u, payload.n);
		}
		if (!payload.s) return null;
		if (hasSupabaseAdminEnv()) {
			const account = await supabaseShopsDal.findStaffForAuth(payload.n);
			if (!account || account.id !== payload.u || !account.is_active || account.role !== payload.r || account.shop_id !== payload.s) return null;
			const shop = await this.getShop(account.shop_id);
			if (!shop || !shop.isActive) return null;
			const token = randomBytes(32).toString("hex");
			const session = {
				token,
				userId: account.id,
				username: account.username,
				displayName: account.display_name,
				role: account.role,
				shopId: account.shop_id,
				shopName: shop.name,
				expiresAt: Math.min(payload.exp, Date.now() + SESSION_TTL_MS)
			};
			this.sessions.set(token, session);
			return {
				token,
				username: session.username,
				displayName: session.displayName,
				role: session.role,
				shopId: session.shopId,
				shopName: shop.name,
				subscription: this.toSubscriptionStatus(shop)
			};
		}
		const fallbackAccount = this.fallbackStaff.get(payload.u);
		if (!fallbackAccount || !fallbackAccount.isActive || fallbackAccount.username !== payload.n || fallbackAccount.role !== payload.r || fallbackAccount.shopId !== payload.s) return null;
		const shop = await this.getShop(fallbackAccount.shopId);
		if (!shop || !shop.isActive) return null;
		const token = randomBytes(32).toString("hex");
		const session = {
			token,
			userId: fallbackAccount.id,
			username: fallbackAccount.username,
			displayName: fallbackAccount.displayName,
			role: fallbackAccount.role,
			shopId: fallbackAccount.shopId,
			shopName: shop.name,
			expiresAt: Math.min(payload.exp, Date.now() + SESSION_TTL_MS)
		};
		this.sessions.set(token, session);
		return {
			token,
			username: session.username,
			displayName: session.displayName,
			role: session.role,
			shopId: session.shopId,
			shopName: shop.name,
			subscription: this.toSubscriptionStatus(shop)
		};
	}
	revokeSession(token) {
		this.sessions.delete(token);
	}
	buildDailySummary(orderCountToday, shopId) {
		const todayPrefix = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
		let salesToday = 0;
		let collectedToday = 0;
		for (const inv of this.invoices.values()) if (inv.shopId === shopId && inv.createdAt.startsWith(todayPrefix)) salesToday += inv.totalAmount;
		for (const pay of this.payments) if (pay.shopId === shopId && (pay.entryType === "versement" || pay.entryType === "adjustment") && pay.createdAt.startsWith(todayPrefix)) collectedToday += pay.amount;
		let totalDebts = 0;
		for (const customer of this.customers.values()) if (customer.shopId === shopId && customer.currentBalance > 0) totalDebts += customer.currentBalance;
		const bySource = {
			facebook: 0,
			tiktok: 0,
			direct: 0
		};
		for (const attr of this.attributions.values()) if (attr.shopId === shopId) bySource[attr.source] += 1;
		return {
			dateIso: todayPrefix,
			salesToday: Number(salesToday.toFixed(2)),
			collectedToday: Number(collectedToday.toFixed(2)),
			totalDebts: Number(totalDebts.toFixed(2)),
			ordersTodayCount: orderCountToday,
			bySource,
			currency: "DZD"
		};
	}
};
var mallOwnerInitDone = false;
var mallOwnerInitPromise = null;
/**
* One-time server-only initializer that creates the single `mall_owner` row
* (with shop_id = NULL) in `public.staff_accounts` using the secret from
* `ADMIN_PANEL` / `ADMIN_PANEL_PASSWORD`, hashed with bcryptjs.
* Does nothing if the `mall_owner` account already exists or if Supabase/secret is unset.
*/
async function ensureMallOwnerInitialized() {
	if (mallOwnerInitDone) return {
		created: false,
		existed: true
	};
	if (!hasSupabaseAdminEnv()) return {
		created: false,
		existed: false
	};
	const secret = getConfiguredAdminPasscode();
	if (!secret) return {
		created: false,
		existed: false
	};
	if (mallOwnerInitPromise) return mallOwnerInitPromise;
	mallOwnerInitPromise = (async () => {
		try {
			if (await supabaseShopsDal.findMallOwnerForAuth()) {
				mallOwnerInitDone = true;
				return {
					created: false,
					existed: true
				};
			}
			const passwordHash = hashStaffPassword(secret);
			try {
				await supabaseShopsDal.insertStaffAccount({
					shop_id: null,
					username: "mall_owner",
					display_name: "صاحب المول",
					role: "mall_owner",
					password_hash: passwordHash,
					is_active: true
				});
				mallOwnerInitDone = true;
				return {
					created: true,
					existed: false
				};
			} catch (err) {
				if (await supabaseShopsDal.findMallOwnerForAuth()) {
					mallOwnerInitDone = true;
					return {
						created: false,
						existed: true
					};
				}
				throw err;
			}
		} finally {
			mallOwnerInitPromise = null;
		}
	})();
	return mallOwnerInitPromise;
}
var commerceRepo = new HybridCommerceRepository();
async function assertAuthorizedSession(token, allowedRoles) {
	const session = await commerceRepo.verifySession(token);
	if (!session) throw new Error("انتهت صلاحية الجلسة أو تم إيقاف المحل، يرجى تسجيل الدخول مجدداً");
	if (!allowedRoles.includes(session.role)) throw new Error("ليس لديك صلاحية للوصول إلى هذا القسم");
	return session;
}
async function assertMallOwnerSession(token) {
	const session = await assertAuthorizedSession(token, ["mall_owner"]);
	if (session.shopId !== null) throw new Error("صلاحية صاحب المول مطلوبة");
	return session;
}
async function assertShopSession(token, allowedRoles) {
	const session = await commerceRepo.verifySession(token);
	if (!session) throw new Error("انتهت صلاحية الجلسة أو تم إيقاف المحل، يرجى تسجيل الدخول مجدداً");
	if (session.role === "mall_owner" || !session.shopId) throw new Error("صاحب المول لا يملك صلاحية الوصول إلى بيانات المحلات");
	if (!allowedRoles.includes(session.role)) throw new Error("ليس لديك صلاحية للوصول إلى هذا القسم داخل المحل");
	if (!await commerceRepo.isShopActive(session.shopId)) throw new Error("هذا المحل موقوف حالياً من طرف إدارة المول");
	return {
		session,
		shopId: session.shopId
	};
}
async function assertShopTrialNotExpired(shopId) {
	const shop = await commerceRepo.getShop(shopId);
	if (!shop || !shop.isActive) throw new Error("هذا المحل موقوف حالياً من طرف إدارة المول");
	if (isShopTrialExpired(shop)) throw new Error("انتهت الفترة التجريبية المجانية، يرجى الترقية إلى باقة مدفوعة للاستمرار");
	return shop;
}
function renderErrorPage() {
	return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
var bootInitStarted = false;
function triggerBootInitOnce() {
	if (bootInitStarted) return;
	bootInitStarted = true;
	ensureMallOwnerInitialized().catch((err) => {
		bootInitStarted = false;
		console.error("[Server Boot] ensureMallOwnerInitialized failed:", err);
	});
}
var serverEntry;
async function getServerEntry() {
	if (serverEntry) return serverEntry;
	const m = await import("./server-CB4KBU4H.mjs");
	serverEntry = m.default ?? m;
	return serverEntry;
}
async function normalizeCatastrophicSsrResponse(response, request) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	const captured = consumeLastCapturedError();
	if (request.signal.aborted || isAbortError(captured)) return new Response(null, { status: 499 });
	console.error(captured ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
var server_default = { async fetch(request, env, ctx) {
	try {
		triggerBootInitOnce();
		return await normalizeCatastrophicSsrResponse(await (await getServerEntry()).fetch(request, env, ctx), request);
	} catch (error) {
		if (request.signal.aborted || isAbortError(error)) return new Response(null, { status: 499 });
		console.error(error);
		return new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
} };
//#endregion
export { validatePhoneForCountry as $, loadCustomShops as A, resolveOrderShopId as B, getPavilionInfo as C, isAbortError as D, getShopById as E, productSchema as F, sortShopsVipFirst as G, resolveProductOwnerShopId as H, recordCommissionPaymentSchema as I, updateShopCommissionSchema as J, ssr_exports as K, recordPaymentSchema as L, orderInputSchema as M, postOrderToGoogleSheets as N, isPreviewAdminBypassEnabled as O, productInputSchema as P, normalizePhoneKey as Q, registerPendingShopSchema as R, getAlgerianDeliveryType as S, getProductShop as T, saveAdminProduct as U, resolveOrderSubtotalsByShop as V, saveCustomShops as W, uploadAdminImage as X, updateStaffSchema as Y, validateSheetsWebhookUrl as Z, commerceRepo as _, INITIAL_MALL_SHOPS as a, fetchAdminProducts as b, RENTAL_PLANS as c, assertShopTrialNotExpired as d, assignShopManagerSchema as f, claimInitialAdminPassword as g, changeProductVisibility as h, DEFAULT_SHOP_ID as i, normalizeProductImages as j, isShopTrialExpired as k, assertMallOwnerSession as l, buildSheetsPayloadFromReceipt as m, ADMIN_WHATSAPP_NUMBER as n, MALL_PAVILIONS as o, attachProductDescriptions as p, updateInvoiceVersementSchema as q, ALGERIAN_DELIVERY_OPTIONS as r, MANAGED_SHOP_STAFF_ROLES as s, ADMIN_WHATSAPP_DISPLAY as t, assertShopSession as u, createShopWithManagerSchema as v, getProductPavilion as w, getAdminAuthStatusSnapshot as x, createStaffSchema as y, renderErrorPage as z };
