import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/market-provider-CDeYiS1F.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var STORE_MARKET_COUNTRIES = [
	{
		code: "DZ",
		name: "الجزائر",
		flag: "🇩🇿",
		defaultCurrency: "DZD",
		currencies: ["DZD"],
		dialCode: "+213",
		phonePlaceholder: "05 XX XX XX XX",
		supportsCodDomestic: true,
		addressMode: "dz_wilaya_commune"
	},
	{
		code: "TR",
		name: "تركيا",
		flag: "🇹🇷",
		defaultCurrency: "TRY",
		currencies: ["TRY", "USD"],
		dialCode: "+90",
		phonePlaceholder: "+90 5XX XXX XX XX",
		supportsCodDomestic: false,
		addressMode: "international_full"
	},
	{
		code: "FR",
		name: "فرنسا",
		flag: "🇫🇷",
		defaultCurrency: "EUR",
		currencies: ["EUR"],
		dialCode: "+33",
		phonePlaceholder: "+33 6 XX XX XX XX",
		supportsCodDomestic: false,
		addressMode: "international_full"
	},
	{
		code: "TN",
		name: "تونس",
		flag: "🇹🇳",
		defaultCurrency: "TND",
		currencies: ["TND"],
		dialCode: "+216",
		phonePlaceholder: "+216 XX XXX XXX",
		supportsCodDomestic: true,
		addressMode: "tn_governorate"
	}
];
function getMarketCountryMeta(code) {
	const upper = code.toUpperCase();
	return STORE_MARKET_COUNTRIES.find((item) => item.code === upper) ?? STORE_MARKET_COUNTRIES[0];
}
var ALGERIA_69_WILAYAS = [
	"01 — أدرار",
	"02 — الشلف",
	"03 — الأغواط",
	"04 — أم البواقي",
	"05 — باتنة",
	"06 — بجاية",
	"07 — بسكرة",
	"08 — بشار",
	"09 — البليدة",
	"10 — البويرة",
	"11 — تمنراست",
	"12 — تبسة",
	"13 — تلمسان",
	"14 — تيارت",
	"15 — تيزي وزو",
	"16 — الجزائر",
	"17 — الجلفة",
	"18 — جيجل",
	"19 — سطيف",
	"20 — سعيدة",
	"21 — سكيكدة",
	"22 — سيدي بلعباس",
	"23 — عنابة",
	"24 — قالمة",
	"25 — قسنطينة",
	"26 — المدية",
	"27 — مستغانم",
	"28 — المسيلة",
	"29 — معسكر",
	"30 — ورقلة",
	"31 — وهران",
	"32 — البيض",
	"33 — إليزي",
	"34 — برج بوعريريج",
	"35 — بومرداس",
	"36 — الطارف",
	"37 — تندوف",
	"38 — تيسمسيلت",
	"39 — الوادي",
	"40 — خنشلة",
	"41 — سوق أهراس",
	"42 — تيبازة",
	"43 — ميلة",
	"44 — عين الدفلى",
	"45 — النعامة",
	"46 — عين تموشنت",
	"47 — غرداية",
	"48 — غليزان",
	"49 — تيميمون",
	"50 — برج باجي مختار",
	"51 — أولاد جلال",
	"52 — بني عباس",
	"53 — عين صالح",
	"54 — عين قزام",
	"55 — تقرت",
	"56 — جانت",
	"57 — المغير",
	"58 — المنيعة",
	"59 — أفلو",
	"60 — بريكة",
	"61 — القنطرة",
	"62 — بئر العاتر",
	"63 — العريشة",
	"64 — قصر الشلالة",
	"65 — عين وسارة",
	"66 — مسعد",
	"67 — قصر البخاري",
	"68 — بوسعادة",
	"69 — الأبيض سيدي الشيخ"
];
var ALGERIA_COMMUNES_BY_CODE = {
	"01": [
		"أدرار",
		"رقان",
		"تسابيت",
		"فنوغيل",
		"زاوية كنتة"
	],
	"02": [
		"الشلف",
		"تنس",
		"بوقادير",
		"الشطية",
		"أولاد فارس",
		"وادي الفضة"
	],
	"03": [
		"الأغواط",
		"عين ماضي",
		"قصر الحيران",
		"تاجموت",
		"سيدي مخلوف"
	],
	"04": [
		"أم البواقي",
		"عين البيضاء",
		"عين مليلة",
		"مسكيانة",
		"عين فكرون"
	],
	"05": [
		"باتنة",
		"عين التوتة",
		"مروانة",
		"آريس",
		"تازولت",
		"نقاوس"
	],
	"06": [
		"بجاية",
		"أقبو",
		"تازملت",
		"أميزور",
		"سيدي عيش",
		"خراطة"
	],
	"07": [
		"بسكرة",
		"طولقة",
		"سيدي عقبة",
		"شتمة",
		"ليشانة",
		"أورلال"
	],
	"08": [
		"بشار",
		"قنادسة",
		"العبادلة",
		"تاغيت",
		"لحمر"
	],
	"09": [
		"البليدة",
		"بوفاريك",
		"بوعينان",
		"الأربعاء",
		"أولاد يعيش",
		"موزاية"
	],
	"10": [
		"البويرة",
		"الأخضرية",
		"سور الغزلان",
		"بشلول",
		"أمشدالة"
	],
	"11": [
		"تمنراست",
		"أبلسة",
		"تاظروك",
		"إيدلس"
	],
	"12": [
		"تبسة",
		"الشريعة",
		"الونزة",
		"مرسط",
		"بئر مقدم"
	],
	"13": [
		"تلمسان",
		"مغنية",
		"شتوان",
		"المنصورة",
		"الرمشي",
		"سبدو",
		"الغزوات"
	],
	"14": [
		"تيارت",
		"فرندة",
		"السوقر",
		"مهدية",
		"رحوية"
	],
	"15": [
		"تيزي وزو",
		"عزازقة",
		"ذراع الميزان",
		"الأربعاء نايث إيراثن",
		"تيقزيرت",
		"بوغني"
	],
	"16": [
		"الجزائر الوسطى",
		"باب الوادي",
		"حسين داي",
		"بئر مراد رايس",
		"حيدرة",
		"القبة",
		"الأبيار",
		"الشراقة",
		"درارية",
		"باب الزوار",
		"الدار البيضاء",
		"برج الكيفان",
		"الحراش",
		"براقي",
		"الرويبة",
		"زرالدة",
		"سطاوالي",
		"دالي إبراهيم"
	],
	"17": [
		"الجلفة",
		"دار الشيوخ",
		"حاسي بحبح",
		"الشارف",
		"فيض البطمة"
	],
	"18": [
		"جيجل",
		"الطاهير",
		"الميلية",
		"الشقفة",
		"زيامة منصورية"
	],
	"19": [
		"سطيف",
		"العلمة",
		"عين ولمان",
		"عين أرنات",
		"بوقاعة",
		"عين الكبيرة"
	],
	"20": [
		"سعيدة",
		"عين الحجر",
		"يوب",
		"سيدي بوبكر"
	],
	"21": [
		"سكيكدة",
		"عزابة",
		"القل",
		"تمالوس",
		"الحروش"
	],
	"22": [
		"سيدي بلعباس",
		"تلاغ",
		"رأس الماء",
		"سفيزف",
		"بن باديس"
	],
	"23": [
		"عنابة",
		"البوني",
		"الحجار",
		"برحال",
		"سرايدي",
		"سيدي عمار"
	],
	"24": [
		"قالمة",
		"وادي الزناتي",
		"بوشقوف",
		"هيليوبوليس"
	],
	"25": [
		"قسنطينة",
		"الخروب",
		"حامة بوزيان",
		"ديدوش مراد",
		"عين سمارة",
		"علي منجلي"
	],
	"26": [
		"المدية",
		"البرواقية",
		"تابلاط",
		"بني سليمان",
		"عوزرة"
	],
	"27": [
		"مستغانم",
		"عين تادلس",
		"سيدي علي",
		"حاسي ماماش",
		"مزغران"
	],
	"28": [
		"المسيلة",
		"سيدي عيسى",
		"حمام الضلعة",
		"مقرة",
		"أولاد دراج"
	],
	"29": [
		"معسكر",
		"سيق",
		"تيغنيف",
		"المحمدية",
		"غريس"
	],
	"30": [
		"ورقلة",
		"حاسي مسعود",
		"الرويسات",
		"سيدي خويلد",
		"انقوسة"
	],
	"31": [
		"وهران",
		"السانية",
		"بئر الجير",
		"أرزيو",
		"بطيوة",
		"الكرمة",
		"عين الترك"
	],
	"32": [
		"البيض",
		"بوقطب",
		"بريزينة",
		"بوعلام"
	],
	"33": [
		"إليزي",
		"إن أمناس",
		"برج عمر إدريس"
	],
	"34": [
		"برج بوعريريج",
		"رأس الوادي",
		"المنصورة",
		"مجانة",
		"الحمادية"
	],
	"35": [
		"بومرداس",
		"برج منايل",
		"خميس الخشنة",
		"دلس",
		"بودواو",
		"الثنية"
	],
	"36": [
		"الطارف",
		"القالة",
		"الذرعان",
		"بن مهيدي",
		"بوحجار"
	],
	"37": ["تندوف", "أم العسل"],
	"38": [
		"تيسمسيلت",
		"ثنية الحد",
		"برج بونعامة",
		"لرجام"
	],
	"39": [
		"الوادي",
		"قمار",
		"الرباح",
		"الدبيلة",
		"حاسي خليفة"
	],
	"40": [
		"خنشلة",
		"قايس",
		"ششار",
		"بابار",
		"بوحمامة"
	],
	"41": [
		"سوق أهراس",
		"سدراتة",
		"مداوروش",
		"تاورة"
	],
	"42": [
		"تيبازة",
		"القليعة",
		"شرشال",
		"حجوط",
		"بوسماعيل",
		"فوكة"
	],
	"43": [
		"ميلة",
		"شلغوم العيد",
		"فرجيوة",
		"تاجنانت",
		"قرارم قوقة"
	],
	"44": [
		"عين الدفلى",
		"خميس مليانة",
		"مليانة",
		"العطاف",
		"جندل"
	],
	"45": [
		"النعامة",
		"مشرية",
		"عين الصفراء",
		"مكمن بن عمار"
	],
	"46": [
		"عين تموشنت",
		"حمام بوحجر",
		"بني صاف",
		"العامرية"
	],
	"47": [
		"غرداية",
		"متليلي",
		"الضاية بن ضحوة",
		"بونورة",
		"القرارة",
		"بريان"
	],
	"48": [
		"غليزان",
		"وادي رهيو",
		"مازونة",
		"منداس",
		"سيدي امحمد بن علي"
	],
	"49": [
		"تيميمون",
		"شروين",
		"أوقروت",
		"تنركوك"
	],
	"50": ["برج باجي مختار", "تيمياوين"],
	"51": [
		"أولاد جلال",
		"سيدي خالد",
		"الدوسن",
		"رأس الميعاد"
	],
	"52": [
		"بني عباس",
		"إيقلي",
		"تبلبالة",
		"كرزاز"
	],
	"53": [
		"عين صالح",
		"عين غار",
		"فقارة الزوى"
	],
	"54": ["عين قزام", "تين زاوتين"],
	"55": [
		"تقرت",
		"تماسين",
		"الطيبات",
		"المقارين",
		"النزلة"
	],
	"56": ["جانت", "برج الحواس"],
	"57": [
		"المغير",
		"جامعة",
		"سيدي عمران",
		"تندلة"
	],
	"58": [
		"المنيعة",
		"حاسي القارة",
		"حاسي الفحل"
	],
	"59": [
		"أفلو",
		"سبقاق",
		"سيدي بوزيد",
		"وادي مرة"
	],
	"60": [
		"بريكة",
		"أمدوكال",
		"بيطام",
		"الجزار",
		"سقانة"
	],
	"61": [
		"القنطرة",
		"عين زعطوط",
		"لوطاية"
	],
	"62": [
		"بئر العاتر",
		"العقلة المالحة",
		"ثليجان"
	],
	"63": [
		"العريشة",
		"البويهي",
		"سيدي الجيلالي"
	],
	"64": [
		"قصر الشلالة",
		"زمالة الأمير عبد القادر",
		"سرغين"
	],
	"65": [
		"عين وسارة",
		"قرنيني",
		"القرنيني",
		"بن هار",
		"البيرين"
	],
	"66": [
		"مسعد",
		"دلدول",
		"سلمانة",
		"عمورة",
		"قطارة"
	],
	"67": [
		"قصر البخاري",
		"مفاتحة",
		"سانق",
		"أولاد عنتر",
		"بوقزول"
	],
	"68": [
		"بوسعادة",
		"الهامل",
		"بن سرور",
		"عين الملح",
		"أولاد سيدي إبراهيم"
	],
	"69": [
		"الأبيض سيدي الشيخ",
		"أربوات",
		"بنود",
		"عين العراك"
	]
};
function getCommunesForWilaya(wilayaLabel) {
	const code = wilayaLabel.match(/^(\d{2})/)?.[1];
	if (!code) return [];
	return [...ALGERIA_COMMUNES_BY_CODE[code] ?? []];
}
var TUNISIA_24_GOVERNORATES = [
	"تونس",
	"أريانة",
	"بن عروس",
	"منوبة",
	"نابل",
	"زغوان",
	"بنزرت",
	"باجة",
	"جندوبة",
	"الكاف",
	"سليانة",
	"القيروان",
	"القصرين",
	"سيدي بوزيد",
	"سوسة",
	"المنستير",
	"المهدية",
	"صفاقس",
	"قفصة",
	"توزر",
	"قبلي",
	"قابس",
	"مدنين",
	"تطاوين"
];
var _jsxFileName = "/app/applet/src/components/market-provider.tsx";
var STORAGE_COUNTRY_KEY = "hadjer-mall-market-country";
var STORAGE_CURRENCY_KEY = "hadjer-mall-market-currency";
var MarketContext = (0, import_react.createContext)(null);
function MarketProvider({ children }) {
	const [marketCountry, setCountryState] = (0, import_react.useState)("DZ");
	const [marketCurrency, setCurrencyState] = (0, import_react.useState)("DZD");
	(0, import_react.useEffect)(() => {
		try {
			const savedCountry = window.localStorage.getItem(STORAGE_COUNTRY_KEY);
			const savedCurrency = window.localStorage.getItem(STORAGE_CURRENCY_KEY);
			if (savedCountry && [
				"DZ",
				"TR",
				"FR",
				"TN"
			].includes(savedCountry)) {
				const meta = getMarketCountryMeta(savedCountry);
				setCountryState(meta.code);
				if (savedCurrency && meta.currencies.includes(savedCurrency)) setCurrencyState(savedCurrency);
				else setCurrencyState(meta.defaultCurrency);
			}
		} catch {}
	}, []);
	const setMarketCountry = (0, import_react.useCallback)((country) => {
		const meta = getMarketCountryMeta(country);
		setCountryState(meta.code);
		setCurrencyState(meta.defaultCurrency);
		try {
			window.localStorage.setItem(STORAGE_COUNTRY_KEY, meta.code);
			window.localStorage.setItem(STORAGE_CURRENCY_KEY, meta.defaultCurrency);
			window.sessionStorage.setItem("hadjer-mall-selected-country", meta.code);
		} catch {}
	}, []);
	const setMarketCurrency = (0, import_react.useCallback)((currency) => {
		if (!getMarketCountryMeta(marketCountry).currencies.includes(currency)) return;
		setCurrencyState(currency);
		try {
			window.localStorage.setItem(STORAGE_CURRENCY_KEY, currency);
		} catch {}
	}, [marketCountry]);
	const value = (0, import_react.useMemo)(() => ({
		marketCountry,
		marketCurrency,
		setMarketCountry,
		setMarketCurrency
	}), [
		marketCountry,
		marketCurrency,
		setMarketCountry,
		setMarketCurrency
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MarketContext.Provider, {
		value,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 78,
		columnNumber: 10
	}, this);
}
function useMarket() {
	const context = (0, import_react.useContext)(MarketContext);
	if (context) return context;
	return {
		marketCountry: "DZ",
		marketCurrency: "DZD",
		setMarketCountry: () => {},
		setMarketCurrency: () => {}
	};
}
//#endregion
export { getCommunesForWilaya as a, TUNISIA_24_GOVERNORATES as i, MarketProvider as n, getMarketCountryMeta as o, STORE_MARKET_COUNTRIES as r, useMarket as s, ALGERIA_69_WILAYAS as t };
