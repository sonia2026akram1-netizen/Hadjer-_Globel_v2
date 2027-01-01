import { useEffect, useState } from "react";
import { ArrowUpLeft, ArrowUpRight, Check, Globe2, Pause, Play, Store } from "lucide-react";
import type { Product } from "@/lib/catalog";
import { MALL_PAVILIONS, type MallShop, type PavilionId } from "@/lib/mall";
import { localizePavilion } from "@/lib/translations";
import { cn } from "@/lib/utils";
import clothingImage from "@/assets/products/women-01.asset.json";
import cosmeticsImage from "@/assets/products/cosmetics-01.asset.json";
import kitchenImage from "@/assets/products/kitchenware-01.asset.json";
import decorImage from "@/assets/products/home-decor-01.asset.json";
import { useLanguage } from "./language-provider";
import { SmartMallSearchBar } from "./smart-mall-search";
import { Button } from "./ui/button";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "./ui/carousel";

const PAVILION_CARD_IMAGE_SETS: Record<string, readonly string[]> = {
  dz: [
    "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85",
  ],
  cn: [
    "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=85",
  ],
  tr: [
    "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
  ],
  fr: [
    "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85",
  ],
  tn: [
    "https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=85",
    "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85",
  ],
};

const slides = [
  { id: "mall", key: "heroSlide1", image: clothingImage.url, pavilion: "all" as PavilionId },
  { id: "beauty", key: "heroSlide2", image: cosmeticsImage.url, pavilion: "fr" as PavilionId },
  { id: "kitchen", key: "heroSlide3", image: kitchenImage.url, pavilion: "tr" as PavilionId },
  { id: "decor", key: "heroSlide4", image: decorImage.url, pavilion: "dz" as PavilionId },
] as const;

export function StoreHero({
  shops,
  products,
  activePavilion = "all",
  searchQuery = "",
  onQueryChange,
  onSelectPavilion,
  onSelectShop,
  onSelectProduct,
  onOpenRentShop,
}: {
  shops: MallShop[];
  products: Product[];
  activePavilion?: PavilionId;
  searchQuery?: string;
  onQueryChange?: (q: string) => void;
  onSelectPavilion?: (pavilion: PavilionId) => void;
  onSelectShop?: (shopId: string) => void;
  onSelectProduct?: (product: Product) => void;
  onOpenRentShop?: () => void;
}) {
  const { locale, dir, t } = useLanguage();
  const [api, setApi] = useState<CarouselApi>();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [seen, setSeen] = useState<number[]>([0]);
  const [pavilionSlideTick, setPavilionSlideTick] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(preference.matches);
      setPlaying(!preference.matches);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setPavilionSlideTick((prev) => prev + 1);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [reduced]);

  useEffect(() => {
    if (!api) return;
    const select = () => {
      const index = api.selectedScrollSnap();
      setActive(index);
      setSeen((current) => (current.includes(index) ? current : [...current, index]));
    };
    const pause = () => setPlaying(false);
    api.on("select", select);
    api.on("pointerDown", pause);
    return () => {
      api.off("select", select);
      api.off("pointerDown", pause);
    };
  }, [api]);

  useEffect(() => {
    if (!api || !playing || hovered || reduced) return;
    const timer = window.setInterval(() => api.scrollNext(), 4000);
    return () => window.clearInterval(timer);
  }, [api, playing, hovered, reduced]);

  const internationalPavilions = MALL_PAVILIONS.filter((p) => p.id !== "all");
  const DirectionArrow = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;

  return (
    <section className="paper-texture border-b" aria-label={t("heroSectionAria")}>
      <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-8 sm:pt-6">
        {onOpenRentShop && (
          <div
            data-testid="hero-mobile-open-shop"
            className="mb-4 flex flex-wrap items-center justify-center gap-2.5 sm:hidden"
          >
            <button
              type="button"
              onClick={onOpenRentShop}
              className="open-shop-luxury-btn h-9 w-fit min-w-[200px] px-5 text-sm font-extrabold tracking-wide whitespace-nowrap"
            >
              <Store className="relative z-10 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span className="relative z-10">{t("openShopInMall")}</span>
            </button>
            <a
              href="/merchant"
              data-testid="hero-merchant-login-btn"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-[#C8A24A]/60 bg-[#FAF8F5] px-4 text-xs font-extrabold text-[#0B132B] shadow-xs transition-colors hover:border-[#C8A24A] hover:bg-[#F3E9D2] whitespace-nowrap"
            >
              <span>{t("merchantLoginBtn")}</span>
            </a>
          </div>
        )}
        {onQueryChange && onSelectShop && onSelectProduct && (
          <div data-testid="hero-desktop-search" className="hidden sm:block">
            <SmartMallSearchBar
              shops={shops}
              products={products}
              queryValue={searchQuery}
              onQueryChange={onQueryChange}
              onSelectShop={onSelectShop}
              onSelectProduct={onSelectProduct}
              className="mb-6"
            />
          </div>
        )}
        <Carousel
          opts={{ loop: true, direction: dir, duration: reduced ? 0 : 35 }}
          setApi={setApi}
          aria-label={t("heroCarouselAria")}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocusCapture={() => setPlaying(false)}
          className="overflow-hidden rounded-3xl bg-[#0B132B] text-[#FAF8F5] shadow-xl shadow-[#0B132B]/15"
        >
          <CarouselContent className="ml-0">
            {slides.map(({ id, key, image, pavilion }, index) => {
              const label = t(`${key}Label`);
              const title = t(`${key}Title`);
              const subtitle = t(`${key}Sub`);
              return (
                <CarouselItem
                  key={id}
                  className="relative pl-0"
                  aria-label={label}
                  aria-hidden={active !== index}
                  inert={active !== index}
                >
                  <div className="relative isolate flex min-h-[250px] items-end overflow-hidden p-5 pb-14 sm:min-h-[300px] sm:items-center sm:p-10 sm:pb-14 lg:min-h-[330px]">
                    {seen.includes(index) && (
                      <img
                        src={image}
                        alt={label}
                        width={1200}
                        height={700}
                        loading={index === 0 ? "eager" : "lazy"}
                        fetchPriority={index === 0 ? "high" : "low"}
                        referrerPolicy="no-referrer"
                        className={cn(
                          "absolute inset-0 -z-20 size-full object-cover object-center transition-transform duration-[4000ms] motion-reduce:transition-none",
                          active === index ? "scale-105" : "scale-100",
                        )}
                      />
                    )}
                    <div className="hero-shade absolute inset-x-0 bottom-0 -z-10 h-[78%] sm:inset-0 sm:h-full" />
                    <div className="max-w-2xl">
                      <p className="mb-2 flex items-center gap-2 text-xs font-bold text-[#F5D77F] [text-shadow:0_1px_6px_rgba(11,19,43,0.92)] sm:text-sm">
                        <span className="h-px w-8 bg-[#C8A24A]" />
                        {label}
                      </p>
                      <h1
                        className={cn(
                          "text-balance text-2xl font-extrabold leading-[1.35] text-[#F9E7A8] [text-shadow:0_2px_12px_rgba(11,19,43,0.95)] sm:text-3xl sm:leading-[1.3] lg:text-4xl",
                          active === index && "hero-title-enter",
                        )}
                      >
                        {title}
                      </h1>
                      <p className="mt-2 max-w-xl text-sm font-medium leading-6 text-[#FAF8F5] [text-shadow:0_1px_10px_rgba(11,19,43,0.95)]">
                        {subtitle}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2.5">
                        <Button
                          size="lg"
                          onClick={() => {
                            onSelectPavilion?.(pavilion);
                            document
                              .getElementById("mall-shops")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="h-10 rounded-full border border-[#F0D68A]/60 bg-[#C8A24A] px-5 text-sm font-extrabold text-[#0B132B] shadow-md transition hover:bg-[#D9B45C]"
                        >
                          {t("browseShops")} <DirectionArrow aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <div className="absolute inset-x-0 bottom-4 flex flex-wrap items-center justify-center gap-3 px-3">
            <div className="flex gap-1" aria-label={t("heroSlideNavAria")}>
              {slides.map(({ id, key }, index) => (
                <button
                  key={id}
                  type="button"
                  aria-label={t(`${key}Label`)}
                  aria-pressed={active === index}
                  onClick={() => {
                    setPlaying(false);
                    api?.scrollTo(index);
                  }}
                  className="grid size-9 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <span
                    className={cn(
                      "h-2 rounded-full transition-all",
                      active === index ? "w-7 bg-gold" : "w-2 bg-ink-foreground/80",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPlaying((current) => !current)}
              disabled={reduced}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#FAF8F5]/55 bg-[#0B132B]/55 px-3.5 text-xs font-medium text-[#FAF8F5] backdrop-blur-sm transition hover:bg-[#0B132B]/75"
            >
              {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              {reduced ? t("motionPaused") : playing ? t("pause") : t("play")}
            </button>
          </div>
        </Carousel>

        <div
          data-testid="hero-visible-intro"
          className="hero-welcome-ribbon mx-auto mt-3.5 max-w-4xl px-4 py-3 sm:px-7 sm:py-3.5"
        >
          <p className="relative z-10 flex items-center justify-center gap-2.5 text-center text-xs font-bold leading-6 text-[#f9ebd0] sm:text-sm">
            <span
              aria-hidden="true"
              className="hidden shrink-0 text-[11px] text-[#f0cf7a] sm:inline"
            >
              ✦
            </span>
            <span>
              {locale === "fr"
                ? "Une seule plateforme et 5 pavillons internationaux (Algérie, France, Tunisie, Turquie, Chine) réunissant commerçants et importateurs sous un même toit."
                : locale === "en"
                  ? "One platform and 5 international pavilions (Algeria, France, Tunisia, Turkey, China) connecting merchants and importers under one roof."
                  : locale === "tr"
                    ? "Tek platform ve 5 uluslararası pavyon (Cezayir, Fransa, Tunus, Türkiye, Çin) ile tüccar ve ithalatçıları tek çatı altında buluşturur."
                    : locale === "zh"
                      ? "一个平台与5大国际展馆（阿尔及利亚、法国、突尼斯、土耳其、中国），汇聚商户与进口商于同一屋檐下。"
                      : "منصة واحدة و5 أجنحة دولية (الجزائر، فرنسا، تونس، تركيا، الصين) تربط التاجر الجزائري بالعالمية وتجمع التجار والمستوردين تحت سقف واحد 🇩🇿🌍"}
            </span>
            <span
              aria-hidden="true"
              className="hidden shrink-0 text-[11px] text-[#f0cf7a] sm:inline"
            >
              ✦
            </span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 py-3 text-xs font-medium text-foreground sm:text-sm">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Globe2 className="size-4 text-gold" /> {t("statsPavilions")}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Store className="size-4 text-gold" /> {shops.length} {t("statsShopsSuffix")}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Check className="size-4 text-gold" /> {products.length} {t("statsProductsSuffix")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Check className="size-4 text-gold" /> {t("statsShipping")}
          </span>
        </div>

        <nav aria-label={t("heroChoosePavilionAria")} className="pb-2 sm:pb-2.5">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="section-divider-luxury w-12 sm:w-20" aria-hidden="true" />
            <span className="section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-bold text-champagne">
              <span className="section-eyebrow-dot size-2 rounded-full" aria-hidden="true" />
              {t("heroPavilionsEyebrow")}
            </span>
            <span className="section-divider-luxury w-12 sm:w-20" aria-hidden="true" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {internationalPavilions.map((pavilion, index) => {
              const count = shops.filter((s) => s.pavilion === pavilion.id).length;
              const selected = activePavilion === pavilion.id;
              const imageSet =
                PAVILION_CARD_IMAGE_SETS[pavilion.id] ?? PAVILION_CARD_IMAGE_SETS["dz"]!;
              const activeImageIndex = pavilionSlideTick % imageSet.length;
              const localized = localizePavilion(pavilion.id, locale, pavilion.flag);
              return (
                <button
                  key={pavilion.id}
                  type="button"
                  data-testid={`pavilion-card-${pavilion.id}`}
                  aria-pressed={selected}
                  onClick={() => {
                    onSelectPavilion?.(pavilion.id);
                    document.getElementById("mall-shops")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={cn(
                    "pavilion-card-luxury group flex min-h-[154px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-0 text-start text-white sm:min-h-[172px]",
                    selected && "pavilion-card-selected card-sheen-active",
                  )}
                >
                  {imageSet.map((imgUrl, imgIndex) => (
                    <img
                      key={imgUrl}
                      src={imgUrl}
                      alt=""
                      aria-hidden="true"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className={cn(
                        "pavilion-card-img pointer-events-none absolute inset-0 size-full object-cover brightness-100 transition-opacity duration-700 ease-in-out",
                        imgIndex === activeImageIndex ? "opacity-100 z-0" : "opacity-0 -z-10",
                      )}
                      style={{ animationDelay: `${index * -1.8}s` }}
                    />
                  ))}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[55%] bg-gradient-to-t from-[#0B132B]/42 via-[#0B132B]/10 to-transparent" />

                  <div className="relative z-10 flex w-full items-center justify-between gap-2 px-3.5 pt-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#C8A24A]/65 bg-[#0B132B]/65 px-2.5 py-0.5 text-[11px] font-bold text-[#FAF8F5] backdrop-blur-sm tabular-nums shadow-sm">
                      <span aria-hidden="true">{pavilion.flag}</span>
                      <span>
                        {count} {t("shopsCountUnit")}
                      </span>
                    </span>
                    <span className="grid size-7 shrink-0 place-items-center rounded-full border border-[#C8A24A]/75 bg-[#0B132B]/65 text-[#F5D77F] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#C8A24A] group-hover:text-[#0B132B] shadow-sm">
                      <DirectionArrow className="size-3.5" />
                    </span>
                  </div>

                  <div className="pavilion-glass-footer relative z-10 mt-auto w-full px-3.5 py-2.5">
                    <div
                      key={`${pavilion.id}-${activeImageIndex}`}
                      className="pavilion-text-enter min-w-0"
                    >
                      <p className="text-base font-extrabold tracking-wide text-[#ffd978] leading-tight break-words [text-shadow:0_2px_10px_rgba(0,0,0,0.88),0_1px_3px_rgba(0,0,0,0.95)] sm:text-lg">
                        {localized.label}
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold text-white leading-snug break-words [text-shadow:0_1px_8px_rgba(0,0,0,0.95)]">
                        {localized.accentLabel}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </section>
  );
}
