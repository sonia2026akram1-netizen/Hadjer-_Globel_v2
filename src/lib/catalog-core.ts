import { ALGERIA_69_WILAYAS } from "./locations";

export const categoryOptions = [
  { value: "all", label: "الكل" },
  { value: "clothing", label: "ملابس" },
  { value: "cosmetics", label: "مستحضرات تجميل" },
  { value: "kitchenware", label: "أدوات المطبخ" },
  { value: "home_decor", label: "المنزل والديكور" },
] as const;

export const clothingSubcategoryOptions = [
  { value: "", label: "كل الملابس" },
  { value: "women", label: "ملابس نسائية" },
  { value: "kids", label: "أطفال" },
  { value: "pajamas", label: "بيجامات" },
  { value: "aprons", label: "مآزر" },
] as const;

export const highlightOptions = [
  { value: "new", label: "وصل حديثاً", code: "HH-08" },
  { value: "bestseller", label: "الأكثر طلباً", code: "HH-01" },
  { value: "series", label: "عروض السيري", code: "HH-25" },
  { value: "season", label: "تشكيلة الموسم", code: "HH-22" },
] as const;

export const statusLabels = {
  new: "جديد",
  available: "متوفر",
  out_of_stock: "نفذت الكمية",
} as const;

export const saleModeLabels = {
  retail: "بالحبة فقط",
  wholesale: "بالسيري فقط",
  both: "بالحبة والسيري",
} as const;

export type SaleMode = "retail" | "wholesale" | "both";
export type CartSaleMode = "retail" | "wholesale";
export type ProductStatus = "new" | "available" | "out_of_stock";

export type Product = {
  id: string;
  code: string;
  name: string;
  name_fr?: string | null | undefined;
  name_en?: string | null | undefined;
  category: string;
  subcategory: string;
  fabric: string;
  colors: string[];
  color_values: string[];
  series_sizes: string;
  pieces_per_series: number;
  unit_price: number;
  retail_price: number | null;
  wholesale_price: number | null;
  sale_mode: SaleMode;
  status: ProductStatus;
  tags: string[];
  images: string[];
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type CartLine = {
  product: Product;
  quantity: number;
  sale_mode: CartSaleMode;
};

export type OrderReceipt = {
  order_number: string;
  shop_name: string;
  phone: string;
  country?: string | undefined;
  wilaya: string;
  commune?: string | undefined;
  city?: string | undefined;
  district?: string | undefined;
  postal_code?: string | undefined;
  order_mode: "retail" | "wholesale" | "mixed";
  created_at: string;
  items: Array<{
    product_id: string;
    code: string;
    name: string;
    quantity: number;
    sale_mode: CartSaleMode;
    pieces_per_series: number;
    unit_price: number;
    total_pieces: number;
    total_amount: number;
  }>;
  total_series: number;
  total_pieces: number;
  total_amount: number;
  shipping_cost?: number | undefined;
  shipping_duration?: string | null | undefined;
  grand_total?: number | undefined;
  currency?: string | undefined;
  has_customs_notice?: boolean | undefined;
  customs_included?: boolean | undefined;
  total_weight_kg?: number | undefined;
  carrier?: string | undefined;
  payment_mode?: "cod_domestic" | "manual_admin_confirmation" | undefined;
  payment_method_note?: string | undefined;
  tracking_number?: string | undefined;
  shipment_status?:
    | "new"
    | "pending_confirmation"
    | "confirmed"
    | "preparing"
    | "awaiting_traveler"
    | "shipped"
    | "in_transit"
    | "delivered"
    | "returned"
    | "cancelled"
    | undefined;
  shipment_status_label?: string | undefined;
  delivery_method?: "shared" | "standard" | undefined;
  delivery_method_label?: string | undefined;
  duplicate_warning?: boolean | undefined;
  previous_order_number?: string | undefined;
  source?: "facebook" | "tiktok" | "direct" | undefined;
  facture_number?: string | undefined;
  intl_shipping_method?: "qoffa_traveler" | "intl_cargo" | undefined;
  intl_payment_method?: "intl_card" | "mall_escrow" | undefined;
  intl_payment_method_label?: string | undefined;
  seller_shop_name?: string | undefined;
  seller_commercial_register?: string | undefined;
  seller_phone?: string | undefined;
  seller_city?: string | undefined;
};

export const wilayas = ALGERIA_69_WILAYAS;

export function supportsRetail(product: Pick<Product, "sale_mode">) {
  return product.sale_mode !== "wholesale";
}

export function supportsWholesale(product: Pick<Product, "sale_mode">) {
  return product.sale_mode !== "retail";
}

export function defaultCartMode(product: Product): CartSaleMode {
  return supportsWholesale(product) ? "wholesale" : "retail";
}

export function getLineUnitPrice(
  product: Pick<
    Product,
    "sale_mode" | "retail_price" | "wholesale_price" | "unit_price" | "pieces_per_series"
  >,
  mode: CartSaleMode,
) {
  if (mode === "retail") return product.retail_price ?? product.unit_price;
  return product.wholesale_price ?? product.unit_price * product.pieces_per_series;
}

export function calculateOrderTotals(
  lines: Array<{
    quantity: number;
    sale_mode: CartSaleMode;
    retail_price: number | null;
    wholesale_price: number | null;
    unit_price: number;
    pieces_per_series: number;
  }>,
) {
  return lines.reduce(
    (totals, line) => {
      const pieces =
        line.sale_mode === "retail" ? line.quantity : line.quantity * line.pieces_per_series;
      return {
        total_series: totals.total_series + (line.sale_mode === "wholesale" ? line.quantity : 0),
        total_pieces: totals.total_pieces + pieces,
        total_amount: totals.total_amount + line.quantity * getLineUnitPrice(line, line.sale_mode),
      };
    },
    { total_series: 0, total_pieces: 0, total_amount: 0 },
  );
}

export function calculateWholesaleTotals(
  lines: Array<{ unit_price: number; pieces_per_series: number; quantity: number }>,
) {
  return calculateOrderTotals(
    lines.map((line) => ({
      ...line,
      sale_mode: "wholesale" as const,
      retail_price: null,
      wholesale_price: line.unit_price * line.pieces_per_series,
    })),
  );
}

export function getOrderMode(modes: CartSaleMode[]): OrderReceipt["order_mode"] {
  return modes.includes("retail") && modes.includes("wholesale")
    ? "mixed"
    : modes.includes("retail")
      ? "retail"
      : "wholesale";
}

export function formatPrice(value: number) {
  return `${new Intl.NumberFormat("ar-DZ").format(value)} دج`;
}

export function getCategoryLabel(value: string) {
  return (
    categoryOptions.find((category) => category.value === value)?.label ??
    clothingSubcategoryOptions.find((category) => category.value === value)?.label ??
    value
  );
}
