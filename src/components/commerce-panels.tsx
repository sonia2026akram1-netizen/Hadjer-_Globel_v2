import { Suspense, lazy, useState } from "react";
import type { OrderReceipt } from "@/lib/catalog";
import { useStore } from "./store-provider";

const CartSheet = lazy(() => import("./cart-sheet").then((m) => ({ default: m.CartSheet })));
const CheckoutDialog = lazy(() =>
  import("./checkout-dialog").then((m) => ({ default: m.CheckoutDialog })),
);
const FavoritesSheet = lazy(() =>
  import("./favorites-sheet").then((m) => ({ default: m.FavoritesSheet })),
);
const ReceiptDialog = lazy(() =>
  import("./receipt-dialog").then((m) => ({ default: m.ReceiptDialog })),
);

export function CommercePanels() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const { cartOpen, favoritesOpen, clearCart } = useStore();

  return (
    <Suspense fallback={null}>
      {cartOpen && <CartSheet onCheckout={() => setCheckoutOpen(true)} />}
      {favoritesOpen && <FavoritesSheet />}
      {checkoutOpen && (
        <CheckoutDialog
          open={checkoutOpen}
          onOpenChange={setCheckoutOpen}
          onSuccess={(order) => {
            setReceipt(order);
            setCheckoutOpen(false);
            clearCart();
          }}
        />
      )}
      {receipt && <ReceiptDialog receipt={receipt} onClose={() => setReceipt(null)} />}
    </Suspense>
  );
}
