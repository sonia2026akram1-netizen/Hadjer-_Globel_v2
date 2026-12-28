import { r as __exportAll } from "../_runtime.mjs";
import { t as __exportAll$1 } from "./rolldown-runtime-D7D4PA-g.mjs";
import { c as string, s as object } from "../_libs/zod.mjs";
import { n as supabase } from "./client-D6TnGLxp.mjs";
import { t as isSupabaseConfigured } from "./supabase-env-CywJQ313.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/supabase-chat--Cv4ttaS.js
var supabase_chat__Cv4ttaS_exports = /* @__PURE__ */ __exportAll({
	a: () => markMerchantThreadRead,
	c: () => sendMerchantSupabaseReply,
	d: () => subscribeChatRealtime,
	f: () => supabase_chat_exports,
	i: () => loadCustomerChatThread,
	l: () => signInCustomer,
	n: () => isSafeChatImageSrc,
	o: () => requestPasswordReset,
	p: () => validateChatImageFile,
	r: () => listMerchantChatThreads,
	s: () => sendCustomerSupabaseMessage,
	t: () => getOwnedShopRecord,
	u: () => signUpCustomer
});
var supabase_chat_exports = /* @__PURE__ */ __exportAll$1({
	CHAT_IMAGES_BUCKET: () => CHAT_IMAGES_BUCKET,
	ensureCustomerThread: () => ensureCustomerThread,
	getCustomerDisplayName: () => getCustomerDisplayName,
	getCustomerSignInSchema: () => getCustomerSignInSchema,
	getCustomerSignUpSchema: () => getCustomerSignUpSchema,
	getNewPasswordSchema: () => getNewPasswordSchema,
	getOwnedShopRecord: () => getOwnedShopRecord,
	getResetPasswordEmailSchema: () => getResetPasswordEmailSchema,
	isSafeChatImageSrc: () => isSafeChatImageSrc,
	isSupabaseConfigured: () => isSupabaseConfigured,
	listMerchantChatThreads: () => listMerchantChatThreads,
	loadCustomerChatThread: () => loadCustomerChatThread,
	markMerchantThreadRead: () => markMerchantThreadRead,
	requestPasswordReset: () => requestPasswordReset,
	sendCustomerSupabaseMessage: () => sendCustomerSupabaseMessage,
	sendMerchantSupabaseReply: () => sendMerchantSupabaseReply,
	signInCustomer: () => signInCustomer,
	signOutSupabase: () => signOutSupabase,
	signUpCustomer: () => signUpCustomer,
	subscribeChatRealtime: () => subscribeChatRealtime,
	translateSupabaseAuthError: () => translateSupabaseAuthError,
	updateSupabasePassword: () => updateSupabasePassword,
	validateChatImageFile: () => validateChatImageFile
});
var CHAT_IMAGES_BUCKET = "chat-images";
var SIGNED_URL_TTL_SECONDS = 3600;
var MAX_CHAT_IMAGE_BYTES = 5242880;
var ALLOWED_IMAGE_MIMES = /* @__PURE__ */ new Set([
	"image/jpeg",
	"image/jpg",
	"image/png",
	"image/webp"
]);
function authErrText(locale, messages) {
	return messages[locale];
}
function getCustomerSignUpSchema(locale = "ar") {
	return object({
		name: string().trim().min(2, authErrText(locale, {
			ar: "يرجى إدخال الاسم الكامل",
			fr: "Veuillez saisir votre nom complet",
			en: "Please enter your full name",
			tr: "Lütfen adınızı ve soyadınızı girin",
			zh: "请输入您的姓名"
		})).max(80, authErrText(locale, {
			ar: "الاسم طويل جداً",
			fr: "Le nom est trop long",
			en: "Name is too long",
			tr: "Ad çok uzun",
			zh: "姓名过长"
		})),
		email: string().trim().email(authErrText(locale, {
			ar: "يرجى إدخال بريد إلكتروني صحيح",
			fr: "Veuillez saisir une adresse e-mail valide",
			en: "Please enter a valid email address",
			tr: "Lütfen geçerli bir e-posta adresi girin",
			zh: "请输入有效的电子邮箱"
		})).max(160),
		password: string().min(6, authErrText(locale, {
			ar: "كلمة السر يجب أن تكون 6 أحرف على الأقل",
			fr: "Le mot de passe doit contenir au moins 6 caractères",
			en: "Password must be at least 6 characters",
			tr: "Şifre en az 6 karakter olmalıdır",
			zh: "密码至少需要 6 个字符"
		})).max(128, authErrText(locale, {
			ar: "كلمة السر طويلة جداً",
			fr: "Le mot de passe est trop long",
			en: "Password is too long",
			tr: "Şifre çok uzun",
			zh: "密码过长"
		}))
	});
}
function getCustomerSignInSchema(locale = "ar") {
	return object({
		email: string().trim().email(authErrText(locale, {
			ar: "يرجى إدخال بريد إلكتروني صحيح",
			fr: "Veuillez saisir une adresse e-mail valide",
			en: "Please enter a valid email address",
			tr: "Lütfen geçerli bir e-posta adresi girin",
			zh: "请输入有效的电子邮箱"
		})).max(160),
		password: string().min(1, authErrText(locale, {
			ar: "يرجى إدخال كلمة السر",
			fr: "Veuillez saisir votre mot de passe",
			en: "Please enter your password",
			tr: "Lütfen şifrenizi girin",
			zh: "请输入密码"
		})).max(128)
	});
}
function getResetPasswordEmailSchema(locale = "ar") {
	return object({ email: string().trim().email(authErrText(locale, {
		ar: "يرجى إدخال بريد إلكتروني صحيح",
		fr: "Veuillez saisir une adresse e-mail valide",
		en: "Please enter a valid email address",
		tr: "Lütfen geçerli bir e-posta adresi girin",
		zh: "请输入有效的电子邮箱"
	})).max(160) });
}
function getNewPasswordSchema(locale = "ar") {
	return object({ password: string().min(6, authErrText(locale, {
		ar: "كلمة السر الجديدة يجب أن تكون 6 أحرف على الأقل",
		fr: "Le nouveau mot de passe doit contenir au moins 6 caractères",
		en: "New password must be at least 6 characters",
		tr: "Yeni şifre en az 6 karakter olmalıdır",
		zh: "新密码至少需要 6 个字符"
	})).max(128, authErrText(locale, {
		ar: "كلمة السر طويلة جداً",
		fr: "Le mot de passe est trop long",
		en: "Password is too long",
		tr: "Şifre çok uzun",
		zh: "密码过长"
	})) });
}
getCustomerSignUpSchema("ar");
getCustomerSignInSchema("ar");
getResetPasswordEmailSchema("ar");
getNewPasswordSchema("ar");
function validateChatImageFile(file, locale = "ar") {
	if (!ALLOWED_IMAGE_MIMES.has(file.type.toLowerCase())) return authErrText(locale, {
		ar: "يرجى اختيار صورة بصيغة JPG أو PNG أو WebP",
		fr: "Veuillez choisir une image JPG, PNG ou WebP",
		en: "Please select a JPG, PNG, or WebP image",
		tr: "Lütfen JPG, PNG veya WebP formatında bir görsel seçin",
		zh: "请选择 JPG、PNG 或 WebP 格式的图片"
	});
	if (file.size > MAX_CHAT_IMAGE_BYTES) return authErrText(locale, {
		ar: "حجم الصورة كبير جداً (الحد الأقصى 5 ميغابايت)",
		fr: "L'image est trop volumineuse (max 5 Mo)",
		en: "Image is too large (max 5 MB)",
		tr: "Görsel çok büyük (en fazla 5 MB)",
		zh: "图片过大（最大 5 MB）"
	});
	return null;
}
function isSafeChatImageSrc(url) {
	if (!url) return false;
	const trimmed = url.trim();
	if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) return true;
	if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) return true;
	return false;
}
function getChatDb() {
	return supabase;
}
function generateUuid() {
	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") return crypto.randomUUID();
	return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}
function dataUrlToJpegBlob(dataUrl) {
	const match = /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
	if (!match || !match[1] || !match[2]) throw new Error("صيغة الصورة غير صالحة");
	const mime = match[1] === "image/jpg" ? "image/jpeg" : match[1];
	const binary = atob(match[2]);
	const bytes = new Uint8Array(binary.length);
	for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
	return new Blob([bytes], { type: mime });
}
function translateSupabaseAuthError(err, locale = "ar") {
	const raw = err instanceof Error ? err.message : typeof err === "object" && err !== null && "message" in err ? String(err.message) : "";
	const lower = raw.toLowerCase();
	if (lower.includes("invalid login credentials")) return authErrText(locale, {
		ar: "البريد الإلكتروني أو كلمة السر غير صحيحة.",
		fr: "E-mail ou mot de passe incorrect.",
		en: "Incorrect email or password.",
		tr: "E-posta veya şifre hatalı.",
		zh: "邮箱或密码不正确。"
	});
	if (lower.includes("already registered") || lower.includes("already been registered")) return authErrText(locale, {
		ar: "هذا البريد مسجل مسبقاً. يرجى تسجيل الدخول.",
		fr: "Cet e-mail est déjà enregistré. Connectez-vous.",
		en: "This email is already registered. Please sign in.",
		tr: "Bu e-posta zaten kayıtlı. Lütfen giriş yapın.",
		zh: "该邮箱已注册，请直接登录。"
	});
	if (lower.includes("email not confirmed")) return authErrText(locale, {
		ar: "يرجى تعطيل خيار Confirm email من إعدادات Authentication في Supabase.",
		fr: "Désactivez « Confirm email » dans les paramètres Auth de Supabase.",
		en: "Please disable 'Confirm email' in Supabase Auth settings.",
		tr: "Lütfen Supabase Auth ayarlarından 'Confirm email' seçeneğini devre dışı bırakın.",
		zh: "请在 Supabase 认证设置中关闭“Confirm email”选项。"
	});
	if (lower.includes("password should be at least") || lower.includes("weak_password")) return authErrText(locale, {
		ar: "كلمة السر يجب أن تكون 6 أحرف على الأقل.",
		fr: "Le mot de passe doit contenir au moins 6 caractères.",
		en: "Password must be at least 6 characters long.",
		tr: "Şifre en az 6 karakter uzunluğunda olmalıdır.",
		zh: "密码长度至少需要 6 个字符。"
	});
	if (lower.includes("rate limit") || lower.includes("too many requests")) return authErrText(locale, {
		ar: "عدد كبير من المحاولات، يرجى الانتظار قليلاً ثم المحاولة.",
		fr: "Trop de tentatives. Réessayez dans un instant.",
		en: "Too many attempts. Please try again shortly.",
		tr: "Çok fazla deneme yapıldı. Lütfen kısa süre sonra tekrar deneyin.",
		zh: "尝试次数过多，请稍后再试。"
	});
	if (raw.trim()) return raw;
	return authErrText(locale, {
		ar: "حدث خطأ غير متوقع، حاول مرة أخرى.",
		fr: "Une erreur s'est produite. Réessayez.",
		en: "Something went wrong. Please try again.",
		tr: "Beklenmeyen bir hata oluştu, lütfen tekrar deneyin.",
		zh: "发生意外错误，请重试。"
	});
}
async function getCustomerDisplayName(user, fallback = "زبون") {
	if (!user) return fallback;
	const metaName = typeof user.user_metadata?.["full_name"] === "string" ? user.user_metadata["full_name"].trim() : "";
	if (!isSupabaseConfigured()) return metaName || fallback;
	try {
		const { data } = await getChatDb().from("customer_profiles").select("id, full_name, created_at").eq("id", user.id).maybeSingle();
		const row = data;
		if (row?.full_name?.trim()) return row.full_name.trim();
	} catch {}
	return metaName || fallback;
}
async function signUpCustomer(input) {
	const loc = input.locale ?? "ar";
	if (!isSupabaseConfigured()) throw new Error(authErrText(loc, {
		ar: "لم يتم ربط Supabase بعد. أضف رابط ومفتاح Supabase في الإعدادات.",
		fr: "Supabase n'est pas encore configuré.",
		en: "Supabase is not configured yet.",
		tr: "Supabase henüz yapılandırılmadı.",
		zh: "Supabase 尚未配置。"
	}));
	const parsed = getCustomerSignUpSchema(loc).safeParse(input);
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? authErrText(loc, {
		ar: "تحقق من البيانات المدخلة",
		fr: "Vérifiez les informations saisies",
		en: "Please check your entered details",
		tr: "Girilen bilgileri kontrol edin",
		zh: "请检查输入的信息"
	}));
	const { name, email, password } = parsed.data;
	const db = getChatDb();
	const { data, error } = await db.auth.signUp({
		email,
		password,
		options: { data: { full_name: name } }
	});
	if (error) throw new Error(translateSupabaseAuthError(error, loc));
	if (!data.user) throw new Error(translateSupabaseAuthError(null, loc));
	if (!data.session) throw new Error(authErrText(loc, {
		ar: "تم إنشاء الحساب لكن Supabase يطلب تأكيد البريد. عطّل خيار Confirm email في إعدادات Authentication لفتح المحادثة مباشرة.",
		fr: "Désactivez « Confirm email » dans Supabase Auth pour ouvrir le chat sans confirmation.",
		en: "Disable 'Confirm email' in Supabase Auth to open chat immediately without confirmation.",
		tr: "Onaysız sohbet açmak için Supabase Auth ayarlarında 'Confirm email' seçeneğini kapatın.",
		zh: "请在 Supabase 认证设置中关闭“Confirm email”，以便直接开启对话。"
	}));
	await db.from("customer_profiles").upsert({
		id: data.user.id,
		full_name: name
	});
	return {
		user: data.user,
		fullName: name
	};
}
async function signInCustomer(input) {
	const loc = input.locale ?? "ar";
	if (!isSupabaseConfigured()) throw new Error(authErrText(loc, {
		ar: "لم يتم ربط Supabase بعد. أضف رابط ومفتاح Supabase في الإعدادات.",
		fr: "Supabase n'est pas encore configuré.",
		en: "Supabase is not configured yet.",
		tr: "Supabase henüz yapılandırılmadı.",
		zh: "Supabase 尚未配置。"
	}));
	const parsed = getCustomerSignInSchema(loc).safeParse(input);
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? authErrText(loc, {
		ar: "تحقق من البيانات المدخلة",
		fr: "Vérifiez les informations saisies",
		en: "Please check your entered details",
		tr: "Girilen bilgileri kontrol edin",
		zh: "请检查输入的信息"
	}));
	const { data, error } = await getChatDb().auth.signInWithPassword({
		email: parsed.data.email,
		password: parsed.data.password
	});
	if (error || !data.user) throw new Error(translateSupabaseAuthError(error, loc));
	return data.user;
}
async function signOutSupabase(locale = "ar") {
	if (!isSupabaseConfigured()) return;
	const { error } = await getChatDb().auth.signOut();
	if (error) throw new Error(translateSupabaseAuthError(error, locale));
}
async function requestPasswordReset(email, locale = "ar") {
	if (!isSupabaseConfigured()) throw new Error(authErrText(locale, {
		ar: "لم يتم ربط Supabase بعد.",
		fr: "Supabase n'est pas encore configuré.",
		en: "Supabase is not configured yet.",
		tr: "Supabase henüz yapılandırılmadı.",
		zh: "Supabase 尚未配置。"
	}));
	const parsed = getResetPasswordEmailSchema(locale).safeParse({ email });
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? translateSupabaseAuthError(null, locale));
	const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/` : void 0;
	const { error } = await getChatDb().auth.resetPasswordForEmail(parsed.data.email, redirectTo ? { redirectTo } : void 0);
	if (error) throw new Error(translateSupabaseAuthError(error, locale));
}
async function updateSupabasePassword(newPassword, locale = "ar") {
	if (!isSupabaseConfigured()) throw new Error(authErrText(locale, {
		ar: "لم يتم ربط Supabase بعد.",
		fr: "Supabase n'est pas encore configuré.",
		en: "Supabase is not configured yet.",
		tr: "Supabase henüz yapılandırılmadı.",
		zh: "Supabase 尚未配置。"
	}));
	const parsed = getNewPasswordSchema(locale).safeParse({ password: newPassword });
	if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? translateSupabaseAuthError(null, locale));
	const { error } = await getChatDb().auth.updateUser({ password: parsed.data.password });
	if (error) throw new Error(translateSupabaseAuthError(error, locale));
}
async function createSignedChatImageMap(paths) {
	const uniquePaths = Array.from(new Set(paths.filter((p) => Boolean(p && p.trim()))));
	const result = /* @__PURE__ */ new Map();
	if (uniquePaths.length === 0) return result;
	try {
		const { data, error } = await getChatDb().storage.from(CHAT_IMAGES_BUCKET).createSignedUrls(uniquePaths, SIGNED_URL_TTL_SECONDS);
		if (error || !data) return result;
		for (const item of data) if (item.path && item.signedUrl && isSafeChatImageSrc(item.signedUrl)) result.set(item.path, item.signedUrl);
	} catch {}
	return result;
}
async function uploadChatImageDataUrl(threadId, dataUrl) {
	const blob = dataUrlToJpegBlob(dataUrl);
	if (blob.size > MAX_CHAT_IMAGE_BYTES) throw new Error("حجم الصورة كبير جداً بعد الضغط");
	const ext = blob.type === "image/png" ? "png" : blob.type === "image/webp" ? "webp" : "jpg";
	const path = `${threadId}/${generateUuid()}.${ext}`;
	const { error } = await getChatDb().storage.from(CHAT_IMAGES_BUCKET).upload(path, blob, {
		contentType: blob.type,
		upsert: false,
		cacheControl: "3600"
	});
	if (error) throw new Error(error.message || "تعذر رفع الصورة إلى Supabase Storage");
	return path;
}
function mapThreadRowToChatThread(row, messages, signedUrls) {
	const product = row.product_code ? {
		code: row.product_code,
		name: row.product_name ?? row.product_code,
		image: row.product_image ?? "",
		...typeof row.product_price === "number" ? { unitPrice: row.product_price } : {}
	} : null;
	const mappedMessages = messages.map((msg) => {
		const signedUrl = msg.image_path ? signedUrls.get(msg.image_path) : void 0;
		return {
			id: msg.id,
			...msg.client_message_id ? { clientMessageId: msg.client_message_id } : {},
			senderRole: msg.sender_role,
			senderName: msg.sender_name,
			text: msg.body,
			...signedUrl ? { imageUrl: signedUrl } : {},
			createdAt: msg.created_at
		};
	});
	return {
		id: row.id,
		shopId: row.shop_id,
		shopName: row.shop_name,
		customerId: row.customer_user_id,
		customerName: row.customer_name,
		product,
		messages: mappedMessages,
		unreadBySeller: row.unread_by_seller ?? 0,
		createdAt: row.created_at,
		updatedAt: row.updated_at
	};
}
async function loadCustomerChatThread(params) {
	if (!isSupabaseConfigured()) return null;
	const db = getChatDb();
	let query = db.from("chat_threads").select("id, shop_id, shop_name, customer_user_id, customer_name, product_code, product_name, product_image, product_price, unread_by_seller, created_at, updated_at").eq("shop_id", params.shopId).eq("customer_user_id", params.customerUserId);
	if (params.productCode?.trim()) query = query.eq("product_code", params.productCode.trim());
	else query = query.is("product_code", null);
	const { data: threadData, error: threadError } = await query.maybeSingle();
	if (threadError) throw new Error(threadError.message);
	const threadRow = threadData;
	if (!threadRow) return null;
	const { data: msgData, error: msgError } = await db.from("chat_messages").select("id, thread_id, sender_user_id, sender_role, sender_name, body, image_path, client_message_id, created_at").eq("thread_id", threadRow.id).order("created_at", { ascending: true });
	if (msgError) throw new Error(msgError.message);
	const rows = msgData ?? [];
	return mapThreadRowToChatThread(threadRow, rows, await createSignedChatImageMap(rows.map((m) => m.image_path ?? "").filter(Boolean)));
}
async function ensureCustomerThread(params) {
	const db = getChatDb();
	const productCode = params.product?.code?.trim() || null;
	let query = db.from("chat_threads").select("id, shop_id, shop_name, customer_user_id, customer_name, product_code, product_name, product_image, product_price, unread_by_seller, created_at, updated_at").eq("shop_id", params.shopId).eq("customer_user_id", params.customerUserId);
	query = productCode ? query.eq("product_code", productCode) : query.is("product_code", null);
	const { data: existing } = await query.maybeSingle();
	if (existing) return existing;
	const insertPayload = {
		shop_id: params.shopId,
		shop_name: params.shopName,
		customer_user_id: params.customerUserId,
		customer_name: params.customerName.trim().slice(0, 80) || "زبون",
		product_code: productCode,
		product_name: params.product?.name?.trim().slice(0, 160) ?? null,
		product_image: params.product?.image?.trim().slice(0, 500) ?? null,
		product_price: typeof params.product?.unitPrice === "number" ? params.product.unitPrice : null
	};
	const { data: created, error } = await db.from("chat_threads").insert(insertPayload).select("id, shop_id, shop_name, customer_user_id, customer_name, product_code, product_name, product_image, product_price, unread_by_seller, created_at, updated_at").single();
	if (error) {
		const { data: retry } = await query.maybeSingle();
		if (retry) return retry;
		throw new Error(error.message);
	}
	return created;
}
async function sendCustomerSupabaseMessage(params) {
	const cleanText = params.text.trim().slice(0, 2e3);
	if (!cleanText && !params.imageDataUrl) throw new Error("اكتب رسالة أو أرفق صورة");
	const threadRow = await ensureCustomerThread({
		shopId: params.shopId,
		shopName: params.shopName,
		customerUserId: params.customerUserId,
		customerName: params.customerName,
		product: params.product
	});
	const db = getChatDb();
	let imagePath = null;
	if (params.imageDataUrl) imagePath = await uploadChatImageDataUrl(threadRow.id, params.imageDataUrl);
	const { error: insertError } = await db.from("chat_messages").insert({
		thread_id: threadRow.id,
		sender_user_id: params.customerUserId,
		sender_role: "customer",
		sender_name: params.customerName.trim().slice(0, 80) || "زبون",
		body: cleanText,
		image_path: imagePath,
		client_message_id: params.clientMessageId
	});
	if (insertError) throw new Error(insertError.message);
	const loaded = await loadCustomerChatThread({
		shopId: params.shopId,
		customerUserId: params.customerUserId,
		productCode: params.product?.code
	});
	if (!loaded) throw new Error("تعذر تحديث المحادثة");
	return loaded;
}
async function getOwnedShopRecord(userId, shopId) {
	if (!isSupabaseConfigured()) return null;
	const { data, error } = await getChatDb().from("shop_owners").select("shop_id, owner_user_id, shop_name").eq("shop_id", shopId).eq("owner_user_id", userId).maybeSingle();
	if (error) return null;
	return data ?? null;
}
async function listMerchantChatThreads(shopId) {
	if (!isSupabaseConfigured()) return {
		threads: [],
		totalUnread: 0
	};
	const db = getChatDb();
	const { data: threadData, error: threadError } = await db.from("chat_threads").select("id, shop_id, shop_name, customer_user_id, customer_name, product_code, product_name, product_image, product_price, unread_by_seller, created_at, updated_at").eq("shop_id", shopId).order("updated_at", { ascending: false });
	if (threadError) throw new Error(threadError.message);
	const threadRows = threadData ?? [];
	if (threadRows.length === 0) return {
		threads: [],
		totalUnread: 0
	};
	const threadIds = threadRows.map((t) => t.id);
	const { data: msgData, error: msgError } = await db.from("chat_messages").select("id, thread_id, sender_user_id, sender_role, sender_name, body, image_path, client_message_id, created_at").in("thread_id", threadIds).order("created_at", { ascending: true });
	if (msgError) throw new Error(msgError.message);
	const msgRows = msgData ?? [];
	const signedMap = await createSignedChatImageMap(msgRows.map((m) => m.image_path ?? "").filter(Boolean));
	const byThread = /* @__PURE__ */ new Map();
	for (const row of msgRows) {
		const bucket = byThread.get(row.thread_id) ?? [];
		bucket.push(row);
		byThread.set(row.thread_id, bucket);
	}
	const threads = threadRows.map((row) => mapThreadRowToChatThread(row, byThread.get(row.id) ?? [], signedMap));
	return {
		threads,
		totalUnread: threads.reduce((sum, item) => sum + item.unreadBySeller, 0)
	};
}
async function markMerchantThreadRead(threadId) {
	if (!isSupabaseConfigured()) return;
	const { error } = await getChatDb().from("chat_threads").update({ unread_by_seller: 0 }).eq("id", threadId);
	if (error) throw new Error(error.message);
}
async function sendMerchantSupabaseReply(params) {
	const cleanText = params.text.trim().slice(0, 2e3);
	if (!cleanText && !params.imageDataUrl) throw new Error("اكتب رداً أو أرفق صورة");
	const db = getChatDb();
	let imagePath = null;
	if (params.imageDataUrl) imagePath = await uploadChatImageDataUrl(params.threadId, params.imageDataUrl);
	const { data, error } = await db.from("chat_messages").insert({
		thread_id: params.threadId,
		sender_user_id: params.sellerUserId,
		sender_role: "seller",
		sender_name: params.sellerName.trim().slice(0, 80) || "صاحب المحل",
		body: cleanText,
		image_path: imagePath,
		client_message_id: params.clientMessageId
	}).select("id, thread_id, sender_user_id, sender_role, sender_name, body, image_path, client_message_id, created_at").single();
	if (error || !data) throw new Error(error?.message || "تعذر إرسال الرد");
	const row = data;
	const signedMap = row.image_path ? await createSignedChatImageMap([row.image_path]) : /* @__PURE__ */ new Map();
	const signedUrl = row.image_path ? signedMap.get(row.image_path) : void 0;
	return {
		id: row.id,
		...row.client_message_id ? { clientMessageId: row.client_message_id } : {},
		senderRole: row.sender_role,
		senderName: row.sender_name,
		text: row.body,
		...signedUrl ? { imageUrl: signedUrl } : {},
		createdAt: row.created_at
	};
}
function subscribeChatRealtime(params) {
	if (!isSupabaseConfigured() || typeof window === "undefined") return () => {};
	const db = getChatDb();
	let channel = null;
	try {
		channel = db.channel(`chat-${params.channelKey}`);
		if (params.threadId) channel.on("postgres_changes", {
			event: "INSERT",
			schema: "public",
			table: "chat_messages",
			filter: `thread_id=eq.${params.threadId}`
		}, params.onChange);
		else if (params.shopId) channel.on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "chat_threads",
			filter: `shop_id=eq.${params.shopId}`
		}, params.onChange).on("postgres_changes", {
			event: "INSERT",
			schema: "public",
			table: "chat_messages"
		}, params.onChange);
		channel.subscribe();
	} catch {
		channel = null;
	}
	return () => {
		if (channel) db.removeChannel(channel);
	};
}
//#endregion
export { markMerchantThreadRead as a, sendMerchantSupabaseReply as c, subscribeChatRealtime as d, supabase_chat__Cv4ttaS_exports as f, loadCustomerChatThread as i, signInCustomer as l, isSafeChatImageSrc as n, requestPasswordReset as o, validateChatImageFile as p, listMerchantChatThreads as r, sendCustomerSupabaseMessage as s, getOwnedShopRecord as t, signUpCustomer as u };
