import { getCategoryLabel, type Product } from "./catalog-core";
import type { MallShop } from "./mall";
import {
  localizeCategory,
  localizeColor,
  localizeFabric,
  localizeProductName,
  localizeShop,
  type AppLocale,
} from "./translations";

const ARABIC_DIACRITICS_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g;
const PUNCTUATION_RE = /[.,!?;:،؛؟"'`()[\]{}«»/\\|+-_]+/g;

const SUBCATEGORY_KEYWORDS: Record<string, string[]> = {
  women: ["women", "woman", "نساء", "نسائي", "نسائيه", "حريمي", "سيدات", "femme", "kadin", "女装"],
  kids: [
    "kids",
    "child",
    "children",
    "اطفال",
    "طفل",
    "طفله",
    "ولادي",
    "بناتي",
    "اولاد",
    "بنات",
    "enfant",
    "cocuk",
    "童装",
  ],
  pajamas: ["pajamas", "pyjama", "بيجاما", "بيجامه", "بيجامات", "منزل", "نوم", "pijama", "睡衣"],
  aprons: ["aprons", "apron", "مئزر", "مئازر", "طابليه", "باريستا", "tablier", "onluk", "围裙"],
};

const TAG_KEYWORDS: Record<string, string[]> = {
  new: ["new", "جديد", "وصل حديثا", "nouveau", "yeni"],
  bestseller: ["bestseller", "الاكثر طلبا", "الاكثر مبيعا", "populaire"],
  series: ["series", "سيري", "جمله", "serie"],
  season: ["season", "موسم", "الموسم", "saison", "sezon"],
};

const FILLER_TOKENS = new Set<string>([
  "من",
  "في",
  "على",
  "مع",
  "الى",
  "عن",
  "تاع",
  "نتاع",
  "ديال",
  "و",
  "او",
  "de",
  "du",
  "la",
  "le",
  "les",
  "pour",
  "avec",
  "the",
  "for",
  "with",
]);

/**
 * Normalizes Arabic & Latin text for forgiving search matching:
 * - أ / إ / آ / ٱ -> ا
 * - ة -> ه
 * - ى -> ي
 * - ؤ -> و, ئ -> ي
 * - Strips Arabic diacritics/tatweel, Latin accents, punctuation, and extra spaces.
 */
export function normalizeArabicSearchText(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(ARABIC_DIACRITICS_RE, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/پ/g, "ب")
    .replace(/ڤ/g, "ف")
    .replace(/گ|ڨ/g, "ق")
    .replace(/چ/g, "ش")
    .replace(PUNCTUATION_RE, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const RAW_SYNONYM_GROUPS: ReadonlyArray<readonly string[]> = [
  [
    "نساء",
    "نسائي",
    "نسائيه",
    "حريمي",
    "سيدات",
    "مراه",
    "امراه",
    "women",
    "woman",
    "femme",
    "femmes",
    "kadin",
    "女士",
    "女装",
  ],
  [
    "فستان",
    "فساتين",
    "روب",
    "روبا",
    "كندوره",
    "قندوره",
    "عبايه",
    "dress",
    "dresses",
    "robe",
    "robes",
    "elbise",
    "连衣裙",
  ],
  [
    "تريكو",
    "صوف",
    "سويتر",
    "بول",
    "تريكوات",
    "pull",
    "sweater",
    "knit",
    "tricot",
    "kazak",
    "triko",
    "毛衣",
    "针织",
  ],
  [
    "اطفال",
    "طفل",
    "طفله",
    "ولادي",
    "ولاد",
    "بناتي",
    "بنات",
    "اولاد",
    "بيبي",
    "kids",
    "child",
    "children",
    "enfant",
    "enfants",
    "bebe",
    "cocuk",
    "bebek",
    "童装",
    "儿童",
  ],
  [
    "بيجامه",
    "بيجاما",
    "بيجامات",
    "بجامه",
    "منام",
    "نوم",
    "pyjama",
    "pyjamas",
    "pajama",
    "pajamas",
    "pijama",
    "睡衣",
    "家居服",
  ],
  [
    "مئزر",
    "مازر",
    "مئازر",
    "طابليه",
    "طابلي",
    "باريستا",
    "apron",
    "aprons",
    "tablier",
    "onluk",
    "围裙",
  ],
  ["ساتان", "حرير", "ساطان", "satin", "silk", "saten", "缎面", "丝绸"],
  ["قطن", "كوطون", "coton", "cotton", "pamuk", "棉"],
  [
    "طقم",
    "اطقم",
    "اونسومبل",
    "سيري",
    "مجموعه",
    "ensemble",
    "set",
    "serie",
    "suit",
    "takim",
    "套装",
  ],
  ["اسود", "كحل", "noir", "black", "siyah", "黑色"],
  ["ابيض", "بيض", "blanc", "white", "beyaz", "白色"],
  [
    "احمر",
    "حمراء",
    "حمر",
    "عنابي",
    "بوردو",
    "خمري",
    "قرمزي",
    "rouge",
    "red",
    "bordeaux",
    "burgundy",
    "bordo",
    "kirmizi",
    "红色",
    "酒红色",
  ],
  ["ازرق", "زرق", "كحلي", "bleu", "blue", "navy", "mavi", "蓝色"],
  ["وردي", "غوز", "زهري", "rose", "pink", "pembe", "粉色"],
  ["زمردي", "اخضر", "خضر", "emeraude", "emerald", "vert", "green", "yesil", "绿色"],
  ["بيج", "كريم", "كريمي", "beige", "cream", "bej", "米色"],
  ["ذهبي", "ذهب", "dore", "gold", "altin", "金色"],
  ["رمادي", "غري", "gris", "gray", "grey", "gri", "灰色"],
];

const NORMALIZED_SYNONYM_GROUPS: ReadonlyArray<ReadonlyArray<string>> = RAW_SYNONYM_GROUPS.map(
  (group) => group.map((term) => normalizeArabicSearchText(term)),
);

function stripArabicDefiniteArticle(token: string): string {
  return token.startsWith("ال") && token.length > 3 ? token.slice(2) : token;
}

/**
 * Splits a raw query into clean, unique normalized tokens.
 */
export function tokenizeSearchQuery(rawQuery: string): string[] {
  const normalized = normalizeArabicSearchText(rawQuery);
  if (!normalized) return [];

  const tokens: string[] = [];
  const seen = new Set<string>();
  for (const rawTok of normalized.split(/\s+/)) {
    if (!rawTok) continue;
    const isCjk = /[\u4e00-\u9fff]/.test(rawTok);
    if (!isCjk && rawTok.length < 2) continue;
    const stripped = stripArabicDefiniteArticle(rawTok);
    if (FILLER_TOKENS.has(rawTok) || FILLER_TOKENS.has(stripped)) continue;
    if (!seen.has(rawTok)) {
      seen.add(rawTok);
      tokens.push(rawTok);
    }
  }
  return tokens;
}

/**
 * Returns normalized variants for a token (self, stem without ال, and simple synonyms).
 */
export function expandSearchTokenVariants(token: string): string[] {
  const norm = normalizeArabicSearchText(token);
  if (!norm) return [];

  const stripped = stripArabicDefiniteArticle(norm);
  const variants = new Set<string>([norm]);
  if (stripped.length >= 2) variants.add(stripped);

  for (const group of NORMALIZED_SYNONYM_GROUPS) {
    const matchesGroup = group.some((candidate) => candidate === norm || candidate === stripped);
    if (!matchesGroup) continue;
    for (const candidate of group) {
      if (candidate) variants.add(candidate);
    }
  }

  return [...variants];
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesVariantToken(mergedNormalized: string, variant: string): boolean {
  if (!variant || variant.length < 2) return false;
  if (variant.length >= 5) {
    return mergedNormalized.includes(variant);
  }
  const re = new RegExp(`(?:^|\\s)(?:ال)?${escapeRegex(variant)}`);
  return re.test(mergedNormalized);
}

/**
 * Scores a list of searchable text fields against a raw query.
 * - Matches every meaningful word in the query (each via includes on itself or its synonyms).
 * - Rewards exact normalized phrase matches and direct (non-synonym) token hits.
 * - Returns 0 when not all tokens match.
 */
export function scoreSearchMatch(haystacks: readonly string[], rawQuery: string): number {
  const normalizedQuery = normalizeArabicSearchText(rawQuery);
  if (!normalizedQuery) return 1;

  const merged = haystacks
    .filter(Boolean)
    .map((entry) => normalizeArabicSearchText(entry))
    .join(" ");
  if (!merged) return 0;

  if (merged.includes(normalizedQuery)) {
    return 30;
  }

  const tokens = tokenizeSearchQuery(normalizedQuery);
  if (tokens.length === 0) return 0;

  let score = 0;
  for (const token of tokens) {
    const stripped = stripArabicDefiniteArticle(token);
    if (merged.includes(token) || (stripped.length >= 2 && merged.includes(stripped))) {
      score += 10;
      continue;
    }

    const variants = expandSearchTokenVariants(token);
    const matchedVariant = variants.find((variant) => matchesVariantToken(merged, variant));
    if (!matchedVariant) {
      return 0;
    }
    score += 6;
  }

  return score;
}

export function matchesSearchQuery(haystacks: readonly string[], rawQuery: string): boolean {
  return scoreSearchMatch(haystacks, rawQuery) > 0;
}

export function buildProductSearchHaystacks(
  product: Product,
  rawShop: MallShop | undefined,
  locale: AppLocale,
): string[] {
  const localizedShop = rawShop ? localizeShop(rawShop, locale) : undefined;
  const desc = product as {
    description?: string | null;
    description_fr?: string | null;
    description_en?: string | null;
  };
  const subKeywords = SUBCATEGORY_KEYWORDS[product.subcategory] ?? [];
  const tagKeywords = product.tags.flatMap((tag) => TAG_KEYWORDS[tag] ?? [tag]);

  return [
    product.name,
    product.name_fr ?? "",
    product.name_en ?? "",
    localizeProductName(
      {
        code: product.code,
        name: product.name,
        name_fr: product.name_fr ?? null,
        name_en: product.name_en ?? null,
      },
      locale,
    ),
    desc.description ?? "",
    desc.description_fr ?? "",
    desc.description_en ?? "",
    product.code,
    product.fabric,
    localizeFabric(product.fabric, locale),
    product.category,
    getCategoryLabel(product.category),
    localizeCategory(product.category, locale),
    product.subcategory,
    ...subKeywords,
    ...product.colors,
    ...product.colors.map((c) => localizeColor(c, locale)),
    ...product.tags,
    ...tagKeywords,
    rawShop?.name ?? "",
    rawShop?.owner ?? "",
    rawShop?.specialty ?? "",
    rawShop?.city ?? "",
    rawShop?.description ?? "",
    localizedShop?.name ?? "",
    localizedShop?.owner ?? "",
    localizedShop?.specialty ?? "",
    localizedShop?.city ?? "",
    localizedShop?.description ?? "",
  ];
}

export function buildShopSearchHaystacks(rawShop: MallShop, locale: AppLocale): string[] {
  const localized = localizeShop(rawShop, locale);
  return [
    rawShop.name,
    localized.name,
    rawShop.owner,
    localized.owner,
    rawShop.specialty,
    localized.specialty,
    rawShop.city,
    localized.city,
    rawShop.description,
    localized.description,
  ];
}

/**
 * Custom window events used to coordinate search execution feedback and avoid overlapping notification prompts.
 */
export const SEARCH_SUBMITTED_EVENT = "hadjer:search-submitted";
export const SEARCH_ACTIVITY_EVENT = "hadjer:search-activity";

export function dispatchSearchSubmitted(query: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(SEARCH_SUBMITTED_EVENT, { detail: { query } }));
}

export function dispatchSearchActivity(active: boolean): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(SEARCH_ACTIVITY_EVENT, { detail: { active } }));
}
