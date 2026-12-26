import { Heart, ShoppingBag } from "lucide-react";
import { useLanguage } from "./language-provider";
import { useStore } from "./store-provider";
import { Button } from "./ui/button";

export function FloatingActions() {
  const { t } = useLanguage();
  const { favorites, totals, setCartOpen, setFavoritesOpen } = useStore();
  return (
    <div className="fixed bottom-5 start-4 z-30 hidden items-center gap-2 md:flex md:start-6">
      <Button
        size="icon-lg"
        variant="outline"
        className="relative size-11 rounded-full border-gold/40 bg-background/95 shadow-lg backdrop-blur"
        aria-label={t("openFavoritesAria")}
        onClick={() => setFavoritesOpen(true)}
      >
        <Heart className="size-5" />
        {favorites.length > 0 && (
          <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-gold text-[10px] font-bold text-gold-foreground">
            {favorites.length}
          </span>
        )}
      </Button>
      <Button
        size="icon-lg"
        className="relative size-13 rounded-full bg-ink text-ink-foreground shadow-xl hover:bg-ink/90"
        aria-label={t("openCartAria")}
        onClick={() => setCartOpen(true)}
      >
        <ShoppingBag className="size-5" />
        {totals.total_series > 0 && (
          <span className="absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-gold text-[10px] font-bold text-gold-foreground">
            {totals.total_series}
          </span>
        )}
      </Button>
    </div>
  );
}
