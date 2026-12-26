import { Heart, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { defaultCartMode, formatPrice, getLineUnitPrice } from "@/lib/catalog";
import { localizeProductName } from "@/lib/translations";
import { useLanguage } from "./language-provider";
import { useStore } from "./store-provider";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "./ui/sheet";

export function FavoritesSheet() {
  const { locale, dir, t } = useLanguage();
  const { favorites, favoritesOpen, setFavoritesOpen, toggleFavorite, addToCart, setCartOpen } =
    useStore();
  return (
    <Sheet open={favoritesOpen} onOpenChange={setFavoritesOpen}>
      <SheetContent
        side={dir === "rtl" ? "right" : "left"}
        className="flex w-[94vw] flex-col gap-0 p-0 sm:max-w-md"
        dir={dir}
      >
        <SheetHeader className="border-b px-5 py-5 text-start">
          <SheetTitle className="flex items-center gap-2 text-lg">
            <Heart className="size-5 text-gold" /> {t("myFavoritesTitle")}
          </SheetTitle>
          <SheetDescription>{t("myFavoritesDesc")}</SheetDescription>
        </SheetHeader>
        {favorites.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-champagne/30">
              <Heart className="size-7 text-gold" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{t("noFavoritesTitle")}</h3>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">{t("noFavoritesSub")}</p>
            <Button className="mt-5 rounded-full" onClick={() => setFavoritesOpen(false)}>
              {t("discoverCollection")}
            </Button>
          </div>
        ) : (
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {favorites.map((product) => (
              <div
                key={product.id}
                className="grid grid-cols-[76px_minmax(0,1fr)] gap-3 rounded-2xl border p-3"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  width={76}
                  height={95}
                  loading="lazy"
                  className="aspect-[4/5] rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p
                        dir="ltr"
                        className="font-mono text-start text-[9px] font-semibold text-muted-foreground whitespace-nowrap shrink-0"
                      >
                        {product.code}
                      </p>
                      <h3 className="mt-1 text-xs font-semibold leading-snug line-clamp-2">
                        {localizeProductName(product, locale)}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label={`${t("favRemoveAria")}: ${localizeProductName(product, locale)}`}
                      onClick={() => toggleFavorite(product)}
                      className="grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                  <p className="mt-2 text-xs font-bold">
                    {formatPrice(getLineUnitPrice(product, defaultCartMode(product)))}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-3 h-8 rounded-full text-[10px]"
                    disabled={product.status === "out_of_stock"}
                    onClick={() => {
                      addToCart(product);
                      toast.success(
                        defaultCartMode(product) === "retail"
                          ? t("addedPieceToast")
                          : t("addedSeriesToast"),
                      );
                      setFavoritesOpen(false);
                      setCartOpen(true);
                    }}
                  >
                    <Plus />{" "}
                    {product.status === "out_of_stock"
                      ? t("outOfStock")
                      : defaultCartMode(product) === "retail"
                        ? t("addOnePiece")
                        : t("addOneSeries")}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
