import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { r as STORE_MARKET_COUNTRIES, s as useMarket } from "./market-provider-CDeYiS1F.mjs";
import { t as MARKET_CURRENCY_META } from "./pricing-TrW4S6XA.mjs";
import { k as localizeCountryName } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn } from "./button-CI5K_LGF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/market-switcher-bar-DfggNPFZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/market-switcher-bar.tsx";
var BAR_LABELS = {
	ar: "الدولة والعملة:",
	fr: "Pays et devise :",
	en: "Country & currency:",
	tr: "Ülke ve para birimi:",
	zh: "国家与货币："
};
var HALF_TRACK_REPEAT_INDICES = [
	0,
	1,
	2
];
function MarketSwitcherBar({ className }) {
	const { locale, dir } = useLanguage();
	const { marketCountry, marketCurrency, setMarketCountry, setMarketCurrency } = useMarket();
	const [isPaused, setIsPaused] = (0, import_react.useState)(false);
	const activeMeta = STORE_MARKET_COUNTRIES.find((item) => item.code === marketCountry) ?? STORE_MARKET_COUNTRIES[0];
	const renderCountryGroup = (keyPrefix, isPrimary) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"aria-hidden": isPrimary ? void 0 : true,
		className: "flex shrink-0 items-center gap-2 pe-2",
		children: [STORE_MARKET_COUNTRIES.map((country) => {
			const isSelected = marketCountry === country.code;
			const countryLabel = localizeCountryName(country.code, locale, country.name);
			const currencyHint = country.currencies.length > 1 ? `${country.currencies[0]}/${country.currencies[1]}` : country.defaultCurrency;
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
				type: "button",
				tabIndex: isPrimary ? void 0 : -1,
				"aria-pressed": isPrimary ? isSelected : void 0,
				"data-testid": isPrimary ? `market-country-${country.code}` : void 0,
				onClick: () => setMarketCountry(country.code),
				className: cn("inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap transition-all sm:px-3 sm:text-xs", isSelected ? "border-gold bg-ink text-champagne shadow-xs" : "border-gold/30 bg-background/90 text-foreground hover:border-gold hover:bg-champagne/30"),
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": "true",
						className: "text-sm leading-none",
						children: country.flag
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 57,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: countryLabel }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 60,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						dir: "ltr",
						className: cn("text-[10px] font-extrabold", isSelected ? "text-gold" : "text-muted-foreground"),
						children: isSelected ? marketCurrency : currencyHint
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 61,
						columnNumber: 13
					}, this)
				]
			}, `${keyPrefix}-${country.code}`, true, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 11
			}, this);
		}), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": "true",
			className: "px-1 text-[10px] text-gold/60 select-none",
			children: "✦"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 73,
			columnNumber: 7
		}, this)]
	}, keyPrefix, true, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-testid": "market-switcher-bar",
		role: "group",
		"aria-label": BAR_LABELS[locale],
		dir,
		className: cn("border-b border-gold/20 bg-secondary/45 px-3 py-1.5 backdrop-blur-sm", className),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto flex max-w-7xl items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "hidden shrink-0 text-[11px] font-bold whitespace-nowrap text-muted-foreground sm:inline",
					children: BAR_LABELS[locale]
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 91,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-testid": "market-marquee-viewport",
					onMouseEnter: () => setIsPaused(true),
					onMouseLeave: () => setIsPaused(false),
					onTouchStart: () => setIsPaused(true),
					onTouchEnd: () => setIsPaused(false),
					onTouchCancel: () => setIsPaused(false),
					onPointerDown: () => setIsPaused(true),
					onPointerUp: () => setIsPaused(false),
					onPointerCancel: () => setIsPaused(false),
					className: "market-marquee-viewport pavilion-scroll-mask min-w-0 flex-1 overflow-hidden touch-pan-x",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"data-testid": "market-marquee-track",
						"data-paused": isPaused ? "true" : "false",
						className: "market-marquee-track",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex shrink-0 items-center",
							children: HALF_TRACK_REPEAT_INDICES.map((idx) => renderCountryGroup(`primary-${idx}`, idx === 0))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 112,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex shrink-0 items-center",
							"aria-hidden": "true",
							children: HALF_TRACK_REPEAT_INDICES.map((idx) => renderCountryGroup(`dup-${idx}`, false))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 117,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 107,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 95,
					columnNumber: 9
				}, this),
				activeMeta.currencies.length > 1 && /* @__PURE__ */ (void 0)("div", {
					className: "flex shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-background/90 p-0.5",
					role: "group",
					"aria-label": activeMeta.name,
					children: activeMeta.currencies.map((code) => {
						const active = marketCurrency === code;
						const meta = MARKET_CURRENCY_META[code];
						return /* @__PURE__ */ (void 0)("button", {
							type: "button",
							"aria-pressed": active,
							"data-testid": `market-currency-${code}`,
							onClick: () => setMarketCurrency(code),
							dir: "ltr",
							className: cn("rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap transition-colors sm:text-[11px]", active ? "bg-gold text-ink shadow-xs" : "text-foreground/80 hover:bg-champagne/40"),
							children: [
								code,
								" (",
								meta.symbol,
								")"
							]
						}, code, true, {
							fileName: _jsxFileName,
							lineNumber: 133,
							columnNumber: 17
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 124,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 90,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 80,
		columnNumber: 5
	}, this);
}
//#endregion
export { MarketSwitcherBar as t };
