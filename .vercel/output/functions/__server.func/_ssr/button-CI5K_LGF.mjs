import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { f as TRANSLATIONS } from "./shipping-core-Dttym1_c.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { i as Slot } from "../_libs/@radix-ui/react-collection~_code-Dag81-MN~about-CQqazFyW~admin-BpCWsUB4~cart-sheet-3y~hz2jdhwi+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-CI5K_LGF.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var _jsxFileName$1 = "/app/applet/src/components/language-provider.tsx";
var languageOptions = [
	{
		value: "ar",
		label: "العربية",
		short: "AR",
		flag: "🇩🇿"
	},
	{
		value: "fr",
		label: "Français",
		short: "FR",
		flag: "🇫🇷"
	},
	{
		value: "en",
		label: "English",
		short: "EN",
		flag: "🇬🇧"
	},
	{
		value: "tr",
		label: "Türkçe",
		short: "TR",
		flag: "🇹🇷"
	},
	{
		value: "zh",
		label: "简体中文",
		short: "ZH",
		flag: "🇨🇳"
	}
];
var LanguageContext = (0, import_react.createContext)(null);
function LanguageProvider({ children }) {
	const [locale, setLocale] = (0, import_react.useState)("ar");
	(0, import_react.useEffect)(() => {
		try {
			const saved = window.localStorage.getItem("hadjer-mall-language");
			if (saved === "ar" || saved === "fr" || saved === "en" || saved === "tr" || saved === "zh") setLocale(saved);
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		const nextDir = locale === "ar" ? "rtl" : "ltr";
		document.documentElement.lang = locale;
		document.documentElement.dir = nextDir;
		if (document.body) document.body.dir = nextDir;
		try {
			window.localStorage.setItem("hadjer-mall-language", locale);
		} catch {}
	}, [locale]);
	const value = (0, import_react.useMemo)(() => {
		return {
			locale,
			dir: locale === "ar" ? "rtl" : "ltr",
			setLocale,
			t: (key) => TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS.ar[key] ?? key,
			price: (amount) => {
				const numLocale = locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-DZ" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "en-DZ";
				const formatted = new Intl.NumberFormat(numLocale).format(amount);
				return locale === "ar" ? `${formatted} دج` : `${formatted} DZD`;
			}
		};
	}, [locale]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LanguageContext.Provider, {
		value,
		children
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 76,
		columnNumber: 10
	}, this);
}
function useLanguage() {
	const context = (0, import_react.useContext)(LanguageContext);
	if (!context) return {
		locale: "ar",
		dir: "rtl",
		setLocale: () => {},
		t: (key) => TRANSLATIONS.ar[key] ?? key,
		price: (amount) => `${amount} دج`
	};
	return context;
}
var _jsxFileName = "/app/applet/src/components/ui/button.tsx";
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			xs: "h-6 gap-1 rounded-md px-2 text-xs [&_svg]:size-3",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9",
			"icon-xs": "h-6 w-6 [&_svg]:size-3",
			"icon-sm": "h-8 w-8",
			"icon-lg": "h-10 w-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 47,
		columnNumber: 7
	}, void 0);
});
Button.displayName = "Button";
//#endregion
export { useLanguage as a, languageOptions as i, LanguageProvider as n, cn as r, Button as t };
