//#region node_modules/.nitro/vite/services/ssr/assets/pricing-TrW4S6XA.js
var categoryOptions = [
	{
		value: "all",
		label: "الكل"
	},
	{
		value: "clothing",
		label: "ملابس"
	},
	{
		value: "cosmetics",
		label: "مستحضرات تجميل"
	},
	{
		value: "kitchenware",
		label: "أدوات المطبخ"
	},
	{
		value: "home_decor",
		label: "المنزل والديكور"
	}
];
var clothingSubcategoryOptions = [
	{
		value: "",
		label: "كل الملابس"
	},
	{
		value: "women",
		label: "ملابس نسائية"
	},
	{
		value: "kids",
		label: "أطفال"
	},
	{
		value: "pajamas",
		label: "بيجامات"
	},
	{
		value: "aprons",
		label: "مآزر"
	}
];
var highlightOptions = [
	{
		value: "new",
		label: "وصل حديثاً",
		code: "HH-08"
	},
	{
		value: "bestseller",
		label: "الأكثر طلباً",
		code: "HH-01"
	},
	{
		value: "series",
		label: "عروض السيري",
		code: "HH-25"
	},
	{
		value: "season",
		label: "تشكيلة الموسم",
		code: "HH-22"
	}
];
var statusLabels = {
	new: "جديد",
	available: "متوفر",
	out_of_stock: "نفذت الكمية"
};
var saleModeLabels = {
	retail: "بالحبة فقط",
	wholesale: "بالسيري فقط",
	both: "بالحبة والسيري"
};
function supportsRetail(product) {
	return product.sale_mode !== "wholesale";
}
function supportsWholesale(product) {
	return product.sale_mode !== "retail";
}
function defaultCartMode(product) {
	return supportsWholesale(product) ? "wholesale" : "retail";
}
function getLineUnitPrice(product, mode) {
	if (mode === "retail") return product.retail_price ?? product.unit_price;
	return product.wholesale_price ?? product.unit_price * product.pieces_per_series;
}
function calculateOrderTotals(lines) {
	return lines.reduce((totals, line) => {
		const pieces = line.sale_mode === "retail" ? line.quantity : line.quantity * line.pieces_per_series;
		return {
			total_series: totals.total_series + (line.sale_mode === "wholesale" ? line.quantity : 0),
			total_pieces: totals.total_pieces + pieces,
			total_amount: totals.total_amount + line.quantity * getLineUnitPrice(line, line.sale_mode)
		};
	}, {
		total_series: 0,
		total_pieces: 0,
		total_amount: 0
	});
}
function getOrderMode(modes) {
	return modes.includes("retail") && modes.includes("wholesale") ? "mixed" : modes.includes("retail") ? "retail" : "wholesale";
}
function formatPrice(value) {
	return `${new Intl.NumberFormat("ar-DZ").format(value)} دج`;
}
function getCategoryLabel(value) {
	return categoryOptions.find((category) => category.value === value)?.label ?? clothingSubcategoryOptions.find((category) => category.value === value)?.label ?? value;
}
var MARKET_CURRENCY_META = {
	DZD: {
		code: "DZD",
		symbol: "دج",
		label: "دينار جزائري",
		decimals: 0
	},
	TRY: {
		code: "TRY",
		symbol: "₺",
		label: "ليرة تركية",
		decimals: 0
	},
	USD: {
		code: "USD",
		symbol: "$",
		label: "دولار أمريكي",
		decimals: 2
	},
	EUR: {
		code: "EUR",
		symbol: "€",
		label: "يورو",
		decimals: 2
	},
	TND: {
		code: "TND",
		symbol: "د.ت",
		label: "دينار تونسي",
		decimals: 2
	}
};
function getDefaultCountryPrices(baseDzdPrice) {
	const safe = Math.max(0, baseDzdPrice);
	return {
		DZD: Math.round(safe),
		TRY: Math.max(1, Math.round(safe * .25)),
		USD: Number(Math.max(.5, safe / 135).toFixed(2)),
		EUR: Number(Math.max(.5, safe / 145).toFixed(2)),
		TND: Number(Math.max(.5, safe / 43).toFixed(2))
	};
}
function resolveProductCurrencyPrice(baseDzdPrice, currency, manualPrices) {
	const manual = manualPrices?.[currency];
	if (typeof manual === "number" && Number.isFinite(manual) && manual > 0) return manual;
	if (currency === "DZD") return Math.round(baseDzdPrice);
	return getDefaultCountryPrices(baseDzdPrice)[currency];
}
function formatMarketPrice(amount, currency, locale = "ar") {
	const meta = MARKET_CURRENCY_META[currency];
	const numberLocale = locale === "en" ? "en-US" : locale === "fr" ? "fr-FR" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "ar-DZ";
	return `${new Intl.NumberFormat(numberLocale, {
		minimumFractionDigits: meta.decimals === 2 && !Number.isInteger(amount) ? 2 : 0,
		maximumFractionDigits: meta.decimals
	}).format(amount)} ${locale !== "ar" && (currency === "DZD" || currency === "TND") ? currency : meta.symbol}`;
}
//#endregion
export { defaultCartMode as a, getCategoryLabel as c, highlightOptions as d, resolveProductCurrencyPrice as f, supportsWholesale as g, supportsRetail as h, clothingSubcategoryOptions as i, getLineUnitPrice as l, statusLabels as m, calculateOrderTotals as n, formatMarketPrice as o, saleModeLabels as p, categoryOptions as r, formatPrice as s, MARKET_CURRENCY_META as t, getOrderMode as u };
