import {
  ADMIN_WHATSAPP_DISPLAY,
  DEFAULT_MALL_COMMISSION_RATE,
  FREE_TRIAL_DAYS,
  FREE_TRIAL_MAX_PRODUCTS,
} from "./commerce-shared";

export type PavilionId = "all" | "dz" | "cn" | "tr" | "fr" | "tn";
export type MallPavilionKey = Exclude<PavilionId, "all">;

export type PavilionInfo = {
  id: PavilionId;
  label: string;
  shortLabel: string;
  flag: string;
  country: string;
  description: string;
  accentLabel: string;
};

export const MALL_PAVILIONS: PavilionInfo[] = [
  {
    id: "all",
    label: "الكل",
    shortLabel: "الكل",
    flag: "🌍",
    country: "كل الأجنحة",
    description: "تصفّح جميع الأجنحة الدولية والمحلات المؤجرة داخل هاجر مول العالمي.",
    accentLabel: "5 أجنحة دولية",
  },
  {
    id: "dz",
    label: "الجناح الجزائري",
    shortLabel: "الجزائري",
    flag: "🇩🇿",
    country: "الجزائر",
    description: "أزياء جزائرية فاخرة وورشات محلية موثوقة بالجملة والتجزئة.",
    accentLabel: "إنتاج وتوزيع محلي",
  },
  {
    id: "cn",
    label: "الجناح الصيني",
    shortLabel: "الصيني",
    flag: "🇨🇳",
    country: "الصين",
    description: "استيراد مباشر من غوانغتشو وإيوو بأسعار جملة تنافسية للتجار.",
    accentLabel: "استيراد مباشر",
  },
  {
    id: "tr",
    label: "الجناح التركي",
    shortLabel: "التركي",
    flag: "🇹🇷",
    country: "تركيا",
    description: "موديلات تركية راقية من إسطنبول وبورصة بأقمشة عالية الجودة.",
    accentLabel: "أناقة وجودة تركية",
  },
  {
    id: "fr",
    label: "الجناح الفرنسي",
    shortLabel: "الفرنسي",
    flag: "🇫🇷",
    country: "فرنسا",
    description: "لمسات باريسية وأقمشة ناعمة مختارة بعناية من باريس وليون.",
    accentLabel: "ذوق فرنسي راقٍ",
  },
  {
    id: "tn",
    label: "الجناح التونسي",
    shortLabel: "التونسي",
    flag: "🇹🇳",
    country: "تونس",
    description: "أقطان تونسية طبيعية وتشكيلات أطفال متقنة من سوسة والمنستير.",
    accentLabel: "قطن تونسي أصيل",
  },
];

export type RentalPlan = {
  id: "free_trial" | "monthly" | "quarterly" | "annual" | "lifetime";
  name: string;
  price: number;
  period: string;
  features: string[];
  note?: string;
  maxProducts?: number | null;
  trialDays?: number;
};

export const RENTAL_PLANS: RentalPlan[] = [
  {
    id: "free_trial",
    name: `الباقة المجانية — هدية الترحيب (${FREE_TRIAL_DAYS} يوماً)`,
    price: 0,
    period: `مجانية لمدة ${FREE_TRIAL_DAYS} يوماً`,
    maxProducts: FREE_TRIAL_MAX_PRODUCTS,
    trialDays: FREE_TRIAL_DAYS,
    note: `إيجار المحل مجاني لمدة ${FREE_TRIAL_DAYS} يوماً، وتُطبق عمولة المول المعتادة (${DEFAULT_MALL_COMMISSION_RATE}%) على المبيعات المسلَّمة فقط. بعد انتهاء المدة يتوقف استقبال الطلبات حتى الترقية إلى باقة مدفوعة.`,
    features: [
      `منتجات حتى ${FREE_TRIAL_MAX_PRODUCTS} منتجاً كحد أقصى`,
      "إدارة الطلبات",
      "محادثة مع الزبون",
      "إدارة المخزون",
      "فواتير أساسية",
    ],
  },
  {
    id: "monthly",
    name: "الباقة الشهرية",
    price: 15000,
    period: "شهرياً",
    features: [
      "اشتراك شهري مرن",
      "عدد سلع غير محدود",
      "محادثة ذكية مدمجة مع الزبائن",
      "نظام طلبات فورية",
    ],
  },
  {
    id: "lifetime",
    name: "الباقة التأسيسية (ترخيص مدى الحياة)",
    price: 49000,
    period: "دفع لمرة واحدة فقط",
    features: [
      "بدون رسوم شهرية مستقبلية",
      "أولوية الظهور في الصفحة الرئيسية",
      "شارة تاجر موثق مجاناً",
      "عدد سلع غير محدود",
    ],
  },
  {
    id: "quarterly",
    name: "الباقة الفصلية",
    price: 39000,
    period: "كل 3 أشهر",
    features: ["مساحة عرض حتى 80 منتجاً", "أولوية ظهور في واجهة الجناح", "دعم تحديث الصور والأسعار"],
  },
  {
    id: "annual",
    name: "الباقة السنوية",
    price: 120000,
    period: "سنوياً",
    features: ["منتجات غير محدودة", "واجهة محل مميزة في الرئيسية", "شارة تاجر موثوق في المول"],
  },
];

export type AlgerianDeliveryType = "shared" | "standard";

export const ALGERIAN_DELIVERY_OPTIONS: Record<
  AlgerianDeliveryType,
  {
    id: AlgerianDeliveryType;
    label: string;
    shortLabel: string;
    description: string;
    priceDzd: number;
    duration: string;
  }
> = {
  shared: {
    id: "shared",
    label: "اقتصادي (مسافرين / تشاركي)",
    shortLabel: "اقتصادي (مسافرين)",
    description: "توصيل اقتصادي تشاركي مع مسافر أو سائق لنفس الولاية",
    priceDzd: 450,
    duration: "2 – 4 أيام عمل",
  },
  standard: {
    id: "standard",
    label: "قياسي (شركة شحن)",
    shortLabel: "قياسي (شركة شحن)",
    description: "توصيل قياسي مباشر عبر شركة الشحن المعتمدة إلى 58 ولاية",
    priceDzd: 800,
    duration: "1 – 3 أيام عمل",
  },
};

export type MallShop = {
  id: string;
  name: string;
  owner: string;
  pavilion: MallPavilionKey;
  city: string;
  specialty: string;
  category: "clothing" | "cosmetics" | "kitchenware" | "home_decor";
  description: string;
  phone: string;
  image: string;
  productCodes: string[];
  planId: RentalPlan["id"];
  rentedAt: string;
  deliveryType?: AlgerianDeliveryType;
  isUserCreated?: boolean;
  isVip?: boolean;
  isDemo?: boolean;
  isVerified?: boolean;
  commercialRegister?: string;
  nif?: string;
  activityProof?: string;
  isLifetimeLicense?: boolean;
};

export function sortShopsVipFirst<T extends { isVip?: boolean }>(shops: readonly T[]): T[] {
  return [...shops].sort((a, b) => Number(Boolean(b.isVip)) - Number(Boolean(a.isVip)));
}

export const INITIAL_MALL_SHOPS: MallShop[] = [
  {
    id: "dar-hadjer-dz",
    name: "دار هاجر للأزياء",
    owner: "هاجر بن علي",
    pavilion: "dz",
    city: "وهران — الجزائر",
    specialty: "فساتين سهرة وإطلالات رسمية",
    category: "clothing",
    description: "تشكيلة نسائية منتقاة بعناية من الساتان والكريب الفاخر جاهزة للمحلات والزبائن.",
    phone: ADMIN_WHATSAPP_DISPLAY,
    image:
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-01", "HH-02", "HH-03", "HH-04"],
    planId: "annual",
    rentedAt: "2026-01-10",
    deliveryType: "standard",
    isVip: true,
    isVerified: true,
    isLifetimeLicense: true,
    isDemo: true,
  },
  {
    id: "atelier-djurdjura-dz",
    name: "أتيليه جرجرة للمآزر والورشات",
    owner: "كريم آيت أحمد",
    pavilion: "dz",
    city: "الجزائر العاصمة — الجزائر",
    specialty: "مآزر قطنية للمقاهي والورشات",
    category: "clothing",
    description: "تصنيع محلي متين من القطن والكانفاس الثقيل للورشات، المطاعم والمقاهي.",
    phone: "+213 550 12 34 56",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-25", "HH-26", "HH-27", "HH-28"],
    planId: "quarterly",
    rentedAt: "2026-02-18",
    deliveryType: "shared",
    isDemo: true,
  },
  {
    id: "guangzhou-kids-cn",
    name: "محل غوانغتشو للأطفال",
    owner: "مؤسسة لي تشين للاستيراد",
    pavilion: "cn",
    city: "غوانغتشو — الصين",
    specialty: "أطقم أطفال عصرية بالجملة",
    category: "clothing",
    description: "سيريات أطفال متكاملة من المصنع مباشرة بألوان الموسم وأسعار تنافسية.",
    phone: "+213 661 88 20 11",
    image:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-09", "HH-10", "HH-11", "HH-12"],
    planId: "annual",
    rentedAt: "2026-01-25",
    isDemo: true,
  },
  {
    id: "yiwu-workwear-cn",
    name: "بيت إيوو للأقمشة والعمل",
    owner: "شركة إيوو للتوزيع",
    pavilion: "cn",
    city: "إيوو — الصين",
    specialty: "مآزر باريستا وكانفاس مقاوم",
    category: "clothing",
    description: "مستلزمات عمل احترافية ومآزر بخامات ثقيلة متوفرة بكميات كبيرة للتجار.",
    phone: "+213 558 40 77 12",
    image:
      "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-29", "HH-30", "HH-31", "HH-32"],
    planId: "quarterly",
    rentedAt: "2026-03-04",
    isDemo: true,
  },
  {
    id: "istanbul-couture-tr",
    name: "بوتيك إسطنبول الراقي",
    owner: "يوسف ديمير",
    pavilion: "tr",
    city: "إسطنبول — تركيا",
    specialty: "أطقم بليزر وتريكو تركي",
    category: "clothing",
    description: "قصّات تركية أنيقة وخياطة متقنة مباشرة من أشهر ورشات لاليلي بإسطنبول.",
    phone: "+213 770 45 90 22",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-05", "HH-06", "HH-07", "HH-08"],
    planId: "annual",
    rentedAt: "2026-01-14",
    isVip: true,
    isVerified: true,
    isDemo: true,
  },
  {
    id: "bursa-sleepwear-tr",
    name: "دار بورصة للبيجامات والساتان",
    owner: "أمينة أرسلان",
    pavilion: "tr",
    city: "بورصة — تركيا",
    specialty: "بيجامات ساتان وقطن 100%",
    category: "clothing",
    description: "أقمشة منزلية ناعمة بألوان هادئة ومقاسات كاملة تناسب كل المواسم.",
    phone: "+213 662 33 19 80",
    image:
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-17", "HH-18", "HH-19", "HH-20"],
    planId: "quarterly",
    rentedAt: "2026-02-09",
    isDemo: true,
  },
  {
    id: "maison-lumiere-fr",
    name: "ميزون لوميير باريس",
    owner: "نادية منصوري",
    pavilion: "fr",
    city: "باريس — فرنسا",
    specialty: "بيجامات قطيفة وقطن فاخر",
    category: "clothing",
    description: "تصاميم هادئة بطابع باريسي رقيق وخامات مختارة لعشاق الأناقة المنزلية.",
    phone: "+213 552 91 44 08",
    image:
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-21", "HH-22"],
    planId: "annual",
    rentedAt: "2026-02-22",
    isVip: true,
    isVerified: true,
    isDemo: true,
  },
  {
    id: "atelier-lyon-fr",
    name: "أتيليه ليون للأقمشة الناعمة",
    owner: "كلير بونوا",
    pavilion: "fr",
    city: "ليون — فرنسا",
    specialty: "ساتان وقطن وافل كلاسيكي",
    category: "clothing",
    description: "إبداعات نسيجية من مدينة ليون بجودة أوروبية وتغليف مرتب للمحلات.",
    phone: "+213 668 17 65 40",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-23", "HH-24"],
    planId: "monthly",
    rentedAt: "2026-03-11",
    isDemo: true,
  },
  {
    id: "carthage-kids-tn",
    name: "دار قرطاج لملابس الأطفال",
    owner: "سلمى بن سالم",
    pavilion: "tn",
    city: "سوسة — تونس",
    specialty: "فساتين بناتي وقطن منقوش",
    category: "clothing",
    description: "تفاصيل تونسية ناعمة وأقمشة قطنية مسامية مريحة للأطفال في كل المناسبات.",
    phone: "+213 554 76 31 09",
    image:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-13", "HH-14"],
    planId: "quarterly",
    rentedAt: "2026-02-27",
    isDemo: true,
  },
  {
    id: "el-jem-coton-tn",
    name: "ورشة الجم للقطن التونسي",
    owner: "مهدي العياري",
    pavilion: "tn",
    city: "المنستير — تونس",
    specialty: "تريكو ناعم ودنيم للأطفال",
    category: "clothing",
    description: "ملابس أطفال عملية ومرتبة من أشهر ورشات الساحل التونسي.",
    phone: "+213 664 52 80 14",
    image:
      "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1000&q=80",
    productCodes: ["HH-15", "HH-16"],
    planId: "monthly",
    rentedAt: "2026-03-19",
    isDemo: true,
  },
];

export const DEMO_SHOP_IDS = new Set<string>(INITIAL_MALL_SHOPS.map((shop) => shop.id));
export const DEMO_PRODUCT_CODES = new Set<string>(
  INITIAL_MALL_SHOPS.flatMap((shop) => shop.productCodes),
);

export function isDemoShop(
  shop: Pick<MallShop, "id" | "isDemo" | "isUserCreated"> | null | undefined,
): boolean {
  if (!shop) return false;
  if (shop.isUserCreated) return false;
  if (typeof shop.isDemo === "boolean") return shop.isDemo;
  return DEMO_SHOP_IDS.has(shop.id);
}

export function isDemoProduct(code: string, shops?: MallShop[]): boolean {
  const owner = getProductShop(code, shops);
  if (owner) return isDemoShop(owner);
  return DEMO_PRODUCT_CODES.has(code);
}

export function hasAnyDemoShops(shops: readonly MallShop[]): boolean {
  return shops.some((shop) => isDemoShop(shop));
}

const CUSTOM_SHOPS_STORAGE_KEY = "hadjer-mall-custom-shops";

export const PRODUCT_SHOP_MAP = new Map<string, MallShop>(
  INITIAL_MALL_SHOPS.flatMap((shop) => shop.productCodes.map((code) => [code, shop] as const)),
);

export function getPavilionInfo(id: string): PavilionInfo {
  return MALL_PAVILIONS.find((pavilion) => pavilion.id === id) ?? MALL_PAVILIONS[0]!;
}

export function getShopById(
  id: string,
  shops: MallShop[] = INITIAL_MALL_SHOPS,
): MallShop | undefined {
  return shops.find((shop) => shop.id === id);
}

export function getProductShop(
  code: string,
  shops: MallShop[] = INITIAL_MALL_SHOPS,
): MallShop | undefined {
  return shops.find((shop) => shop.productCodes.includes(code)) ?? PRODUCT_SHOP_MAP.get(code);
}

export function getProductPavilion(
  code: string,
  shops: MallShop[] = INITIAL_MALL_SHOPS,
): MallPavilionKey {
  return getProductShop(code, shops)?.pavilion ?? "dz";
}

const ALGERIAN_PRODUCT_DELIVERY_OVERRIDES: Record<string, AlgerianDeliveryType> = {
  "HH-01": "standard",
  "HH-02": "standard",
  "HH-03": "shared",
  "HH-04": "shared",
  "HH-25": "shared",
  "HH-26": "shared",
  "HH-27": "standard",
  "HH-28": "shared",
};

export function getAlgerianDeliveryType(
  code: string,
  shops: MallShop[] = INITIAL_MALL_SHOPS,
): AlgerianDeliveryType {
  const override = ALGERIAN_PRODUCT_DELIVERY_OVERRIDES[code];
  if (override) return override;
  return getProductShop(code, shops)?.deliveryType ?? "standard";
}

export function getAlgerianDeliveryInfo(code: string, shops: MallShop[] = INITIAL_MALL_SHOPS) {
  return ALGERIAN_DELIVERY_OPTIONS[getAlgerianDeliveryType(code, shops)];
}

export function loadCustomShops(): MallShop[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CUSTOM_SHOPS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MallShop[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomShops(shops: MallShop[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CUSTOM_SHOPS_STORAGE_KEY, JSON.stringify(shops));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function getDefaultShopImage(category: MallShop["category"]): string {
  switch (category) {
    case "cosmetics":
      return "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80";
    case "kitchenware":
      return "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80";
    case "home_decor":
      return "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80";
    default:
      return "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80";
  }
}

export const PRODUCT_UNSPLASH_IMAGES: Record<string, string> = {
  "HH-01":
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
  "HH-02":
    "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
  "HH-03":
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
  "HH-04":
    "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
  "HH-05":
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
  "HH-06":
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
  "HH-07":
    "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
  "HH-08":
    "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=800&q=80",
  "HH-09":
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
  "HH-10":
    "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80",
  "HH-11":
    "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
  "HH-12":
    "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
  "HH-13":
    "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
  "HH-14":
    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80",
  "HH-15":
    "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
  "HH-16":
    "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=800&q=80",
  "HH-17":
    "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?auto=format&fit=crop&w=800&q=80",
  "HH-18":
    "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80",
  "HH-19":
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
  "HH-20":
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  "HH-21":
    "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
  "HH-22":
    "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
  "HH-23":
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
  "HH-24":
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
  "HH-25":
    "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
  "HH-26":
    "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
  "HH-27":
    "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=800&q=80",
  "HH-28":
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
  "HH-29":
    "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
  "HH-30":
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
  "HH-31":
    "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
  "HH-32":
    "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=800&q=80",
};

export function resolveProductImageUrl(url: string, code: string, category?: string): string {
  if (!url || url.startsWith("/__l5e/")) {
    return (
      PRODUCT_UNSPLASH_IMAGES[code] ??
      getDefaultShopImage((category as MallShop["category"]) || "clothing")
    );
  }
  return url;
}

export function normalizeProductImages<
  T extends { code: string; category?: string; images: string[] },
>(product: T): T {
  const images = product.images.map((url) =>
    resolveProductImageUrl(url, product.code, product.category),
  );
  if (images.length === 0) {
    images.push(resolveProductImageUrl("", product.code, product.category));
  }
  return { ...product, images };
}
