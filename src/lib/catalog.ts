import { z } from "zod";
import { validatePhoneForCountry } from "./phone";

export * from "./catalog-core";

export const saleModeSchema = z.enum(["retail", "wholesale", "both"]);
export const cartSaleModeSchema = z.enum(["retail", "wholesale"]);

export const productSchema = z.object({
  id: z.uuid(),
  code: z.string(),
  name: z.string(),
  name_fr: z.string().optional().nullable(),
  name_en: z.string().optional().nullable(),
  description: z.string().optional().nullable(),
  description_fr: z.string().optional().nullable(),
  description_en: z.string().optional().nullable(),
  category: z.string(),
  subcategory: z.string(),
  fabric: z.string(),
  colors: z.array(z.string()),
  color_values: z.array(z.string()),
  series_sizes: z.string(),
  pieces_per_series: z.number().int(),
  unit_price: z.number().int(),
  retail_price: z.number().int().nullable(),
  wholesale_price: z.number().int().nullable(),
  sale_mode: saleModeSchema,
  status: z.enum(["new", "available", "out_of_stock"]),
  tags: z.array(z.string()),
  images: z.array(z.string()),
  is_active: z.boolean(),
  sort_order: z.number().int(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const orderInputSchema = z
  .object({
    shop_name: z.string().trim().min(2, "اكتب الاسم أو اسم المحل").max(100),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9\s-]{8,20}$/, "أدخل رقم هاتف صحيح"),
    country: z.string().trim().min(2).max(10).default("DZ"),
    currency: z.enum(["DZD", "TRY", "USD", "EUR", "TND"]).optional(),
    wilaya: z.string().trim().min(2).max(120),
    commune: z.string().trim().max(80).optional(),
    city: z.string().trim().max(80).optional(),
    district: z.string().trim().max(80).optional(),
    postal_code: z.string().trim().max(20).optional(),
    delivery_method: z.enum(["shared", "standard"]).optional(),
    intl_shipping_method: z.enum(["qoffa_traveler", "intl_cargo"]).optional(),
    intl_payment_method: z.enum(["intl_card", "mall_escrow"]).optional(),
    source: z.enum(["facebook", "tiktok", "direct"]).optional(),
    items: z
      .array(
        z.object({
          product_id: z.uuid(),
          quantity: z.number().int().min(1).max(99),
          sale_mode: cartSaleModeSchema.default("wholesale"),
        }),
      )
      .min(1, "السلة فارغة")
      .max(50)
      .refine(
        (items) =>
          new Set(items.map((item) => `${item.product_id}:${item.sale_mode}`)).size ===
          items.length,
        "يوجد منتج مكرر بنفس طريقة الشراء",
      ),
  })
  .superRefine((data, ctx) => {
    const result = validatePhoneForCountry(data.phone, data.country);
    if (!result.valid) {
      ctx.addIssue({
        code: "custom",
        path: ["phone"],
        message: result.message,
      });
    }
  });

const imageUrlSchema = z
  .string()
  .trim()
  .max(1200)
  .refine(
    (value) =>
      /^https:\/\//.test(value) ||
      value.startsWith("/__l5e/assets-v1/") ||
      /^\/api\/images\/products\/[a-f0-9-]+\.(webp|png|jpe?g)$/.test(value),
    "رابط الصورة غير صالح",
  );

export const productInputSchema = z
  .object({
    id: z.uuid().optional(),
    code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(
        /^[A-Z0-9][A-Z0-9\-_]{1,19}$/,
        "استخدم كوداً من حروف إنجليزية وأرقام (مثل HM-1042 أو باركود المصنع)",
      ),
    name: z.string().trim().min(2).max(120),
    name_fr: z.string().trim().max(120).optional().nullable(),
    name_en: z.string().trim().max(120).optional().nullable(),
    description: z.string().trim().max(1200).optional().nullable(),
    description_fr: z.string().trim().max(1200).optional().nullable(),
    description_en: z.string().trim().max(1200).optional().nullable(),
    category: z.enum(["clothing", "cosmetics", "kitchenware", "home_decor"]),
    subcategory: z.string().trim().max(40),
    fabric: z.string().trim().max(120),
    colors: z.array(z.string().trim().min(1).max(40)).max(8),
    color_values: z.array(z.string().regex(/^#[0-9a-fA-F]{6}$/)).max(8),
    series_sizes: z.string().trim().max(180),
    pieces_per_series: z.number().int().min(1).max(100),
    unit_price: z.number().int().min(0).max(10_000_000),
    retail_price: z.number().int().min(1).max(10_000_000).nullable(),
    wholesale_price: z.number().int().min(1).max(10_000_000).nullable(),
    sale_mode: saleModeSchema,
    status: z.enum(["new", "available", "out_of_stock"]),
    tags: z.array(z.enum(["new", "bestseller", "series", "season"])).max(4),
    images: z.array(imageUrlSchema).min(1, "أضف صورة واحدة على الأقل").max(8),
    sort_order: z.number().int().min(0).max(100000),
    weight_kg: z.number().min(0.05).max(50).optional(),
    purchase_cost_dzd: z.number().min(0).max(10_000_000).optional(),
  })
  .refine((product) => product.colors.length === product.color_values.length, {
    message: "لكل لون يجب إدخال درجة لون مطابقة",
  })
  .superRefine((product, context) => {
    if (product.sale_mode !== "wholesale" && !product.retail_price) {
      context.addIssue({ code: "custom", path: ["retail_price"], message: "أدخل سعر الحبة" });
    }
    if (product.sale_mode !== "retail" && !product.wholesale_price) {
      context.addIssue({
        code: "custom",
        path: ["wholesale_price"],
        message: "أدخل سعر السيري كاملاً",
      });
    }
    if (
      product.category === "clothing" &&
      product.subcategory &&
      !["women", "kids", "pajamas", "aprons"].includes(product.subcategory)
    ) {
      context.addIssue({ code: "custom", path: ["subcategory"], message: "اختر فئة ملابس صحيحة" });
    }
  });

export const adminPasswordSchema = z.string().min(10).max(200);
