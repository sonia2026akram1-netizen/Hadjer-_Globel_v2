import { GoogleGenAI } from "@google/genai";

export const DEFAULT_GEMINI_MODEL = "gemini-helium";

const ALLOWED_IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/jpg", "image/png", "image/webp"]);

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

export function getGeminiApiKey(): string {
  return (process.env.GEMINI_API_KEY ?? "").trim();
}

export function isGeminiConfigured(): boolean {
  return getGeminiApiKey().length > 0;
}

export function getGeminiClient(): GoogleGenAI {
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    throw new Error(
      "مفتاح Gemini غير مُعدّ بعد. يرجى إضافته في إعدادات الأسرار (Settings > Secrets) باسم GEMINI_API_KEY.",
    );
  }
  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { "User-Agent": "aistudio-build" } },
    });
    cachedApiKey = apiKey;
  }
  return cachedClient;
}

export function parseDataUrlImage(dataUrl: string): { mimeType: string; base64Data: string } {
  const trimmed = dataUrl.trim();
  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([A-Za-z0-9+/=]+)$/.exec(trimmed);
  if (!match) {
    throw new Error("صيغة الصورة غير صالحة. يرجى اختيار صورة بصيغة JPG أو PNG أو WEBP.");
  }
  const rawMime = match[1]!.toLowerCase();
  const mimeType = rawMime === "image/jpg" ? "image/jpeg" : rawMime;
  if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
    throw new Error("نوع الصورة غير مدعوم. الأنواع المسموحة: JPG، PNG، WEBP.");
  }
  const base64Data = match[2]!;
  const approxBytes = Math.floor((base64Data.length * 3) / 4);
  if (approxBytes > MAX_IMAGE_BYTES) {
    throw new Error("حجم الصورة كبير جداً. يرجى اختيار صورة أقل من 5 ميغابايت.");
  }
  return { mimeType, base64Data };
}

const ALLOWED_AUDIO_MIME_TYPES = new Set([
  "audio/webm",
  "audio/mp4",
  "audio/m4a",
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/ogg",
  "audio/aac",
]);

const MAX_AUDIO_BYTES = 4 * 1024 * 1024; // 4 MB

export function parseDataUrlAudio(dataUrl: string): { mimeType: string; base64Data: string } {
  const trimmed = dataUrl.trim();
  const match =
    /^data:(audio\/[a-zA-Z0-9.+-]+)(?:;[a-zA-Z0-9=._-]+)*;base64,([A-Za-z0-9+/=]+)$/.exec(trimmed);
  if (!match) {
    throw new Error("صيغة التسجيل الصوتي غير صالحة. يرجى إعادة المحاولة.");
  }
  const rawMime = match[1]!.toLowerCase();
  const mimeType =
    rawMime === "audio/x-m4a" ? "audio/mp4" : rawMime === "audio/x-wav" ? "audio/wav" : rawMime;
  if (!ALLOWED_AUDIO_MIME_TYPES.has(mimeType)) {
    throw new Error("نوع الملف الصوتي غير مدعوم.");
  }
  const base64Data = match[2]!;
  const approxBytes = Math.floor((base64Data.length * 3) / 4);
  if (approxBytes < 128) {
    throw new Error("التسجيل الصوتي قصير جداً، يرجى التحدث لمدة ثانية على الأقل.");
  }
  if (approxBytes > MAX_AUDIO_BYTES) {
    throw new Error("حجم التسجيل الصوتي كبير جداً. يرجى تسجيل مقطع أقصر.");
  }
  return { mimeType, base64Data };
}

export function extractGeminiErrorMessage(err: unknown): string {
  const message = err instanceof Error ? err.message : String(err);
  if (/API_KEY_INVALID|PERMISSION_DENIED|\b403\b/i.test(message)) {
    return "تعذر التحقق من مفتاح Gemini. يرجى التأكد من المفتاح في إعدادات الأسرار (Settings > Secrets).";
  }
  if (/RESOURCE_EXHAUSTED|\b429\b/i.test(message)) {
    return "تم تجاوز الحد المسموح مؤقتاً لطلبات Gemini. يرجى المحاولة بعد قليل.";
  }
  if (/NOT_FOUND|\b404\b/i.test(message)) {
    return "نموذج Gemini المطلوب غير متاح حالياً. يرجى المحاولة لاحقاً.";
  }
  return message || "تعذر الاتصال بخدمة Gemini حالياً.";
}

export async function withGeminiRetry<T>(operation: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await operation();
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient = /\b(500|502|503|504)\b|fetch failed|ETIMEDOUT|ECONNRESET/i.test(msg);
      if (!isTransient || attempt === maxAttempts) {
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 450 * attempt));
    }
  }
  throw new Error(extractGeminiErrorMessage(lastError));
}
