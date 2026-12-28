import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { Et as require_jsx_runtime, Ot as require_react } from "./dist-CVSYuQSx.js";
import { i as defaultCartMode, t as calculateOrderTotals } from "./catalog-core-DGtxdEaG.js";
//#region src/components/store-provider.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreContext.Provider, {
		value,
		children
	});
}
function useStore() {
	const context = (0, import_react.useContext)(StoreContext);
	if (!context) throw new Error("useStore must be used inside StoreProvider");
	return context;
}
//#endregion
export { useStore as n, StoreProvider as t };
