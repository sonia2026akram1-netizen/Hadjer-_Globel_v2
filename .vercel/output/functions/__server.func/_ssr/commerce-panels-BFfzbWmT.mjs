import { o as __toESM } from "../_runtime.mjs";
import { T as getProductShop, n as ADMIN_WHATSAPP_NUMBER, o as MALL_PAVILIONS, t as ADMIN_WHATSAPP_DISPLAY } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { s as useMarket } from "./market-provider-CDeYiS1F.mjs";
import { c as getCategoryLabel, i as clothingSubcategoryOptions, o as formatMarketPrice } from "./pricing-TrW4S6XA.mjs";
import { A as localizeFabric, D as localizeColor, E as localizeCategory, F as localizeProductName, N as localizePavilion, V as localizeShop } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~_code-Dag81-MN~about-CQqazFyW~admin-BpCWsUB4~help-CPiZirAM~mer~foc2o3zo+[...].mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { i as useShippingConfig } from "./shipping-config-provider-Duwiwf2P.mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { a as Headphones, c as Boxes, i as Lock, n as Pause, o as ClipboardCheck, r as Menu, s as CircleQuestionMark, t as Play } from "../_libs/lucide-react7.mjs";
import { t as Camera } from "../_libs/lucide-react9.mjs";
import { t as ChevronDown } from "../_libs/lucide-react12.mjs";
import { n as Search, r as Mic, t as Square } from "../_libs/lucide-react13.mjs";
import { t as Crown } from "../_libs/lucide-react20.mjs";
import { t as Download } from "../_libs/lucide-react21.mjs";
import { t as Earth } from "../_libs/lucide-react22.mjs";
import { t as Heart } from "../_libs/lucide-react25.mjs";
import { n as Info, t as MessageCircleMore } from "../_libs/lucide-react27.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { t as PackageSearch } from "../_libs/lucide-react36.mjs";
import { t as ShoppingBag } from "../_libs/lucide-react43.mjs";
import { t as Sparkles } from "../_libs/lucide-react44.mjs";
import { t as Store } from "../_libs/lucide-react45.mjs";
import { t as Truck } from "../_libs/lucide-react47.mjs";
import { t as UserRound } from "../_libs/lucide-react48.mjs";
import { o as Input } from "./input-De4MNM-t.mjs";
import { t as VerifiedMerchantBadge } from "./verified-merchant-badge-DGPLfCbL.mjs";
import { r as voiceSearchWithGemini, t as smartSearchWithGemini } from "./ai-search.functions-Bxep6GYU.mjs";
import { n as useCustomerAuth } from "./customer-auth-provider-D357VGia.mjs";
import { t as MarketSwitcherBar } from "./market-switcher-bar-DfggNPFZ.mjs";
import { n as useStore } from "./store-provider-DlXEnvPR.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, t as Sheet$1 } from "./sheet-SHyM8fOH.mjs";
import { t as Brand } from "./brand-_0MuLPxF.mjs";
import { a as useVoiceRecorder, r as compressImageFile, t as LanguageMenuButton } from "./image-compress-Fjx9r0Rk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/commerce-panels-BFfzbWmT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var PING_URL = "/robots.txt";
var PING_TIMEOUT_MS = 4e3;
var OFFLINE_POLL_MS = 4e3;
async function checkServerReachability(timeoutMs = PING_TIMEOUT_MS) {
	if (typeof window === "undefined" || typeof window.fetch !== "function") return true;
	const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
	const timer = controller ? window.setTimeout(() => controller.abort(), timeoutMs) : null;
	try {
		return (await window.fetch(`${PING_URL}?__ping=${Date.now()}`, {
			method: "GET",
			cache: "no-store",
			headers: {
				"Cache-Control": "no-cache, no-store, must-revalidate",
				Pragma: "no-cache",
				"x-connectivity-check": "1"
			},
			...controller ? { signal: controller.signal } : {}
		})).status < 500;
	} catch {
		return false;
	} finally {
		if (timer !== null) window.clearTimeout(timer);
	}
}
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		let active = true;
		let checking = false;
		let retryTimer = null;
		const clearRetry = () => {
			if (retryTimer !== null) {
				window.clearInterval(retryTimer);
				retryTimer = null;
			}
		};
		const startRetry = () => {
			if (retryTimer !== null) return;
			retryTimer = window.setInterval(() => {
				verify();
			}, OFFLINE_POLL_MS);
		};
		const verify = async () => {
			if (!active || checking) return;
			checking = true;
			const reachable = await checkServerReachability();
			checking = false;
			if (!active) return;
			setIsOnline(reachable);
			if (reachable) clearRetry();
			else startRetry();
		};
		const handleOffline = () => {
			verify();
		};
		const handleOnline = () => {
			setIsOnline(true);
			clearRetry();
			verify();
		};
		const handleVisibilityChange = () => {
			if (document.visibilityState === "visible") verify();
		};
		if (window.navigator.onLine === false) verify();
		window.addEventListener("offline", handleOffline);
		window.addEventListener("online", handleOnline);
		document.addEventListener("visibilitychange", handleVisibilityChange);
		return () => {
			active = false;
			clearRetry();
			window.removeEventListener("offline", handleOffline);
			window.removeEventListener("online", handleOnline);
			document.removeEventListener("visibilitychange", handleVisibilityChange);
		};
	}, []);
	return isOnline;
}
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(false);
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
		setIsInstalled(isStandalone);
		const userAgent = window.navigator.userAgent.toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(userAgent));
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
		};
		const handleAppInstalled = () => {
			setIsInstalled(true);
			setDeferredPrompt(null);
		};
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		return () => {
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
		};
	}, []);
	const install = async () => {
		if (!deferredPrompt) return false;
		await deferredPrompt.prompt();
		const { outcome } = await deferredPrompt.userChoice;
		if (outcome === "accepted") {
			setIsInstalled(true);
			setDeferredPrompt(null);
			return true;
		}
		return false;
	};
	return {
		isInstallable: Boolean(deferredPrompt),
		isInstalled,
		isIOS,
		install
	};
}
var _jsxFileName$5 = "/app/applet/src/components/offer-strip.tsx";
function OfferStrip() {
	const { t } = useLanguage();
	const offer = t("offerBanner");
	const [playing, setPlaying] = (0, import_react.useState)(true);
	const [reduced, setReduced] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => {
			setReduced(preference.matches);
			setPlaying(!preference.matches);
		};
		sync();
		preference.addEventListener("change", sync);
		return () => preference.removeEventListener("change", sync);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-9 items-center gap-2 overflow-hidden bg-ink px-3 text-ink-foreground",
		"aria-label": offer,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "min-w-0 flex-1 overflow-hidden",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "offer-track flex w-max items-center whitespace-nowrap text-xs font-medium sm:text-sm",
				style: { animationPlayState: playing && !reduced ? "running" : "paused" },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "shrink-0 pe-10",
					children: offer
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 31,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "shrink-0 pe-10",
					"aria-hidden": "true",
					children: offer
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 32,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$5,
				lineNumber: 27,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$5,
			lineNumber: 26,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			disabled: reduced,
			"aria-label": reduced ? "animation paused" : playing ? "pause" : "play",
			onClick: () => setPlaying((current) => !current),
			className: "grid size-7 shrink-0 place-items-center rounded-full border border-ink-foreground/40 hover:bg-ink-foreground/10",
			children: playing ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pause, { className: "size-3.5" }, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 44,
				columnNumber: 20
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Play, { className: "size-3.5" }, void 0, false, {
				fileName: _jsxFileName$5,
				lineNumber: 44,
				columnNumber: 53
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$5,
			lineNumber: 37,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$5,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
var _jsxFileName$4 = "/app/applet/src/components/smart-mall-search.tsx";
function normalizeSearchText(value, locale) {
	return value.trim().toLocaleLowerCase(locale).replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/[ةه](?=$|\s)/g, "ا");
}
function getSubcategoryLabelAr(subcategory) {
	return clothingSubcategoryOptions.find((opt) => opt.value === subcategory)?.label ?? subcategory;
}
function SmartMallSearchBar({ shops, products, queryValue, onQueryChange, onSelectShop, onSelectProduct, className }) {
	const { locale, dir, t } = useLanguage();
	const { marketCurrency } = useMarket();
	const { getProductCurrencyPrice } = useShippingConfig();
	const smartSearchFn = useServerFn(smartSearchWithGemini);
	const voiceSearchFn = useServerFn(voiceSearchWithGemini);
	const [imagePreview, setImagePreview] = (0, import_react.useState)(null);
	const [imageFileName, setImageFileName] = (0, import_react.useState)("");
	const [dropdownOpen, setDropdownOpen] = (0, import_react.useState)(false);
	const [aiLoading, setAiLoading] = (0, import_react.useState)(false);
	const [aiError, setAiError] = (0, import_react.useState)(null);
	const [aiErrorVersion, setAiErrorVersion] = (0, import_react.useState)(0);
	const [aiResult, setAiResult] = (0, import_react.useState)(null);
	const [voiceTranscript, setVoiceTranscript] = (0, import_react.useState)("");
	const containerRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const aiRequestIdRef = (0, import_react.useRef)(0);
	const normalizedQuery = queryValue.trim().toLocaleLowerCase(locale);
	const normalizedImageHint = imageFileName.trim().toLocaleLowerCase(locale);
	const showAiError = (msg) => {
		setAiError(msg);
		setAiErrorVersion((v) => v + 1);
	};
	(0, import_react.useEffect)(() => {
		const handleOutside = (event) => {
			const target = event.target;
			if (containerRef.current && target && target.isConnected && !containerRef.current.contains(target)) {
				setDropdownOpen(false);
				setAiError(null);
			}
		};
		const handleKey = (event) => {
			if (event.key === "Escape") {
				setDropdownOpen(false);
				setAiError(null);
			}
		};
		document.addEventListener("pointerdown", handleOutside, true);
		document.addEventListener("mousedown", handleOutside, true);
		document.addEventListener("touchstart", handleOutside, {
			capture: true,
			passive: true
		});
		document.addEventListener("click", handleOutside, true);
		document.addEventListener("keydown", handleKey);
		return () => {
			document.removeEventListener("pointerdown", handleOutside, true);
			document.removeEventListener("mousedown", handleOutside, true);
			document.removeEventListener("touchstart", handleOutside, true);
			document.removeEventListener("click", handleOutside, true);
			document.removeEventListener("keydown", handleKey);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!dropdownOpen) setAiError(null);
	}, [dropdownOpen]);
	(0, import_react.useEffect)(() => {
		if (!aiError) return;
		const timer = window.setTimeout(() => {
			setAiError(null);
		}, 4e3);
		return () => window.clearTimeout(timer);
	}, [aiError, aiErrorVersion]);
	const clearAiState = () => {
		aiRequestIdRef.current += 1;
		setAiLoading(false);
		setAiError(null);
		setAiResult(null);
		setVoiceTranscript("");
	};
	const runVoiceSearch = async (audioDataUrl) => {
		const reqId = ++aiRequestIdRef.current;
		setDropdownOpen(true);
		setAiLoading(true);
		setAiError(null);
		setAiResult(null);
		setVoiceTranscript("");
		try {
			const result = await voiceSearchFn({ data: {
				audioDataUrl,
				locale
			} });
			if (reqId !== aiRequestIdRef.current) return;
			if (result.transcript) {
				setVoiceTranscript(result.transcript);
				onQueryChange(result.transcript);
			}
			setAiResult({
				summary: result.summary,
				detectedAttributes: result.detectedAttributes,
				matchedProductCodes: result.matchedProductCodes,
				matchedShopIds: result.matchedShopIds
			});
		} catch (err) {
			if (reqId !== aiRequestIdRef.current) return;
			showAiError(err instanceof Error ? err.message : locale === "fr" ? "Impossible d'analyser votre recherche vocale." : locale === "en" ? "Unable to process your voice search right now." : locale === "tr" ? "Sesli aramanız şu anda işlenemedi." : locale === "zh" ? "暂时无法处理您的语音搜索，请重试。" : "تعذر فهم البحث الصوتي حالياً، يرجى إعادة المحاولة.");
		} finally {
			if (reqId === aiRequestIdRef.current) setAiLoading(false);
		}
	};
	const voice = useVoiceRecorder({
		maxDurationMs: 18e3,
		locale,
		onRecorded: (dataUrl) => void runVoiceSearch(dataUrl),
		onError: (msg) => {
			setDropdownOpen(true);
			showAiError(msg);
		}
	});
	const runGeminiSearch = async (params) => {
		const q = params.query?.trim();
		const img = params.imageDataUrl?.trim();
		if (!q && !img) return;
		const reqId = ++aiRequestIdRef.current;
		setDropdownOpen(true);
		setAiLoading(true);
		setAiError(null);
		setAiResult(null);
		try {
			const result = await smartSearchFn({ data: {
				...q ? { query: q } : {},
				...img ? { imageDataUrl: img } : {},
				locale
			} });
			if (reqId !== aiRequestIdRef.current) return;
			setAiResult(result);
		} catch (err) {
			if (reqId !== aiRequestIdRef.current) return;
			showAiError(err instanceof Error ? err.message : locale === "fr" ? "Impossible d'analyser la recherche intelligente pour le moment." : locale === "en" ? "Unable to run smart AI search right now." : locale === "tr" ? "Akıllı arama şu anda çalıştırılamıyor." : locale === "zh" ? "暂时无法运行 AI 智能搜索，请重试。" : "تعذر تنفيذ البحث الذكي حالياً، يرجى المحاولة مجدداً.");
		} finally {
			if (reqId === aiRequestIdRef.current) setAiLoading(false);
		}
	};
	const handleImageSelected = async (file) => {
		if (!file) return;
		setImageFileName(file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "));
		setDropdownOpen(true);
		setAiError(null);
		setAiResult(null);
		const compressed = await compressImageFile(file, {
			maxDimension: 960,
			quality: .8
		});
		const reader = new FileReader();
		reader.onload = (e) => {
			const dataUrl = typeof e.target?.result === "string" ? e.target.result : null;
			if (dataUrl) {
				setImagePreview(dataUrl);
				setDropdownOpen(true);
				runGeminiSearch({
					imageDataUrl: dataUrl,
					...queryValue.trim() ? { query: queryValue.trim() } : {}
				});
			}
		};
		reader.readAsDataURL(compressed.file);
	};
	const handleExecuteSearch = () => {
		if (queryValue.trim().split(/\s+/).length >= 2 && dropdownResults.matchingProducts.length === 0) {
			runGeminiSearch({
				query: queryValue.trim(),
				...imagePreview ? { imageDataUrl: imagePreview } : {}
			});
			return;
		}
		setDropdownOpen(false);
		if (dropdownResults.matchingShops.length > 0 && dropdownResults.matchingProducts.length === 0) {
			document.getElementById("mall-shops")?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
			return;
		}
		const catalogEl = document.getElementById("catalog") ?? document.getElementById("mall-shops");
		if (catalogEl) catalogEl.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	const quickSuggestions = locale === "fr" ? [
		"Robe",
		"Pyjama",
		"Enfant",
		"Tablier",
		"Istanbul",
		"Paris"
	] : locale === "en" ? [
		"Dress",
		"Pajamas",
		"Kids",
		"Apron",
		"Istanbul",
		"Paris"
	] : locale === "tr" ? [
		"Elbise",
		"Pijama",
		"Çocuk",
		"Önlük",
		"İstanbul",
		"Paris"
	] : locale === "zh" ? [
		"连衣裙",
		"家居服",
		"童装",
		"围裙",
		"伊斯坦布尔",
		"巴黎"
	] : [
		"فستان",
		"بيجامة",
		"أطفال",
		"مئزر",
		"إسطنبول",
		"باريس"
	];
	const dropdownResults = (0, import_react.useMemo)(() => {
		const emptyCounts = /* @__PURE__ */ new Map();
		if (!normalizedQuery && !imagePreview && !aiResult) return {
			matchingShops: [],
			matchingProducts: [],
			shopMatchCounts: emptyCounts
		};
		if (aiResult) {
			const aiShopOrder = new Map(aiResult.matchedShopIds.map((id, idx) => [id, idx]));
			const aiProductOrder = new Map(aiResult.matchedProductCodes.map((code, idx) => [code, idx]));
			const matchedAiProducts = products.filter((p) => aiProductOrder.has(p.code)).sort((a, b) => (aiProductOrder.get(a.code) ?? 99) - (aiProductOrder.get(b.code) ?? 99));
			const aiShopCounts = /* @__PURE__ */ new Map();
			for (const p of matchedAiProducts) {
				const owner = getProductShop(p.code, shops);
				if (owner) aiShopCounts.set(owner.id, (aiShopCounts.get(owner.id) ?? 0) + 1);
			}
			const matchedAiShops = shops.filter((s) => aiShopOrder.has(s.id) || (aiShopCounts.get(s.id) ?? 0) > 0).sort((a, b) => {
				const orderDiff = (aiShopOrder.get(a.id) ?? 999) - (aiShopOrder.get(b.id) ?? 999);
				if (orderDiff !== 0) return orderDiff;
				const vipDiff = Number(Boolean(b.isVip)) - Number(Boolean(a.isVip));
				if (vipDiff !== 0) return vipDiff;
				return (aiShopCounts.get(b.id) ?? 0) - (aiShopCounts.get(a.id) ?? 0);
			}).map((s) => localizeShop(s, locale));
			if (matchedAiShops.length > 0 || matchedAiProducts.length > 0) return {
				matchingShops: matchedAiShops,
				matchingProducts: matchedAiProducts,
				shopMatchCounts: aiShopCounts
			};
		}
		const normQuery = normalizeSearchText(queryValue, locale);
		const hintTokens = normalizedImageHint.split(/\s+/).filter((tok) => tok.length >= 2);
		const matchingProducts = [...products.filter((product) => {
			if (!normQuery) return Boolean(imagePreview);
			const rawShop = getProductShop(product.code, shops);
			const localizedShop = rawShop ? localizeShop(rawShop, locale) : void 0;
			return [
				product.name,
				product.name_fr ?? "",
				product.name_en ?? "",
				localizeProductName(product, locale),
				product.code,
				product.fabric,
				localizeFabric(product.fabric, locale),
				product.subcategory,
				getSubcategoryLabelAr(product.subcategory),
				getCategoryLabel(product.category),
				localizeCategory(product.category, locale),
				...product.colors,
				...product.colors.map((c) => localizeColor(c, locale)),
				...product.tags,
				rawShop?.name ?? "",
				rawShop?.owner ?? "",
				rawShop?.specialty ?? "",
				rawShop?.city ?? "",
				localizedShop?.name ?? "",
				localizedShop?.owner ?? "",
				localizedShop?.specialty ?? "",
				localizedShop?.city ?? ""
			].some((entry) => normalizeSearchText(entry, locale).includes(normQuery));
		})].sort((a, b) => {
			const aShop = getProductShop(a.code, shops);
			const bShop = getProductShop(b.code, shops);
			const vipDiff = Number(Boolean(bShop?.isVip)) - Number(Boolean(aShop?.isVip));
			if (vipDiff !== 0) return vipDiff;
			if (hintTokens.length > 0) {
				const aHay = `${a.name} ${a.code} ${a.fabric}`.toLocaleLowerCase(locale);
				const bHay = `${b.name} ${b.code} ${b.fabric}`.toLocaleLowerCase(locale);
				const aScore = hintTokens.reduce((s, tok) => s + (aHay.includes(tok) ? 1 : 0), 0);
				const bScore = hintTokens.reduce((s, tok) => s + (bHay.includes(tok) ? 1 : 0), 0);
				if (bScore !== aScore) return bScore - aScore;
			}
			return a.sort_order - b.sort_order;
		});
		const shopMatchCounts = /* @__PURE__ */ new Map();
		for (const product of matchingProducts) {
			const owner = getProductShop(product.code, shops);
			if (owner) shopMatchCounts.set(owner.id, (shopMatchCounts.get(owner.id) ?? 0) + 1);
		}
		return {
			matchingShops: [...shops.filter((rawShop) => {
				if ((shopMatchCounts.get(rawShop.id) ?? 0) > 0) return true;
				if (!normQuery) return Boolean(imagePreview);
				const shop = localizeShop(rawShop, locale);
				return [
					rawShop.name,
					shop.name,
					rawShop.owner,
					shop.owner,
					rawShop.specialty,
					shop.specialty,
					rawShop.city,
					shop.city,
					rawShop.description,
					shop.description
				].some((entry) => normalizeSearchText(entry, locale).includes(normQuery));
			})].sort((a, b) => {
				const vipDiff = Number(Boolean(b.isVip)) - Number(Boolean(a.isVip));
				if (vipDiff !== 0) return vipDiff;
				const countDiff = (shopMatchCounts.get(b.id) ?? 0) - (shopMatchCounts.get(a.id) ?? 0);
				if (countDiff !== 0) return countDiff;
				return Number(Boolean(b.isVerified)) - Number(Boolean(a.isVerified));
			}).map((s) => localizeShop(s, locale)),
			matchingProducts,
			shopMatchCounts
		};
	}, [
		normalizedQuery,
		queryValue,
		imagePreview,
		normalizedImageHint,
		shops,
		products,
		locale,
		aiResult
	]);
	const hasTyped = Boolean(normalizedQuery || imagePreview);
	const totalMatches = dropdownResults.matchingShops.length + dropdownResults.matchingProducts.length;
	const showDropdown = dropdownOpen;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: containerRef,
		dir,
		className: cn("relative", className),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto flex max-w-3xl flex-col gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative flex items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						type: "button",
						onClick: handleExecuteSearch,
						"aria-label": t("searchExecuteBtn") || "تنفيذ البحث",
						title: t("searchExecuteTitle") || "ابحث",
						className: "absolute start-3 z-10 grid size-9 place-items-center rounded-full text-gold transition hover:bg-gold/20 sm:start-3.5",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Search, { className: "size-5" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 457,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 450,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
						value: queryValue,
						onFocus: () => setDropdownOpen(true),
						onChange: (event) => {
							onQueryChange(event.target.value);
							if (aiResult || aiError) clearAiState();
							setDropdownOpen(true);
						},
						onKeyDown: (event) => {
							if (event.key === "Enter") {
								event.preventDefault();
								handleExecuteSearch();
							}
						},
						placeholder: t("searchPlaceholder"),
						"aria-label": t("searchInputAria"),
						className: cn("h-13 rounded-2xl border-2 border-gold/45 bg-card ps-12 text-base font-medium shadow-md focus-visible:ring-gold sm:h-14 sm:ps-13", imagePreview ? "pe-36 sm:pe-42" : queryValue ? "pe-32 sm:pe-36" : "pe-24 sm:pe-28")
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 459,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute end-2 flex items-center gap-1.5 sm:end-2.5",
						children: [
							imagePreview && /* @__PURE__ */ (void 0)("div", {
								className: "relative flex items-center",
								children: [/* @__PURE__ */ (void 0)("img", {
									src: imagePreview,
									alt: t("searchImagePreviewAlt"),
									className: "size-9 rounded-xl border border-gold object-cover shadow-xs"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 483,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("button", {
									type: "button",
									"aria-label": t("searchRemoveImage"),
									onClick: () => {
										setImagePreview(null);
										setImageFileName("");
										clearAiState();
									},
									className: "absolute -end-1 -top-1 grid size-4 place-items-center rounded-full bg-ink text-ink-foreground shadow-xs",
									children: /* @__PURE__ */ (void 0)(X, { className: "size-2.5" }, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 498,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 488,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 482,
								columnNumber: 15
							}, this),
							queryValue && /* @__PURE__ */ (void 0)("button", {
								type: "button",
								"aria-label": t("searchClear"),
								onClick: () => {
									onQueryChange("");
									clearAiState();
									if (!imagePreview) setDropdownOpen(false);
								},
								className: "grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted",
								children: /* @__PURE__ */ (void 0)(X, { className: "size-4" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 513,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 503,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"data-testid": "search-voice-btn",
								"aria-pressed": voice.recording,
								"aria-label": voice.recording ? locale === "fr" ? "Arrêter l'enregistrement vocal" : locale === "en" ? "Stop voice search recording" : locale === "tr" ? "Sesli aramayı durdur" : locale === "zh" ? "停止语音搜索录音" : "إيقاف التسجيل الصوتي" : locale === "fr" ? "Recherche vocale" : locale === "en" ? "Voice search" : locale === "tr" ? "Sesli arama" : locale === "zh" ? "语音搜索" : "البحث الصوتي بالذكاء الاصطناعي",
								title: locale === "fr" ? "Parler pour chercher" : locale === "en" ? "Speak to search" : locale === "tr" ? "Aramak için konuşun" : locale === "zh" ? "语音搜索" : "تحدث للبحث بالدارجة أو العربية أو الفرنسية",
								onClick: () => void voice.start(),
								className: cn("grid size-10 place-items-center rounded-xl border shadow-sm transition-colors", voice.recording ? "animate-pulse border-destructive bg-destructive text-white" : "border-gold/45 bg-champagne/30 text-ink hover:bg-gold hover:text-ink"),
								children: voice.recording ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Square, { className: "size-3.5 fill-current" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 561,
									columnNumber: 17
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mic, { className: "size-4" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 563,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 516,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"aria-label": t("searchCameraAria"),
								title: t("searchCameraTitle"),
								onClick: () => fileInputRef.current?.click(),
								className: "grid size-10 place-items-center rounded-xl border border-gold/45 bg-ink text-gold shadow-sm transition-colors hover:bg-gold hover:text-ink",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Camera, { className: "size-4" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 573,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 566,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
								ref: fileInputRef,
								type: "file",
								accept: "image/*",
								className: "sr-only",
								onChange: (e) => {
									handleImageSelected(e.target.files?.[0]);
									e.target.value = "";
								}
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 575,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 480,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 449,
				columnNumber: 9
			}, this), showDropdown && /* @__PURE__ */ (void 0)("div", {
				"data-testid": "search-results-dropdown",
				className: "absolute inset-x-0 top-full z-50 mt-1.5 max-h-80 overflow-y-auto rounded-2xl border border-gold/45 bg-card p-3 shadow-2xl backdrop-blur-md sm:mt-2 sm:max-h-[420px]",
				role: "region",
				"aria-label": t("searchResultsAria"),
				children: [
					voice.recording && /* @__PURE__ */ (void 0)("div", {
						"data-testid": "search-voice-recording-banner",
						className: "mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-destructive/40 bg-destructive/10 px-3 py-2 text-[11px] font-bold text-destructive",
						children: [/* @__PURE__ */ (void 0)("span", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (void 0)("span", { className: "size-2 animate-ping rounded-full bg-destructive" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 602,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("span", { children: locale === "fr" ? `Écoute en cours... (${voice.seconds}s)` : locale === "en" ? `Listening... (${voice.seconds}s)` : locale === "tr" ? `Dinleniyor... (${voice.seconds} sn)` : locale === "zh" ? `正在聆听... (${voice.seconds}秒)` : `جارٍ الاستماع لصوتك... (${voice.seconds} ث)` }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 603,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 601,
							columnNumber: 17
						}, this), /* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: voice.stop,
							className: "rounded-full bg-destructive px-2.5 py-0.5 text-[10px] font-extrabold text-white",
							children: locale === "fr" ? "Rechercher" : locale === "en" ? "Search" : locale === "tr" ? "Ara" : locale === "zh" ? "立即搜索" : "ابحث الآن"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 615,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 597,
						columnNumber: 15
					}, this),
					voiceTranscript && !aiLoading && /* @__PURE__ */ (void 0)("div", {
						className: "mb-2 flex items-center gap-1.5 rounded-xl border border-gold/30 bg-background px-3 py-1.5 text-[11px] text-foreground",
						children: [/* @__PURE__ */ (void 0)(Mic, { className: "size-3.5 shrink-0 text-gold" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 635,
							columnNumber: 17
						}, this), /* @__PURE__ */ (void 0)("span", {
							className: "truncate font-semibold",
							children: [
								"«",
								voiceTranscript,
								"»"
							]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 636,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 634,
						columnNumber: 15
					}, this),
					imagePreview && /* @__PURE__ */ (void 0)("div", {
						className: "mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-gold/40 bg-ink px-3 py-2 text-[11px] font-bold text-champagne",
						children: [/* @__PURE__ */ (void 0)("div", {
							className: "flex min-w-0 items-center gap-2",
							children: [/* @__PURE__ */ (void 0)("img", {
								src: imagePreview,
								alt: t("searchImagePreviewAlt"),
								className: "size-7 shrink-0 rounded-md border border-gold/60 object-cover"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 643,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("span", {
								className: "truncate",
								children: [t("searchImageMatchHeader"), imageFileName ? ` — ${imageFileName}` : ""]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 648,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 642,
							columnNumber: 17
						}, this), /* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: () => {
								setImagePreview(null);
								setImageFileName("");
								clearAiState();
								setDropdownOpen(false);
							},
							className: "shrink-0 text-gold hover:underline",
							children: t("searchClose")
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 653,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 641,
						columnNumber: 15
					}, this),
					(queryValue.trim() || imagePreview) && /* @__PURE__ */ (void 0)("div", {
						className: "mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold/35 bg-champagne/20 px-3 py-2",
						children: [/* @__PURE__ */ (void 0)("div", {
							className: "flex min-w-0 flex-1 items-center gap-2 text-[11px] font-bold text-ink",
							children: aiLoading ? /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)(LoaderCircle, { className: "size-3.5 shrink-0 animate-spin text-gold" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 674,
								columnNumber: 23
							}, this), /* @__PURE__ */ (void 0)("span", {
								className: "truncate",
								children: locale === "fr" ? "Analyse intelligente par Gemini..." : locale === "en" ? "Analyzing with Gemini AI..." : locale === "tr" ? "Akıllı yapay zekâ analizi yapılıyor..." : locale === "zh" ? "正在通过 AI 智能分析..." : "جارٍ التحليل الذكي بالذكاء الاصطناعي..."
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 675,
								columnNumber: 23
							}, this)] }, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 673,
								columnNumber: 21
							}, this) : aiResult ? /* @__PURE__ */ (void 0)("div", {
								className: "min-w-0 space-y-1",
								children: [/* @__PURE__ */ (void 0)("p", {
									className: "flex items-center gap-1.5 text-[11px] font-extrabold text-ink",
									children: [/* @__PURE__ */ (void 0)(Sparkles, { className: "size-3.5 shrink-0 text-gold" }, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 690,
										columnNumber: 25
									}, this), /* @__PURE__ */ (void 0)("span", {
										className: "truncate",
										children: aiResult.summary
									}, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 691,
										columnNumber: 25
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$4,
									lineNumber: 689,
									columnNumber: 23
								}, this), aiResult.detectedAttributes.length > 0 && /* @__PURE__ */ (void 0)("div", {
									className: "flex flex-wrap gap-1",
									children: aiResult.detectedAttributes.map((attr) => /* @__PURE__ */ (void 0)("span", {
										className: "rounded-full border border-gold/40 bg-background px-2 py-0.5 text-[10px] font-bold text-ink",
										children: attr
									}, attr, false, {
										fileName: _jsxFileName$4,
										lineNumber: 696,
										columnNumber: 29
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 694,
									columnNumber: 25
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 688,
								columnNumber: 21
							}, this) : /* @__PURE__ */ (void 0)("span", {
								className: "flex items-center gap-1.5 truncate text-ink/85",
								children: [/* @__PURE__ */ (void 0)(Sparkles, { className: "size-3.5 shrink-0 text-gold" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 708,
									columnNumber: 23
								}, this), /* @__PURE__ */ (void 0)("span", { children: locale === "fr" ? "Recherche sémantique & visuelle Gemini" : locale === "en" ? "Smart visual & semantic search" : locale === "tr" ? "Akıllı görsel ve anlamsal arama" : locale === "zh" ? "智能视觉与语义搜索" : "جرّب البحث الدلالي والبصري بالذكاء الاصطناعي" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 709,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 707,
								columnNumber: 21
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 671,
							columnNumber: 17
						}, this), !aiLoading && /* @__PURE__ */ (void 0)("button", {
							type: "button",
							"data-testid": "smart-search-ai-btn",
							onClick: () => void runGeminiSearch({
								...queryValue.trim() ? { query: queryValue.trim() } : {},
								...imagePreview ? { imageDataUrl: imagePreview } : {}
							}),
							className: "inline-flex shrink-0 items-center gap-1 rounded-full border border-gold bg-ink px-3 py-1 text-[10px] font-extrabold text-champagne transition hover:bg-ink/90",
							children: [/* @__PURE__ */ (void 0)(Sparkles, { className: "size-3 text-gold" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 735,
								columnNumber: 21
							}, this), /* @__PURE__ */ (void 0)("span", { children: locale === "fr" ? "Recherche IA" : locale === "en" ? "AI Search" : locale === "tr" ? "Yapay Zekâ Ara" : locale === "zh" ? "AI 搜索" : aiResult ? "تحديث التحليل" : "بحث ذكي" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 736,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 724,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 670,
						columnNumber: 15
					}, this),
					aiError && /* @__PURE__ */ (void 0)("div", {
						role: "alert",
						"data-testid": "smart-search-ai-error",
						className: "mb-2.5 flex items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-[11px] font-semibold text-destructive",
						children: [/* @__PURE__ */ (void 0)("span", {
							className: "min-w-0 flex-1 leading-relaxed",
							children: aiError
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 760,
							columnNumber: 17
						}, this), /* @__PURE__ */ (void 0)("button", {
							type: "button",
							"data-testid": "smart-search-ai-error-close",
							"aria-label": locale === "fr" ? "Fermer l'alerte" : locale === "en" ? "Dismiss alert" : locale === "tr" ? "Uyarıyı kapat" : locale === "zh" ? "关闭提示" : "إغلاق التنبيه",
							onClick: () => setAiError(null),
							className: "grid size-5 shrink-0 place-items-center rounded-full text-destructive/80 transition-colors hover:bg-destructive/15 hover:text-destructive",
							children: /* @__PURE__ */ (void 0)(X, {
								className: "size-3.5",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 778,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 761,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 755,
						columnNumber: 15
					}, this),
					!hasTyped ? /* @__PURE__ */ (void 0)("div", {
						className: "space-y-2 px-1 py-1",
						children: [/* @__PURE__ */ (void 0)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (void 0)("p", {
								className: "text-[11px] font-extrabold text-gold",
								children: locale === "fr" ? "Suggestions rapides" : locale === "en" ? "Quick suggestions" : locale === "tr" ? "Hızlı arama önerileri" : locale === "zh" ? "快速搜索建议：" : "اقتراحات بحث سريعة:"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 786,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("button", {
								type: "button",
								"data-testid": "search-dropdown-close-btn",
								"aria-label": t("searchClose"),
								title: t("searchClose"),
								onClick: () => {
									setDropdownOpen(false);
									setAiError(null);
								},
								className: "grid size-6 shrink-0 place-items-center rounded-full border border-gold/30 bg-background/80 text-muted-foreground transition-colors hover:border-gold hover:bg-muted hover:text-foreground",
								children: /* @__PURE__ */ (void 0)(X, {
									className: "size-3.5",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 808,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 797,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 785,
							columnNumber: 17
						}, this), /* @__PURE__ */ (void 0)("div", {
							className: "flex flex-wrap gap-1.5",
							children: quickSuggestions.map((keyword) => /* @__PURE__ */ (void 0)("button", {
								type: "button",
								onClick: () => {
									onQueryChange(keyword);
									clearAiState();
									setDropdownOpen(true);
								},
								className: "rounded-full border border-gold/40 bg-champagne/25 px-3 py-1 text-xs font-bold text-ink transition hover:border-gold hover:bg-gold/25",
								children: keyword
							}, keyword, false, {
								fileName: _jsxFileName$4,
								lineNumber: 813,
								columnNumber: 21
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 811,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 784,
						columnNumber: 15
					}, this) : totalMatches === 0 ? /* @__PURE__ */ (void 0)("div", {
						className: "py-6 text-center",
						children: [/* @__PURE__ */ (void 0)("p", {
							className: "text-xs font-bold text-foreground",
							children: locale === "ar" ? "عذراً، لم يتم العثور على منتجات مطابقة، جرب كلمات أخرى" : locale === "fr" ? "Désolé, aucun produit correspondant trouvé, essayez d'autres mots" : locale === "tr" ? "Üzgünüz, eşleşen ürün bulunamadı, başka kelimeler deneyin" : locale === "zh" ? "抱歉，未找到匹配商品，请尝试其他关键词" : "Sorry, no matching products found, try other keywords"
						}, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 830,
							columnNumber: 17
						}, this), /* @__PURE__ */ (void 0)("div", {
							className: "mt-3 flex flex-wrap items-center justify-center gap-2",
							children: [!aiLoading && /* @__PURE__ */ (void 0)(Button, {
								type: "button",
								onClick: () => void runGeminiSearch({
									...queryValue.trim() ? { query: queryValue.trim() } : {},
									...imagePreview ? { imageDataUrl: imagePreview } : {}
								}),
								className: "rounded-full border border-gold bg-gold px-4 py-1.5 text-xs font-extrabold text-ink hover:bg-champagne",
								children: [/* @__PURE__ */ (void 0)(Sparkles, { className: "size-3.5" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 853,
									columnNumber: 23
								}, this), locale === "ar" ? "بحث ذكي بـ Gemini" : locale === "fr" ? "Essayer la recherche IA" : locale === "tr" ? "Yapay Zekâ ile Ara" : locale === "zh" ? "尝试 AI 智能搜索" : "Try AI Search"]
							}, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 843,
								columnNumber: 21
							}, this), /* @__PURE__ */ (void 0)(Button, {
								type: "button",
								onClick: () => {
									onQueryChange("");
									setImagePreview(null);
									setImageFileName("");
									clearAiState();
									setDropdownOpen(false);
								},
								className: "rounded-full border border-gold bg-ink px-4 py-1.5 text-xs font-bold text-champagne hover:bg-ink/90",
								children: locale === "ar" ? "عرض كل المنتجات" : locale === "fr" ? "Voir tous les produits" : locale === "tr" ? "Tüm ürünleri gör" : locale === "zh" ? "查看全部商品" : "View all products"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 865,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 841,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 829,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [
						/* @__PURE__ */ (void 0)("div", {
							className: "mb-2 flex items-center justify-between gap-2 px-1",
							children: [/* @__PURE__ */ (void 0)("p", {
								className: "text-[11px] font-bold text-muted-foreground",
								children: locale === "fr" ? `${dropdownResults.matchingShops.length} boutique(s) • ${dropdownResults.matchingProducts.length} article(s)` : locale === "en" ? `${dropdownResults.matchingShops.length} shop(s) • ${dropdownResults.matchingProducts.length} item(s)` : locale === "tr" ? `${dropdownResults.matchingShops.length} mağaza • ${dropdownResults.matchingProducts.length} ürün` : locale === "zh" ? `${dropdownResults.matchingShops.length} 家店铺 • ${dropdownResults.matchingProducts.length} 件商品` : `${dropdownResults.matchingShops.length} محل متوفر • ${dropdownResults.matchingProducts.length} قطعة مطابقة`
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 891,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("button", {
								type: "button",
								"data-testid": "search-dropdown-close-btn",
								"aria-label": t("searchClose"),
								title: t("searchClose"),
								onClick: () => {
									setDropdownOpen(false);
									setAiError(null);
								},
								className: "grid size-6 shrink-0 place-items-center rounded-full border border-gold/30 bg-background/80 text-muted-foreground transition-colors hover:border-gold hover:bg-muted hover:text-foreground",
								children: /* @__PURE__ */ (void 0)(X, {
									className: "size-3.5",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 913,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 902,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 890,
							columnNumber: 17
						}, this),
						dropdownResults.matchingShops.length > 0 && /* @__PURE__ */ (void 0)("div", {
							className: "mb-3",
							"data-testid": "search-matching-shops-section",
							children: [/* @__PURE__ */ (void 0)("p", {
								className: "px-2 pb-1.5 text-[11px] font-extrabold text-gold",
								children: locale === "fr" ? `Boutiques proposant cet article (${dropdownResults.matchingShops.length})` : locale === "en" ? `Shops selling matching items (${dropdownResults.matchingShops.length})` : locale === "tr" ? `Bu ürünü satan mağazalar (${dropdownResults.matchingShops.length})` : locale === "zh" ? `销售匹配商品的店铺（${dropdownResults.matchingShops.length}）` : `المحلات التي تبيع هذه السلعة (${dropdownResults.matchingShops.length})`
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 919,
								columnNumber: 21
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "space-y-1",
								children: dropdownResults.matchingShops.map((shop) => {
									const matchCount = dropdownResults.shopMatchCounts.get(shop.id) ?? 0;
									return /* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: () => {
											onSelectShop(shop.id);
											setImagePreview(null);
											setImageFileName("");
											setDropdownOpen(false);
										},
										className: "flex w-full items-center justify-between gap-3 rounded-xl p-2 text-start transition-colors hover:bg-champagne/20",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "flex min-w-0 items-center gap-2.5",
											children: [/* @__PURE__ */ (void 0)("img", {
												src: shop.image,
												alt: shop.name,
												className: "size-9 shrink-0 rounded-lg border object-cover"
											}, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 946,
												columnNumber: 31
											}, this), /* @__PURE__ */ (void 0)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (void 0)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [
														/* @__PURE__ */ (void 0)("p", {
															className: "truncate text-xs font-bold text-foreground",
															children: localizeShop(shop, locale).name
														}, void 0, false, {
															fileName: _jsxFileName$4,
															lineNumber: 953,
															columnNumber: 35
														}, this),
														shop.isVip && /* @__PURE__ */ (void 0)("span", {
															className: "inline-flex shrink-0 items-center gap-0.5 rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-extrabold text-ink",
															children: [
																/* @__PURE__ */ (void 0)(Crown, { className: "size-2.5" }, void 0, false, {
																	fileName: _jsxFileName$4,
																	lineNumber: 958,
																	columnNumber: 39
																}, this),
																" ",
																t("vipBadge")
															]
														}, void 0, true, {
															fileName: _jsxFileName$4,
															lineNumber: 957,
															columnNumber: 37
														}, this),
														(shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime") && /* @__PURE__ */ (void 0)(VerifiedMerchantBadge, {
															compact: true,
															className: "px-1.5 py-0 text-[8.5px]"
														}, void 0, false, {
															fileName: _jsxFileName$4,
															lineNumber: 964,
															columnNumber: 37
														}, this),
														matchCount > 0 && /* @__PURE__ */ (void 0)("span", {
															className: "inline-flex shrink-0 items-center rounded-full border border-gold/45 bg-champagne/40 px-1.5 py-0.5 text-[9px] font-extrabold text-ink tabular-nums",
															children: locale === "fr" ? `${matchCount} article${matchCount > 1 ? "s" : ""}` : locale === "en" ? `${matchCount} item${matchCount > 1 ? "s" : ""}` : locale === "tr" ? `${matchCount} ürün` : locale === "zh" ? `${matchCount} 件` : `${matchCount} ${matchCount === 1 ? "قطعة" : matchCount === 2 ? "قطعتان" : matchCount <= 10 ? "قطع" : "قطعة"}`
														}, void 0, false, {
															fileName: _jsxFileName$4,
															lineNumber: 970,
															columnNumber: 37
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName$4,
													lineNumber: 952,
													columnNumber: 33
												}, this), /* @__PURE__ */ (void 0)("p", {
													className: "truncate text-[10px] text-muted-foreground",
													children: [
														localizeShop(shop, locale).specialty,
														" •",
														" ",
														localizeShop(shop, locale).city
													]
												}, void 0, true, {
													fileName: _jsxFileName$4,
													lineNumber: 983,
													columnNumber: 33
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$4,
												lineNumber: 951,
												columnNumber: 31
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 945,
											columnNumber: 29
										}, this), /* @__PURE__ */ (void 0)("span", {
											className: "inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold text-ink",
											children: [
												/* @__PURE__ */ (void 0)(Store, { className: "size-3 text-gold" }, void 0, false, {
													fileName: _jsxFileName$4,
													lineNumber: 990,
													columnNumber: 31
												}, this),
												" ",
												t("enterShop")
											]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 989,
											columnNumber: 29
										}, this)]
									}, shop.id, true, {
										fileName: _jsxFileName$4,
										lineNumber: 934,
										columnNumber: 27
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 930,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 918,
							columnNumber: 19
						}, this),
						dropdownResults.matchingProducts.length > 0 && /* @__PURE__ */ (void 0)("div", {
							"data-testid": "search-matching-products-section",
							children: [/* @__PURE__ */ (void 0)("p", {
								className: "px-2 pb-1.5 text-[11px] font-extrabold text-gold",
								children: locale === "fr" ? `Pièces & modèles disponibles (${dropdownResults.matchingProducts.length})` : locale === "en" ? `Available pieces (${dropdownResults.matchingProducts.length})` : locale === "tr" ? `Mevcut ürünler ve modeller (${dropdownResults.matchingProducts.length})` : locale === "zh" ? `现货款式（${dropdownResults.matchingProducts.length}）` : `القطع المتوفرة (${dropdownResults.matchingProducts.length})`
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 1001,
								columnNumber: 21
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "space-y-1",
								children: dropdownResults.matchingProducts.map((product) => {
									const rawShop = getProductShop(product.code, shops);
									const shop = rawShop ? localizeShop(rawShop, locale) : void 0;
									const displayPrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
									return /* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: () => {
											onSelectProduct(product);
											setImagePreview(null);
											setImageFileName("");
											setDropdownOpen(false);
										},
										className: "flex w-full items-center justify-between gap-3 rounded-xl p-2 text-start transition-colors hover:bg-champagne/20",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "flex min-w-0 items-center gap-2.5",
											children: [/* @__PURE__ */ (void 0)("img", {
												src: product.images[0],
												alt: product.name,
												className: "size-10 shrink-0 rounded-lg border object-cover"
											}, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 1034,
												columnNumber: 31
											}, this), /* @__PURE__ */ (void 0)("div", {
												className: "min-w-0",
												children: [/* @__PURE__ */ (void 0)("div", {
													className: "flex items-center gap-1.5",
													children: [/* @__PURE__ */ (void 0)("p", {
														className: "truncate text-xs font-bold text-foreground",
														children: localizeProductName(product, locale)
													}, void 0, false, {
														fileName: _jsxFileName$4,
														lineNumber: 1041,
														columnNumber: 35
													}, this), shop?.isVip && /* @__PURE__ */ (void 0)("span", {
														className: "inline-flex shrink-0 items-center gap-0.5 rounded-full bg-gold/90 px-1.5 py-0.5 text-[9px] font-extrabold text-ink",
														children: [
															/* @__PURE__ */ (void 0)(Crown, { className: "size-2.5" }, void 0, false, {
																fileName: _jsxFileName$4,
																lineNumber: 1046,
																columnNumber: 39
															}, this),
															" ",
															t("vipBadge")
														]
													}, void 0, true, {
														fileName: _jsxFileName$4,
														lineNumber: 1045,
														columnNumber: 37
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName$4,
													lineNumber: 1040,
													columnNumber: 33
												}, this), /* @__PURE__ */ (void 0)("p", {
													className: "truncate text-[10px] text-muted-foreground",
													children: [
														shop ? localizeShop(shop, locale).name : t("heroSlide1Label"),
														" •",
														" ",
														/* @__PURE__ */ (void 0)("span", {
															dir: "ltr",
															className: "font-mono whitespace-nowrap shrink-0",
															children: product.code
														}, void 0, false, {
															fileName: _jsxFileName$4,
															lineNumber: 1052,
															columnNumber: 35
														}, this)
													]
												}, void 0, true, {
													fileName: _jsxFileName$4,
													lineNumber: 1050,
													columnNumber: 33
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$4,
												lineNumber: 1039,
												columnNumber: 31
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 1033,
											columnNumber: 29
										}, this), /* @__PURE__ */ (void 0)("span", {
											className: "shrink-0 text-xs font-extrabold text-ink tabular-nums",
											children: formatMarketPrice(displayPrice, marketCurrency, locale)
										}, void 0, false, {
											fileName: _jsxFileName$4,
											lineNumber: 1058,
											columnNumber: 29
										}, this)]
									}, product.id, true, {
										fileName: _jsxFileName$4,
										lineNumber: 1022,
										columnNumber: 27
									}, this);
								})
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 1012,
								columnNumber: 21
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 1e3,
							columnNumber: 19
						}, this)
					] }, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 889,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 590,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 448,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$4,
		lineNumber: 447,
		columnNumber: 5
	}, this);
}
var _jsxFileName$3 = "/app/applet/src/components/site-header.tsx";
var CustomerAccountDialog = (0, import_react.lazy)(() => import("./customer-account-dialog-DlaYyhJg.mjs").then((m) => ({ default: m.CustomerAccountDialog })));
var TrackShipmentDialog = (0, import_react.lazy)(() => import("./track-shipment-dialog-ByP7nEqM.mjs").then((m) => ({ default: m.TrackShipmentDialog })));
var PAVILION_CURRENCY_CODES = {
	dz: "DZD",
	cn: "CNY",
	tr: "TRY",
	fr: "EUR",
	tn: "TND"
};
function SiteHeader({ activePavilion = "all", onSelectPavilion, onOpenRentShop, searchProps }) {
	const { cart, favorites, setCartOpen, setFavoritesOpen, totals } = useStore();
	const { locale, dir, t } = useLanguage();
	const { user, customerName } = useCustomerAuth();
	const [navPlaying, setNavPlaying] = (0, import_react.useState)(true);
	const [reduced, setReduced] = (0, import_react.useState)(false);
	const [trackOpen, setTrackOpen] = (0, import_react.useState)(false);
	const [accountOpen, setAccountOpen] = (0, import_react.useState)(false);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [currentPath, setCurrentPath] = (0, import_react.useState)("/");
	const [currentHash, setCurrentHash] = (0, import_react.useState)("");
	const [catalogTreeOpen, setCatalogTreeOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const syncLocation = () => {
			if (typeof window === "undefined") return;
			const nextPath = window.location.pathname.replace(/\/+$/, "") || "/";
			setCurrentPath(nextPath);
			setCurrentHash(window.location.hash || "");
		};
		syncLocation();
		window.addEventListener("popstate", syncLocation);
		window.addEventListener("hashchange", syncLocation);
		return () => {
			window.removeEventListener("popstate", syncLocation);
			window.removeEventListener("hashchange", syncLocation);
		};
	}, [menuOpen]);
	(0, import_react.useEffect)(() => {
		const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => {
			setReduced(pref.matches);
			setNavPlaying(!pref.matches);
		};
		sync();
		pref.addEventListener("change", sync);
		return () => pref.removeEventListener("change", sync);
	}, []);
	const isHomeCatalogActive = currentPath === "/" && (currentHash === "#mall-shops" || currentHash === "#catalog");
	const isServicesActive = currentPath === "/services";
	const isAboutActive = currentPath === "/about";
	const isSupportActive = currentPath === "/support";
	const isHelpActive = currentPath === "/help";
	const menuItemClass = (active) => cn("flex h-11 w-full items-center justify-between gap-3 rounded-xl border px-3.5 text-sm font-semibold transition-colors", active ? "border-gold bg-champagne/25 text-ink font-extrabold shadow-xs" : "border-border/80 bg-background text-foreground hover:border-gold/55 hover:bg-muted/50");
	const treePavilions = MALL_PAVILIONS.filter((p) => p.id !== "all");
	const renderPavilionButtons = (prefix, ariaHidden = false) => MALL_PAVILIONS.map((pavilion) => {
		const isActive = activePavilion === pavilion.id;
		const currencyCode = PAVILION_CURRENCY_CODES[pavilion.id];
		const localized = localizePavilion(pavilion.id, locale, pavilion.flag);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "inline-flex shrink-0 items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
				type: "button",
				tabIndex: ariaHidden ? -1 : void 0,
				"aria-pressed": isActive,
				onClick: () => onSelectPavilion?.(pavilion.id),
				className: cn("inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-extrabold tracking-wide whitespace-nowrap transition-all duration-300", isActive ? "pavilion-tab-active scale-[1.04]" : "border-gold/45 bg-black/75 text-champagne shadow-sm hover:-translate-y-0.5 hover:border-champagne hover:bg-black hover:text-gold"),
				children: [
					pavilion.id !== "all" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": "true",
						className: "text-base leading-none",
						children: pavilion.flag
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 142,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "size-2 rounded-full bg-gold",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 146,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: localized.label }, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 148,
						columnNumber: 13
					}, this),
					currencyCode && /* @__PURE__ */ (void 0)("span", {
						dir: "ltr",
						className: cn("text-xs font-bold tracking-wide", isActive ? "text-ink/85" : "text-gold"),
						children: [
							"(",
							currencyCode,
							")"
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 150,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 129,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": "true",
				className: "text-xs text-gold/60 select-none",
				children: "✦"
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 161,
				columnNumber: 11
			}, this)]
		}, `${prefix}-${pavilion.id}`, true, {
			fileName: _jsxFileName$3,
			lineNumber: 128,
			columnNumber: 9
		}, this);
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OfferStrip, {}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 170,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MarketSwitcherBar, {}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 171,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
			className: "sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					dir: "rtl",
					"data-testid": "header-logo-bar",
					className: "mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/",
							"aria-label": t("brandHomeAria"),
							className: "flex min-w-0 shrink items-center",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "logo-wave-wrap max-w-full",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
									src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
									alt: t("brandHomeAria"),
									className: "block h-16 w-auto max-w-full object-contain"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 180,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									"aria-hidden": "true",
									className: "logo-gleam-overlay"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 185,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 179,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 178,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
							dir,
							className: "hidden items-center gap-6 text-sm font-medium lg:flex",
							"aria-label": t("navMainAria"),
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
									className: "whitespace-nowrap transition-colors hover:text-gold",
									href: "#mall-shops",
									children: t("navShops")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 194,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
									className: "whitespace-nowrap transition-colors hover:text-gold",
									href: "#catalog",
									children: t("navProducts")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 197,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
									className: "whitespace-nowrap transition-colors hover:text-gold",
									href: "#how-it-works",
									children: t("navRent")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 200,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 189,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex shrink-0 items-center gap-1.5 sm:gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									variant: "ghost",
									size: "icon",
									className: "relative size-9 rounded-full border border-border/70 bg-background/80 text-foreground transition-colors hover:border-gold/60 hover:bg-muted/60 sm:size-10",
									"aria-label": `${t("cart")}, ${cart.length}`,
									onClick: () => setCartOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, { className: "size-[18px] sm:size-[19px]" }, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 213,
										columnNumber: 15
									}, this), totals.total_pieces > 0 && /* @__PURE__ */ (void 0)("span", {
										className: "absolute -start-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground tabular-nums sm:size-4.5 sm:text-[10px]",
										children: cart.length
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 215,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$3,
									lineNumber: 206,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LanguageMenuButton, { className: "sm:size-10" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 220,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
									type: "button",
									variant: "ghost",
									size: "icon",
									"data-testid": "header-menu-trigger",
									"aria-label": t("menuAria"),
									"aria-expanded": menuOpen,
									className: "size-9 rounded-full border border-gold/55 bg-background/80 text-foreground transition-colors hover:border-gold hover:bg-ink hover:text-champagne sm:size-10",
									onClick: () => setMenuOpen(true),
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Menu, {
										className: "size-[18px] sm:size-5",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 231,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 221,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 205,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 173,
					columnNumber: 9
				}, this),
				searchProps && /* @__PURE__ */ (void 0)("div", {
					"data-testid": "header-mobile-search",
					className: "relative z-50 border-t border-gold/20 bg-background/95 px-3 py-2 sm:hidden",
					children: /* @__PURE__ */ (void 0)(SmartMallSearchBar, {
						shops: searchProps.shops,
						products: searchProps.products,
						queryValue: searchProps.queryValue,
						onQueryChange: searchProps.onQueryChange,
						onSelectShop: searchProps.onSelectShop,
						onSelectProduct: searchProps.onSelectProduct
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 241,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 237,
					columnNumber: 11
				}, this),
				onOpenRentShop && /* @__PURE__ */ (void 0)("div", {
					"data-testid": "header-desktop-open-shop",
					className: cn("border-t border-gold/20 bg-background/95 py-2", searchProps ? "hidden sm:block" : "block"),
					children: /* @__PURE__ */ (void 0)("div", {
						className: "mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4",
						children: [/* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: onOpenRentShop,
							className: "open-shop-luxury-btn h-9 w-fit min-w-[220px] px-6 text-sm font-extrabold tracking-wide whitespace-nowrap",
							children: [/* @__PURE__ */ (void 0)(Store, {
								className: "relative z-10 size-4 shrink-0 text-gold",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 266,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("span", {
								className: "relative z-10",
								children: t("openShopInMall")
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 267,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 261,
							columnNumber: 15
						}, this), /* @__PURE__ */ (void 0)("a", {
							href: "/merchant",
							"data-testid": "header-merchant-login-btn",
							className: "inline-flex h-9 items-center justify-center gap-2 rounded-full border border-gold/55 bg-background px-5 text-sm font-extrabold text-ink shadow-xs transition-colors hover:border-gold hover:bg-champagne/25 whitespace-nowrap",
							children: [/* @__PURE__ */ (void 0)(UserRound, {
								className: "size-4 shrink-0 text-gold",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 274,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("span", { children: t("merchantLoginBtn") }, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 275,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 269,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 260,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 253,
					columnNumber: 11
				}, this),
				onSelectPavilion && /* @__PURE__ */ (void 0)("nav", {
					"aria-label": t("pavilionsNavAria"),
					className: "pavilion-nav-strip relative z-10 flex items-center gap-2 px-2.5 py-2 sm:px-3 sm:py-2.5",
					children: [/* @__PURE__ */ (void 0)("div", {
						className: cn("min-w-0 flex-1 overflow-x-auto scrollbar-none touch-pan-x", navPlaying && !reduced && "overflow-hidden pavilion-scroll-mask"),
						children: reduced || !navPlaying ? /* @__PURE__ */ (void 0)("div", {
							className: "flex w-max flex-nowrap items-center gap-2.5 px-1 sm:mx-auto",
							children: renderPavilionButtons("static")
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 293,
							columnNumber: 17
						}, this) : /* @__PURE__ */ (void 0)("div", {
							className: "pavilion-marquee-track",
							children: [/* @__PURE__ */ (void 0)("div", {
								className: "flex shrink-0 items-center gap-3 pe-3",
								children: renderPavilionButtons("primary")
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 298,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("div", {
								className: "flex shrink-0 items-center gap-3 pe-3",
								"aria-hidden": "true",
								children: renderPavilionButtons("duplicate", true)
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 301,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 297,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 286,
						columnNumber: 13
					}, this), !reduced && /* @__PURE__ */ (void 0)("button", {
						type: "button",
						"aria-label": navPlaying ? t("pauseStrip") : t("playStrip"),
						title: navPlaying ? t("pauseStrip") : t("playStrip"),
						onClick: () => setNavPlaying((current) => !current),
						className: "grid size-8 shrink-0 place-items-center rounded-full border border-gold/55 bg-black/80 text-gold shadow-sm transition-colors hover:bg-gold hover:text-ink",
						children: navPlaying ? /* @__PURE__ */ (void 0)(Pause, { className: "size-3.5" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 315,
							columnNumber: 31
						}, this) : /* @__PURE__ */ (void 0)(Play, { className: "size-3.5" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 315,
							columnNumber: 64
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 308,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 282,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 172,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sheet$1, {
			open: menuOpen,
			onOpenChange: setMenuOpen,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SheetContent, {
				side: dir === "rtl" ? "left" : "right",
				dir,
				lang: locale,
				className: "flex w-[84vw] max-w-[340px] flex-col gap-5 overflow-y-auto border-gold/25 bg-background p-5 pt-12",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SheetHeader, {
					className: "items-start text-start sm:text-start",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SheetTitle, {
						className: "flex items-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "logo-wave-wrap max-w-full",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
								src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
								alt: t("brandHomeAria"),
								className: "block h-12 w-auto max-w-full object-contain"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 331,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"aria-hidden": "true",
								className: "logo-gleam-overlay"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 336,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 330,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 329,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 328,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
					"aria-label": t("menuAria"),
					className: "flex flex-col gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							"data-testid": "menu-account",
							onClick: () => {
								setMenuOpen(false);
								setAccountOpen(true);
							},
							className: menuItemClass(false),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserRound, {
									className: "size-4.5 shrink-0 text-gold",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 353,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: user ? customerName || t("menuMyAccountLabel") : t("menuMyAccount")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 354,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 352,
								columnNumber: 15
							}, this), user && /* @__PURE__ */ (void 0)("span", {
								className: "size-2 shrink-0 rounded-full bg-emerald-500",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 359,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 343,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/merchant",
							"data-testid": "menu-merchant-login",
							onClick: () => setMenuOpen(false),
							className: menuItemClass(currentPath === "/merchant"),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, {
									className: "size-4.5 shrink-0 text-gold",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 371,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: t("merchantLoginBtn")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 372,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 370,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 364,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex flex-col",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"data-testid": "menu-shops-products-toggle",
								"aria-expanded": catalogTreeOpen,
								onClick: () => setCatalogTreeOpen((prev) => !prev),
								className: menuItemClass(isHomeCatalogActive),
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "flex min-w-0 items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, {
										className: "size-4.5 shrink-0 text-gold",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 386,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "truncate",
										children: t("menuShopsAndProducts")
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 387,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$3,
									lineNumber: 385,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChevronDown, {
									className: cn("size-4 shrink-0 text-gold transition-transform duration-200", catalogTreeOpen && "rotate-180"),
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 389,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 378,
								columnNumber: 15
							}, this), catalogTreeOpen && /* @__PURE__ */ (void 0)("div", {
								"data-testid": "menu-shops-products-tree",
								className: "ms-5 mt-1.5 flex flex-col gap-1 border-s-2 border-gold/35 ps-3",
								children: [
									/* @__PURE__ */ (void 0)("a", {
										href: "/#mall-shops",
										"aria-current": currentPath === "/" && currentHash === "#mall-shops" ? "page" : void 0,
										onClick: () => {
											setCurrentHash("#mall-shops");
											setMenuOpen(false);
										},
										className: cn("rounded-lg px-3 py-2 text-xs font-semibold transition-colors", currentPath === "/" && currentHash === "#mall-shops" ? "bg-champagne/30 font-extrabold text-ink" : "text-foreground/85 hover:bg-muted/60 hover:text-gold"),
										children: t("navShops")
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 403,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)("a", {
										href: "/#catalog",
										"aria-current": currentPath === "/" && currentHash === "#catalog" ? "page" : void 0,
										onClick: () => {
											setCurrentHash("#catalog");
											setMenuOpen(false);
										},
										className: cn("rounded-lg px-3 py-2 text-xs font-semibold transition-colors", currentPath === "/" && currentHash === "#catalog" ? "bg-champagne/30 font-extrabold text-ink" : "text-foreground/85 hover:bg-muted/60 hover:text-gold"),
										children: t("navProducts")
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 421,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "mt-1 px-3 text-[10px] font-bold text-muted-foreground",
										children: t("menuPavilionsSub")
									}, void 0, false, {
										fileName: _jsxFileName$3,
										lineNumber: 439,
										columnNumber: 19
									}, this),
									treePavilions.map((pav) => {
										const localized = localizePavilion(pav.id, locale, pav.flag);
										const isPavActive = currentPath === "/" && activePavilion === pav.id;
										return /* @__PURE__ */ (void 0)("a", {
											href: `/?pavilion=${pav.id}#mall-shops`,
											"aria-current": isPavActive ? "page" : void 0,
											onClick: (e) => {
												if (onSelectPavilion && currentPath === "/") {
													e.preventDefault();
													onSelectPavilion(pav.id);
												}
												setMenuOpen(false);
											},
											className: cn("flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors", isPavActive ? "bg-champagne/30 font-bold text-ink" : "text-foreground/80 hover:bg-muted/60 hover:text-gold"),
											children: [/* @__PURE__ */ (void 0)("span", {
												"aria-hidden": "true",
												children: pav.flag
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 464,
												columnNumber: 25
											}, this), /* @__PURE__ */ (void 0)("span", {
												className: "truncate",
												children: localized.label
											}, void 0, false, {
												fileName: _jsxFileName$3,
												lineNumber: 465,
												columnNumber: 25
											}, this)]
										}, pav.id, true, {
											fileName: _jsxFileName$3,
											lineNumber: 446,
											columnNumber: 23
										}, this);
									})
								]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 399,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 377,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							"data-testid": "menu-track-shipment",
							onClick: () => {
								setMenuOpen(false);
								setTrackOpen(true);
							},
							className: menuItemClass(false),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PackageSearch, {
									className: "size-4.5 shrink-0 text-gold",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 484,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: t("menuTrackOrder")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 485,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 483,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 474,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							"data-testid": "menu-favorites",
							onClick: () => {
								setMenuOpen(false);
								setFavoritesOpen(true);
							},
							className: menuItemClass(false),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, {
									className: "size-4.5 shrink-0 text-gold",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 500,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: t("favorites")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 501,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 499,
								columnNumber: 15
							}, this), favorites.length > 0 && /* @__PURE__ */ (void 0)("span", {
								className: "grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-gold px-1.5 text-[11px] font-bold text-gold-foreground tabular-nums",
								children: favorites.length
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 504,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 490,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "my-1 border-t border-border/70" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 510,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/services",
							"data-testid": "menu-services",
							"aria-current": isServicesActive ? "page" : void 0,
							onClick: () => setMenuOpen(false),
							className: menuItemClass(isServicesActive),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, {
									className: "size-4.5 shrink-0 text-gold",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 521,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: t("menuShopServices")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 522,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 520,
								columnNumber: 15
							}, this), isServicesActive && /* @__PURE__ */ (void 0)("span", {
								className: "size-2 shrink-0 rounded-full bg-gold",
								"aria-label": t("menuCurrentBadge")
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 525,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 513,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/about",
							"data-testid": "menu-about",
							"aria-current": isAboutActive ? "page" : void 0,
							onClick: () => setMenuOpen(false),
							className: menuItemClass(isAboutActive),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Info, {
									className: "size-4.5 shrink-0 text-gold",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 541,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: t("menuAboutUs")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 542,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 540,
								columnNumber: 15
							}, this), isAboutActive && /* @__PURE__ */ (void 0)("span", {
								className: "size-2 shrink-0 rounded-full bg-gold",
								"aria-label": t("menuCurrentBadge")
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 545,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 533,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/support",
							"data-testid": "menu-support",
							"aria-current": isSupportActive ? "page" : void 0,
							onClick: () => setMenuOpen(false),
							className: menuItemClass(isSupportActive),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Headphones, {
									className: "size-4.5 shrink-0 text-gold",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 561,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: t("menuSupport")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 562,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 560,
								columnNumber: 15
							}, this), isSupportActive && /* @__PURE__ */ (void 0)("span", {
								className: "size-2 shrink-0 rounded-full bg-gold",
								"aria-label": t("menuCurrentBadge")
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 565,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 553,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/help",
							"data-testid": "menu-help",
							"aria-current": isHelpActive ? "page" : void 0,
							onClick: () => setMenuOpen(false),
							className: menuItemClass(isHelpActive),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleQuestionMark, {
									className: "size-4.5 shrink-0 text-gold",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 581,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: t("menuHelp")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 582,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 580,
								columnNumber: 15
							}, this), isHelpActive && /* @__PURE__ */ (void 0)("span", {
								className: "size-2 shrink-0 rounded-full bg-gold",
								"aria-label": t("menuCurrentBadge")
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 585,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 573,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "my-1 border-t border-border/60" }, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 592,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "/admin",
							"data-testid": "menu-mall-admin",
							"aria-current": currentPath === "/admin" ? "page" : void 0,
							onClick: () => setMenuOpen(false),
							className: cn("flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors", currentPath === "/admin" ? "bg-muted font-semibold text-ink" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex min-w-0 items-center gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Lock, {
									className: "size-3.5 shrink-0 opacity-75",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 608,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: t("admin")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 609,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$3,
								lineNumber: 607,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 595,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 341,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$3,
				lineNumber: 322,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 321,
			columnNumber: 7
		}, this),
		accountOpen && /* @__PURE__ */ (void 0)(import_react.Suspense, {
			fallback: null,
			children: /* @__PURE__ */ (void 0)(CustomerAccountDialog, {
				open: accountOpen,
				onOpenChange: setAccountOpen
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 617,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 616,
			columnNumber: 9
		}, this),
		trackOpen && /* @__PURE__ */ (void 0)(import_react.Suspense, {
			fallback: null,
			children: /* @__PURE__ */ (void 0)(TrackShipmentDialog, {
				open: trackOpen,
				onOpenChange: setTrackOpen
			}, void 0, false, {
				fileName: _jsxFileName$3,
				lineNumber: 622,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$3,
			lineNumber: 621,
			columnNumber: 9
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 169,
		columnNumber: 5
	}, this);
}
var _jsxFileName$2 = "/app/applet/src/components/pwa-install-button.tsx";
function PWAInstallButton() {
	const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
	const { dir, t } = useLanguage();
	const [showIOSGuide, setShowIOSGuide] = (0, import_react.useState)(false);
	if (isInstalled) return null;
	if (isInstallable) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		type: "button",
		size: "sm",
		variant: "outline",
		onClick: () => void install(),
		"data-testid": "pwa-install-btn",
		className: "mt-4 h-9 gap-1.5 rounded-full border-gold/60 bg-ink px-4 text-xs font-semibold text-champagne hover:bg-ink/90",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, {
			className: "size-3.5 shrink-0 text-gold",
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 24,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("installAppBtn") }, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 25,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 16,
		columnNumber: 7
	}, this);
	if (isIOS) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		type: "button",
		size: "sm",
		variant: "outline",
		onClick: () => setShowIOSGuide(true),
		"data-testid": "pwa-install-ios-btn",
		className: "mt-4 h-9 gap-1.5 rounded-full border-gold/60 bg-ink px-4 text-xs font-semibold text-champagne hover:bg-ink/90",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Download, {
			className: "size-3.5 shrink-0 text-gold",
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 41,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("installIosBtn") }, void 0, false, {
			fileName: _jsxFileName$2,
			lineNumber: 42,
			columnNumber: 11
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 33,
		columnNumber: 9
	}, this), showIOSGuide && /* @__PURE__ */ (void 0)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "ios-install-title",
		dir,
		className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4",
		onClick: () => setShowIOSGuide(false),
		children: /* @__PURE__ */ (void 0)("div", {
			className: "w-[95vw] max-w-md mx-auto rounded-2xl border border-gold/40 bg-background p-6 text-start shadow-2xl",
			onClick: (event) => event.stopPropagation(),
			children: [
				/* @__PURE__ */ (void 0)("h3", {
					id: "ios-install-title",
					className: "whitespace-normal break-words text-base font-bold text-foreground",
					children: t("installIosTitle")
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 58,
					columnNumber: 15
				}, this),
				/* @__PURE__ */ (void 0)("ol", {
					className: "mt-3 list-decimal space-y-2 ps-5 text-sm leading-6 text-muted-foreground",
					children: [/* @__PURE__ */ (void 0)("li", {
						className: "break-words",
						children: t("installIosStep1")
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 65,
						columnNumber: 17
					}, this), /* @__PURE__ */ (void 0)("li", {
						className: "break-words",
						children: t("installIosStep2")
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 66,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 64,
					columnNumber: 15
				}, this),
				/* @__PURE__ */ (void 0)(Button, {
					type: "button",
					className: "mt-5 min-h-10 h-auto w-full rounded-full bg-ink px-4 py-2 text-champagne whitespace-normal break-words hover:bg-ink/90",
					onClick: () => setShowIOSGuide(false),
					children: t("closeBtn")
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 68,
					columnNumber: 15
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$2,
			lineNumber: 54,
			columnNumber: 13
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$2,
		lineNumber: 46,
		columnNumber: 11
	}, this)] }, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 32,
		columnNumber: 7
	}, this);
	return null;
}
var _jsxFileName$1 = "/app/applet/src/components/store-sections.tsx";
function ValueStrip() {
	const { t } = useLanguage();
	const values = [
		{
			icon: Earth,
			title: t("value1Title"),
			text: t("value1Text")
		},
		{
			icon: Store,
			title: t("value2Title"),
			text: t("value2Text")
		},
		{
			icon: Truck,
			title: t("value3Title"),
			text: t("value3Text")
		}
	];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "border-b bg-champagne/20",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto grid max-w-7xl divide-y px-5 sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-y-0 sm:px-8",
			children: values.map(({ icon: Icon, title, text }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center justify-center gap-4 py-5 sm:px-5",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, {
					className: "size-6 shrink-0 text-gold",
					strokeWidth: 1.5
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 22,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
					className: "text-sm font-semibold",
					children: title
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 24,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-0.5 text-xs text-muted-foreground",
					children: text
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 25,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 23,
					columnNumber: 13
				}, this)]
			}, title, true, {
				fileName: _jsxFileName$1,
				lineNumber: 21,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 19,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
function HowItWorks({ onOpenRentShop }) {
	const { t } = useLanguage();
	const sectionRef = (0, import_react.useRef)(null);
	const [revealed, setRevealed] = (0, import_react.useState)(() => typeof window === "undefined" || typeof IntersectionObserver === "undefined");
	(0, import_react.useEffect)(() => {
		const el = sectionRef.current;
		if (!el || revealed) return;
		const rect = el.getBoundingClientRect();
		if (rect.top < window.innerHeight * .92 && rect.bottom > 0) {
			setRevealed(true);
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) {
				setRevealed(true);
				observer.disconnect();
			}
		}, { threshold: .12 });
		observer.observe(el);
		return () => observer.disconnect();
	}, [revealed]);
	const steps = [
		{
			id: "step-1",
			badge: t("step1Badge"),
			icon: Store,
			title: t("step1Title"),
			text: t("step1Text"),
			cardAnim: "step-card-1",
			iconAnim: "step-icon-1"
		},
		{
			id: "step-2",
			badge: t("step2Badge"),
			icon: Boxes,
			title: t("step2Title"),
			text: t("step2Text"),
			cardAnim: "step-card-2",
			iconAnim: "step-icon-2"
		},
		{
			id: "step-3",
			badge: t("step3Badge"),
			icon: MessageCircleMore,
			title: t("step3Title"),
			text: t("step3Text"),
			cardAnim: "step-card-3",
			iconAnim: "step-icon-3"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		ref: sectionRef,
		id: "how-it-works",
		"data-steps-revealed": revealed ? "true" : "false",
		className: `overflow-x-clip bg-ink py-16 text-ink-foreground sm:py-20 ${revealed ? "steps-revealed" : "steps-pending"}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-7xl px-5 sm:px-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-bold text-ink-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "section-eyebrow-dot size-2 rounded-full",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 107,
								columnNumber: 13
							}, this), t("stepsEyebrow")]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 106,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "section-heading-light-animated mt-3 text-3xl font-extrabold sm:text-4xl",
							children: t("stepsTitle")
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 110,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "section-divider-luxury mx-auto mt-3 w-28 sm:w-40",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 113,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 105,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-12 grid gap-6 md:grid-cols-3 md:gap-6",
					children: steps.map(({ id, badge, icon: Icon, title, text, cardAnim, iconAnim }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
						"data-testid": id,
						className: `step-card-luxury ${cardAnim} flex flex-col items-center px-6 py-7 text-center`,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `step-icon-orb ${iconAnim} mx-auto grid size-16 place-items-center rounded-full border-2 border-gold/65 bg-gradient-to-br from-gold/25 via-ink to-ink text-gold shadow-[0_0_24px_-6px_color-mix(in_oklab,var(--gold)_60%,transparent)]`,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Icon, {
									className: "size-7",
									strokeWidth: 1.6
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 126,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 123,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "step-reveal-badge mt-5 inline-flex items-center justify-center rounded-full border border-champagne/70 bg-gradient-to-r from-gold via-champagne to-gold px-4 py-1 text-xs font-extrabold tracking-wide text-ink shadow-[0_8px_20px_-8px_color-mix(in_oklab,var(--gold)_85%,transparent)] sm:text-sm",
								children: badge
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 129,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
								className: "step-reveal-title mt-4 text-lg font-bold text-champagne",
								children: title
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 133,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "step-reveal-desc mx-auto mt-2.5 max-w-xs text-sm font-light leading-7 text-ink-foreground/90",
								children: text
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 135,
								columnNumber: 15
							}, this)
						]
					}, id, true, {
						fileName: _jsxFileName$1,
						lineNumber: 118,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 116,
					columnNumber: 9
				}, this),
				onOpenRentShop && /* @__PURE__ */ (void 0)("div", {
					className: "mt-10 text-center",
					children: /* @__PURE__ */ (void 0)(Button, {
						size: "lg",
						onClick: onOpenRentShop,
						className: "open-shop-luxury-btn h-12 rounded-full px-8 text-sm font-bold sm:text-base",
						children: [
							/* @__PURE__ */ (void 0)(ClipboardCheck, { className: "size-4 text-gold" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 149,
								columnNumber: 15
							}, this),
							" ",
							t("bookShopNow")
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 144,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 143,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 104,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 96,
		columnNumber: 5
	}, this);
}
function SiteFooter() {
	const { t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("footer", {
		id: "contact",
		className: "bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			id: "about",
			className: "mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Brand, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 167,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-5 max-w-sm text-sm font-light leading-7 text-muted-foreground",
						children: t("footerDesc")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 168,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PWAInstallButton, {}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 171,
						columnNumber: 11
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 166,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					className: "text-sm font-semibold",
					children: t("footerSections")
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 174,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-4 flex flex-col items-start gap-3 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "#mall-shops",
							className: "hover:text-gold",
							children: t("navShops")
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 176,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "#catalog",
							className: "hover:text-gold",
							children: t("allProducts")
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 179,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: "#how-it-works",
							className: "hover:text-gold",
							children: t("rentForMerchants")
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 182,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
							href: `https://wa.me/${ADMIN_WHATSAPP_NUMBER}`,
							target: "_blank",
							rel: "noreferrer",
							className: "hover:text-gold",
							children: t("mallWhatsapp")
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 185,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 175,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 173,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "text-sm font-semibold",
						children: t("footerHelpTitle")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 196,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						dir: "ltr",
						className: "mt-4 w-fit text-sm font-medium",
						children: ADMIN_WHATSAPP_DISPLAY
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 197,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-2 text-sm leading-7 text-muted-foreground",
						children: t("footerDeliveryNote")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 200,
						columnNumber: 11
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 195,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 162,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "border-t",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: t("rights") }, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 205,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-wrap items-center justify-center gap-2.5",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
						to: "/merchant",
						"data-testid": "footer-merchant-login-link",
						className: "inline-flex items-center gap-2 rounded-full border border-gold/55 bg-background px-5 py-2.5 text-sm font-extrabold text-ink shadow-xs transition-colors hover:border-gold hover:bg-champagne/25 whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 212,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("merchantLoginBtn") }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 213,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 207,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$1,
					lineNumber: 206,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 204,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 203,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 161,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/src/components/commerce-panels.tsx";
var CartSheet = (0, import_react.lazy)(() => import("./cart-sheet-3yrTrVri.mjs").then((m) => ({ default: m.CartSheet })));
var CheckoutDialog = (0, import_react.lazy)(() => import("./checkout-dialog-BuCB9oKK.mjs").then((m) => ({ default: m.CheckoutDialog })));
var FavoritesSheet = (0, import_react.lazy)(() => import("./favorites-sheet-D2WBvd83.mjs").then((m) => ({ default: m.FavoritesSheet })));
var ReceiptDialog = (0, import_react.lazy)(() => import("./receipt-dialog-BOGH72SO.mjs").then((m) => ({ default: m.ReceiptDialog })));
function CommercePanels() {
	const [checkoutOpen, setCheckoutOpen] = (0, import_react.useState)(false);
	const [receipt, setReceipt] = (0, import_react.useState)(null);
	const { cartOpen, favoritesOpen, clearCart } = useStore();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Suspense, {
		fallback: null,
		children: [
			cartOpen && /* @__PURE__ */ (void 0)(CartSheet, { onCheckout: () => setCheckoutOpen(true) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 20
			}, this),
			favoritesOpen && /* @__PURE__ */ (void 0)(FavoritesSheet, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 25
			}, this),
			checkoutOpen && /* @__PURE__ */ (void 0)(CheckoutDialog, {
				open: checkoutOpen,
				onOpenChange: setCheckoutOpen,
				onSuccess: (order) => {
					setReceipt(order);
					setCheckoutOpen(false);
					clearCart();
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 9
			}, this),
			receipt && /* @__PURE__ */ (void 0)(ReceiptDialog, {
				receipt,
				onClose: () => setReceipt(null)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 19
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { SmartMallSearchBar as a, SiteHeader as i, HowItWorks as n, ValueStrip as o, SiteFooter as r, useOnlineStatus as s, CommercePanels as t };
