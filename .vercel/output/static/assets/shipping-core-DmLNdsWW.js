import { lt as localizeCountryName } from "./dist-CVSYuQSx.js";
//#region src/lib/commerce-shared.ts
var MANAGED_SHOP_STAFF_ROLES = [
	"shop_manager",
	"order_agent",
	"accountant"
];
var ADMIN_WHATSAPP_NUMBER = "213656950534";
var ADMIN_WHATSAPP_DISPLAY = "+213 656 95 05 34";
function isShopTrialExpired(shop, nowMs = Date.now()) {
	if (shop.packageType !== "free_trial") return false;
	if (!shop.trialEndsAt) return false;
	const endMs = Date.parse(shop.trialEndsAt);
	if (!Number.isFinite(endMs)) return false;
	return nowMs >= endMs;
}
//#endregion
//#region src/lib/mall.ts
var MALL_PAVILIONS = [
	{
		id: "all",
		label: "الكل",
		shortLabel: "الكل",
		flag: "🌍",
		country: "كل الأجنحة",
		description: "تصفّح جميع الأجنحة الدولية والمحلات المؤجرة داخل هاجر مول العالمي.",
		accentLabel: "5 أجنحة دولية"
	},
	{
		id: "dz",
		label: "الجناح الجزائري",
		shortLabel: "الجزائري",
		flag: "🇩🇿",
		country: "الجزائر",
		description: "أزياء جزائرية فاخرة وورشات محلية موثوقة بالجملة والتجزئة.",
		accentLabel: "إنتاج وتوزيع محلي"
	},
	{
		id: "cn",
		label: "الجناح الصيني",
		shortLabel: "الصيني",
		flag: "🇨🇳",
		country: "الصين",
		description: "استيراد مباشر من غوانغتشو وإيوو بأسعار جملة تنافسية للتجار.",
		accentLabel: "استيراد مباشر"
	},
	{
		id: "tr",
		label: "الجناح التركي",
		shortLabel: "التركي",
		flag: "🇹🇷",
		country: "تركيا",
		description: "موديلات تركية راقية من إسطنبول وبورصة بأقمشة عالية الجودة.",
		accentLabel: "أناقة وجودة تركية"
	},
	{
		id: "fr",
		label: "الجناح الفرنسي",
		shortLabel: "الفرنسي",
		flag: "🇫🇷",
		country: "فرنسا",
		description: "لمسات باريسية وأقمشة ناعمة مختارة بعناية من باريس وليون.",
		accentLabel: "ذوق فرنسي راقٍ"
	},
	{
		id: "tn",
		label: "الجناح التونسي",
		shortLabel: "التونسي",
		flag: "🇹🇳",
		country: "تونس",
		description: "أقطان تونسية طبيعية وتشكيلات أطفال متقنة من سوسة والمنستير.",
		accentLabel: "قطن تونسي أصيل"
	}
];
var RENTAL_PLANS = [
	{
		id: "free_trial",
		name: `الباقة المجانية — هدية الترحيب (30 يوماً)`,
		price: 0,
		period: `مجانية لمدة 30 يوماً`,
		maxProducts: 30,
		trialDays: 30,
		note: `إيجار المحل مجاني لمدة 30 يوماً، وتُطبق عمولة المول المعتادة (5%) على المبيعات المسلَّمة فقط. بعد انتهاء المدة يتوقف استقبال الطلبات حتى الترقية إلى باقة مدفوعة.`,
		features: [
			`منتجات حتى 30 منتجاً كحد أقصى`,
			"إدارة الطلبات",
			"محادثة مع الزبون",
			"إدارة المخزون",
			"فواتير أساسية"
		]
	},
	{
		id: "monthly",
		name: "الباقة الشهرية",
		price: 15e3,
		period: "شهرياً",
		features: [
			"اشتراك شهري مرن",
			"عدد سلع غير محدود",
			"محادثة ذكية مدمجة مع الزبائن",
			"نظام طلبات فورية"
		]
	},
	{
		id: "lifetime",
		name: "الباقة التأسيسية (ترخيص مدى الحياة)",
		price: 49e3,
		period: "دفع لمرة واحدة فقط",
		features: [
			"بدون رسوم شهرية مستقبلية",
			"أولوية الظهور في الصفحة الرئيسية",
			"شارة تاجر موثق مجاناً",
			"عدد سلع غير محدود"
		]
	},
	{
		id: "quarterly",
		name: "الباقة الفصلية",
		price: 39e3,
		period: "كل 3 أشهر",
		features: [
			"مساحة عرض حتى 80 منتجاً",
			"أولوية ظهور في واجهة الجناح",
			"دعم تحديث الصور والأسعار"
		]
	},
	{
		id: "annual",
		name: "الباقة السنوية",
		price: 12e4,
		period: "سنوياً",
		features: [
			"منتجات غير محدودة",
			"واجهة محل مميزة في الرئيسية",
			"شارة تاجر موثوق في المول"
		]
	}
];
var ALGERIAN_DELIVERY_OPTIONS = {
	shared: {
		id: "shared",
		label: "اقتصادي (مسافرين / تشاركي)",
		shortLabel: "اقتصادي (مسافرين)",
		description: "توصيل اقتصادي تشاركي مع مسافر أو سائق لنفس الولاية",
		priceDzd: 450,
		duration: "2 – 4 أيام عمل"
	},
	standard: {
		id: "standard",
		label: "قياسي (شركة شحن)",
		shortLabel: "قياسي (شركة شحن)",
		description: "توصيل قياسي مباشر عبر شركة الشحن المعتمدة إلى 58 ولاية",
		priceDzd: 800,
		duration: "1 – 3 أيام عمل"
	}
};
function sortShopsVipFirst(shops) {
	return [...shops].sort((a, b) => Number(Boolean(b.isVip)) - Number(Boolean(a.isVip)));
}
var INITIAL_MALL_SHOPS = [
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
		image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-01",
			"HH-02",
			"HH-03",
			"HH-04"
		],
		planId: "annual",
		rentedAt: "2026-01-10",
		deliveryType: "standard",
		isVip: true,
		isVerified: true,
		isLifetimeLicense: true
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
		image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-25",
			"HH-26",
			"HH-27",
			"HH-28"
		],
		planId: "quarterly",
		rentedAt: "2026-02-18",
		deliveryType: "shared"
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
		image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-09",
			"HH-10",
			"HH-11",
			"HH-12"
		],
		planId: "annual",
		rentedAt: "2026-01-25"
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
		image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-29",
			"HH-30",
			"HH-31",
			"HH-32"
		],
		planId: "quarterly",
		rentedAt: "2026-03-04"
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
		image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-05",
			"HH-06",
			"HH-07",
			"HH-08"
		],
		planId: "annual",
		rentedAt: "2026-01-14",
		isVip: true,
		isVerified: true,
		isDemo: true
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
		image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=80",
		productCodes: [
			"HH-17",
			"HH-18",
			"HH-19",
			"HH-20"
		],
		planId: "quarterly",
		rentedAt: "2026-02-09"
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
		image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80",
		productCodes: ["HH-21", "HH-22"],
		planId: "annual",
		rentedAt: "2026-02-22",
		isVip: true,
		isVerified: true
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
		image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1000&q=80",
		productCodes: ["HH-23", "HH-24"],
		planId: "monthly",
		rentedAt: "2026-03-11"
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
		image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1000&q=80",
		productCodes: ["HH-13", "HH-14"],
		planId: "quarterly",
		rentedAt: "2026-02-27"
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
		image: "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=1000&q=80",
		productCodes: ["HH-15", "HH-16"],
		planId: "monthly",
		rentedAt: "2026-03-19"
	}
];
var CUSTOM_SHOPS_STORAGE_KEY = "hadjer-mall-custom-shops";
var PRODUCT_SHOP_MAP = new Map(INITIAL_MALL_SHOPS.flatMap((shop) => shop.productCodes.map((code) => [code, shop])));
function getPavilionInfo(id) {
	return MALL_PAVILIONS.find((pavilion) => pavilion.id === id) ?? MALL_PAVILIONS[0];
}
function getShopById(id, shops = INITIAL_MALL_SHOPS) {
	return shops.find((shop) => shop.id === id);
}
function getProductShop(code, shops = INITIAL_MALL_SHOPS) {
	return shops.find((shop) => shop.productCodes.includes(code)) ?? PRODUCT_SHOP_MAP.get(code);
}
function getProductPavilion(code, shops = INITIAL_MALL_SHOPS) {
	return getProductShop(code, shops)?.pavilion ?? "dz";
}
var ALGERIAN_PRODUCT_DELIVERY_OVERRIDES = {
	"HH-01": "standard",
	"HH-02": "standard",
	"HH-03": "shared",
	"HH-04": "shared",
	"HH-25": "shared",
	"HH-26": "shared",
	"HH-27": "standard",
	"HH-28": "shared"
};
function getAlgerianDeliveryType(code, shops = INITIAL_MALL_SHOPS) {
	const override = ALGERIAN_PRODUCT_DELIVERY_OVERRIDES[code];
	if (override) return override;
	return getProductShop(code, shops)?.deliveryType ?? "standard";
}
function loadCustomShops() {
	if (typeof window === "undefined") return [];
	try {
		const raw = window.localStorage.getItem(CUSTOM_SHOPS_STORAGE_KEY);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function saveCustomShops(shops) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(CUSTOM_SHOPS_STORAGE_KEY, JSON.stringify(shops));
	} catch {}
}
function getDefaultShopImage(category) {
	switch (category) {
		case "cosmetics": return "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1000&q=80";
		case "kitchenware": return "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1000&q=80";
		case "home_decor": return "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80";
		default: return "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80";
	}
}
var PRODUCT_UNSPLASH_IMAGES = {
	"HH-01": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
	"HH-02": "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
	"HH-03": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
	"HH-04": "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
	"HH-05": "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
	"HH-06": "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
	"HH-07": "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=80",
	"HH-08": "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=800&q=80",
	"HH-09": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=800&q=80",
	"HH-10": "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?auto=format&fit=crop&w=800&q=80",
	"HH-11": "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
	"HH-12": "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=800&q=80",
	"HH-13": "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=800&q=80",
	"HH-14": "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80",
	"HH-15": "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
	"HH-16": "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?auto=format&fit=crop&w=800&q=80",
	"HH-17": "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?auto=format&fit=crop&w=800&q=80",
	"HH-18": "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80",
	"HH-19": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
	"HH-20": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
	"HH-21": "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80",
	"HH-22": "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
	"HH-23": "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80",
	"HH-24": "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
	"HH-25": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80",
	"HH-26": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=800&q=80",
	"HH-27": "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?auto=format&fit=crop&w=800&q=80",
	"HH-28": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
	"HH-29": "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
	"HH-30": "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80",
	"HH-31": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
	"HH-32": "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=800&q=80"
};
function resolveProductImageUrl(url, code, category) {
	if (!url || url.startsWith("/__l5e/")) return PRODUCT_UNSPLASH_IMAGES[code] ?? getDefaultShopImage(category || "clothing");
	return url;
}
function normalizeProductImages(product) {
	const images = product.images.map((url) => resolveProductImageUrl(url, product.code, product.category));
	if (images.length === 0) images.push(resolveProductImageUrl("", product.code, product.category));
	return {
		...product,
		images
	};
}
//#endregion
//#region src/lib/shipping-core.ts
var INTERNATIONAL_SHIPPING_PAVILIONS = [
	"fr",
	"tr",
	"tn"
];
var DESTINATION_COUNTRIES = [
	{
		code: "DZ",
		name: "الجزائر",
		flag: "🇩🇿"
	},
	{
		code: "TN",
		name: "تونس",
		flag: "🇹🇳"
	},
	{
		code: "TR",
		name: "تركيا",
		flag: "🇹🇷"
	},
	{
		code: "FR",
		name: "فرنسا",
		flag: "🇫🇷"
	},
	{
		code: "CN",
		name: "الصين",
		flag: "🇨🇳"
	},
	{
		code: "MA",
		name: "المغرب",
		flag: "🇲🇦"
	},
	{
		code: "LY",
		name: "ليبيا",
		flag: "🇱🇾"
	},
	{
		code: "SA",
		name: "السعودية",
		flag: "🇸🇦"
	},
	{
		code: "AE",
		name: "الإمارات",
		flag: "🇦🇪"
	},
	{
		code: "DE",
		name: "ألمانيا",
		flag: "🇩🇪"
	},
	{
		code: "ES",
		name: "إسبانيا",
		flag: "🇪🇸"
	}
];
DESTINATION_COUNTRIES.map((c) => c.code);
var SHIPPING_CURRENCIES = [
	"DZD",
	"EUR",
	"TRY",
	"USD",
	"TND"
];
var SHIPMENT_STATUSES = [
	"new",
	"pending_confirmation",
	"confirmed",
	"preparing",
	"awaiting_traveler",
	"shipped",
	"in_transit",
	"delivered",
	"returned",
	"cancelled"
];
var CORE_ORDER_STATUSES = [
	"new",
	"confirmed",
	"shipped",
	"delivered",
	"returned"
];
var DISABLED_ROUTE = {
	enabled: false,
	priceDzd: 0,
	duration: ""
};
var DEFAULT_ROUTE_TABLE = [
	{
		id: "DZ->DZ",
		origin: "DZ",
		destination: "DZ",
		carrier: "Yalidine / ZR Express",
		basePriceDzd: 800,
		pricePerKgDzd: 0,
		currency: "DZD",
		duration: "1 – 3 أيام عمل",
		enabled: true,
		customsIncluded: true,
		travelerDeliveryEnabled: true
	},
	{
		id: "DZ->FR",
		origin: "DZ",
		destination: "FR",
		carrier: "DHL Express",
		basePriceDzd: 3600,
		pricePerKgDzd: 650,
		currency: "EUR",
		duration: "7 – 10 أيام عمل",
		enabled: true,
		customsIncluded: false,
		travelerDeliveryEnabled: false
	},
	{
		id: "DZ->TR",
		origin: "DZ",
		destination: "TR",
		carrier: "Aramex International",
		basePriceDzd: 3200,
		pricePerKgDzd: 550,
		currency: "TRY",
		duration: "6 – 9 أيام عمل",
		enabled: true,
		customsIncluded: false,
		travelerDeliveryEnabled: false
	},
	{
		id: "DZ->TN",
		origin: "DZ",
		destination: "TN",
		carrier: "شحن بري سريع",
		basePriceDzd: 1800,
		pricePerKgDzd: 300,
		currency: "TND",
		duration: "3 – 5 أيام عمل",
		enabled: true,
		customsIncluded: false,
		travelerDeliveryEnabled: false
	},
	{
		id: "FR->FR",
		origin: "FR",
		destination: "FR",
		carrier: "Colissimo / Mondial Relay",
		basePriceDzd: 1800,
		pricePerKgDzd: 0,
		currency: "EUR",
		duration: "2 – 4 أيام عمل",
		enabled: true,
		customsIncluded: true,
		travelerDeliveryEnabled: false
	},
	{
		id: "FR->DZ",
		origin: "FR",
		destination: "DZ",
		carrier: "DHL / شحن جوي معتمد",
		basePriceDzd: 3500,
		pricePerKgDzd: 600,
		currency: "DZD",
		duration: "7 – 10 أيام عمل",
		enabled: true,
		customsIncluded: false,
		travelerDeliveryEnabled: false
	},
	{
		id: "TR->TR",
		origin: "TR",
		destination: "TR",
		carrier: "Yurtiçi / Aras Kargo",
		basePriceDzd: 1500,
		pricePerKgDzd: 0,
		currency: "TRY",
		duration: "2 – 3 أيام عمل",
		enabled: true,
		customsIncluded: true,
		travelerDeliveryEnabled: false
	},
	{
		id: "TR->DZ",
		origin: "TR",
		destination: "DZ",
		carrier: "Aramex / شحن جوي إسطنبول",
		basePriceDzd: 2900,
		pricePerKgDzd: 500,
		currency: "DZD",
		duration: "6 – 9 أيام عمل",
		enabled: true,
		customsIncluded: false,
		travelerDeliveryEnabled: false
	},
	{
		id: "TN->TN",
		origin: "TN",
		destination: "TN",
		carrier: "Rapid-Poste / Aramex TN",
		basePriceDzd: 1200,
		pricePerKgDzd: 0,
		currency: "TND",
		duration: "1 – 3 أيام عمل",
		enabled: true,
		customsIncluded: true,
		travelerDeliveryEnabled: false
	},
	{
		id: "TN->DZ",
		origin: "TN",
		destination: "DZ",
		carrier: "شحن بري تونس – الجزائر",
		basePriceDzd: 1700,
		pricePerKgDzd: 280,
		currency: "DZD",
		duration: "3 – 5 أيام عمل",
		enabled: true,
		customsIncluded: false,
		travelerDeliveryEnabled: false
	},
	{
		id: "CN->DZ",
		origin: "CN",
		destination: "DZ",
		carrier: "شحن جوي غوانغتشو – الجزائر",
		basePriceDzd: 4300,
		pricePerKgDzd: 700,
		currency: "DZD",
		duration: "12 – 18 يوم عمل",
		enabled: true,
		customsIncluded: false,
		travelerDeliveryEnabled: false
	}
];
var SHIPPING_ROUTES = {
	fr: {
		DZ: {
			enabled: true,
			priceDzd: 4500,
			duration: "7 – 10 أيام عمل"
		},
		FR: {
			enabled: true,
			priceDzd: 1800,
			duration: "2 – 4 أيام عمل"
		},
		TN: {
			enabled: true,
			priceDzd: 4200,
			duration: "6 – 9 أيام عمل"
		},
		DE: {
			enabled: true,
			priceDzd: 2400,
			duration: "3 – 5 أيام عمل"
		},
		ES: {
			enabled: true,
			priceDzd: 2400,
			duration: "3 – 5 أيام عمل"
		},
		MA: DISABLED_ROUTE,
		LY: DISABLED_ROUTE,
		SA: DISABLED_ROUTE,
		AE: DISABLED_ROUTE,
		TR: DISABLED_ROUTE
	},
	tr: {
		DZ: {
			enabled: true,
			priceDzd: 3800,
			duration: "6 – 9 أيام عمل"
		},
		TR: {
			enabled: true,
			priceDzd: 1500,
			duration: "2 – 3 أيام عمل"
		},
		TN: {
			enabled: true,
			priceDzd: 3500,
			duration: "5 – 8 أيام عمل"
		},
		SA: {
			enabled: true,
			priceDzd: 4e3,
			duration: "5 – 7 أيام عمل"
		},
		AE: {
			enabled: true,
			priceDzd: 4200,
			duration: "5 – 7 أيام عمل"
		},
		FR: DISABLED_ROUTE,
		MA: DISABLED_ROUTE,
		LY: DISABLED_ROUTE,
		DE: DISABLED_ROUTE,
		ES: DISABLED_ROUTE
	},
	tn: {
		DZ: {
			enabled: true,
			priceDzd: 2200,
			duration: "3 – 5 أيام عمل"
		},
		TN: {
			enabled: true,
			priceDzd: 1200,
			duration: "1 – 3 أيام عمل"
		},
		FR: {
			enabled: true,
			priceDzd: 3900,
			duration: "6 – 8 أيام عمل"
		},
		MA: DISABLED_ROUTE,
		LY: DISABLED_ROUTE,
		TR: DISABLED_ROUTE,
		SA: DISABLED_ROUTE,
		AE: DISABLED_ROUTE,
		DE: DISABLED_ROUTE,
		ES: DISABLED_ROUTE
	},
	dz: {
		DZ: {
			enabled: true,
			priceDzd: 800,
			duration: "1 – 3 أيام عمل"
		},
		FR: {
			enabled: true,
			priceDzd: 4800,
			duration: "7 – 10 أيام عمل"
		},
		TR: {
			enabled: true,
			priceDzd: 4200,
			duration: "6 – 9 أيام عمل"
		},
		TN: {
			enabled: true,
			priceDzd: 2400,
			duration: "3 – 5 أيام عمل"
		}
	},
	cn: { DZ: {
		enabled: true,
		priceDzd: 5500,
		duration: "12 – 18 يوم عمل"
	} }
};
var PAVILION_DELIVERY_COUNTRIES = {
	dz: [
		"DZ",
		"FR",
		"TR",
		"TN"
	],
	fr: ["FR", "DZ"],
	tr: ["TR", "DZ"],
	tn: ["TN", "DZ"],
	cn: ["DZ"]
};
var CUSTOMS_NOTICE_TEXT = "الرسوم الجمركية غير مشمولة في السعر وقد تُضاف عند الاستلام حسب قوانين بلد التوصيل.";
var CUSTOMS_INCLUDED_TEXT = "الرسوم الجمركية مشمولة في هذا المسار حسب إعدادات الإدارة.";
var INTERNATIONAL_PAYMENT_NOTICE = "في الشحن الدولي لا يتوفر الدفع عند الاستلام — اختر طريقة الدفع الدولية بالأسفل وسيتم تأكيد الطلب من المدير.";
var INTL_TRAVELER_OPTION = {
	id: "qoffa_traveler",
	label: "التوصيل السريع عبر مسافر موثوق (شبكة قفة كولي الدولية)",
	shortLabel: "مسافر موثوق (قفة كولي)",
	description: "للـطرود الخفيفة والصغيرة (أقل من 3 كغ) بتكلفة اقتصادية ومدة وصول سريعة.",
	duration: "3 – 5 أيام عمل",
	basePriceDzd: {
		fr: 1600,
		tr: 1400
	},
	pricePerKgDzd: {
		fr: 450,
		tr: 400
	}
};
var INTL_CARGO_OPTION = {
	id: "intl_cargo",
	label: "الشحن الدولي عبر شركات الشحن العالمية (DHL / Aramex / شحن جوي وبحري)",
	shortLabel: "DHL / Aramex / جوي وبحري",
	description: "للـطرود الكبيرة أو طلبات الجملة (3 كغ فأكثر) مع تتبع دولي كامل.",
	duration: "7 – 12 يوم عمل"
};
var INTL_PAYMENT_OPTIONS = {
	intl_card: {
		id: "intl_card",
		label: "البطاقة البنكية الدولية (Visa / Mastercard)",
		shortLabel: "Visa / Mastercard",
		description: "دفع إلكتروني دولي مؤكد عبر إدارة المول قبل الشحن."
	},
	mall_escrow: {
		id: "mall_escrow",
		label: "الدفع الآمن بضمان المول (بريدي موب / البطاقة الذهبية)",
		shortLabel: "ضمان المول (بريدي موب / الذهبية)",
		description: "يحفظ هاجر مول حقوق الزبون والتاجر بالكامل حتى استلام الطرد."
	}
};
function getCustomsNoticeText(included, locale = "ar") {
	if (included) switch (locale) {
		case "fr": return "Les frais de douane sont inclus sur cet itinéraire selon la configuration du mall.";
		case "en": return "Customs duties are included on this route per mall settings.";
		case "tr": return "Gümrük vergileri bu hatta alışveriş merkezi ayarlarına göre dahildir.";
		case "zh": return "根据商城设置，此配送线路已包含关税。";
		default: return CUSTOMS_INCLUDED_TEXT;
	}
	switch (locale) {
		case "fr": return "Les frais de douane ne sont pas inclus dans le prix et peuvent s'appliquer à la livraison selon les lois du pays.";
		case "en": return "Customs duties are not included and may apply upon delivery depending on destination country laws.";
		case "tr": return "Gümrük vergileri fiyata dahil değildir ve teslimat ülkesinin mevzuatına göre teslimatta tahsil edilebilir.";
		case "zh": return "价格不含关税，送达时可能会根据收货国法规收取相关清关费用。";
		default: return CUSTOMS_NOTICE_TEXT;
	}
}
function getInternationalPaymentNotice(locale = "ar") {
	switch (locale) {
		case "fr": return "Pour la livraison internationale, le paiement à la livraison n'est pas disponible — choisissez un mode ci-dessous ; la direction confirmera votre commande.";
		case "en": return "Cash on delivery is not available for international shipping — choose a payment method below and our team will confirm your order.";
		case "tr": return "Uluslararası kargoda kapıda ödeme yoktur — aşağıdan bir uluslararası ödeme yöntemi seçin, siparişiniz yönetim tarafından onaylanacaktır.";
		case "zh": return "跨境配送不支持货到付款——请在下方选择国际支付方式，管理团队将为您确认订单。";
		default: return INTERNATIONAL_PAYMENT_NOTICE;
	}
}
function getLocalizedIntlPaymentOptions(locale = "ar") {
	if (locale === "ar") return INTL_PAYMENT_OPTIONS;
	return {
		fr: {
			intl_card: {
				id: "intl_card",
				label: "Carte bancaire internationale (Visa / Mastercard)",
				shortLabel: "Visa / Mastercard",
				description: "Paiement international vérifié par l'administration avant expédition."
			},
			mall_escrow: {
				id: "mall_escrow",
				label: "Paiement sécurisé garantie du mall (BaridiMob / Edahabia)",
				shortLabel: "Garantie Mall (BaridiMob / Edahabia)",
				description: "Hadjer Mall protège le client et le commerçant jusqu'à la livraison."
			}
		},
		en: {
			intl_card: {
				id: "intl_card",
				label: "International Bank Card (Visa / Mastercard)",
				shortLabel: "Visa / Mastercard",
				description: "Verified international online payment confirmed prior to dispatch."
			},
			mall_escrow: {
				id: "mall_escrow",
				label: "Mall Escrow Safe Payment (BaridiMob / Edahabia)",
				shortLabel: "Mall Escrow (BaridiMob / Edahabia)",
				description: "Hadjer Mall protects both buyer and merchant until parcel delivery."
			}
		},
		tr: {
			intl_card: {
				id: "intl_card",
				label: "Uluslararası Banka Kartı (Visa / Mastercard)",
				shortLabel: "Visa / Mastercard",
				description: "Gönderim öncesi AVM yönetimi tarafından doğrulanan güvenli online ödeme."
			},
			mall_escrow: {
				id: "mall_escrow",
				label: "AVM Güvenceli Ödeme (BaridiMob / Edahabia)",
				shortLabel: "AVM Güvencesi (BaridiMob / Edahabia)",
				description: "Hadjer Mall paket teslim edilene kadar alıcı ve satıcı haklarını korur."
			}
		},
		zh: {
			intl_card: {
				id: "intl_card",
				label: "国际银行卡 (Visa / Mastercard)",
				shortLabel: "Visa / Mastercard",
				description: "发货前由商城管理团队核验确认的国际在线支付。"
			},
			mall_escrow: {
				id: "mall_escrow",
				label: "商城担保安全支付 (BaridiMob / Edahabia)",
				shortLabel: "商城担保 (BaridiMob / Edahabia)",
				description: "Hadjer Mall 全程保障买家与商家权益，直至包裹送达。"
			}
		}
	}[locale];
}
/**
* Automatically selects between Qoffa Colis trusted traveler (< 3 kg) and
* international cargo (DHL / Aramex / air & sea, >= 3 kg) for orders from
* Turkey or France into Algeria.
*/
function getSmartIntlShippingOption(pavilions, destinationCountry, totalWeightKg, options) {
	if (destinationCountry.toUpperCase() !== "DZ") return null;
	const intlOrigins = [...new Set(pavilions)].filter((p) => p === "fr" || p === "tr");
	if (intlOrigins.length === 0) return null;
	const weightKg = Number(intlOrigins.reduce((sum, origin) => sum + (options?.weightByPavilion?.[origin] ?? (intlOrigins.length === 1 ? totalWeightKg : totalWeightKg / intlOrigins.length)), 0).toFixed(2));
	const safeWeight = Math.max(0, weightKg);
	if (safeWeight < 3) {
		const cost = Math.round(intlOrigins.reduce((sum, origin) => {
			const originWeight = options?.weightByPavilion?.[origin] ?? (intlOrigins.length === 1 ? safeWeight : safeWeight / intlOrigins.length);
			return sum + INTL_TRAVELER_OPTION.basePriceDzd[origin] + Math.max(0, originWeight) * INTL_TRAVELER_OPTION.pricePerKgDzd[origin];
		}, 0));
		return {
			tier: "qoffa_traveler",
			carrierLabel: INTL_TRAVELER_OPTION.label,
			shortLabel: INTL_TRAVELER_OPTION.shortLabel,
			description: INTL_TRAVELER_OPTION.description,
			estimatedDuration: INTL_TRAVELER_OPTION.duration,
			shippingCostDzd: cost,
			weightKg: safeWeight,
			isLightParcel: true
		};
	}
	const routeTable = options?.routes ?? DEFAULT_ROUTE_TABLE;
	const cargoCost = Math.round(intlOrigins.reduce((sum, origin) => {
		const originWeight = options?.weightByPavilion?.[origin] ?? (intlOrigins.length === 1 ? safeWeight : safeWeight / intlOrigins.length);
		const route = getRouteConfig(origin, "DZ", routeTable);
		if (route) return sum + calculateWeightBasedShippingCost(route, originWeight, "standard");
		return sum + 3500 + Math.max(0, originWeight) * 600;
	}, 0));
	return {
		tier: "intl_cargo",
		carrierLabel: INTL_CARGO_OPTION.label,
		shortLabel: INTL_CARGO_OPTION.shortLabel,
		description: INTL_CARGO_OPTION.description,
		estimatedDuration: INTL_CARGO_OPTION.duration,
		shippingCostDzd: cargoCost,
		weightKg: safeWeight,
		isLightParcel: false
	};
}
function isInternationalPavilion(pavilion) {
	return INTERNATIONAL_SHIPPING_PAVILIONS.includes(pavilion);
}
function getCountryInfo(code) {
	return DESTINATION_COUNTRIES.find((country) => country.code === code.toUpperCase()) ?? {
		code: "DZ",
		name: "الجزائر",
		flag: "🇩🇿"
	};
}
var CURRENCY_LABELS = {
	DZD: "دج",
	EUR: "€",
	TRY: "₺",
	USD: "$",
	TND: "د.ت"
};
function formatShippingAmount(value, currency = "DZD") {
	return `${new Intl.NumberFormat("ar-DZ").format(Math.round(value))} ${CURRENCY_LABELS[currency]}`;
}
function getDefaultProductWeightKg(category, subcategory) {
	if (category === "kitchenware") return 1.2;
	if (category === "home_decor") return 1.5;
	if (category === "cosmetics") return .25;
	if (subcategory === "kids") return .3;
	if (subcategory === "pajamas") return .35;
	if (subcategory === "aprons") return .45;
	return .4;
}
function getDefaultProductShippingMeta(code, originPavilion, category, subcategory) {
	const originCountry = originPavilion.toUpperCase();
	return {
		code: code.toUpperCase(),
		originCountry,
		allowedDestinations: [...PAVILION_DELIVERY_COUNTRIES[originPavilion]],
		weightKg: getDefaultProductWeightKg(category, subcategory)
	};
}
function getRouteConfig(originCountry, destinationCountry, routes = DEFAULT_ROUTE_TABLE) {
	const o = originCountry.toUpperCase();
	const d = destinationCountry.toUpperCase();
	return routes.find((r) => r.origin === o && r.destination === d);
}
function calculateWeightBasedShippingCost(route, weightKg, dzDeliveryType = "standard") {
	if (route.origin === "DZ" && route.destination === "DZ" && dzDeliveryType === "shared" && route.travelerDeliveryEnabled) return ALGERIAN_DELIVERY_OPTIONS.shared.priceDzd;
	const safeWeight = Math.max(0, weightKg);
	return Math.round(route.basePriceDzd + safeWeight * route.pricePerKgDzd);
}
function getAvailableCountriesForPavilions(pavilions, productAllowedLists) {
	if (productAllowedLists && productAllowedLists.length > 0) {
		const primaryOrder = productAllowedLists[0];
		const sets = productAllowedLists.map((list) => new Set(list));
		return primaryOrder.filter((code) => sets.every((set) => set.has(code))).map((code) => getCountryInfo(code));
	}
	const uniquePavilions = [...new Set(pavilions)];
	if (uniquePavilions.length === 0) return [getCountryInfo("DZ")];
	const primaryOrder = PAVILION_DELIVERY_COUNTRIES[uniquePavilions[0]];
	const allowedSets = uniquePavilions.map((p) => new Set(PAVILION_DELIVERY_COUNTRIES[p]));
	return primaryOrder.filter((code) => allowedSets.every((set) => set.has(code))).map((code) => getCountryInfo(code));
}
function getShippingRoute(originPavilion, destinationCountry) {
	return SHIPPING_ROUTES[originPavilion][destinationCountry] ?? DISABLED_ROUTE;
}
function getRouteDisplayLabel(originPavilion, destinationCountry, locale = "ar") {
	const dest = getCountryInfo(destinationCountry);
	const origin = getCountryInfo(originPavilion.toUpperCase());
	const destName = localizeCountryName(dest.code, locale, dest.name);
	const originName = localizeCountryName(origin.code, locale, origin.name);
	if (originPavilion.toUpperCase() === destinationCountry.toUpperCase()) switch (locale) {
		case "fr": return `Livraison nationale (${destName})`;
		case "en": return `Domestic delivery (${destName})`;
		case "tr": return `Yurt içi teslimat (${destName})`;
		case "zh": return `本地配送（${destName}）`;
		default: return `توصيل داخلي داخل ${dest.name}`;
	}
	switch (locale) {
		case "fr": return `Expédié vers votre pays (${originName} → ${destName})`;
		case "en": return `Ships to your country (${originName} → ${destName})`;
		case "tr": return `Ülkenize gönderilir (${originName} → ${destName})`;
		case "zh": return `可配送至您的国家（${originName} → ${destName}）`;
		default: return `يُشحن إلى بلدك (من ${origin.name} إلى ${dest.name})`;
	}
}
function evaluateOrderShipping(pavilions, destinationCountry, dzDeliveryType = "standard", options) {
	const uniquePavilions = [...new Set(pavilions)];
	const requiresCountryPrompt = uniquePavilions.some(isInternationalPavilion);
	const totalWeightKg = Number((options?.totalWeightKg ?? 0).toFixed(2));
	if (uniquePavilions.length === 0) return {
		requiresCountryPrompt: false,
		available: true,
		blockedPavilions: [],
		totalShippingCost: 0,
		estimatedDuration: null,
		hasCustomsNotice: false,
		customsIncluded: true,
		hasCrossBorder: false,
		travelerDeliveryAllowed: false,
		carrier: null,
		currency: "DZD",
		totalWeightKg
	};
	const routeTable = options?.routes;
	const blockedPavilions = [];
	let totalShippingCost = 0;
	const durations = [];
	const carriers = [];
	let hasCrossBorder = false;
	let hasCustomsNotice = false;
	let allCustomsIncluded = true;
	let travelerDeliveryAllowed = false;
	let currency = "DZD";
	for (const pavilion of uniquePavilions) {
		const destUpper = destinationCountry.toUpperCase();
		const isCrossBorder = pavilion.toUpperCase() !== destUpper;
		const configuredRoute = routeTable ? getRouteConfig(pavilion, destUpper, routeTable) : void 0;
		if (configuredRoute) {
			if (!configuredRoute.enabled) {
				blockedPavilions.push(pavilion);
				continue;
			}
			const pavilionWeight = options?.weightByPavilion?.[pavilion] ?? (uniquePavilions.length === 1 ? totalWeightKg : totalWeightKg / uniquePavilions.length);
			const useShared = dzDeliveryType === "shared" && pavilion === "dz" && destUpper === "DZ" && configuredRoute.travelerDeliveryEnabled;
			const cost = calculateWeightBasedShippingCost(configuredRoute, pavilionWeight, useShared ? "shared" : "standard");
			totalShippingCost += cost;
			const duration = useShared ? ALGERIAN_DELIVERY_OPTIONS.shared.duration : configuredRoute.duration;
			if (duration && !durations.includes(duration)) durations.push(duration);
			const carrier = useShared ? "توصيل تشاركي / مسافرين" : configuredRoute.carrier;
			if (carrier && !carriers.includes(carrier)) carriers.push(carrier);
			if (configuredRoute.travelerDeliveryEnabled) travelerDeliveryAllowed = true;
			currency = configuredRoute.currency;
			if (isCrossBorder) {
				hasCrossBorder = true;
				if (!configuredRoute.customsIncluded) {
					hasCustomsNotice = true;
					allCustomsIncluded = false;
				}
			}
		} else {
			const baseRoute = getShippingRoute(pavilion, destUpper);
			const defaultRoute = getRouteConfig(pavilion, destUpper, DEFAULT_ROUTE_TABLE);
			const route = pavilion === "dz" && destUpper === "DZ" && baseRoute.enabled ? {
				enabled: true,
				priceDzd: ALGERIAN_DELIVERY_OPTIONS[dzDeliveryType].priceDzd,
				duration: ALGERIAN_DELIVERY_OPTIONS[dzDeliveryType].duration
			} : baseRoute;
			if (!route.enabled) {
				blockedPavilions.push(pavilion);
				continue;
			}
			totalShippingCost += route.priceDzd;
			if (route.duration && !durations.includes(route.duration)) durations.push(route.duration);
			const carrier = pavilion === "dz" && destUpper === "DZ" && dzDeliveryType === "shared" ? "توصيل تشاركي / مسافرين" : defaultRoute?.carrier ?? "شركة شحن معتمدة";
			if (carrier && !carriers.includes(carrier)) carriers.push(carrier);
			if (defaultRoute?.travelerDeliveryEnabled) travelerDeliveryAllowed = true;
			if (isCrossBorder) {
				hasCrossBorder = true;
				if (!(defaultRoute?.customsIncluded ?? false)) {
					hasCustomsNotice = true;
					allCustomsIncluded = false;
				}
			}
		}
	}
	const ok = blockedPavilions.length === 0;
	return {
		requiresCountryPrompt,
		available: ok,
		blockedPavilions,
		totalShippingCost: ok ? totalShippingCost : 0,
		estimatedDuration: ok && durations.length > 0 ? durations.join(" / ") : null,
		hasCustomsNotice: ok && hasCustomsNotice,
		customsIncluded: ok && (!hasCrossBorder || allCustomsIncluded),
		hasCrossBorder: ok && hasCrossBorder,
		travelerDeliveryAllowed: ok && travelerDeliveryAllowed,
		carrier: ok && carriers.length > 0 ? carriers.join(" + ") : null,
		currency,
		totalWeightKg
	};
}
//#endregion
export { normalizeProductImages as A, RENTAL_PLANS as C, getProductShop as D, getProductPavilion as E, MANAGED_SHOP_STAFF_ROLES as F, isShopTrialExpired as I, sortShopsVipFirst as M, ADMIN_WHATSAPP_DISPLAY as N, getShopById as O, ADMIN_WHATSAPP_NUMBER as P, MALL_PAVILIONS as S, getPavilionInfo as T, getRouteDisplayLabel as _, INTERNATIONAL_PAYMENT_NOTICE as a, ALGERIAN_DELIVERY_OPTIONS as b, evaluateOrderShipping as c, getCountryInfo as d, getCustomsNoticeText as f, getLocalizedIntlPaymentOptions as g, getInternationalPaymentNotice as h, DEFAULT_ROUTE_TABLE as i, saveCustomShops as j, loadCustomShops as k, formatShippingAmount as l, getDefaultProductWeightKg as m, CUSTOMS_INCLUDED_TEXT as n, SHIPMENT_STATUSES as o, getDefaultProductShippingMeta as p, CUSTOMS_NOTICE_TEXT as r, SHIPPING_CURRENCIES as s, CORE_ORDER_STATUSES as t, getAvailableCountriesForPavilions as u, getSmartIntlShippingOption as v, getAlgerianDeliveryType as w, INITIAL_MALL_SHOPS as x, isInternationalPavilion as y };
