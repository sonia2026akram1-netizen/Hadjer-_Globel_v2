import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { productSchema, type Product } from "./catalog";
import type { z } from "zod";
import type { productInputSchema } from "./catalog";
import { hasSupabaseAdminEnv, mockImages, mockProducts, sortProducts } from "./mock-store.server";
import { getProductShop, normalizeProductImages } from "./mall";
import { attachProductDescriptions, saveProductDescriptions } from "./product-descriptions.server";

// Tracks ownership of newly created products in demo/in-memory mode.
const productShopOverrides = new Map<string, string>();

// First-run fallback admin password hash (scrypt salt:hash) used ONLY when neither
// ADMIN_PANEL nor ADMIN_PANEL_PASSWORD is configured in environment variables.
// A configured environment variable ALWAYS overrides this fallback hash.
let claimedAdminPasswordHash: string | null = null;

function hashPasscode(value: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(value, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

function verifyPasscodeHash(value: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, hex] = parts;
  if (!salt || !hex) return false;
  const derived = scryptSync(value, salt, 64);
  const expected = Buffer.from(hex, "hex");
  if (derived.length !== expected.length) return false;
  return timingSafeEqual(derived, expected);
}

export function getConfiguredAdminPasscode(): string {
  return (process.env["ADMIN_PANEL"] || process.env["ADMIN_PANEL_PASSWORD"] || "").trim();
}

export function isPreviewAdminBypassEnabled(): boolean {
  return process.env["NODE_ENV"] !== "production";
}

export function getAdminAuthStatusSnapshot() {
  const envConfigured = Boolean(getConfiguredAdminPasscode());
  const hasSupabase = hasSupabaseAdminEnv();
  return {
    demoMode: !hasSupabase,
    previewBypassEnabled: isPreviewAdminBypassEnabled(),
    envPasswordConfigured: envConfigured,
    passwordClaimed: Boolean(claimedAdminPasswordHash),
    optionalServices: {
      supabase: hasSupabase,
      telegram: Boolean(process.env["TELEGRAM_BOT_TOKEN"] && process.env["TELEGRAM_CHAT_ID"]),
      resend: Boolean(process.env["RESEND_API_KEY"] && process.env["ORDER_NOTIFY_EMAIL"]),
      sheets: Boolean(process.env["SHEETS_WEBHOOK_URL"]),
    },
  };
}

export function claimInitialAdminPassword(password: string): void {
  if (getConfiguredAdminPasscode()) {
    throw new Error("كلمة سر الإدارة مضبوطة بالفعل في إعدادات الخادم (ADMIN_PANEL)");
  }
  if (claimedAdminPasswordHash) {
    throw new Error("تم تعيين كلمة سر الإدارة مسبقاً، يرجى تسجيل الدخول بها");
  }
  if (password.trim().length < 8) {
    throw new Error("كلمة سر الإدارة يجب أن تكون 8 أحرف على الأقل");
  }
  claimedAdminPasswordHash = hashPasscode(password);
}

export function resolveProductOwnerShopId(code: string): string | undefined {
  return productShopOverrides.get(code.toUpperCase()) ?? getProductShop(code)?.id;
}

export function assertAdminPassword(password: string) {
  const expected = getConfiguredAdminPasscode();
  if (expected) {
    const digest = (value: string) => createHash("sha256").update(value, "utf8").digest();
    if (!timingSafeEqual(digest(password), digest(expected))) {
      throw new Error("كلمة سر الإدارة غير صحيحة");
    }
    return;
  }
  if (!claimedAdminPasswordHash) {
    throw new Error("يرجى تعيين كلمة سر الإدارة (ADMIN_PANEL) أولاً من النموذج الظاهر أمامك");
  }
  if (!verifyPasscodeHash(password, claimedAdminPasswordHash)) {
    throw new Error("كلمة سر الإدارة غير صحيحة");
  }
}

export async function fetchAdminProducts(shopId?: string): Promise<Product[]> {
  let all: Product[];
  if (!hasSupabaseAdminEnv()) {
    all = sortProducts(mockProducts);
  } else {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("code", { ascending: true })
      .range(0, 499);
    if (error) {
      console.error("Admin catalog read failed", error.message);
      throw new Error("تعذر تحميل المنتجات");
    }
    all = productSchema
      .array()
      .parse(data ?? [])
      .map(normalizeProductImages);
  }
  const withDescriptions = all.map(attachProductDescriptions);
  if (!shopId) return withDescriptions;
  return withDescriptions.filter((product) => resolveProductOwnerShopId(product.code) === shopId);
}

export async function saveAdminProduct(input: z.infer<typeof productInputSchema>, shopId?: string) {
  const {
    id,
    weight_kg: _weightKg,
    description,
    description_fr: descriptionFr,
    description_en: descriptionEn,
    ...values
  } = input;
  const descPayload = {
    description: description ?? null,
    description_fr: descriptionFr ?? null,
    description_en: descriptionEn ?? null,
  };
  const now = new Date().toISOString();

  if (!hasSupabaseAdminEnv()) {
    if (mockProducts.some((item) => item.code === values.code && item.id !== id)) {
      throw new Error("كود الموديل مستعمل بالفعل");
    }
    if (id) {
      const index = mockProducts.findIndex((item) => item.id === id);
      if (index === -1) throw new Error("تعذر حفظ المنتج");
      const existing = mockProducts[index]!;
      if (shopId && resolveProductOwnerShopId(existing.code) !== shopId) {
        throw new Error("لا يمكنك تعديل منتج تابع لمحل آخر");
      }
      const updated: Product = { ...existing, ...values, ...descPayload, updated_at: now };
      mockProducts[index] = updated;
      saveProductDescriptions(updated.code, descPayload);
      if (shopId) {
        productShopOverrides.set(updated.code.toUpperCase(), shopId);
      }
      return updated;
    }
    const created: Product = {
      id: crypto.randomUUID(),
      ...values,
      ...descPayload,
      is_active: true,
      created_at: now,
      updated_at: now,
    };
    mockProducts.push(created);
    saveProductDescriptions(created.code, descPayload);
    if (shopId) {
      productShopOverrides.set(created.code.toUpperCase(), shopId);
    }
    return created;
  }

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  if (id && shopId) {
    const { data: current } = await supabaseAdmin
      .from("products")
      .select("code")
      .eq("id", id)
      .single();
    if (current?.code && resolveProductOwnerShopId(current.code) !== shopId) {
      throw new Error("لا يمكنك تعديل منتج تابع لمحل آخر");
    }
  }

  const { purchase_cost_dzd: _purchaseCostDzd, ...productFields } = values;
  const payload = { ...productFields, updated_at: now };
  const query = id
    ? supabaseAdmin.from("products").update(payload).eq("id", id)
    : supabaseAdmin.from("products").insert(payload);
  const { data, error } = await query.select("*").single();
  if (error) {
    console.error("Product save failed", error.message);
    if (error.code === "23505") throw new Error("كود الموديل مستعمل بالفعل");
    throw new Error("تعذر حفظ المنتج");
  }
  const saved = productSchema.parse(data);
  saveProductDescriptions(saved.code, descPayload);
  if (shopId) {
    productShopOverrides.set(saved.code.toUpperCase(), shopId);
  }
  return attachProductDescriptions({ ...saved, ...descPayload });
}

export async function changeProductVisibility(id: string, isActive: boolean, shopId?: string) {
  if (!hasSupabaseAdminEnv()) {
    const product = mockProducts.find((item) => item.id === id);
    if (!product) throw new Error("تعذر تغيير ظهور المنتج");
    if (shopId && resolveProductOwnerShopId(product.code) !== shopId) {
      throw new Error("لا يمكنك تعديل ظهور منتج تابع لمحل آخر");
    }
    product.is_active = isActive;
    product.updated_at = new Date().toISOString();
    return { id, is_active: isActive };
  }
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  if (shopId) {
    const { data: current } = await supabaseAdmin
      .from("products")
      .select("code")
      .eq("id", id)
      .single();
    if (current?.code && resolveProductOwnerShopId(current.code) !== shopId) {
      throw new Error("لا يمكنك تعديل ظهور منتج تابع لمحل آخر");
    }
  }
  const { error } = await supabaseAdmin
    .from("products")
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) {
    console.error("Product visibility failed", error.message);
    throw new Error("تعذر تغيير ظهور المنتج");
  }
  return { id, is_active: isActive };
}

export async function uploadAdminImage(file: File) {
  const extension = file.type === "image/png" ? "png" : file.type === "image/jpeg" ? "jpg" : "webp";
  const path = `products/${crypto.randomUUID()}.${extension}`;

  if (!hasSupabaseAdminEnv()) {
    const buffer = new Uint8Array(await file.arrayBuffer());
    mockImages.set(path, { data: buffer, type: file.type || "image/webp" });
    return { url: `/api/images/${path}` };
  }

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.storage.from("product-images").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) {
    console.error("Product image upload failed", error.message);
    throw new Error("تعذر رفع الصورة");
  }
  return { url: `/api/images/${path}` };
}
