import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { Et as require_jsx_runtime, Ot as require_react, ht as localizeProductName, mt as localizeProductDescription, q as Button, rt as useLanguage } from "./dist-CVSYuQSx.js";
import { n as useServerFn } from "./createServerFn-qEt8mvKK.js";
import { n as useMarket } from "./market-provider-BybU7UuE.js";
import { n as formatMarketPrice } from "./pricing-DzMaewXv.js";
import { A as toast, G as LoaderCircle, I as Sparkles, m as suggestOutfitPairingsWithGemini } from "./index-BCCYsoId.js";
import { a as translateProductFieldsWithGemini } from "./ai-listing.functions-CLb145AQ.js";
//#region src/hooks/use-product-translation.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var CLIENT_CACHE_PREFIX = "hm_prod_tr_v1:";
function readClientCache(key) {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(`${CLIENT_CACHE_PREFIX}${key}`);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (typeof parsed.name === "string" && parsed.name.trim()) return {
			name: parsed.name,
			description: typeof parsed.description === "string" ? parsed.description : ""
		};
	} catch {}
	return null;
}
function writeClientCache(key, value) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(`${CLIENT_CACHE_PREFIX}${key}`, JSON.stringify(value));
	} catch {}
}
function useTranslatedProduct(product, locale) {
	const translateFn = useServerFn(translateProductFieldsWithGemini);
	const [cached, setCached] = (0, import_react.useState)(null);
	const [translating, setTranslating] = (0, import_react.useState)(false);
	const staticName = product ? localizeProductName(product, locale) : "";
	const staticDescription = product ? localizeProductDescription(product, locale) : "";
	const hasStoredTranslation = Boolean(product && (locale === "ar" || locale === "fr" && Boolean(product.name_fr?.trim()) && (!product.description?.trim() || Boolean(product.description_fr?.trim())) || locale === "en" && Boolean(product.name_en?.trim()) && (!product.description?.trim() || Boolean(product.description_en?.trim()))));
	(0, import_react.useEffect)(() => {
		setCached(null);
		if (!product || locale === "ar" || hasStoredTranslation) {
			setTranslating(false);
			return;
		}
		const targetLocale = locale;
		const key = `${product.code.toUpperCase()}:${targetLocale}:${product.name}`;
		const existing = readClientCache(key);
		if (existing) {
			setCached(existing);
			setTranslating(false);
			return;
		}
		let cancelled = false;
		setTranslating(true);
		translateFn({ data: {
			productCode: product.code,
			name: product.name,
			...product.description?.trim() ? { description: product.description.trim() } : {},
			targetLocale
		} }).then((res) => {
			if (cancelled) return;
			writeClientCache(key, res);
			setCached(res);
		}).catch(() => {}).finally(() => {
			if (!cancelled) setTranslating(false);
		});
		return () => {
			cancelled = true;
		};
	}, [
		product,
		locale,
		hasStoredTranslation,
		translateFn
	]);
	return {
		name: cached?.name || staticName,
		description: cached?.description || staticDescription,
		translating
	};
}
//#endregion
//#region src/components/outfit-pairing-panel.tsx
var import_jsx_runtime = require_jsx_runtime();
var COPY = {
	ar: {
		title: "مُنسّق الإطلالات الذكي",
		subtitle: "يقترح قطعاً متناسقة من محلات المول لإكمال إطلالتك.",
		cta: "نسّق الإطلالة ✨",
		loading: "جارٍ تنسيق القطع...",
		empty: "لا توجد اقتراحات إضافية لهذا المنتج حالياً.",
		view: "عرض القطعة",
		error: "تعذر تنسيق الإطلالة حالياً."
	},
	fr: {
		title: "Styliste IA — Compléter le look",
		subtitle: "Suggestions assorties provenant des boutiques du mall.",
		cta: "Compléter le look ✨",
		loading: "Sélection en cours...",
		empty: "Aucune suggestion complémentaire pour le moment.",
		view: "Voir",
		error: "Impossible de suggérer des assortiments pour le moment."
	},
	en: {
		title: "AI Stylist — Complete the Look",
		subtitle: "Matching pieces curated from shops across the mall.",
		cta: "Complete the Look ✨",
		loading: "Styling look...",
		empty: "No extra pairing suggestions for this item yet.",
		view: "View",
		error: "Could not suggest outfit pairings right now."
	},
	tr: {
		title: "Yapay Zekâ Stilisti — Kombini Tamamla",
		subtitle: "AVM mağazalarından uyumlu parça önerileri.",
		cta: "Kombini Tamamla ✨",
		loading: "Kombin hazırlanıyor...",
		empty: "Bu ürün için henüz ek kombin önerisi yok.",
		view: "İncele",
		error: "Şu anda kombin önerileri getirilemedi."
	},
	zh: {
		title: "AI 搭配师 — 完善整体造型",
		subtitle: "为您甄选商城各店相互呼应的搭配单品。",
		cta: "智能搭配 ✨",
		loading: "正在搭配中...",
		empty: "暂无该商品的更多搭配建议。",
		view: "查看",
		error: "暂时无法生成搭配建议。"
	}
};
function OutfitPairingPanel({ productCode, className = "" }) {
	const { locale } = useLanguage();
	const { marketCurrency } = useMarket();
	const copy = COPY[locale];
	const suggestFn = useServerFn(suggestOutfitPairingsWithGemini);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [result, setResult] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		setResult(null);
		setLoading(false);
	}, [productCode, locale]);
	const handleSuggest = async () => {
		if (loading) return;
		setLoading(true);
		try {
			const res = await suggestFn({ data: {
				productCode,
				locale
			} });
			setResult(res);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : copy.error);
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": "outfit-pairing-panel",
		className: `rounded-2xl border border-gold/40 bg-champagne/10 p-3.5 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "flex items-center gap-1.5 text-xs font-extrabold text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-3.5 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.title })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 text-[10px] leading-4 text-muted-foreground",
					children: copy.subtitle
				})]
			}), !result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				type: "button",
				size: "sm",
				disabled: loading,
				"data-testid": "outfit-pairing-btn",
				onClick: () => void handleSuggest(),
				className: "h-8 shrink-0 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90",
				children: loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.loading })] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copy.cta })
			})]
		}), result && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 space-y-2.5",
			children: [(result.styleTitle || result.styleNote) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl bg-background/85 px-3 py-2 text-[11px]",
				children: [result.styleTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-bold text-ink",
					children: result.styleTitle
				}), result.styleNote && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-0.5 leading-5 text-muted-foreground",
					children: result.styleNote
				})]
			}), result.items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-muted-foreground",
				children: copy.empty
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 gap-2 sm:grid-cols-2",
				children: result.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: `/p/${encodeURIComponent(item.code)}`,
					"data-testid": `outfit-item-${item.code}`,
					className: "flex items-center gap-2.5 rounded-xl border border-gold/30 bg-card p-2 transition hover:border-gold hover:bg-champagne/20",
					children: [item.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: item.image,
						alt: item.name,
						referrerPolicy: "no-referrer",
						className: "size-12 shrink-0 rounded-lg border object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[11px] font-bold text-foreground",
								children: item.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-[10px] text-gold",
								children: item.shopName
							}),
							item.reason && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 line-clamp-2 text-[10px] leading-3.5 text-muted-foreground",
								children: item.reason
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-1 flex items-center justify-between gap-2 text-[10px]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-extrabold text-ink tabular-nums",
									children: formatMarketPrice(item.unitPrice, marketCurrency, locale)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-gold",
									children: copy.view
								})]
							})
						]
					})]
				}, item.code))
			})]
		})]
	});
}
//#endregion
export { useTranslatedProduct as n, OutfitPairingPanel as t };
