import { z } from "zod";

import type { AppLocale } from "./translations";

export const CUSTOMER_QUICK_REPLIES_I18N: Record<AppLocale, readonly string[]> = {
  ar: ["هل يتوفر هذا اللون؟", "كم سعر الجملة؟", "هل يتوفر مقاس آخر؟", "كم مدة التوصيل؟"],
  fr: [
    "Cette couleur est-elle disponible ?",
    "Quel est le prix de gros ?",
    "Y a-t-il d'autres tailles ?",
    "Quel est le délai de livraison ?",
  ],
  en: [
    "Is this color available?",
    "What is the wholesale price?",
    "Are other sizes available?",
    "How long does delivery take?",
  ],
  tr: [
    "Bu renk mevcut mu?",
    "Toptan fiyatı nedir?",
    "Başka bedenler var mı?",
    "Teslimat süresi ne kadar?",
  ],
  zh: ["这个颜色有货吗？", "批发价是多少？", "还有其他尺码吗？", "配送需要几天？"],
};

export const SELLER_QUICK_REPLIES_I18N: Record<AppLocale, readonly string[]> = {
  ar: [
    "نعم، متوفر حالياً ✓",
    "التوصيل متوفر لجميع الولايات (1-3 أيام)",
    "تفضل بتأكيد المقاس واللون وسنجهز لك الطلب فوراً",
  ],
  fr: [
    "Oui, disponible actuellement ✓",
    "Livraison vers toutes les wilayas (1 à 3 jours)",
    "Confirmez la taille et la couleur pour préparer votre commande",
  ],
  en: [
    "Yes, currently in stock ✓",
    "Delivery available across all provinces (1-3 days)",
    "Please confirm your size and color and we will prepare it right away",
  ],
  tr: [
    "Evet, şu anda stokta mevcut ✓",
    "Tüm illere teslimat mevcuttur (1-3 gün)",
    "Beden ve rengi onaylayın, siparişinizi hemen hazırlayalım",
  ],
  zh: [
    "是的，目前现货供应 ✓",
    "支持全国各省配送（1-3 天送达）",
    "请确认您的尺码和颜色，我们将立即为您备货",
  ],
};

export const CUSTOMER_QUICK_REPLIES = CUSTOMER_QUICK_REPLIES_I18N.ar;

export const SELLER_QUICK_REPLIES = SELLER_QUICK_REPLIES_I18N.ar;

export const chatProductContextSchema = z.object({
  code: z.string().trim().min(1).max(40),
  name: z.string().trim().min(1).max(160),
  image: z.string().trim().max(500).default(""),
  unitPrice: z.number().nonnegative().optional(),
});

export type ChatProductContext = z.infer<typeof chatProductContextSchema>;

export const INVOICE_MARKER_PREFIX = "[[HM_INVOICE:";
export const INVOICE_MARKER_SUFFIX = "]]";

export const chatInvoicePayloadSchema = z.object({
  orderRef: z.string().trim().min(1).max(40),
  productName: z.string().trim().min(1).max(160),
  productCode: z.string().trim().max(40).optional(),
  quantity: z.number().int().positive().max(10000),
  unitPrice: z.number().nonnegative(),
  shippingCost: z.number().nonnegative().default(0),
  note: z.string().trim().max(240).optional(),
  status: z.enum(["pending", "confirmed"]).default("pending"),
  createdAt: z.string().optional(),
});

export type ChatInvoicePayload = z.infer<typeof chatInvoicePayloadSchema>;

export function encodeInvoiceMessage(payload: ChatInvoicePayload): string {
  return `${INVOICE_MARKER_PREFIX}${JSON.stringify(payload)}${INVOICE_MARKER_SUFFIX}`;
}

export function parseInvoiceMessage(text: string): ChatInvoicePayload | null {
  const trimmed = text.trim();
  if (!trimmed.startsWith(INVOICE_MARKER_PREFIX) || !trimmed.endsWith(INVOICE_MARKER_SUFFIX)) {
    return null;
  }
  const rawJson = trimmed.slice(INVOICE_MARKER_PREFIX.length, -INVOICE_MARKER_SUFFIX.length);
  try {
    const parsed = JSON.parse(rawJson);
    const validated = chatInvoicePayloadSchema.safeParse(parsed);
    return validated.success ? validated.data : null;
  } catch {
    return null;
  }
}

export type ChatSenderRole = "customer" | "seller";

export const chatImageUrlSchema = z
  .string()
  .trim()
  .max(1_200_000, "حجم الصورة كبير جداً")
  .refine(
    (val) => /^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(val),
    "صيغة الصورة غير مدعومة",
  );

export type ChatMessage = {
  id: string;
  clientMessageId?: string | undefined;
  senderRole: ChatSenderRole;
  senderName: string;
  text: string;
  imageUrl?: string | undefined;
  createdAt: string;
};

export type ChatThread = {
  id: string;
  shopId: string;
  shopName: string;
  customerId: string;
  customerName: string;
  product: ChatProductContext | null;
  messages: ChatMessage[];
  unreadBySeller: number;
  createdAt: string;
  updatedAt: string;
};

export const sendCustomerMessageInputSchema = z
  .object({
    shopId: z.string().trim().min(1).max(80),
    shopName: z.string().trim().min(1).max(120),
    customerId: z.string().trim().min(6).max(80),
    customerName: z.string().trim().min(1).max(80).default("زبون"),
    text: z.string().trim().max(2000).default(""),
    imageUrl: chatImageUrlSchema.optional(),
    clientMessageId: z.string().trim().max(80).optional(),
    product: chatProductContextSchema.nullable().optional(),
  })
  .refine((data) => Boolean(data.text.trim() || data.imageUrl), {
    message: "اكتب رسالة أو أرفق صورة",
  });

export const getCustomerThreadInputSchema = z.object({
  shopId: z.string().trim().min(1).max(80),
  customerId: z.string().trim().min(6).max(80),
  productCode: z.string().trim().max(40).optional(),
});

export const adminTokenInputSchema = z.object({
  token: z.string().trim().min(1),
});

export const adminReplyThreadInputSchema = z
  .object({
    token: z.string().trim().min(1),
    threadId: z.string().trim().min(1).max(220),
    text: z.string().trim().max(2000).default(""),
    imageUrl: chatImageUrlSchema.optional(),
    clientMessageId: z.string().trim().max(80).optional(),
  })
  .refine((data) => Boolean(data.text.trim() || data.imageUrl), {
    message: "اكتب رداً أو أرفق صورة",
  });

export const adminMarkThreadReadInputSchema = z.object({
  token: z.string().trim().min(1),
  threadId: z.string().trim().min(1).max(220),
});

const CUSTOMER_ID_KEY = "hadjer-chat-customer-id";
const CUSTOMER_NAME_KEY = "hadjer-chat-customer-name";
const CHAT_CHANNEL_NAME = "hadjer-mall-live-chat";
const CHAT_STORAGE_PING_KEY = "hadjer-mall-chat-ping";

export function getOrCreateChatCustomerId(): string {
  if (typeof window === "undefined") return "server-guest";
  try {
    const existing = window.localStorage.getItem(CUSTOMER_ID_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? `cust-${crypto.randomUUID()}`
        : `cust-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(CUSTOMER_ID_KEY, generated);
    return generated;
  } catch {
    return `cust-mem-${Date.now()}`;
  }
}

export function getStoredChatCustomerName(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(CUSTOMER_NAME_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveStoredChatCustomerName(name: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CUSTOMER_NAME_KEY, name.trim().slice(0, 80));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Broadcasts a lightweight invalidation signal across open browser tabs
 * so customer & merchant views refresh instantly from the server.
 */
export function notifyChatUpdated(shopId?: string): void {
  if (typeof window === "undefined") return;
  const payload = { shopId: shopId ?? "*", ts: Date.now() };
  try {
    if (typeof BroadcastChannel !== "undefined") {
      const ch = new BroadcastChannel(CHAT_CHANNEL_NAME);
      ch.postMessage(payload);
      ch.close();
    }
  } catch {
    // Ignore BroadcastChannel unavailability
  }
  try {
    window.localStorage.setItem(CHAT_STORAGE_PING_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage unavailability
  }
}

export function subscribeChatUpdated(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  let ch: BroadcastChannel | null = null;
  try {
    if (typeof BroadcastChannel !== "undefined") {
      ch = new BroadcastChannel(CHAT_CHANNEL_NAME);
      ch.onmessage = () => callback();
    }
  } catch {
    ch = null;
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key === CHAT_STORAGE_PING_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    ch?.close();
    window.removeEventListener("storage", onStorage);
  };
}

export function formatChatTime(iso: string, locale: AppLocale = "ar"): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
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
  return date.toLocaleTimeString(tag, { hour: "2-digit", minute: "2-digit" });
}

/**
 * Resizes and compresses a user-selected chat image to a crisp, lightweight JPEG data URL.
 */
export async function compressChatImageFile(
  file: File,
  maxDimension = 960,
  locale: AppLocale = "ar",
): Promise<string> {
  if (!file.type.startsWith("image/")) {
    throw new Error(
      locale === "fr"
        ? "Veuillez choisir un fichier image valide"
        : locale === "en"
          ? "Please select a valid image file"
          : locale === "tr"
            ? "Lütfen geçerli bir görsel dosyası seçin"
            : locale === "zh"
              ? "请选择有效的图片文件"
              : "يرجى اختيار ملف صورة صالح",
    );
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () =>
        reject(
          new Error(
            locale === "fr"
              ? "Impossible de lire l'image sélectionnée"
              : locale === "en"
                ? "Could not read the selected image"
                : locale === "tr"
                  ? "Seçilen görsel okunamadı"
                  : locale === "zh"
                    ? "无法读取所选图片"
                    : "تعذر قراءة الصورة المختارة",
          ),
        );
      el.src = objectUrl;
    });
    const ratio = Math.min(
      1,
      maxDimension / Math.max(img.naturalWidth || 1, img.naturalHeight || 1),
    );
    const width = Math.max(1, Math.round((img.naturalWidth || maxDimension) * ratio));
    const height = Math.max(1, Math.round((img.naturalHeight || maxDimension) * ratio));
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      throw new Error(
        locale === "fr"
          ? "Impossible de traiter l'image"
          : locale === "en"
            ? "Could not process the image"
            : locale === "tr"
              ? "Görsel işlenemedi"
              : locale === "zh"
                ? "无法处理图片"
                : "تعذر معالجة الصورة",
      );
    }
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);
    return canvas.toDataURL("image/jpeg", 0.78);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
