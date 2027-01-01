import bcrypt from "bcryptjs";
import { productSchema, type Product } from "./catalog";
import type { z } from "zod";
import type { productInputSchema } from "./catalog";
import { FREE_TRIAL_MAX_PRODUCTS } from "./commerce-shared";
import {
  hasSupabaseAdminEnv,
  isMissingSupabaseTableError,
  mockImages,
  mockProducts,
  sortProducts,
} from "./mock-store.server";
import { getProductShop, normalizeProductImages } from "./mall";
import { attachProductDescriptions, saveProductDescriptions } from "./product-descriptions.server";

// Tracks ownership of newly created products in demo/in-memory mode.
const productShopOverrides = new Map<string, string>();

// First-run fallback admin password hash (bcryptjs) used ONLY in non-production preview
// when neither ADMIN_PANEL nor ADMIN_PANEL_PASSWORD is configured in environment variables.
let claimedAdminPasswordHash: string | null = null;
let cachedEnvPasscode: { raw: string; hash: string } | null = null;

export function hashPasscodeBcrypt(value: string): string {
  return bcrypt.hashSync(value, 10);
}

export function verifyPasscodeBcrypt(value: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.startsWith("$2")) return false;
  return bcrypt.compareSync(value, storedHash);
}

export function getConfiguredAdminPasscode(): string {
  return (process.env["ADMIN_PANEL"] || process.env["ADMIN_PANEL_PASSWORD"] || "").trim();
}

export function isPreviewAdminBypassEnabled(): boolean {
  return process.env["NODE_ENV"] !== "production";
}

export function getAdminAuthStatusSnapshot() {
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
      sheets: Boolean(process.env["SHEETS_WEBHOOK_URL"]),
    },
  };
}

export function claimInitialAdminPassword(password: string): void {
  if (!isPreviewAdminBypassEnabled()) {
    throw new Error(
      "تعيين كلمة سر المدير من الواجهة معطل في النسخة المنشورة؛ يجب ضبطها في متغيرات البيئة (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD).",
    );
  }
  if (getConfiguredAdminPasscode()) {
    throw new Error("كلمة سر الإدارة مضبوطة بالفعل في إعدادات الخادم (ADMIN_PANEL)");
  }
  if (claimedAdminPasswordHash) {
    throw new Error("تم تعيين كلمة سر الإدارة مسبقاً، يرجى تسجيل الدخول بها");
  }
  if (password.trim().length < 8) {
    throw new Error("كلمة سر الإدارة يجب أن تكون 8 أحرف على الأقل");
  }
  claimedAdminPasswordHash = hashPasscodeBcrypt(password);
}

export function resolveProductOwnerShopId(code: string): string | undefined {
  return productShopOverrides.get(code.toUpperCase()) ?? getProductShop(code)?.id;
}

export function assertAdminPassword(password: string) {
  const expected = getConfiguredAdminPasscode();
  if (expected) {
    if (!cachedEnvPasscode || cachedEnvPasscode.raw !== expected) {
      cachedEnvPasscode = { raw: expected, hash: hashPasscodeBcrypt(expected) };
    }
    if (!verifyPasscodeBcrypt(password, cachedEnvPasscode.hash)) {
      throw new Error("كلمة سر الإدارة غير صحيحة");
    }
    return;
  }
  if (!isPreviewAdminBypassEnabled()) {
    throw new Error(
      "الدخول مغلق: لم يتم ضبط كلمة سر المدير في متغيرات البيئة (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD).",
    );
  }
  if (!claimedAdminPasswordHash) {
    throw new Error("يرجى تعيين كلمة سر الإدارة (ADMIN_PANEL) أولاً من النموذج الظاهر أمامك");
  }
  if (!verifyPasscodeBcrypt(password, claimedAdminPasswordHash)) {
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
      if (isMissingSupabaseTableError(error)) {
        console.warn(
          "[AI Studio] Supabase table public.products missing — serving in-memory admin catalog",
        );
        all = sortProducts(mockProducts);
      } else {
        console.error("Admin catalog read failed", error.message);
        throw new Error("تعذر تحميل المنتجات");
      }
    } else {
      all = productSchema
        .array()
        .parse(data ?? [])
        .map(normalizeProductImages);
    }
  }
  const withDescriptions = all.map(attachProductDescriptions);
  if (!shopId) return withDescriptions;
  return withDescriptions.filter((product) => resolveProductOwnerShopId(product.code) === shopId);
}

/**
 * Returns ONLY numeric product counts keyed by shopId (never product details/prices).
 * Used strictly by mall_owner overview to distinguish active vs empty/abandoned shops.
 */
export async function fetchProductCountsByShop(): Promise<Map<string, number>> {
  const counts = new Map<string, number>();
  let codes: string[] = [];

  if (!hasSupabaseAdminEnv()) {
    codes = mockProducts.map((product) => product.code);
  } else {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.from("products").select("code").range(0, 999);
    if (error) {
      if (isMissingSupabaseTableError(error)) {
        codes = mockProducts.map((product) => product.code);
      } else {
        console.warn("[AI Studio] Product count read failed:", error.message);
        return counts;
      }
    } else {
      codes = (data ?? [])
        .map((row) => (typeof row?.code === "string" ? row.code : ""))
        .filter(Boolean);
    }
  }

  for (const code of codes) {
    const ownerShopId = resolveProductOwnerShopId(code);
    if (!ownerShopId) continue;
    counts.set(ownerShopId, (counts.get(ownerShopId) ?? 0) + 1);
  }
  return counts;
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

  if (shopId) {
    const { assertShopTrialNotExpired } = await import("./commerce-repository.server");
    const shop = await assertShopTrialNotExpired(shopId);
    if (!id && shop.packageType === "free_trial") {
      const maxProducts = shop.maxProducts ?? FREE_TRIAL_MAX_PRODUCTS;
      const existingProducts = await fetchAdminProducts(shopId);
      if (existingProducts.length >= maxProducts) {
        throw new Error("وصلت للحد الأقصى للباقة المجانية، قم بالترقية لإضافة المزيد");
      }
    }
  }

  const saveInMemoryProduct = () => {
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
  };

  if (!hasSupabaseAdminEnv()) {
    return saveInMemoryProduct();
  }

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  if (id && shopId) {
    const { data: current, error: currentErr } = await supabaseAdmin
      .from("products")
      .select("code")
      .eq("id", id)
      .single();
    if (currentErr && isMissingSupabaseTableError(currentErr)) {
      console.warn("[AI Studio] Supabase table public.products missing — saving product in memory");
      return saveInMemoryProduct();
    }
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
    if (isMissingSupabaseTableError(error)) {
      console.warn("[AI Studio] Supabase table public.products missing — saving product in memory");
      return saveInMemoryProduct();
    }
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
  if (shopId) {
    const { assertShopTrialNotExpired } = await import("./commerce-repository.server");
    await assertShopTrialNotExpired(shopId);
  }
  const changeInMemoryVisibility = () => {
    const product = mockProducts.find((item) => item.id === id);
    if (!product) throw new Error("تعذر تغيير ظهور المنتج");
    if (shopId && resolveProductOwnerShopId(product.code) !== shopId) {
      throw new Error("لا يمكنك تعديل ظهور منتج تابع لمحل آخر");
    }
    product.is_active = isActive;
    product.updated_at = new Date().toISOString();
    return { id, is_active: isActive };
  };

  if (!hasSupabaseAdminEnv()) {
    return changeInMemoryVisibility();
  }
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  if (shopId) {
    const { data: current, error: currentErr } = await supabaseAdmin
      .from("products")
      .select("code")
      .eq("id", id)
      .single();
    if (currentErr && isMissingSupabaseTableError(currentErr)) {
      return changeInMemoryVisibility();
    }
    if (current?.code && resolveProductOwnerShopId(current.code) !== shopId) {
      throw new Error("لا يمكنك تعديل ظهور منتج تابع لمحل آخر");
    }
  }
  const { error } = await supabaseAdmin
    .from("products")
    .update({ is_active: isActive, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) {
    if (isMissingSupabaseTableError(error)) {
      return changeInMemoryVisibility();
    }
    console.error("Product visibility failed", error.message);
    throw new Error("تعذر تغيير ظهور المنتج");
  }
  return { id, is_active: isActive };
}

export async function uploadAdminImage(file: File) {
  const extension = file.type === "image/png" ? "png" : file.type === "image/jpeg" ? "jpg" : "webp";
  const path = `products/${crypto.randomUUID()}.${extension}`;

  const storeImageInMemory = async () => {
    const buffer = new Uint8Array(await file.arrayBuffer());
    mockImages.set(path, { data: buffer, type: file.type || "image/webp" });
    return { url: `/api/images/${path}` };
  };

  if (!hasSupabaseAdminEnv()) {
    return storeImageInMemory();
  }

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { error } = await supabaseAdmin.storage.from("product-images").upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) {
    if (/bucket not found|not found/i.test(error.message ?? "")) {
      console.warn("[AI Studio] Supabase bucket product-images missing — storing image in memory");
      return storeImageInMemory();
    }
    console.error("Product image upload failed", error.message);
    throw new Error("تعذر رفع الصورة");
  }
  return { url: `/api/images/${path}` };
}
