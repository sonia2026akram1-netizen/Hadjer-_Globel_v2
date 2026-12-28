import { Et as require_jsx_runtime, ht as localizeProductName, q as Button, rt as useLanguage } from "./dist-CVSYuQSx.js";
import { a as formatPrice, i as defaultCartMode, s as getLineUnitPrice } from "./catalog-core-DGtxdEaG.js";
import { n as useStore } from "./store-provider-B14t32i6.js";
import { t as Trash2 } from "./trash-2-CErUL45x.js";
import { A as toast, J as Heart, c as SheetDescription, l as SheetHeader, o as Sheet, s as SheetContent, u as SheetTitle, z as Plus } from "./index-BCCYsoId.js";
//#region src/components/favorites-sheet.tsx
var import_jsx_runtime = require_jsx_runtime();
function FavoritesSheet() {
	const { locale, dir, t } = useLanguage();
	const { favorites, favoritesOpen, setFavoritesOpen, toggleFavorite, addToCart, setCartOpen } = useStore();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
		open: favoritesOpen,
		onOpenChange: setFavoritesOpen,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
			side: dir === "rtl" ? "right" : "left",
			className: "flex w-[94vw] flex-col gap-0 p-0 sm:max-w-md",
			dir,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetHeader, {
				className: "border-b px-5 py-5 text-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetTitle, {
					className: "flex items-center gap-2 text-lg",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-5 text-gold" }),
						" ",
						t("myFavoritesTitle")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetDescription, { children: t("myFavoritesDesc") })]
			}), favorites.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-1 flex-col items-center justify-center px-8 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-16 place-items-center rounded-full bg-champagne/30",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { className: "size-7 text-gold" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mt-5 text-lg font-semibold",
						children: t("noFavoritesTitle")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs leading-6 text-muted-foreground",
						children: t("noFavoritesSub")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-5 rounded-full",
						onClick: () => setFavoritesOpen(false),
						children: t("discoverCollection")
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex-1 space-y-4 overflow-y-auto p-5",
				children: favorites.map((product) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid grid-cols-[76px_minmax(0,1fr)] gap-3 rounded-2xl border p-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.images[0],
						alt: product.name,
						width: 76,
						height: 95,
						loading: "lazy",
						className: "aspect-[4/5] rounded-xl object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "font-mono text-start text-[9px] font-semibold text-muted-foreground whitespace-nowrap shrink-0",
										children: product.code
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-1 text-xs font-semibold leading-snug line-clamp-2",
										children: localizeProductName(product, locale)
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `${t("favRemoveAria")}: ${localizeProductName(product, locale)}`,
									onClick: () => toggleFavorite(product),
									className: "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-3.5" })
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs font-bold",
								children: formatPrice(getLineUnitPrice(product, defaultCartMode(product)))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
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
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}),
									" ",
									product.status === "out_of_stock" ? t("outOfStock") : defaultCartMode(product) === "retail" ? t("addOnePiece") : t("addOneSeries")
								]
							})
						]
					})]
				}, product.id))
			})]
		})
	});
}
//#endregion
export { FavoritesSheet };
