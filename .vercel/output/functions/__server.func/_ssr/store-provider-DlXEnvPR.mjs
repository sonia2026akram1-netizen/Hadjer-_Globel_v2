import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as defaultCartMode, n as calculateOrderTotals } from "./pricing-TrW4S6XA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-provider-DlXEnvPR.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/store-provider.tsx";
var StoreContext = (0, import_react.createContext)(null);
function StoreProvider({ children }) {
	const [cart, setCart] = (0, import_react.useState)([]);
	const [favorites, setFavorites] = (0, import_react.useState)([]);
	const [loaded, setLoaded] = (0, import_react.useState)(false);
	const [cartOpen, setCartOpen] = (0, import_react.useState)(false);
	const [favoritesOpen, setFavoritesOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		try {
			const savedCart = JSON.parse(localStorage.getItem("hanout-cart") ?? "[]");
			const savedFavorites = JSON.parse(localStorage.getItem("hanout-favorites") ?? "[]");
			if (Array.isArray(savedCart)) setCart(savedCart.map((line) => ({
				...line,
				sale_mode: line.sale_mode ?? defaultCartMode(line.product)
			})));
			if (Array.isArray(savedFavorites)) setFavorites(savedFavorites);
		} catch {
			localStorage.removeItem("hanout-cart");
			localStorage.removeItem("hanout-favorites");
		} finally {
			setLoaded(true);
		}
	}, []);
	(0, import_react.useEffect)(() => {
		if (loaded) localStorage.setItem("hanout-cart", JSON.stringify(cart));
	}, [cart, loaded]);
	(0, import_react.useEffect)(() => {
		if (loaded) localStorage.setItem("hanout-favorites", JSON.stringify(favorites));
	}, [favorites, loaded]);
	const value = (0, import_react.useMemo)(() => {
		const totals = calculateOrderTotals(cart.map((line) => ({
			...line.product,
			quantity: line.quantity,
			sale_mode: line.sale_mode
		})));
		return {
			cart,
			favorites,
			cartOpen,
			favoritesOpen,
			setCartOpen,
			setFavoritesOpen,
			addToCart: (product, quantity = 1, mode = defaultCartMode(product)) => {
				setCart((current) => {
					if (current.find((line) => line.product.id === product.id && line.sale_mode === mode)) return current.map((line) => line.product.id === product.id && line.sale_mode === mode ? {
						...line,
						product,
						quantity: Math.min(99, line.quantity + quantity)
					} : line);
					return [...current, {
						product,
						quantity: Math.min(99, Math.max(1, quantity)),
						sale_mode: mode
					}];
				});
			},
			updateQuantity: (productId, quantity, mode) => {
				if (quantity < 1) return;
				setCart((current) => current.map((line) => line.product.id === productId && (!mode || line.sale_mode === mode) ? {
					...line,
					quantity: Math.min(99, quantity)
				} : line));
			},
			removeFromCart: (productId, mode) => setCart((current) => current.filter((line) => line.product.id !== productId || mode !== void 0 && line.sale_mode !== mode)),
			clearCart: () => setCart([]),
			toggleFavorite: (product) => {
				setFavorites((current) => current.some((item) => item.id === product.id) ? current.filter((item) => item.id !== product.id) : [...current, product]);
			},
			isFavorite: (productId) => favorites.some((item) => item.id === productId),
			totals
		};
	}, [
		cart,
		favorites,
		cartOpen,
		favoritesOpen
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StoreContext.Provider, {
		value,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 124,
		columnNumber: 10
	}, this);
}
function useStore() {
	const context = (0, import_react.useContext)(StoreContext);
	if (!context) throw new Error("useStore must be used inside StoreProvider");
	return context;
}
//#endregion
export { useStore as n, StoreProvider as t };
