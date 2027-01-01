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
const OrderThankYouDialog = lazy(() =>
  import("./order-thank-you-dialog").then((m) => ({ default: m.OrderThankYouDialog })),
);
const TrackShipmentDialog = lazy(() =>
  import("./track-shipment-dialog").then((m) => ({ default: m.TrackShipmentDialog })),
);

export function CommercePanels() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);
  const [trackingCode, setTrackingCode] = useState<string | null>(null);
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
      {receipt && (
        <OrderThankYouDialog
          receipt={receipt}
          onTrackOrder={(orderNumber) => {
            setReceipt(null);
            setTrackingCode(orderNumber);
          }}
          onClose={() => setReceipt(null)}
        />
      )}
      {trackingCode !== null && (
        <TrackShipmentDialog
          open={trackingCode !== null}
          initialCode={trackingCode}
          onOpenChange={(open) => {
            if (!open) setTrackingCode(null);
          }}
        />
      )}
    </Suspense>
  );
}
