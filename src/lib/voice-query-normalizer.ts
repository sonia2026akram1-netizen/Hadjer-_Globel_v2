import type { VoiceLocale } from "./voice";

export interface VoiceNormalizedQuery {
  rawQuery: string;
  cleanQuery: string;
  keywords: string[];
  synonyms: string[];
  source: "gemini" | "local";
  summary: string;
  notice?: string;
}

const ARABIC_DIACRITICS_RE = /[\u0610-\u061A\u064B-\u065F\u0670\u0640]/g;
const PUNCTUATION_RE = /[.,!?;:،؛؟"'`()[\]{}«»/\\|+-_]+/g;

/**
 * Strips diacritics, normalizes Arabic letters & Latin accents for forgiving local matching.
 */
export function normalizeDialectToken(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(ARABIC_DIACRITICS_RE, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ة(?=$|\s)/g, "ه")
    .replace(/پ/g, "ب")
    .replace(/ڤ/g, "ف")
    .replace(/گ|ڨ/g, "ق")
    .replace(/چ/g, "ش")
    .replace(PUNCTUATION_RE, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Multi-language filler words & conversational phrases (Darija, Arabic, French, English, Turkish, Chinese).
 */
const FILLER_PHRASES: readonly string[] = [
  "راني نحوس على",
  "رانا نحوسو على",
  "نحوس على",
  "راني باغي",
  "راني باغية",
  "راني حاب",
  "راني حابة",
  "بغيت نشري",
  "حاب نشري",
  "حابة نشري",
  "نحب نشري",
  "من فضلك",
  "لو سمحت",
  "يعيشك",
  "عايشك",
  "الله يعيشك",
  "يا خويا",
  "يا اختي",
  "je voudrais",
  "je cherche",
  "je veux",
  "montre moi",
  "montrez moi",
  "donne moi",
  "est ce que vous avez",
  "s il vous plait",
  "i am looking for",
  "looking for",
  "show me",
  "find me",
  "i want to buy",
  "i want",
  "do you have",
  "please",
  "bana goster",
  "ariyorum",
  "istiyorum",
  "lutfen",
  "var mi",
  "帮我找",
  "我想买",
  "请问有",
  "我想找",
  "我要",
];

const FILLER_WORDS = new Set<string>(
  [
    // Algerian Darija & Arabic
    "نحب",
    "بغيت",
    "باغي",
    "باغيه",
    "حاب",
    "حابه",
    "نحوس",
    "حوسلي",
    "وريني",
    "ورينا",
    "اعطيني",
    "عطيني",
    "شوفلي",
    "شوف",
    "جيبلي",
    "عندكم",
    "كاين",
    "واش",
    "وش",
    "على",
    "في",
    "من",
    "مع",
    "الى",
    "إلى",
    "تاع",
    "نتاع",
    "ديال",
    "اللي",
    "لي",
    "هذا",
    "هادي",
    "هاد",
    "بزاف",
    "شوي",
    "شويه",
    "واحد",
    "واحده",
    "برك",
    "يا",
    "اريد",
    "ابحث",
    "عن",
    "هل",
    "ممكن",
    "اذا",
    "يوجد",
    "لون",
    "سعر",
    "بسعر",
    "يكون",
    "تكون",
    "مليح",
    "مليحه",
    "شباب",
    "شابه",
    // French
    "je",
    "tu",
    "un",
    "une",
    "des",
    "le",
    "la",
    "les",
    "du",
    "de",
    "d",
    "et",
    "en",
    "pour",
    "avec",
    "sur",
    "chez",
    "svp",
    "merci",
    "bonjour",
    "salut",
    "veux",
    "cherche",
    "voudrais",
    "avoir",
    "avez",
    "vous",
    "moi",
    // English
    "the",
    "a",
    "an",
    "for",
    "with",
    "in",
    "on",
    "me",
    "my",
    "some",
    "any",
    "want",
    "need",
    "buy",
    "show",
    "find",
    "search",
    "please",
    "hi",
    "hello",
    // Turkish
    "bir",
    "ve",
    "ile",
    "icin",
    "bana",
    "bu",
    "su",
    "lutfen",
    "istiyorum",
    "ariyorum",
    "goster",
    "var",
    "mi",
    "merhaba",
  ].map(normalizeDialectToken),
);

/**
 * Bidirectional synonym groups covering Darija, Arabic, French, English, Turkish & Chinese.
 */
const SYNONYM_GROUPS: ReadonlyArray<readonly string[]> = [
  [
    "تريكو",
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
  ["فستان", "روب", "روبا", "كندوره", "قندوره", "عبايه", "robe", "dress", "elbise", "连衣裙"],
  [
    "بيجامه",
    "بيجاما",
    "بجامه",
    "لباس منزل",
    "pyjama",
    "pyjamas",
    "pajama",
    "pajamas",
    "pijama",
    "睡衣",
    "家居服",
  ],
  [
    "اطفال",
    "ولاد",
    "بنات",
    "درياري",
    "بيبي",
    "طفل",
    "طفله",
    "enfant",
    "enfants",
    "bebe",
    "kids",
    "child",
    "children",
    "cocuk",
    "bebek",
    "童装",
    "儿童",
  ],
  ["مئزر", "مئازر", "طابليه", "طابلي", "باريستا", "tablier", "apron", "barista", "onluk", "围裙"],
  ["ساتان", "حرير", "ساطان", "satin", "silk", "saten", "缎面", "丝绸"],
  ["قطن", "كوطون", "قماش قطن", "coton", "cotton", "pamuk", "棉"],
  ["طقم", "اونسومبل", "سيري", "مجموعه", "ensemble", "set", "serie", "suit", "takim", "套装"],
  ["كحل", "اسود", "noir", "black", "siyah", "黑色"],
  ["بيض", "ابيض", "blanc", "white", "beyaz", "白色"],
  ["حمر", "احمر", "rouge", "red", "kirmizi", "红色"],
  ["زرق", "ازرق", "bleu", "blue", "mavi", "蓝色"],
  ["خضر", "اخضر", "vert", "green", "yesil", "绿色"],
  ["عنابي", "بوردو", "خمري", "bordeaux", "burgundy", "bordo", "酒红色"],
  ["بيج", "كريم", "beige", "cream", "bej", "米色"],
  ["وردي", "غوز", "زهري", "rose", "pink", "pembe", "粉色"],
  ["زمردي", "اخضر زمردي", "emeraude", "emerald", "zumrut"],
  ["اصفر", "صفر", "jaune", "yellow", "sari", "黄色"],
  ["جلباب", "حجاب", "ملحفه", "hijab", "jilbab", "tesettur"],
  ["سروال", "بنطلون", "سروال دجين", "pantalon", "jean", "denim", "pants", "pantolon", "裤子"],
  ["قميص", "شوميز", "chemise", "shirt", "gomlek", "衬衫"],
  ["جاكيت", "فيست", "معطف", "veste", "manteau", "jacket", "coat", "ceket", "mont", "外套"],
  ["ديكور", "تزيين", "منزل", "دار", "decor", "maison", "home", "dekor", "ev", "家居"],
  ["مطبخ", "اواني", "كوزينه", "cuisine", "kitchen", "mutfak", "厨房"],
  [
    "تجميل",
    "ماكياج",
    "كوسميتيك",
    "عنايه",
    "cosmetique",
    "beaute",
    "cosmetics",
    "beauty",
    "kozmetik",
    "bakim",
    "美妆",
  ],
  ["تركيا", "اسطنبول", "بورصه", "turquie", "istanbul", "bursa", "turkey", "turkiye", "土耳其"],
  ["فرنسا", "باريس", "ليون", "france", "paris", "lyon", "法国"],
  ["تونس", "سوسه", "المنستير", "tunisie", "tunisia", "sousse", "monastir", "突尼斯"],
  ["الصين", "غوانغتشو", "ايوو", "chine", "china", "guangzhou", "yiwu", "中国"],
  ["الجزائر", "وهران", "algerie", "algeria", "oran", "阿尔及利亚"],
];

const NORMALIZED_GROUPS: ReadonlyArray<ReadonlyArray<string>> = SYNONYM_GROUPS.map((group) =>
  group.map((term) => normalizeDialectToken(term)),
);

function expandLocalSynonyms(tokens: string[]): string[] {
  const seen = new Set<string>(tokens.map(normalizeDialectToken));
  const synonyms: string[] = [];

  for (const token of tokens) {
    const norm = normalizeDialectToken(token);
    if (norm.length < 2) continue;

    // Also handle Arabic definite article "ال"
    const strippedAl = norm.startsWith("ال") && norm.length > 3 ? norm.slice(2) : norm;

    SYNONYM_GROUPS.forEach((rawGroup, idx) => {
      const normGroup = NORMALIZED_GROUPS[idx]!;
      const matches = normGroup.some((candidate) => candidate === norm || candidate === strippedAl);
      if (!matches) return;
      for (let i = 0; i < rawGroup.length; i += 1) {
        const term = rawGroup[i]!;
        const normTerm = normGroup[i]!;
        if (!seen.has(normTerm)) {
          seen.add(normTerm);
          synonyms.push(term);
        }
      }
    });
  }

  return synonyms.slice(0, 12);
}

export function buildLocalVoiceSummary(cleanQuery: string, locale: VoiceLocale): string {
  if (!cleanQuery) {
    return locale === "fr"
      ? "Essayez de dire le nom d'un produit ou d'une couleur."
      : locale === "en"
        ? "Try saying a product name or color."
        : locale === "tr"
          ? "Bir ürün adı veya renk söylemeyi deneyin."
          : locale === "zh"
            ? "试着说出商品名称或颜色。"
            : "جرّب نطق اسم المنتج أو اللون المطلوب.";
  }
  if (locale === "fr") return `Recherche comprise : « ${cleanQuery} »`;
  if (locale === "en") return `Understood search: "${cleanQuery}"`;
  if (locale === "tr") return `Anlaşılan arama: "${cleanQuery}"`;
  if (locale === "zh") return `已理解搜索：“${cleanQuery}”`;
  return `تم فهم بحثك: «${cleanQuery}»`;
}

/**
 * Free, zero-dependency browser normalizer for Algerian Darija, Arabic, French, English, Turkish & Chinese.
 */
export function normalizeVoiceQueryLocally(
  rawQuery: string,
  locale: VoiceLocale = "ar",
): VoiceNormalizedQuery {
  const original = rawQuery.trim();
  if (!original) {
    return {
      rawQuery: "",
      cleanQuery: "",
      keywords: [],
      synonyms: [],
      source: "local",
      summary: buildLocalVoiceSummary("", locale),
    };
  }

  let working = normalizeDialectToken(original);
  for (const phrase of FILLER_PHRASES) {
    const normPhrase = normalizeDialectToken(phrase);
    if (normPhrase && working.includes(normPhrase)) {
      working = working.split(normPhrase).join(" ");
    }
  }
  working = working.replace(/\s+/g, " ").trim();

  // Keep Chinese tokens intact if no spaces, otherwise split by whitespace
  const rawTokens = working.split(/\s+/).filter(Boolean);
  const filteredTokens: string[] = [];
  const seenKeywords = new Set<string>();

  for (const tok of rawTokens) {
    const isCjk = /[\u4e00-\u9fff]/.test(tok);
    if (!isCjk && tok.length < 2) continue;
    if (FILLER_WORDS.has(tok)) continue;
    const strippedAl = tok.startsWith("ال") && tok.length > 3 ? tok.slice(2) : tok;
    if (FILLER_WORDS.has(strippedAl)) continue;
    if (!seenKeywords.has(tok)) {
      seenKeywords.add(tok);
      filteredTokens.push(tok);
    }
  }

  // Fallback to original normalized text if every word was classified as filler
  const keywords = (filteredTokens.length > 0 ? filteredTokens : rawTokens).slice(0, 6);
  const cleanQuery = keywords.join(" ").trim() || original;
  const synonyms = expandLocalSynonyms(keywords);

  return {
    rawQuery: original,
    cleanQuery,
    keywords,
    synonyms,
    source: "local",
    summary: buildLocalVoiceSummary(cleanQuery, locale),
  };
}

/**
 * Checks whether a product/shop text haystack matches a normalized voice query (keywords or synonyms).
 */
export function scoreHaystackWithVoiceQuery(
  haystacks: string[],
  normalized: VoiceNormalizedQuery | null,
): number {
  if (!normalized) return 0;
  const merged = haystacks.map(normalizeDialectToken).join(" ");
  if (!merged) return 0;

  let score = 0;
  const cleanNorm = normalizeDialectToken(normalized.cleanQuery);
  if (cleanNorm && merged.includes(cleanNorm)) {
    score += 10;
  }

  for (const kw of normalized.keywords) {
    const normKw = normalizeDialectToken(kw);
    if (!normKw) continue;
    const stripped = normKw.startsWith("ال") && normKw.length > 3 ? normKw.slice(2) : normKw;
    if (merged.includes(normKw) || (stripped.length >= 2 && merged.includes(stripped))) {
      score += 4;
    }
  }

  for (const syn of normalized.synonyms) {
    const normSyn = normalizeDialectToken(syn);
    if (!normSyn) continue;
    const stripped = normSyn.startsWith("ال") && normSyn.length > 3 ? normSyn.slice(2) : normSyn;
    if (merged.includes(normSyn) || (stripped.length >= 2 && merged.includes(stripped))) {
      score += 2;
    }
  }

  return score;
}
