import { highlightOptions, type Product } from "@/lib/catalog-core";
import { localizeHighlightTag } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";

export function Highlights({
  products,
  active,
  onChange,
}: {
  products: Product[];
  active: string;
  onChange: (value: string) => void;
}) {
  const { locale } = useLanguage();
  return (
    <section
      aria-label={
        locale === "fr"
          ? "Filtres rapides"
          : locale === "en"
            ? "Quick filters"
            : locale === "tr"
              ? "Hızlı filtreler"
              : locale === "zh"
                ? "快捷筛选"
                : "تصفية سريعة"
      }
      className="border-b bg-card"
    >
      <div className="scrollbar-none mx-auto flex max-w-5xl snap-x gap-5 overflow-x-auto px-5 py-6 sm:justify-center sm:gap-10 sm:px-8">
        {highlightOptions.map((highlight) => {
          const product = products.find((item) => item.code === highlight.code) ?? products[0];
          const selected = active === highlight.value;
          return (
            <button
              key={highlight.value}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(selected ? "" : highlight.value)}
              className="group flex w-[76px] shrink-0 snap-start flex-col items-center gap-2.5"
            >
              <span
                className={cn(
                  "rounded-full p-[3px] transition-all",
                  selected ? "bg-gold" : "bg-border group-hover:bg-gold/60",
                )}
              >
                <span className="block rounded-full border-[3px] border-card bg-card">
                  {product && (
                    <img
                      src={product.images[0]}
                      alt=""
                      width={80}
                      height={80}
                      loading="lazy"
                      className="size-[66px] rounded-full object-cover sm:size-[72px]"
                    />
                  )}
                </span>
              </span>
              <span
                className={cn(
                  "text-[11px] transition-colors sm:text-xs",
                  selected ? "font-semibold text-foreground" : "text-muted-foreground",
                )}
              >
                {localizeHighlightTag(highlight.value, locale)}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
