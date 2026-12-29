import test from "node:test";
import assert from "node:assert/strict";
import {
  buildProductSearchHaystacks,
  expandSearchTokenVariants,
  matchesSearchQuery,
  normalizeArabicSearchText,
  scoreSearchMatch,
  tokenizeSearchQuery,
} from "./smart-search-match";
import type { Product } from "./catalog-core";
import type { MallShop } from "./mall";

const SAMPLE_DRESS_WOMEN: Product = {
  id: "p1",
  code: "HH-01",
  name: "فستان ليلة ساتان",
  category: "clothing",
  subcategory: "women",
  fabric: "ساتان فاخر",
  colors: ["أسود", "ذهبي"],
  color_values: ["#242321", "#c6a15b"],
  series_sizes: "S / M / L",
  pieces_per_series: 6,
  unit_price: 4200,
  retail_price: null,
  wholesale_price: 25200,
  sale_mode: "wholesale",
  status: "new",
  tags: ["new", "bestseller", "season"],
  images: ["https://example.com/1.jpg"],
  is_active: true,
  sort_order: 1,
  created_at: "2026-01-01T00:00:00Z",
  updated_at: "2026-01-01T00:00:00Z",
};

const SAMPLE_DRESS_KIDS: Product = {
  ...SAMPLE_DRESS_WOMEN,
  id: "p2",
  code: "HH-13",
  name: "فستان وردي بفيونكة",
  subcategory: "kids",
  fabric: "كتان قطني",
  colors: ["وردي ترابي"],
  tags: ["bestseller", "series"],
};

const SAMPLE_KNIT: Product = {
  ...SAMPLE_DRESS_WOMEN,
  id: "p3",
  code: "HH-07",
  name: "طقم تريكو رمادي",
  subcategory: "women",
  fabric: "تريكو ناعم",
  colors: ["رمادي"],
};

const SAMPLE_SHOP: MallShop = {
  id: "dar-hadjer-dz",
  name: "دار هاجر للأزياء",
  owner: "هاجر بن علي",
  pavilion: "dz",
  city: "وهران — الجزائر",
  specialty: "فساتين سهرة وإطلالات رسمية",
  category: "clothing",
  description: "تشكيلة نسائية منتقاة بعناية.",
  phone: "+213550000000",
  image: "https://example.com/s.jpg",
  productCodes: ["HH-01"],
  planId: "annual",
  rentedAt: "2026-01-10",
  isDemo: true,
};

test("normalizeArabicSearchText normalizes hamza, ta marbuta, alif maqsura, diacritics and spacing", () => {
  assert.equal(normalizeArabicSearchText("  فُسْتَانٌ   أَطْفَالِ  مِئْزَرَة  إِلَى  "), "فستان اطفال ميزره الي");
  assert.equal(normalizeArabicSearchText("آنسة  نسائية  مَاضِى"), "انسه نساييه ماضي");
});

test("tokenizeSearchQuery splits Arabic phrase and drops fillers", () => {
  assert.deepEqual(tokenizeSearchQuery("فستان نساء"), ["فستان", "نساء"]);
  assert.deepEqual(tokenizeSearchQuery("فستان من الحرير"), ["فستان", "الحرير"]);
});

test("expandSearchTokenVariants maps women/knit/kids synonyms", () => {
  assert.ok(expandSearchTokenVariants("نساء").includes(normalizeArabicSearchText("نسائي")));
  assert.ok(expandSearchTokenVariants("نساء").includes("حريمي"));
  assert.ok(expandSearchTokenVariants("صوف").includes("تريكو"));
  assert.ok(expandSearchTokenVariants("طفل").includes("اطفال"));
});

test("فستان نساء matches women dress and excludes kids dress", () => {
  const womenHay = buildProductSearchHaystacks(SAMPLE_DRESS_WOMEN, SAMPLE_SHOP, "ar");
  const kidsHay = buildProductSearchHaystacks(SAMPLE_DRESS_KIDS, undefined, "ar");

  assert.equal(matchesSearchQuery(womenHay, "فستان نساء"), true);
  assert.equal(matchesSearchQuery(womenHay, "فستان حريمي"), true);
  assert.equal(matchesSearchQuery(womenHay, "فُستان نِسَائِيّ"), true);
  assert.equal(matchesSearchQuery(kidsHay, "فستان نساء"), false);
  assert.equal(matchesSearchQuery(kidsHay, "فستان طفل"), true);
});

test("تريكو/صوف synonym and missing term behave properly", () => {
  const knitHay = buildProductSearchHaystacks(SAMPLE_KNIT, undefined, "ar");
  assert.equal(matchesSearchQuery(knitHay, "صوف"), true);
  assert.equal(matchesSearchQuery(knitHay, "كلمةغيرموجودة12345"), false);
  assert.ok(scoreSearchMatch(knitHay, "تريكو") >= scoreSearchMatch(knitHay, "صوف"));
});

test("matches product description when present", () => {
  const withDesc = {
    ...SAMPLE_DRESS_WOMEN,
    description: "موديل مخملي خاص بالأعراس والمناسبات",
  } as Product;
  const hay = buildProductSearchHaystacks(withDesc, undefined, "ar");
  assert.equal(matchesSearchQuery(hay, "اعراس"), true);
});

test("فستان does not falsely match French pavilion pajama text containing أوروبية", () => {
  const frPajama: Product = {
    ...SAMPLE_DRESS_WOMEN,
    id: "p24",
    code: "HH-24",
    name: "بيجاما وافل بيج",
    subcategory: "pajamas",
    fabric: "قطن وافل",
    colors: ["بيج"],
  };
  const frShop: MallShop = {
    ...SAMPLE_SHOP,
    id: "atelier-lyon-fr",
    name: "أتيليه ليون للأقمشة الناعمة",
    pavilion: "fr",
    city: "ليون — فرنسا",
    specialty: "ساتان وقطن وافل كلاسيكي",
    description: "إبداعات نسيجية من مدينة ليون بجودة أوروبية وتغليف مرتب للمحلات.",
    productCodes: ["HH-24"],
  };
  const hay = buildProductSearchHaystacks(frPajama, frShop, "ar");
  assert.equal(matchesSearchQuery(hay, "فستان"), false);
});

test("فستان احمر matches both fallback burgundy dress HH-02 and literal أحمر products", () => {
  const fallbackBurgundy: Product = {
    ...SAMPLE_DRESS_WOMEN,
    id: "p2",
    code: "HH-02",
    name: "فستان عنابي بليسيه",
    fabric: "كريب بليسيه",
    colors: ["عنابي"],
  };
  const supabaseRed: Product = {
    ...SAMPLE_DRESS_WOMEN,
    id: "p-red",
    code: "SB-99",
    name: "فستان سهرة أحمر",
    description: "قصة أنيقة باللون الأحمر الملكي",
    colors: ["أحمر"],
  } as Product;

  const fallbackHay = buildProductSearchHaystacks(fallbackBurgundy, SAMPLE_SHOP, "ar");
  const supabaseHay = buildProductSearchHaystacks(supabaseRed, SAMPLE_SHOP, "ar");

  const fallbackScore = scoreSearchMatch(fallbackHay, "فستان احمر");
  const supabaseScore = scoreSearchMatch(supabaseHay, "فستان احمر");

  assert.ok(fallbackScore > 0, "Expected fallback HH-02 burgundy dress to match 'فستان احمر'");
  assert.ok(supabaseScore > fallbackScore, "Expected literal 'أحمر' product to rank higher");
});
