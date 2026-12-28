import type { RealtimeChannel, SupabaseClient, User } from "@supabase/supabase-js";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import type { ChatMessage, ChatProductContext, ChatSenderRole, ChatThread } from "./chat";
import { isSupabaseConfigured } from "./supabase-env";
import type { AppLocale } from "./translations";

export { isSupabaseConfigured };

export const CHAT_IMAGES_BUCKET = "chat-images";
const SIGNED_URL_TTL_SECONDS = 3600;
const MAX_CHAT_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB before client compression

const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);

// Local row shapes for the Supabase messaging tables.
// The generated src/integrations/supabase/types.ts stays untouched.
interface CustomerProfileRow {
  id: string;
  full_name: string;
  created_at: string;
}

interface ShopOwnerRow {
  shop_id: string;
  owner_user_id: string;
  shop_name: string | null;
}

interface ChatThreadRow {
  id: string;
  shop_id: string;
  shop_name: string;
  customer_user_id: string;
  customer_name: string;
  product_code: string | null;
  product_name: string | null;
  product_image: string | null;
  product_price: number | null;
  unread_by_seller: number;
  created_at: string;
  updated_at: string;
}

interface ChatMessageRow {
  id: string;
  thread_id: string;
  sender_user_id: string;
  sender_role: ChatSenderRole;
  sender_name: string;
  body: string;
  image_path: string | null;
  client_message_id: string | null;
  created_at: string;
}

function authErrText(locale: AppLocale, messages: Record<AppLocale, string>): string {
  return messages[locale];
}

export function getCustomerSignUpSchema(locale: AppLocale = "ar") {
  return z.object({
    name: z
      .string()
      .trim()
      .min(
        2,
        authErrText(locale, {
          ar: "يرجى إدخال الاسم الكامل",
          fr: "Veuillez saisir votre nom complet",
          en: "Please enter your full name",
          tr: "Lütfen adınızı ve soyadınızı girin",
          zh: "请输入您的姓名",
        }),
      )
      .max(
        80,
        authErrText(locale, {
          ar: "الاسم طويل جداً",
          fr: "Le nom est trop long",
          en: "Name is too long",
          tr: "Ad çok uzun",
          zh: "姓名过长",
        }),
      ),
    email: z
      .string()
      .trim()
      .email(
        authErrText(locale, {
          ar: "يرجى إدخال بريد إلكتروني صحيح",
          fr: "Veuillez saisir une adresse e-mail valide",
          en: "Please enter a valid email address",
          tr: "Lütfen geçerli bir e-posta adresi girin",
          zh: "请输入有效的电子邮箱",
        }),
      )
      .max(160),
    password: z
      .string()
      .min(
        6,
        authErrText(locale, {
          ar: "كلمة السر يجب أن تكون 6 أحرف على الأقل",
          fr: "Le mot de passe doit contenir au moins 6 caractères",
          en: "Password must be at least 6 characters",
          tr: "Şifre en az 6 karakter olmalıdır",
          zh: "密码至少需要 6 个字符",
        }),
      )
      .max(
        128,
        authErrText(locale, {
          ar: "كلمة السر طويلة جداً",
          fr: "Le mot de passe est trop long",
          en: "Password is too long",
          tr: "Şifre çok uzun",
          zh: "密码过长",
        }),
      ),
  });
}

export function getCustomerSignInSchema(locale: AppLocale = "ar") {
  return z.object({
    email: z
      .string()
      .trim()
      .email(
        authErrText(locale, {
          ar: "يرجى إدخال بريد إلكتروني صحيح",
          fr: "Veuillez saisir une adresse e-mail valide",
          en: "Please enter a valid email address",
          tr: "Lütfen geçerli bir e-posta adresi girin",
          zh: "请输入有效的电子邮箱",
        }),
      )
      .max(160),
    password: z
      .string()
      .min(
        1,
        authErrText(locale, {
          ar: "يرجى إدخال كلمة السر",
          fr: "Veuillez saisir votre mot de passe",
          en: "Please enter your password",
          tr: "Lütfen şifrenizi girin",
          zh: "请输入密码",
        }),
      )
      .max(128),
  });
}

export function getResetPasswordEmailSchema(locale: AppLocale = "ar") {
  return z.object({
    email: z
      .string()
      .trim()
      .email(
        authErrText(locale, {
          ar: "يرجى إدخال بريد إلكتروني صحيح",
          fr: "Veuillez saisir une adresse e-mail valide",
          en: "Please enter a valid email address",
          tr: "Lütfen geçerli bir e-posta adresi girin",
          zh: "请输入有效的电子邮箱",
        }),
      )
      .max(160),
  });
}

export function getNewPasswordSchema(locale: AppLocale = "ar") {
  return z.object({
    password: z
      .string()
      .min(
        6,
        authErrText(locale, {
          ar: "كلمة السر الجديدة يجب أن تكون 6 أحرف على الأقل",
          fr: "Le nouveau mot de passe doit contenir au moins 6 caractères",
          en: "New password must be at least 6 characters",
          tr: "Yeni şifre en az 6 karakter olmalıdır",
          zh: "新密码至少需要 6 个字符",
        }),
      )
      .max(
        128,
        authErrText(locale, {
          ar: "كلمة السر طويلة جداً",
          fr: "Le mot de passe est trop long",
          en: "Password is too long",
          tr: "Şifre çok uzun",
          zh: "密码过长",
        }),
      ),
  });
}

export const customerSignUpSchema = getCustomerSignUpSchema("ar");
export const customerSignInSchema = getCustomerSignInSchema("ar");
export const resetPasswordEmailSchema = getResetPasswordEmailSchema("ar");
export const newPasswordSchema = getNewPasswordSchema("ar");

export function validateChatImageFile(file: File, locale: AppLocale = "ar"): string | null {
  if (!ALLOWED_IMAGE_MIMES.has(file.type.toLowerCase())) {
    return authErrText(locale, {
      ar: "يرجى اختيار صورة بصيغة JPG أو PNG أو WebP",
      fr: "Veuillez choisir une image JPG, PNG ou WebP",
      en: "Please select a JPG, PNG, or WebP image",
      tr: "Lütfen JPG, PNG veya WebP formatında bir görsel seçin",
      zh: "请选择 JPG、PNG 或 WebP 格式的图片",
    });
  }
  if (file.size > MAX_CHAT_IMAGE_BYTES) {
    return authErrText(locale, {
      ar: "حجم الصورة كبير جداً (الحد الأقصى 5 ميغابايت)",
      fr: "L'image est trop volumineuse (max 5 Mo)",
      en: "Image is too large (max 5 MB)",
      tr: "Görsel çok büyük (en fazla 5 MB)",
      zh: "图片过大（最大 5 MB）",
    });
  }
  return null;
}

export function isSafeChatImageSrc(url: string | undefined | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) return true;
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) return true;
  return false;
}

function getChatDb(): SupabaseClient {
  return supabase as unknown as SupabaseClient;
}

function generateUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

function dataUrlToJpegBlob(dataUrl: string): Blob {
  const match = /^data:(image\/(?:jpeg|jpg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl);
  if (!match || !match[1] || !match[2]) {
    throw new Error("صيغة الصورة غير صالحة");
  }
  const mime = match[1] === "image/jpg" ? "image/jpeg" : match[1];
  const binary = atob(match[2]);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export function translateSupabaseAuthError(err: unknown, locale: AppLocale = "ar"): string {
  const raw =
    err instanceof Error
      ? err.message
      : typeof err === "object" && err !== null && "message" in err
        ? String((err as { message: unknown }).message)
        : "";
  const lower = raw.toLowerCase();

  if (lower.includes("invalid login credentials")) {
    return authErrText(locale, {
      ar: "البريد الإلكتروني أو كلمة السر غير صحيحة.",
      fr: "E-mail ou mot de passe incorrect.",
      en: "Incorrect email or password.",
      tr: "E-posta veya şifre hatalı.",
      zh: "邮箱或密码不正确。",
    });
  }
  if (lower.includes("already registered") || lower.includes("already been registered")) {
    return authErrText(locale, {
      ar: "هذا البريد مسجل مسبقاً. يرجى تسجيل الدخول.",
      fr: "Cet e-mail est déjà enregistré. Connectez-vous.",
      en: "This email is already registered. Please sign in.",
      tr: "Bu e-posta zaten kayıtlı. Lütfen giriş yapın.",
      zh: "该邮箱已注册，请直接登录。",
    });
  }
  if (lower.includes("email not confirmed")) {
    return authErrText(locale, {
      ar: "يرجى تعطيل خيار Confirm email من إعدادات Authentication في Supabase.",
      fr: "Désactivez « Confirm email » dans les paramètres Auth de Supabase.",
      en: "Please disable 'Confirm email' in Supabase Auth settings.",
      tr: "Lütfen Supabase Auth ayarlarından 'Confirm email' seçeneğini devre dışı bırakın.",
      zh: "请在 Supabase 认证设置中关闭“Confirm email”选项。",
    });
  }
  if (lower.includes("password should be at least") || lower.includes("weak_password")) {
    return authErrText(locale, {
      ar: "كلمة السر يجب أن تكون 6 أحرف على الأقل.",
      fr: "Le mot de passe doit contenir au moins 6 caractères.",
      en: "Password must be at least 6 characters long.",
      tr: "Şifre en az 6 karakter uzunluğunda olmalıdır.",
      zh: "密码长度至少需要 6 个字符。",
    });
  }
  if (lower.includes("rate limit") || lower.includes("too many requests")) {
    return authErrText(locale, {
      ar: "عدد كبير من المحاولات، يرجى الانتظار قليلاً ثم المحاولة.",
      fr: "Trop de tentatives. Réessayez dans un instant.",
      en: "Too many attempts. Please try again shortly.",
      tr: "Çok fazla deneme yapıldı. Lütfen kısa süre sonra tekrar deneyin.",
      zh: "尝试次数过多，请稍后再试。",
    });
  }
  if (raw.trim()) return raw;
  return authErrText(locale, {
    ar: "حدث خطأ غير متوقع، حاول مرة أخرى.",
    fr: "Une erreur s'est produite. Réessayez.",
    en: "Something went wrong. Please try again.",
    tr: "Beklenmeyen bir hata oluştu, lütfen tekrar deneyin.",
    zh: "发生意外错误，请重试。",
  });
}

export async function getCustomerDisplayName(
  user: User | null | undefined,
  fallback = "زبون",
): Promise<string> {
  if (!user) return fallback;
  const metaName =
    typeof user.user_metadata?.["full_name"] === "string"
      ? user.user_metadata["full_name"].trim()
      : "";
  if (!isSupabaseConfigured()) return metaName || fallback;

  try {
    const { data } = await getChatDb()
      .from("customer_profiles")
      .select("id, full_name, created_at")
      .eq("id", user.id)
      .maybeSingle();
    const row = data as CustomerProfileRow | null;
    if (row?.full_name?.trim()) return row.full_name.trim();
  } catch {
    // Ignore transient profile lookup errors and fall back to user metadata
  }
  return metaName || fallback;
}

export async function signUpCustomer(input: {
  name: string;
  email: string;
  password: string;
  locale?: AppLocale;
}): Promise<{ user: User; fullName: string }> {
  const loc = input.locale ?? "ar";
  if (!isSupabaseConfigured()) {
    throw new Error(
      authErrText(loc, {
        ar: "لم يتم ربط Supabase بعد. أضف رابط ومفتاح Supabase في الإعدادات.",
        fr: "Supabase n'est pas encore configuré.",
        en: "Supabase is not configured yet.",
        tr: "Supabase henüz yapılandırılmadı.",
        zh: "Supabase 尚未配置。",
      }),
    );
  }
  const parsed = getCustomerSignUpSchema(loc).safeParse(input);
  if (!parsed.success) {
    throw new Error(
      parsed.error.issues[0]?.message ??
        authErrText(loc, {
          ar: "تحقق من البيانات المدخلة",
          fr: "Vérifiez les informations saisies",
          en: "Please check your entered details",
          tr: "Girilen bilgileri kontrol edin",
          zh: "请检查输入的信息",
        }),
    );
  }
  const { name, email, password } = parsed.data;
  const db = getChatDb();
  const { data, error } = await db.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: name },
    },
  });
  if (error) {
    throw new Error(translateSupabaseAuthError(error, loc));
  }
  if (!data.user) {
    throw new Error(translateSupabaseAuthError(null, loc));
  }
  if (!data.session) {
    throw new Error(
      authErrText(loc, {
        ar: "تم إنشاء الحساب لكن Supabase يطلب تأكيد البريد. عطّل خيار Confirm email في إعدادات Authentication لفتح المحادثة مباشرة.",
        fr: "Désactivez « Confirm email » dans Supabase Auth pour ouvrir le chat sans confirmation.",
        en: "Disable 'Confirm email' in Supabase Auth to open chat immediately without confirmation.",
        tr: "Onaysız sohbet açmak için Supabase Auth ayarlarında 'Confirm email' seçeneğini kapatın.",
        zh: "请在 Supabase 认证设置中关闭“Confirm email”，以便直接开启对话。",
      }),
    );
  }

  // Ensure the customer_profiles row exists (stores name only — NO email!)
  await db.from("customer_profiles").upsert({ id: data.user.id, full_name: name });
  return { user: data.user, fullName: name };
}

export async function signInCustomer(input: {
  email: string;
  password: string;
  locale?: AppLocale;
}): Promise<User> {
  const loc = input.locale ?? "ar";
  if (!isSupabaseConfigured()) {
    throw new Error(
      authErrText(loc, {
        ar: "لم يتم ربط Supabase بعد. أضف رابط ومفتاح Supabase في الإعدادات.",
        fr: "Supabase n'est pas encore configuré.",
        en: "Supabase is not configured yet.",
        tr: "Supabase henüz yapılandırılmadı.",
        zh: "Supabase 尚未配置。",
      }),
    );
  }
  const parsed = getCustomerSignInSchema(loc).safeParse(input);
  if (!parsed.success) {
    throw new Error(
      parsed.error.issues[0]?.message ??
        authErrText(loc, {
          ar: "تحقق من البيانات المدخلة",
          fr: "Vérifiez les informations saisies",
          en: "Please check your entered details",
          tr: "Girilen bilgileri kontrol edin",
          zh: "请检查输入的信息",
        }),
    );
  }
  const { data, error } = await getChatDb().auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });
  if (error || !data.user) {
    throw new Error(translateSupabaseAuthError(error, loc));
  }
  return data.user;
}

export async function signOutSupabase(locale: AppLocale = "ar"): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const { error } = await getChatDb().auth.signOut();
  if (error) {
    throw new Error(translateSupabaseAuthError(error, locale));
  }
}

export async function requestPasswordReset(email: string, locale: AppLocale = "ar"): Promise<void> {
  if (!isSupabaseConfigured()) {
    throw new Error(
      authErrText(locale, {
        ar: "لم يتم ربط Supabase بعد.",
        fr: "Supabase n'est pas encore configuré.",
        en: "Supabase is not configured yet.",
        tr: "Supabase henüz yapılandırılmadı.",
        zh: "Supabase 尚未配置。",
      }),
    );
  }
  const parsed = getResetPasswordEmailSchema(locale).safeParse({ email });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? translateSupabaseAuthError(null, locale));
  }
  const redirectTo = typeof window !== "undefined" ? `${window.location.origin}/` : undefined;
  const { error } = await getChatDb().auth.resetPasswordForEmail(
    parsed.data.email,
    redirectTo ? { redirectTo } : undefined,
  );
  if (error) {
    throw new Error(translateSupabaseAuthError(error, locale));
  }
}

export async function updateSupabasePassword(
  newPassword: string,
  locale: AppLocale = "ar",
): Promise<void> {
  if (!isSupabaseConfigured()) {
    throw new Error(
      authErrText(locale, {
        ar: "لم يتم ربط Supabase بعد.",
        fr: "Supabase n'est pas encore configuré.",
        en: "Supabase is not configured yet.",
        tr: "Supabase henüz yapılandırılmadı.",
        zh: "Supabase 尚未配置。",
      }),
    );
  }
  const parsed = getNewPasswordSchema(locale).safeParse({ password: newPassword });
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? translateSupabaseAuthError(null, locale));
  }
  const { error } = await getChatDb().auth.updateUser({ password: parsed.data.password });
  if (error) {
    throw new Error(translateSupabaseAuthError(error, locale));
  }
}

async function createSignedChatImageMap(paths: string[]): Promise<Map<string, string>> {
  const uniquePaths = Array.from(new Set(paths.filter((p) => Boolean(p && p.trim()))));
  const result = new Map<string, string>();
  if (uniquePaths.length === 0) return result;

  try {
    const { data, error } = await getChatDb()
      .storage.from(CHAT_IMAGES_BUCKET)
      .createSignedUrls(uniquePaths, SIGNED_URL_TTL_SECONDS);
    if (error || !data) return result;
    for (const item of data) {
      if (item.path && item.signedUrl && isSafeChatImageSrc(item.signedUrl)) {
        result.set(item.path, item.signedUrl);
      }
    }
  } catch {
    // Graceful fallback: message still shows text even if signing temporarily fails
  }
  return result;
}

async function uploadChatImageDataUrl(threadId: string, dataUrl: string): Promise<string> {
  const blob = dataUrlToJpegBlob(dataUrl);
  if (blob.size > MAX_CHAT_IMAGE_BYTES) {
    throw new Error("حجم الصورة كبير جداً بعد الضغط");
  }
  const ext = blob.type === "image/png" ? "png" : blob.type === "image/webp" ? "webp" : "jpg";
  const path = `${threadId}/${generateUuid()}.${ext}`;
  const { error } = await getChatDb().storage.from(CHAT_IMAGES_BUCKET).upload(path, blob, {
    contentType: blob.type,
    upsert: false,
    cacheControl: "3600",
  });
  if (error) {
    throw new Error(error.message || "تعذر رفع الصورة إلى Supabase Storage");
  }
  return path;
}

function mapThreadRowToChatThread(
  row: ChatThreadRow,
  messages: ChatMessageRow[],
  signedUrls: Map<string, string>,
): ChatThread {
  const product: ChatProductContext | null = row.product_code
    ? {
        code: row.product_code,
        name: row.product_name ?? row.product_code,
        image: row.product_image ?? "",
        ...(typeof row.product_price === "number" ? { unitPrice: row.product_price } : {}),
      }
    : null;

  const mappedMessages: ChatMessage[] = messages.map((msg) => {
    const signedUrl = msg.image_path ? signedUrls.get(msg.image_path) : undefined;
    return {
      id: msg.id,
      ...(msg.client_message_id ? { clientMessageId: msg.client_message_id } : {}),
      senderRole: msg.sender_role,
      senderName: msg.sender_name,
      text: msg.body,
      ...(signedUrl ? { imageUrl: signedUrl } : {}),
      createdAt: msg.created_at,
    };
  });

  return {
    id: row.id,
    shopId: row.shop_id,
    shopName: row.shop_name,
    customerId: row.customer_user_id,
    // Strictly customer name only — email is never stored in chat_threads or returned.
    customerName: row.customer_name,
    product,
    messages: mappedMessages,
    unreadBySeller: row.unread_by_seller ?? 0,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function loadCustomerChatThread(params: {
  shopId: string;
  customerUserId: string;
  productCode?: string | undefined;
}): Promise<ChatThread | null> {
  if (!isSupabaseConfigured()) return null;
  const db = getChatDb();
  let query = db
    .from("chat_threads")
    .select(
      "id, shop_id, shop_name, customer_user_id, customer_name, product_code, product_name, product_image, product_price, unread_by_seller, created_at, updated_at",
    )
    .eq("shop_id", params.shopId)
    .eq("customer_user_id", params.customerUserId);

  if (params.productCode?.trim()) {
    query = query.eq("product_code", params.productCode.trim());
  } else {
    query = query.is("product_code", null);
  }

  const { data: threadData, error: threadError } = await query.maybeSingle();
  if (threadError) {
    throw new Error(threadError.message);
  }
  const threadRow = threadData as ChatThreadRow | null;
  if (!threadRow) return null;

  const { data: msgData, error: msgError } = await db
    .from("chat_messages")
    .select(
      "id, thread_id, sender_user_id, sender_role, sender_name, body, image_path, client_message_id, created_at",
    )
    .eq("thread_id", threadRow.id)
    .order("created_at", { ascending: true });

  if (msgError) {
    throw new Error(msgError.message);
  }
  const rows = (msgData ?? []) as ChatMessageRow[];
  const signedMap = await createSignedChatImageMap(
    rows.map((m) => m.image_path ?? "").filter(Boolean),
  );
  return mapThreadRowToChatThread(threadRow, rows, signedMap);
}

export async function ensureCustomerThread(params: {
  shopId: string;
  shopName: string;
  customerUserId: string;
  customerName: string;
  product: ChatProductContext | null;
}): Promise<ChatThreadRow> {
  const db = getChatDb();
  const productCode = params.product?.code?.trim() || null;

  let query = db
    .from("chat_threads")
    .select(
      "id, shop_id, shop_name, customer_user_id, customer_name, product_code, product_name, product_image, product_price, unread_by_seller, created_at, updated_at",
    )
    .eq("shop_id", params.shopId)
    .eq("customer_user_id", params.customerUserId);
  query = productCode ? query.eq("product_code", productCode) : query.is("product_code", null);

  const { data: existing } = await query.maybeSingle();
  if (existing) return existing as ChatThreadRow;

  const insertPayload = {
    shop_id: params.shopId,
    shop_name: params.shopName,
    customer_user_id: params.customerUserId,
    customer_name: params.customerName.trim().slice(0, 80) || "زبون",
    product_code: productCode,
    product_name: params.product?.name?.trim().slice(0, 160) ?? null,
    product_image: params.product?.image?.trim().slice(0, 500) ?? null,
    product_price: typeof params.product?.unitPrice === "number" ? params.product.unitPrice : null,
  };

  const { data: created, error } = await db
    .from("chat_threads")
    .insert(insertPayload)
    .select(
      "id, shop_id, shop_name, customer_user_id, customer_name, product_code, product_name, product_image, product_price, unread_by_seller, created_at, updated_at",
    )
    .single();

  if (error) {
    // Handle concurrent creation race on the unique index
    const { data: retry } = await query.maybeSingle();
    if (retry) return retry as ChatThreadRow;
    throw new Error(error.message);
  }
  return created as ChatThreadRow;
}

export async function sendCustomerSupabaseMessage(params: {
  shopId: string;
  shopName: string;
  customerUserId: string;
  customerName: string;
  product: ChatProductContext | null;
  text: string;
  imageDataUrl?: string | undefined;
  clientMessageId: string;
}): Promise<ChatThread> {
  const cleanText = params.text.trim().slice(0, 2000);
  if (!cleanText && !params.imageDataUrl) {
    throw new Error("اكتب رسالة أو أرفق صورة");
  }

  const threadRow = await ensureCustomerThread({
    shopId: params.shopId,
    shopName: params.shopName,
    customerUserId: params.customerUserId,
    customerName: params.customerName,
    product: params.product,
  });

  const db = getChatDb();
  let imagePath: string | null = null;
  if (params.imageDataUrl) {
    imagePath = await uploadChatImageDataUrl(threadRow.id, params.imageDataUrl);
  }

  const { error: insertError } = await db.from("chat_messages").insert({
    thread_id: threadRow.id,
    sender_user_id: params.customerUserId,
    sender_role: "customer",
    sender_name: params.customerName.trim().slice(0, 80) || "زبون",
    body: cleanText,
    image_path: imagePath,
    client_message_id: params.clientMessageId,
  });
  if (insertError) {
    throw new Error(insertError.message);
  }

  const loaded = await loadCustomerChatThread({
    shopId: params.shopId,
    customerUserId: params.customerUserId,
    productCode: params.product?.code,
  });
  if (!loaded) {
    throw new Error("تعذر تحديث المحادثة");
  }
  return loaded;
}

export async function getOwnedShopRecord(
  userId: string,
  shopId: string,
): Promise<ShopOwnerRow | null> {
  if (!isSupabaseConfigured()) return null;
  const { data, error } = await getChatDb()
    .from("shop_owners")
    .select("shop_id, owner_user_id, shop_name")
    .eq("shop_id", shopId)
    .eq("owner_user_id", userId)
    .maybeSingle();
  if (error) return null;
  return (data as ShopOwnerRow | null) ?? null;
}

export async function listMerchantChatThreads(
  shopId: string,
): Promise<{ threads: ChatThread[]; totalUnread: number }> {
  if (!isSupabaseConfigured()) return { threads: [], totalUnread: 0 };
  const db = getChatDb();

  const { data: threadData, error: threadError } = await db
    .from("chat_threads")
    .select(
      "id, shop_id, shop_name, customer_user_id, customer_name, product_code, product_name, product_image, product_price, unread_by_seller, created_at, updated_at",
    )
    .eq("shop_id", shopId)
    .order("updated_at", { ascending: false });

  if (threadError) {
    throw new Error(threadError.message);
  }
  const threadRows = (threadData ?? []) as ChatThreadRow[];
  if (threadRows.length === 0) return { threads: [], totalUnread: 0 };

  const threadIds = threadRows.map((t) => t.id);
  const { data: msgData, error: msgError } = await db
    .from("chat_messages")
    .select(
      "id, thread_id, sender_user_id, sender_role, sender_name, body, image_path, client_message_id, created_at",
    )
    .in("thread_id", threadIds)
    .order("created_at", { ascending: true });

  if (msgError) {
    throw new Error(msgError.message);
  }
  const msgRows = (msgData ?? []) as ChatMessageRow[];
  const signedMap = await createSignedChatImageMap(
    msgRows.map((m) => m.image_path ?? "").filter(Boolean),
  );

  const byThread = new Map<string, ChatMessageRow[]>();
  for (const row of msgRows) {
    const bucket = byThread.get(row.thread_id) ?? [];
    bucket.push(row);
    byThread.set(row.thread_id, bucket);
  }

  const threads = threadRows.map((row) =>
    mapThreadRowToChatThread(row, byThread.get(row.id) ?? [], signedMap),
  );
  const totalUnread = threads.reduce((sum, item) => sum + item.unreadBySeller, 0);
  return { threads, totalUnread };
}

export async function markMerchantThreadRead(threadId: string): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const { error } = await getChatDb()
    .from("chat_threads")
    .update({ unread_by_seller: 0 })
    .eq("id", threadId);
  if (error) {
    throw new Error(error.message);
  }
}

export async function sendMerchantSupabaseReply(params: {
  threadId: string;
  sellerUserId: string;
  sellerName: string;
  text: string;
  imageDataUrl?: string | undefined;
  clientMessageId: string;
}): Promise<ChatMessage> {
  const cleanText = params.text.trim().slice(0, 2000);
  if (!cleanText && !params.imageDataUrl) {
    throw new Error("اكتب رداً أو أرفق صورة");
  }
  const db = getChatDb();
  let imagePath: string | null = null;
  if (params.imageDataUrl) {
    imagePath = await uploadChatImageDataUrl(params.threadId, params.imageDataUrl);
  }

  const { data, error } = await db
    .from("chat_messages")
    .insert({
      thread_id: params.threadId,
      sender_user_id: params.sellerUserId,
      sender_role: "seller",
      sender_name: params.sellerName.trim().slice(0, 80) || "صاحب المحل",
      body: cleanText,
      image_path: imagePath,
      client_message_id: params.clientMessageId,
    })
    .select(
      "id, thread_id, sender_user_id, sender_role, sender_name, body, image_path, client_message_id, created_at",
    )
    .single();

  if (error || !data) {
    throw new Error(error?.message || "تعذر إرسال الرد");
  }
  const row = data as ChatMessageRow;
  const signedMap = row.image_path ? await createSignedChatImageMap([row.image_path]) : new Map();
  const signedUrl = row.image_path ? signedMap.get(row.image_path) : undefined;
  return {
    id: row.id,
    ...(row.client_message_id ? { clientMessageId: row.client_message_id } : {}),
    senderRole: row.sender_role,
    senderName: row.sender_name,
    text: row.body,
    ...(signedUrl ? { imageUrl: signedUrl } : {}),
    createdAt: row.created_at,
  };
}

export function subscribeChatRealtime(params: {
  channelKey: string;
  threadId?: string | undefined;
  shopId?: string | undefined;
  onChange: () => void;
}): () => void {
  if (!isSupabaseConfigured() || typeof window === "undefined") return () => {};

  const db = getChatDb();
  let channel: RealtimeChannel | null = null;
  try {
    channel = db.channel(`chat-${params.channelKey}`);
    if (params.threadId) {
      channel.on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "chat_messages",
          filter: `thread_id=eq.${params.threadId}`,
        },
        params.onChange,
      );
    } else if (params.shopId) {
      channel
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "chat_threads",
            filter: `shop_id=eq.${params.shopId}`,
          },
          params.onChange,
        )
        .on(
          "postgres_changes",
          {
            event: "INSERT",
            schema: "public",
            table: "chat_messages",
          },
          params.onChange,
        );
    }
    channel.subscribe();
  } catch {
    channel = null;
  }

  return () => {
    if (channel) {
      void db.removeChannel(channel);
    }
  };
}
