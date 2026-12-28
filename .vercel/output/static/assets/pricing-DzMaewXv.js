import { Tt as createLucideIcon } from "./dist-CVSYuQSx.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Check = createLucideIcon("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]);
//#endregion
//#region src/lib/pricing.ts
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
export { Check as i, formatMarketPrice as n, resolveProductCurrencyPrice as r, MARKET_CURRENCY_META as t };
