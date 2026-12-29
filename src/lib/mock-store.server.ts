// In-memory mock store used when Supabase environment variables are not configured.
// Seeded from drizzle/migrations/0000_create_wholesale_catalog_and_orders.sql
// and 0001_add_retail_modes_and_general_categories.sql with verified Unsplash imagery.
// Data resets on server restart.
import type { OrderReceipt, Product } from "./catalog";

type SeedRow = {
  code: string;
  name: string;
  subcategory: "women" | "kids" | "pajamas" | "aprons";
  fabric: string;
  colors: string[];
  color_values: string[];
  series_sizes: string;
  pieces_per_series: number;
  unit_price: number;
  status: "new" | "available" | "out_of_stock";
  tags: Array<"new" | "bestseller" | "series" | "season">;
  images: string[];
  sort_order: number;
};

const SEED_ROWS: SeedRow[] = [
  {
    code: "HH-01",
    name: "فستان ليلة ساتان",
    subcategory: "women",
    fabric: "ساتان فاخر",
    colors: ["أسود", "ذهبي"],
    color_values: ["#242321", "#c6a15b"],
    series_sizes: "S / M / L / XL / 2XL / 3XL",
    pieces_per_series: 6,
    unit_price: 4200,
    status: "new",
    tags: ["new", "bestseller", "season"],
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 1,
  },
  {
    code: "HH-02",
    name: "فستان عنابي بليسيه",
    subcategory: "women",
    fabric: "كريب بليسيه",
    colors: ["عنابي"],
    color_values: ["#701f35"],
    series_sizes: "S / M / L / XL / 2XL / 3XL",
    pieces_per_series: 6,
    unit_price: 3900,
    status: "available",
    tags: ["bestseller", "series"],
    images: [
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 2,
  },
  {
    code: "HH-03",
    name: "طقم بيج رسمي",
    subcategory: "women",
    fabric: "كريب مستورد",
    colors: ["بيج"],
    color_values: ["#c7b494"],
    series_sizes: "S / M / L / XL / 2XL / 3XL",
    pieces_per_series: 6,
    unit_price: 4500,
    status: "available",
    tags: ["series", "season"],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 3,
  },
  {
    code: "HH-04",
    name: "فستان زمردي ملفوف",
    subcategory: "women",
    fabric: "جيرسيه حريري",
    colors: ["زمردي"],
    color_values: ["#12634f"],
    series_sizes: "S / M / L / XL / 2XL / 3XL",
    pieces_per_series: 6,
    unit_price: 4100,
    status: "out_of_stock",
    tags: ["new", "series"],
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 4,
  },
  {
    code: "HH-05",
    name: "طقم قميص شامبين",
    subcategory: "women",
    fabric: "ساتان وقطن",
    colors: ["شامبين", "أسود"],
    color_values: ["#d5bc8c", "#252525"],
    series_sizes: "S / M / L / XL / 2XL / 3XL",
    pieces_per_series: 6,
    unit_price: 3600,
    status: "available",
    tags: ["bestseller", "series"],
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 5,
  },
  {
    code: "HH-06",
    name: "فستان قميص كحلي",
    subcategory: "women",
    fabric: "قطن مخلوط",
    colors: ["كحلي"],
    color_values: ["#202d54"],
    series_sizes: "S / M / L / XL / 2XL / 3XL",
    pieces_per_series: 6,
    unit_price: 3300,
    status: "available",
    tags: ["series"],
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 6,
  },
  {
    code: "HH-07",
    name: "طقم تريكو رمادي",
    subcategory: "women",
    fabric: "تريكو ناعم",
    colors: ["رمادي"],
    color_values: ["#a8a8a6"],
    series_sizes: "S / M / L / XL / 2XL / 3XL",
    pieces_per_series: 6,
    unit_price: 3500,
    status: "available",
    tags: ["season", "bestseller"],
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 7,
  },
  {
    code: "HH-08",
    name: "طقم بليزر جملي",
    subcategory: "women",
    fabric: "كريب وكتان",
    colors: ["جملي", "كريمي"],
    color_values: ["#a9794f", "#eee7d8"],
    series_sizes: "S / M / L / XL / 2XL / 3XL",
    pieces_per_series: 6,
    unit_price: 4700,
    status: "new",
    tags: ["new", "season", "series"],
    images: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 8,
  },
  {
    code: "HH-09",
    name: "طقم ولادي كلاسيك",
    subcategory: "kids",
    fabric: "قطن مريح",
    colors: ["كحلي", "بيج"],
    color_values: ["#23314c", "#c6ae83"],
    series_sizes: "2 / 3 / 4 / 5 / 6 / 7 سنوات",
    pieces_per_series: 6,
    unit_price: 1800,
    status: "new",
    tags: ["new", "bestseller"],
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 9,
  },
  {
    code: "HH-10",
    name: "طقم رياضي أخضر",
    subcategory: "kids",
    fabric: "قطن مولتون",
    colors: ["أخضر مريمي", "كريمي"],
    color_values: ["#7d927a", "#e8e0cf"],
    series_sizes: "2 / 3 / 4 / 5 / 6 / 7 سنوات",
    pieces_per_series: 6,
    unit_price: 1650,
    status: "available",
    tags: ["series", "season"],
    images: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 10,
  },
  {
    code: "HH-11",
    name: "طقم دنيم ولادي",
    subcategory: "kids",
    fabric: "دنيم وقطن",
    colors: ["فحمي", "كحلي"],
    color_values: ["#414342", "#222d45"],
    series_sizes: "3 / 4 / 5 / 6 / 7 / 8 سنوات",
    pieces_per_series: 6,
    unit_price: 2200,
    status: "available",
    tags: ["bestseller", "series"],
    images: [
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 11,
  },
  {
    code: "HH-12",
    name: "طقم تريكو جملي",
    subcategory: "kids",
    fabric: "تريكو قطني",
    colors: ["جملي", "كحلي"],
    color_values: ["#a77c50", "#242c3d"],
    series_sizes: "3 / 4 / 5 / 6 / 7 / 8 سنوات",
    pieces_per_series: 6,
    unit_price: 1900,
    status: "available",
    tags: ["season"],
    images: [
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 12,
  },
  {
    code: "HH-13",
    name: "فستان وردي بفيونكة",
    subcategory: "kids",
    fabric: "كتان قطني",
    colors: ["وردي ترابي"],
    color_values: ["#bf867c"],
    series_sizes: "2 / 3 / 4 / 5 / 6 / 7 سنوات",
    pieces_per_series: 6,
    unit_price: 1750,
    status: "available",
    tags: ["bestseller", "series"],
    images: [
      "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 13,
  },
  {
    code: "HH-14",
    name: "فستان زهور كريمي",
    subcategory: "kids",
    fabric: "قطن منقوش",
    colors: ["كريمي"],
    color_values: ["#e9dfc9"],
    series_sizes: "2 / 3 / 4 / 5 / 6 / 7 سنوات",
    pieces_per_series: 6,
    unit_price: 1700,
    status: "out_of_stock",
    tags: ["new", "series"],
    images: [
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 14,
  },
  {
    code: "HH-15",
    name: "طقم تريكو ليلكي",
    subcategory: "kids",
    fabric: "تريكو ناعم",
    colors: ["ليلكي"],
    color_values: ["#a58aad"],
    series_sizes: "3 / 4 / 5 / 6 / 7 / 8 سنوات",
    pieces_per_series: 6,
    unit_price: 1850,
    status: "available",
    tags: ["season", "series"],
    images: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 15,
  },
  {
    code: "HH-16",
    name: "فستان دنيم بناتي",
    subcategory: "kids",
    fabric: "دنيم وقطن",
    colors: ["أزرق دنيم", "كريمي"],
    color_values: ["#35627d", "#f0e9dc"],
    series_sizes: "2 / 3 / 4 / 5 / 6 / 7 سنوات",
    pieces_per_series: 6,
    unit_price: 1950,
    status: "available",
    tags: ["bestseller"],
    images: [
      "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 16,
  },
  {
    code: "HH-17",
    name: "بيجاما ساتان شامبين",
    subcategory: "pajamas",
    fabric: "ساتان ناعم",
    colors: ["شامبين"],
    color_values: ["#d9c6a3"],
    series_sizes: "M / L / XL / 2XL / 3XL / 4XL",
    pieces_per_series: 6,
    unit_price: 2400,
    status: "new",
    tags: ["new", "bestseller", "series"],
    images: [
      "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 17,
  },
  {
    code: "HH-18",
    name: "بيجاما قطن وردية",
    subcategory: "pajamas",
    fabric: "قطن 100%",
    colors: ["وردي"],
    color_values: ["#c88f8b"],
    series_sizes: "M / L / XL / 2XL / 3XL / 4XL",
    pieces_per_series: 6,
    unit_price: 1900,
    status: "available",
    tags: ["series"],
    images: [
      "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 18,
  },
  {
    code: "HH-19",
    name: "بيجاما مودال كحلية",
    subcategory: "pajamas",
    fabric: "مودال",
    colors: ["كحلي"],
    color_values: ["#202b43"],
    series_sizes: "M / L / XL / 2XL / 3XL / 4XL",
    pieces_per_series: 6,
    unit_price: 2100,
    status: "available",
    tags: ["bestseller"],
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 19,
  },
  {
    code: "HH-20",
    name: "بيجاما مضلعة زيتية",
    subcategory: "pajamas",
    fabric: "قطن مضلع",
    colors: ["زيتي"],
    color_values: ["#89987b"],
    series_sizes: "M / L / XL / 2XL / 3XL / 4XL",
    pieces_per_series: 6,
    unit_price: 1950,
    status: "available",
    tags: ["season", "series"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 20,
  },
  {
    code: "HH-21",
    name: "بيجاما منقطة كريمية",
    subcategory: "pajamas",
    fabric: "قطن خفيف",
    colors: ["كريمي", "أسود"],
    color_values: ["#eee8da", "#333231"],
    series_sizes: "M / L / XL / 2XL / 3XL / 4XL",
    pieces_per_series: 6,
    unit_price: 1850,
    status: "available",
    tags: ["series"],
    images: [
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 21,
  },
  {
    code: "HH-22",
    name: "بيجاما قطيفة عنابية",
    subcategory: "pajamas",
    fabric: "قطيفة شتوية",
    colors: ["عنابي"],
    color_values: ["#792b3c"],
    series_sizes: "M / L / XL / 2XL / 3XL / 4XL",
    pieces_per_series: 6,
    unit_price: 2600,
    status: "new",
    tags: ["new", "season", "bestseller"],
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 22,
  },
  {
    code: "HH-23",
    name: "بيجاما ساتان سماوية",
    subcategory: "pajamas",
    fabric: "ساتان فاخر",
    colors: ["أزرق سماوي"],
    color_values: ["#9bb8ce"],
    series_sizes: "M / L / XL / 2XL / 3XL / 4XL",
    pieces_per_series: 6,
    unit_price: 2350,
    status: "out_of_stock",
    tags: ["series"],
    images: [
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 23,
  },
  {
    code: "HH-24",
    name: "بيجاما وافل بيج",
    subcategory: "pajamas",
    fabric: "قطن وافل",
    colors: ["بيج"],
    color_values: ["#b7a58a"],
    series_sizes: "M / L / XL / 2XL / 3XL / 4XL",
    pieces_per_series: 6,
    unit_price: 2050,
    status: "available",
    tags: ["season", "series"],
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 24,
  },
  {
    code: "HH-25",
    name: "مئزر أسود كروس",
    subcategory: "aprons",
    fabric: "قطن ثقيل",
    colors: ["أسود"],
    color_values: ["#252525"],
    series_sizes: "مقاس موحد × 12 قطعة",
    pieces_per_series: 12,
    unit_price: 1250,
    status: "new",
    tags: ["new", "bestseller", "series"],
    images: [
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 25,
  },
  {
    code: "HH-26",
    name: "مئزر كانفاس بيج",
    subcategory: "aprons",
    fabric: "كانفاس",
    colors: ["بيج", "جملي"],
    color_values: ["#d1c3aa", "#9f774e"],
    series_sizes: "مقاس موحد × 12 قطعة",
    pieces_per_series: 12,
    unit_price: 1350,
    status: "available",
    tags: ["series"],
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 26,
  },
  {
    code: "HH-27",
    name: "مئزر دنيم فحمي",
    subcategory: "aprons",
    fabric: "دنيم ثقيل",
    colors: ["فحمي"],
    color_values: ["#444644"],
    series_sizes: "مقاس موحد × 12 قطعة",
    pieces_per_series: 12,
    unit_price: 1450,
    status: "available",
    tags: ["bestseller", "series"],
    images: [
      "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 27,
  },
  {
    code: "HH-28",
    name: "مئزر قطن زيتي",
    subcategory: "aprons",
    fabric: "قطن متين",
    colors: ["زيتي"],
    color_values: ["#4e5b3e"],
    series_sizes: "مقاس موحد × 12 قطعة",
    pieces_per_series: 12,
    unit_price: 1200,
    status: "available",
    tags: ["season"],
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 28,
  },
  {
    code: "HH-29",
    name: "مئزر باريستا عنابي",
    subcategory: "aprons",
    fabric: "كانفاس",
    colors: ["عنابي"],
    color_values: ["#792d3c"],
    series_sizes: "مقاس موحد × 12 قطعة",
    pieces_per_series: 12,
    unit_price: 1400,
    status: "available",
    tags: ["bestseller", "series"],
    images: [
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 29,
  },
  {
    code: "HH-30",
    name: "مئزر كتان رمادي",
    subcategory: "aprons",
    fabric: "كتان مخلوط",
    colors: ["رمادي فاتح", "أسود"],
    color_values: ["#b8b8b2", "#292929"],
    series_sizes: "مقاس موحد × 12 قطعة",
    pieces_per_series: 12,
    unit_price: 1500,
    status: "available",
    tags: ["season", "series"],
    images: [
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 30,
  },
  {
    code: "HH-31",
    name: "مئزر ورشات بني",
    subcategory: "aprons",
    fabric: "كانفاس مشمع",
    colors: ["بني"],
    color_values: ["#8c623d"],
    series_sizes: "مقاس موحد × 12 قطعة",
    pieces_per_series: 12,
    unit_price: 1600,
    status: "out_of_stock",
    tags: ["new", "series"],
    images: [
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 31,
  },
  {
    code: "HH-32",
    name: "مئزر كحلي بخياطة ذهبية",
    subcategory: "aprons",
    fabric: "قطن ثقيل",
    colors: ["كحلي"],
    color_values: ["#202c46"],
    series_sizes: "مقاس موحد × 12 قطعة",
    pieces_per_series: 12,
    unit_price: 1550,
    status: "new",
    tags: ["new", "season", "series"],
    images: [
      "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=800&q=80",
    ],
    sort_order: 32,
  },
];

const SEED_TIMESTAMP = "2026-12-21T14:32:09.000Z";

function seedId(index: number): string {
  return `00000000-0000-4000-8000-${String(index + 1).padStart(12, "0")}`;
}

export const mockProducts: Product[] = SEED_ROWS.map((row, index) => ({
  id: seedId(index),
  code: row.code,
  name: row.name,
  category: "clothing",
  subcategory: row.subcategory,
  fabric: row.fabric,
  colors: [...row.colors],
  color_values: [...row.color_values],
  series_sizes: row.series_sizes,
  pieces_per_series: row.pieces_per_series,
  unit_price: row.unit_price,
  retail_price: null,
  wholesale_price: row.unit_price * row.pieces_per_series,
  sale_mode: "wholesale",
  status: row.status,
  tags: [...row.tags],
  images: [...row.images],
  is_active: true,
  sort_order: row.sort_order,
  created_at: SEED_TIMESTAMP,
  updated_at: SEED_TIMESTAMP,
}));

export const mockOrders: OrderReceipt[] = [];

export const mockImages = new Map<string, { data: Uint8Array; type: string }>();

function isValidHttpUrl(value: string | undefined): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function getServerProcessEnv(): NodeJS.ProcessEnv | undefined {
  return typeof process !== "undefined" ? process.env : undefined;
}

export function hasSupabasePublicEnv(): boolean {
  const env = getServerProcessEnv();
  const url = env?.["SUPABASE_URL"];
  const key =
    (env?.["SUPABASE_PUBLISHABLE_KEY"] ?? "").trim() ||
    (env?.["SUPABASE_SERVICE_ROLE_KEY"] ?? "").trim();
  return Boolean(isValidHttpUrl(url) && key);
}

export function hasSupabaseAdminEnv(): boolean {
  const env = getServerProcessEnv();
  const url = env?.["SUPABASE_URL"];
  const key = (env?.["SUPABASE_SERVICE_ROLE_KEY"] ?? "").trim();
  return Boolean(isValidHttpUrl(url) && key);
}

let supabaseEnvLogged = false;
export function logSupabaseEnvStatusOnce(): void {
  if (supabaseEnvLogged || typeof window !== "undefined") return;
  const env = getServerProcessEnv();
  const urlOk = isValidHttpUrl(env?.["SUPABASE_URL"]);
  const keyOk = Boolean(
    (env?.["SUPABASE_SERVICE_ROLE_KEY"] ?? "").trim() ||
    (env?.["SUPABASE_PUBLISHABLE_KEY"] ?? "").trim(),
  );
  supabaseEnvLogged = true;
  console.info(
    `Supabase env: url=${urlOk ? "detected" : "missing"}, key=${keyOk ? "detected" : "missing"}`,
  );
}

export function isMissingSupabaseTableError(
  error:
    { code?: string | null; message?: string | null; details?: string | null } | null | undefined,
): boolean {
  if (!error) return false;
  const code = (error.code ?? "").trim().toUpperCase();
  if (code === "42P01" || code === "PGRST205") return true;
  const msg = `${error.message ?? ""} ${error.details ?? ""}`.toLowerCase();
  return (
    msg.includes("could not find the table") ||
    msg.includes("schema cache") ||
    (msg.includes("relation") && msg.includes("does not exist"))
  );
}

export function sortProducts(list: Product[]): Product[] {
  return [...list].sort((a, b) => a.sort_order - b.sort_order || a.code.localeCompare(b.code));
}
