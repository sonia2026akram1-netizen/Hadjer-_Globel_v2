import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  calculateOrderTotals,
  defaultCartMode,
  type CartLine,
  type CartSaleMode,
  type Product,
} from "@/lib/catalog-core";

type StoreContextValue = {
  cart: CartLine[];
  favorites: Product[];
  cartOpen: boolean;
  favoritesOpen: boolean;
  setCartOpen: (open: boolean) => void;
  setFavoritesOpen: (open: boolean) => void;
  addToCart: (product: Product, quantity?: number, mode?: CartSaleMode) => void;
  updateQuantity: (productId: string, quantity: number, mode?: CartSaleMode) => void;
  removeFromCart: (productId: string, mode?: CartSaleMode) => void;
  clearCart: () => void;
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
  totals: ReturnType<typeof calculateOrderTotals>;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("hanout-cart") ?? "[]") as CartLine[];
      const savedFavorites = JSON.parse(
        localStorage.getItem("hanout-favorites") ?? "[]",
      ) as Product[];
      if (Array.isArray(savedCart))
        setCart(
          savedCart.map((line) => ({
            ...line,
            sale_mode: line.sale_mode ?? defaultCartMode(line.product),
          })),
        );
      if (Array.isArray(savedFavorites)) setFavorites(savedFavorites);
    } catch {
      localStorage.removeItem("hanout-cart");
      localStorage.removeItem("hanout-favorites");
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem("hanout-cart", JSON.stringify(cart));
  }, [cart, loaded]);

  useEffect(() => {
    if (loaded) localStorage.setItem("hanout-favorites", JSON.stringify(favorites));
  }, [favorites, loaded]);

  const value = useMemo<StoreContextValue>(() => {
    const totals = calculateOrderTotals(
      cart.map((line) => ({ ...line.product, quantity: line.quantity, sale_mode: line.sale_mode })),
    );
    return {
      cart,
      favorites,
      cartOpen,
      favoritesOpen,
      setCartOpen,
      setFavoritesOpen,
      addToCart: (product, quantity = 1, mode = defaultCartMode(product)) => {
        setCart((current) => {
          const existing = current.find(
            (line) => line.product.id === product.id && line.sale_mode === mode,
          );
          if (existing) {
            return current.map((line) =>
              line.product.id === product.id && line.sale_mode === mode
                ? { ...line, product, quantity: Math.min(99, line.quantity + quantity) }
                : line,
            );
          }
          return [
            ...current,
            { product, quantity: Math.min(99, Math.max(1, quantity)), sale_mode: mode },
          ];
        });
      },
      updateQuantity: (productId, quantity, mode) => {
        if (quantity < 1) return;
        setCart((current) =>
          current.map((line) =>
            line.product.id === productId && (!mode || line.sale_mode === mode)
              ? { ...line, quantity: Math.min(99, quantity) }
              : line,
          ),
        );
      },
      removeFromCart: (productId, mode) =>
        setCart((current) =>
          current.filter(
            (line) =>
              line.product.id !== productId || (mode !== undefined && line.sale_mode !== mode),
          ),
        ),
      clearCart: () => setCart([]),
      toggleFavorite: (product) => {
        setFavorites((current) =>
          current.some((item) => item.id === product.id)
            ? current.filter((item) => item.id !== product.id)
            : [...current, product],
        );
      },
      isFavorite: (productId) => favorites.some((item) => item.id === productId),
      totals,
    };
  }, [cart, favorites, cartOpen, favoritesOpen]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
