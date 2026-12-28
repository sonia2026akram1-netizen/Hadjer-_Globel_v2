import { a as createClientRpc, t as createServerFn } from "./createServerFn-qEt8mvKK.js";
//#region src/lib/phone.ts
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
//#region src/lib/catalog.functions.ts
var createOrder = createServerFn({ method: "POST" }).handler(createClientRpc("2d07cb522ef680a352b6ba6d8b9164cd4f519ca02301558a208814cb0926df56"));
//#endregion
//#region src/lib/attribution.ts
var STORAGE_KEY = "hadjer-mall-order-source";
function detectOrderSourceFromUrl(search = "", referrer = "") {
	const params = new URLSearchParams(search);
	const utmSource = (params.get("utm_source") ?? "").toLowerCase();
	const hasFb = params.has("fbclid") || utmSource.includes("facebook") || utmSource.includes("fb") || utmSource.includes("meta") || utmSource.includes("instagram") || utmSource.includes("ig");
	if (params.has("ttclid") || utmSource.includes("tiktok") || utmSource.includes("tt")) return "tiktok";
	if (hasFb) return "facebook";
	const ref = referrer.toLowerCase();
	if (ref.includes("tiktok.com")) return "tiktok";
	if (ref.includes("facebook.com") || ref.includes("instagram.com") || ref.includes("fb.com")) return "facebook";
	return "direct";
}
function captureAndReadOrderSource() {
	if (typeof window === "undefined") return "direct";
	const detected = detectOrderSourceFromUrl(window.location.search, document.referrer);
	try {
		if (detected !== "direct") {
			window.sessionStorage.setItem(STORAGE_KEY, detected);
			return detected;
		}
		const stored = window.sessionStorage.getItem(STORAGE_KEY);
		if (stored === "facebook" || stored === "tiktok" || stored === "direct") return stored;
	} catch {}
	return detected;
}
//#endregion
export { createOrder as n, validatePhoneForCountry as r, captureAndReadOrderSource as t };
