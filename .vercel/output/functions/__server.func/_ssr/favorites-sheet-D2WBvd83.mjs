import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as defaultCartMode, l as getLineUnitPrice, s as formatPrice } from "./pricing-TrW4S6XA.mjs";
import { F as localizeProductName } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, t as Button } from "./button-CI5K_LGF.mjs";
import { t as Heart } from "../_libs/lucide-react25.mjs";
import { t as Plus } from "../_libs/lucide-react39.mjs";
import { t as Trash2 } from "../_libs/lucide-react46.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as useStore } from "./store-provider-DlXEnvPR.mjs";
import { a as SheetTitle, i as SheetHeader, n as SheetContent, r as SheetDescription, t as Sheet$1 } from "./sheet-SHyM8fOH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/favorites-sheet-D2WBvd83.js
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/favorites-sheet.tsx";
function FavoritesSheet() {
	const { locale, dir, t } = useLanguage();
	const { favorites, favoritesOpen, setFavoritesOpen, toggleFavorite, addToCart, setCartOpen } = useStore();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sheet$1, {
		open: favoritesOpen,
		onOpenChange: setFavoritesOpen,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SheetContent, {
			side: dir === "rtl" ? "right" : "left",
			className: "flex w-[94vw] flex-col gap-0 p-0 sm:max-w-md",
			dir,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SheetHeader, {
				className: "border-b px-5 py-5 text-start",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SheetTitle, {
					className: "flex items-center gap-2 text-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: "size-5 text-gold" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 23,
							columnNumber: 13
						}, this),
						" ",
						t("myFavoritesTitle")
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SheetDescription, { children: t("myFavoritesDesc") }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 9
			}, this), favorites.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-1 flex-col items-center justify-center px-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "grid size-16 place-items-center rounded-full bg-champagne/30",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: "size-7 text-gold" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "mt-5 text-lg font-semibold",
						children: t("noFavoritesTitle")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-2 text-xs leading-6 text-muted-foreground",
						children: t("noFavoritesSub")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						className: "mt-5 rounded-full",
						onClick: () => setFavoritesOpen(false),
						children: t("discoverCollection")
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex-1 space-y-4 overflow-y-auto p-5",
				children: favorites.map((product) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid grid-cols-[76px_minmax(0,1fr)] gap-3 rounded-2xl border p-3",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						src: product.images[0],
						alt: product.name,
						width: 76,
						height: 95,
						loading: "lazy",
						className: "aspect-[4/5] rounded-xl object-cover"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 45,
						columnNumber: 17
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										dir: "ltr",
										className: "font-mono text-start text-[9px] font-semibold text-muted-foreground whitespace-nowrap shrink-0",
										children: product.code
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 56,
										columnNumber: 23
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
										className: "mt-1 text-xs font-semibold leading-snug line-clamp-2",
										children: localizeProductName(product, locale)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 62,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 55,
									columnNumber: 21
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									"aria-label": `${t("favRemoveAria")}: ${localizeProductName(product, locale)}`,
									onClick: () => toggleFavorite(product),
									className: "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Trash2, { className: "size-3.5" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 72,
										columnNumber: 23
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 66,
									columnNumber: 21
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 54,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 text-xs font-bold",
								children: formatPrice(getLineUnitPrice(product, defaultCartMode(product)))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 75,
								columnNumber: 19
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								variant: "outline",
								size: "sm",
								className: "mt-3 h-8 rounded-full text-[10px]",
								disabled: product.status === "out_of_stock",
								onClick: () => {
									addToCart(product);
									toast.success(defaultCartMode(product) === "retail" ? t("addedPieceToast") : t("addedSeriesToast"));
									setFavoritesOpen(false);
									setCartOpen(true);
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, {}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 94,
										columnNumber: 21
									}, this),
									" ",
									product.status === "out_of_stock" ? t("outOfStock") : defaultCartMode(product) === "retail" ? t("addOnePiece") : t("addOneSeries")
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 78,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 53,
						columnNumber: 17
					}, this)]
				}, product.id, true, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 15
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { FavoritesSheet };
