//#region src/lib/catalog-core.ts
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
function formatPrice(value) {
	return `${new Intl.NumberFormat("ar-DZ").format(value)} دج`;
}
function getCategoryLabel(value) {
	return categoryOptions.find((category) => category.value === value)?.label ?? clothingSubcategoryOptions.find((category) => category.value === value)?.label ?? value;
}
//#endregion
export { formatPrice as a, highlightOptions as c, supportsRetail as d, supportsWholesale as f, defaultCartMode as i, saleModeLabels as l, categoryOptions as n, getCategoryLabel as o, clothingSubcategoryOptions as r, getLineUnitPrice as s, calculateOrderTotals as t, statusLabels as u };
