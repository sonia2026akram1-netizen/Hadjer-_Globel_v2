import {
  ChevronDown,
  Headphones,
  Heart,
  HelpCircle,
  Info,
  Lock,
  Menu,
  PackageSearch,
  Pause,
  Play,
  ShoppingBag,
  Store,
  UserRound,
  Volume2,
  VolumeX,
} from "lucide-react";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  announceVoiceEnabled,
  isVoiceMuted,
  playVoiceConfirmTone,
  setVoiceMuted,
  subscribeVoiceMute,
} from "@/lib/voice";
import type { Product } from "@/lib/catalog";
import { localizePavilion } from "@/lib/translations";
import { MALL_PAVILIONS, type MallShop, type PavilionId } from "@/lib/mall";
import { cn } from "@/lib/utils";
import { useCustomerAuth } from "./customer-auth-provider";
import { OfferStrip } from "./offer-strip";
import { LanguageMenuButton } from "./language-menu-button";
import { useLanguage } from "./language-provider";
import { MarketSwitcherBar } from "./market-switcher-bar";
import { SmartMallSearchBar } from "./smart-mall-search";
import { useStore } from "./store-provider";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";

const CustomerAccountDialog = lazy(() =>
  import("./customer-account-dialog").then((m) => ({ default: m.CustomerAccountDialog })),
);
const TrackShipmentDialog = lazy(() =>
  import("./track-shipment-dialog").then((m) => ({ default: m.TrackShipmentDialog })),
);

export interface HeaderSearchProps {
  shops: MallShop[];
  products: Product[];
  queryValue: string;
  onQueryChange: (nextQuery: string) => void;
  onSelectShop: (shopId: string) => void;
  onSelectProduct: (product: Product) => void;
}

const PAVILION_CURRENCY_CODES: Partial<Record<PavilionId, string>> = {
  dz: "DZD",
  cn: "CNY",
  tr: "TRY",
  fr: "EUR",
  tn: "TND",
};

export function SiteHeader({
  activePavilion = "all",
  onSelectPavilion,
  onOpenRentShop,
  searchProps,
}: {
  activePavilion?: PavilionId;
  onSelectPavilion?: (pavilion: PavilionId) => void;
  onOpenRentShop?: () => void;
  searchProps?: HeaderSearchProps;
}) {
  const { cart, favorites, setCartOpen, setFavoritesOpen, totals } = useStore();
  const { locale, dir, t } = useLanguage();
  const { user, customerName } = useCustomerAuth();
  const [navPlaying, setNavPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [trackOpen, setTrackOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState("/");
  const [currentHash, setCurrentHash] = useState("");
  const [catalogTreeOpen, setCatalogTreeOpen] = useState(false);
  const [muted, setMuted] = useState(false);
  const cancelAnnouncementRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setMuted(isVoiceMuted());
    return subscribeVoiceMute(setMuted);
  }, []);

  useEffect(() => {
    return () => {
      cancelAnnouncementRef.current?.();
      cancelAnnouncementRef.current = null;
    };
  }, []);

  useEffect(() => {
    const syncLocation = () => {
      if (typeof window === "undefined") return;
      const nextPath = window.location.pathname.replace(/\/+$/, "") || "/";
      setCurrentPath(nextPath);
      setCurrentHash(window.location.hash || "");
    };
    syncLocation();
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("hashchange", syncLocation);
    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, [menuOpen]);

  useEffect(() => {
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(pref.matches);
      setNavPlaying(!pref.matches);
    };
    sync();
    pref.addEventListener("change", sync);
    return () => pref.removeEventListener("change", sync);
  }, []);

  const isHomeCatalogActive =
    currentPath === "/" && (currentHash === "#mall-shops" || currentHash === "#catalog");
  const isServicesActive = currentPath === "/services";
  const isAboutActive = currentPath === "/about";
  const isSupportActive = currentPath === "/support";
  const isHelpActive = currentPath === "/help";

  const menuItemClass = (active: boolean) =>
    cn(
      "flex h-11 w-full items-center justify-between gap-3 rounded-xl border px-3.5 text-sm font-semibold transition-colors",
      active
        ? "border-gold bg-champagne/25 text-ink font-extrabold shadow-xs"
        : "border-border/80 bg-background text-foreground hover:border-gold/55 hover:bg-muted/50",
    );

  const treePavilions = MALL_PAVILIONS.filter((p) => p.id !== "all");

  const renderPavilionButtons = (prefix: string, ariaHidden = false) =>
    MALL_PAVILIONS.map((pavilion) => {
      const isActive = activePavilion === pavilion.id;
      const currencyCode = PAVILION_CURRENCY_CODES[pavilion.id];
      const localized = localizePavilion(pavilion.id, locale, pavilion.flag);
      return (
        <span key={`${prefix}-${pavilion.id}`} className="inline-flex shrink-0 items-center gap-3">
          <button
            type="button"
            tabIndex={ariaHidden ? -1 : undefined}
            aria-pressed={isActive}
            onClick={() => onSelectPavilion?.(pavilion.id)}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-extrabold tracking-wide whitespace-nowrap transition-all duration-300",
              isActive
                ? "pavilion-tab-active scale-[1.04]"
                : "border-gold/45 bg-black/75 text-champagne shadow-sm hover:-translate-y-0.5 hover:border-champagne hover:bg-black hover:text-gold",
            )}
          >
            {pavilion.id !== "all" ? (
              <span aria-hidden="true" className="text-base leading-none">
                {pavilion.flag}
              </span>
            ) : (
              <span className="size-2 rounded-full bg-gold" aria-hidden="true" />
            )}
            <span>{localized.label}</span>
            {currencyCode && (
              <span
                dir="ltr"
                className={cn(
                  "text-xs font-bold tracking-wide",
                  isActive ? "text-ink/85" : "text-gold",
                )}
              >
                ({currencyCode})
              </span>
            )}
          </button>
          <span aria-hidden="true" className="text-xs text-gold/60 select-none">
            ✦
          </span>
        </span>
      );
    });

  return (
    <>
      <OfferStrip />
      <MarketSwitcherBar />
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
        <div
          dir="rtl"
          data-testid="header-logo-bar"
          className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8"
        >
          <a href="/" aria-label={t("brandHomeAria")} className="flex min-w-0 shrink items-center">
            <span className="logo-wave-wrap max-w-full">
              <img
                src="/assets/aistudio/hadjer-mall-header_e44629df.png"
                alt={t("brandHomeAria")}
                className="block h-16 w-auto max-w-full object-contain"
              />
              <span aria-hidden="true" className="logo-gleam-overlay" />
            </span>
          </a>

          <nav
            dir={dir}
            className="hidden items-center gap-6 text-sm font-medium lg:flex"
            aria-label={t("navMainAria")}
          >
            <a className="whitespace-nowrap transition-colors hover:text-gold" href="#mall-shops">
              {t("navShops")}
            </a>
            <a className="whitespace-nowrap transition-colors hover:text-gold" href="#catalog">
              {t("navProducts")}
            </a>
            <a className="whitespace-nowrap transition-colors hover:text-gold" href="#how-it-works">
              {t("navRent")}
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              data-testid="header-voice-mute-toggle"
              aria-pressed={muted}
              aria-label={
                muted
                  ? locale === "fr"
                    ? "Activer le son"
                    : locale === "en"
                      ? "Unmute voice"
                      : locale === "tr"
                        ? "Sesi aç"
                        : locale === "zh"
                          ? "开启语音"
                          : "تشغيل الصوت"
                  : locale === "fr"
                    ? "Couper le son"
                    : locale === "en"
                      ? "Mute voice"
                      : locale === "tr"
                        ? "Sesi kapat"
                        : locale === "zh"
                          ? "静音"
                          : "كتم الصوت"
              }
              title={
                muted
                  ? locale === "fr"
                    ? "Activer le son"
                    : locale === "en"
                      ? "Unmute voice"
                      : locale === "tr"
                        ? "Sesi aç"
                        : locale === "zh"
                          ? "开启语音"
                          : "تشغيل الصوت"
                  : locale === "fr"
                    ? "Couper le son"
                    : locale === "en"
                      ? "Mute voice"
                      : locale === "tr"
                        ? "Sesi kapat"
                        : locale === "zh"
                          ? "静音"
                          : "كتم الصوت"
              }
              onClick={() => {
                const nextMuted = !muted;
                cancelAnnouncementRef.current?.();
                cancelAnnouncementRef.current = null;
                setMuted(nextMuted);
                setVoiceMuted(nextMuted);
                playVoiceConfirmTone(nextMuted);
                if (!nextMuted) {
                  const fallbackMsg =
                    locale === "fr"
                      ? "Son activé (synthèse vocale non prise en charge sur cet appareil)"
                      : locale === "en"
                        ? "Sound enabled (speech output not supported on this device)"
                        : locale === "tr"
                          ? "Ses açıldı (bu cihazda sesli okuma desteklenmiyor)"
                          : locale === "zh"
                            ? "语音已开启（此设备不支持语音朗读）"
                            : "تم تشغيل الصوت (النطق غير مدعوم في هذا الجهاز)";
                  cancelAnnouncementRef.current = announceVoiceEnabled(locale, () => {
                    toast.info(fallbackMsg, { duration: 3500 });
                  });
                }
              }}
              className={cn(
                "size-9 rounded-full border transition-colors sm:size-10",
                muted
                  ? "border-border/70 bg-muted/60 text-muted-foreground hover:border-[#C8A24A]/60 hover:text-[#0B132B]"
                  : "border-[#C8A24A]/55 bg-[#FAF8F5] text-[#0B132B] hover:border-[#C8A24A] hover:bg-[#F3E9D2]",
              )}
            >
              {muted ? (
                <VolumeX className="size-[17px] sm:size-[18px]" aria-hidden="true" />
              ) : (
                <Volume2 className="size-[17px] text-[#C8A24A] sm:size-[18px]" aria-hidden="true" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative size-9 rounded-full border border-border/70 bg-background/80 text-foreground transition-colors hover:border-gold/60 hover:bg-muted/60 sm:size-10"
              aria-label={`${t("cart")}, ${cart.length}`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="size-[18px] sm:size-[19px]" />
              {totals.total_pieces > 0 && (
                <span className="absolute -start-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground tabular-nums sm:size-4.5 sm:text-[10px]">
                  {cart.length}
                </span>
              )}
            </Button>
            <LanguageMenuButton className="sm:size-10" />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              data-testid="header-menu-trigger"
              aria-label={t("menuAria")}
              aria-expanded={menuOpen}
              className="size-9 rounded-full border border-gold/55 bg-background/80 text-foreground transition-colors hover:border-gold hover:bg-ink hover:text-champagne sm:size-10"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-[18px] sm:size-5" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {searchProps && (
          <div
            data-testid="header-mobile-search"
            className="relative z-50 border-t border-gold/20 bg-background/95 px-3 py-2 sm:hidden"
          >
            <SmartMallSearchBar
              shops={searchProps.shops}
              products={searchProps.products}
              queryValue={searchProps.queryValue}
              onQueryChange={searchProps.onQueryChange}
              onSelectShop={searchProps.onSelectShop}
              onSelectProduct={searchProps.onSelectProduct}
            />
          </div>
        )}

        {onOpenRentShop && (
          <div
            data-testid="header-desktop-open-shop"
            className={cn(
              "border-t border-gold/20 bg-background/95 py-2",
              searchProps ? "hidden sm:block" : "block",
            )}
          >
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 px-4">
              <button
                type="button"
                onClick={onOpenRentShop}
                className="open-shop-luxury-btn h-9 w-fit min-w-[220px] px-6 text-sm font-extrabold tracking-wide whitespace-nowrap"
              >
                <Store className="relative z-10 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="relative z-10">{t("openShopInMall")}</span>
              </button>
              <a
                href="/merchant"
                data-testid="header-merchant-login-btn"
                className="inline-flex h-9 items-center justify-center gap-2 rounded-full border border-gold/55 bg-background px-5 text-sm font-extrabold text-ink shadow-xs transition-colors hover:border-gold hover:bg-champagne/25 whitespace-nowrap"
              >
                <UserRound className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{t("merchantLoginBtn")}</span>
              </a>
            </div>
          </div>
        )}

        {onSelectPavilion && (
          <nav
            aria-label={t("pavilionsNavAria")}
            className="pavilion-nav-strip relative z-10 flex items-center gap-2 px-2.5 py-2 sm:px-3 sm:py-2.5"
          >
            <div
              className={cn(
                "min-w-0 flex-1 overflow-x-auto scrollbar-none touch-pan-x",
                navPlaying && !reduced && "overflow-hidden pavilion-scroll-mask",
              )}
            >
              {reduced || !navPlaying ? (
                <div className="flex w-max flex-nowrap items-center gap-2.5 px-1 sm:mx-auto">
                  {renderPavilionButtons("static")}
                </div>
              ) : (
                <div className="pavilion-marquee-track">
                  <div className="flex shrink-0 items-center gap-3 pe-3">
                    {renderPavilionButtons("primary")}
                  </div>
                  <div className="flex shrink-0 items-center gap-3 pe-3" aria-hidden="true">
                    {renderPavilionButtons("duplicate", true)}
                  </div>
                </div>
              )}
            </div>
            {!reduced && (
              <button
                type="button"
                aria-label={navPlaying ? t("pauseStrip") : t("playStrip")}
                title={navPlaying ? t("pauseStrip") : t("playStrip")}
                onClick={() => setNavPlaying((current) => !current)}
                className="grid size-8 shrink-0 place-items-center rounded-full border border-gold/55 bg-black/80 text-gold shadow-sm transition-colors hover:bg-gold hover:text-ink"
              >
                {navPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              </button>
            )}
          </nav>
        )}
      </header>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side={dir === "rtl" ? "left" : "right"}
          dir={dir}
          lang={locale}
          className="flex w-[84vw] max-w-[340px] flex-col gap-5 overflow-y-auto border-gold/25 bg-background p-5 pt-12"
        >
          <SheetHeader className="items-start text-start sm:text-start">
            <SheetTitle className="flex items-center">
              <span className="logo-wave-wrap max-w-full">
                <img
                  src="/assets/aistudio/hadjer-mall-header_e44629df.png"
                  alt={t("brandHomeAria")}
                  className="block h-12 w-auto max-w-full object-contain"
                />
                <span aria-hidden="true" className="logo-gleam-overlay" />
              </span>
            </SheetTitle>
          </SheetHeader>

          <nav aria-label={t("menuAria")} className="flex flex-col gap-2">
            {/* 1. حسابي / تسجيل الدخول */}
            <button
              type="button"
              data-testid="menu-account"
              onClick={() => {
                setMenuOpen(false);
                setAccountOpen(true);
              }}
              className={menuItemClass(false)}
            >
              <span className="flex min-w-0 items-center gap-3">
                <UserRound className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">
                  {user ? customerName || t("menuMyAccountLabel") : t("menuMyAccount")}
                </span>
              </span>
              {user && (
                <span className="size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden="true" />
              )}
            </button>

            {/* دخول التجار */}
            <a
              href="/merchant"
              data-testid="menu-merchant-login"
              onClick={() => setMenuOpen(false)}
              className={menuItemClass(currentPath === "/merchant")}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Store className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">{t("merchantLoginBtn")}</span>
              </span>
            </a>

            {/* 2. المحلات والمنتجات (قسم شجري يُفتح ويُغلق) */}
            <div className="flex flex-col">
              <button
                type="button"
                data-testid="menu-shops-products-toggle"
                aria-expanded={catalogTreeOpen}
                onClick={() => setCatalogTreeOpen((prev) => !prev)}
                className={menuItemClass(isHomeCatalogActive)}
              >
                <span className="flex min-w-0 items-center gap-3">
                  <Store className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                  <span className="truncate">{t("menuShopsAndProducts")}</span>
                </span>
                <ChevronDown
                  className={cn(
                    "size-4 shrink-0 text-gold transition-transform duration-200",
                    catalogTreeOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {catalogTreeOpen && (
                <div
                  data-testid="menu-shops-products-tree"
                  className="ms-5 mt-1.5 flex flex-col gap-1 border-s-2 border-gold/35 ps-3"
                >
                  <a
                    href="/#mall-shops"
                    aria-current={
                      currentPath === "/" && currentHash === "#mall-shops" ? "page" : undefined
                    }
                    onClick={() => {
                      setCurrentHash("#mall-shops");
                      setMenuOpen(false);
                    }}
                    className={cn(
                      "rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                      currentPath === "/" && currentHash === "#mall-shops"
                        ? "bg-champagne/30 font-extrabold text-ink"
                        : "text-foreground/85 hover:bg-muted/60 hover:text-gold",
                    )}
                  >
                    {t("navShops")}
                  </a>
                  <a
                    href="/#catalog"
                    aria-current={
                      currentPath === "/" && currentHash === "#catalog" ? "page" : undefined
                    }
                    onClick={() => {
                      setCurrentHash("#catalog");
                      setMenuOpen(false);
                    }}
                    className={cn(
                      "rounded-lg px-3 py-2 text-xs font-semibold transition-colors",
                      currentPath === "/" && currentHash === "#catalog"
                        ? "bg-champagne/30 font-extrabold text-ink"
                        : "text-foreground/85 hover:bg-muted/60 hover:text-gold",
                    )}
                  >
                    {t("navProducts")}
                  </a>
                  <p className="mt-1 px-3 text-[10px] font-bold text-muted-foreground">
                    {t("menuPavilionsSub")}
                  </p>
                  {treePavilions.map((pav) => {
                    const localized = localizePavilion(pav.id, locale, pav.flag);
                    const isPavActive = currentPath === "/" && activePavilion === pav.id;
                    return (
                      <a
                        key={pav.id}
                        href={`/?pavilion=${pav.id}#mall-shops`}
                        aria-current={isPavActive ? "page" : undefined}
                        onClick={(e) => {
                          if (onSelectPavilion && currentPath === "/") {
                            e.preventDefault();
                            onSelectPavilion(pav.id);
                          }
                          setMenuOpen(false);
                        }}
                        className={cn(
                          "flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                          isPavActive
                            ? "bg-champagne/30 font-bold text-ink"
                            : "text-foreground/80 hover:bg-muted/60 hover:text-gold",
                        )}
                      >
                        <span aria-hidden="true">{pav.flag}</span>
                        <span className="truncate">{localized.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 3. تتبع الطلب */}
            <button
              type="button"
              data-testid="menu-track-shipment"
              onClick={() => {
                setMenuOpen(false);
                setTrackOpen(true);
              }}
              className={menuItemClass(false)}
            >
              <span className="flex min-w-0 items-center gap-3">
                <PackageSearch className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">{t("menuTrackOrder")}</span>
              </span>
            </button>

            {/* 4. المفضلة */}
            <button
              type="button"
              data-testid="menu-favorites"
              onClick={() => {
                setMenuOpen(false);
                setFavoritesOpen(true);
              }}
              className={menuItemClass(false)}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Heart className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">{t("favorites")}</span>
              </span>
              {favorites.length > 0 && (
                <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-gold px-1.5 text-[11px] font-bold text-gold-foreground tabular-nums">
                  {favorites.length}
                </span>
              )}
            </button>

            <div className="my-1 border-t border-border/70" />

            {/* 5. خدمات المحلات */}
            <a
              href="/services"
              data-testid="menu-services"
              aria-current={isServicesActive ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={menuItemClass(isServicesActive)}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Store className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">{t("menuShopServices")}</span>
              </span>
              {isServicesActive && (
                <span
                  className="size-2 shrink-0 rounded-full bg-gold"
                  aria-label={t("menuCurrentBadge")}
                />
              )}
            </a>

            {/* 6. من نحن */}
            <a
              href="/about"
              data-testid="menu-about"
              aria-current={isAboutActive ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={menuItemClass(isAboutActive)}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Info className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">{t("menuAboutUs")}</span>
              </span>
              {isAboutActive && (
                <span
                  className="size-2 shrink-0 rounded-full bg-gold"
                  aria-label={t("menuCurrentBadge")}
                />
              )}
            </a>

            {/* 7. الدعم */}
            <a
              href="/support"
              data-testid="menu-support"
              aria-current={isSupportActive ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={menuItemClass(isSupportActive)}
            >
              <span className="flex min-w-0 items-center gap-3">
                <Headphones className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">{t("menuSupport")}</span>
              </span>
              {isSupportActive && (
                <span
                  className="size-2 shrink-0 rounded-full bg-gold"
                  aria-label={t("menuCurrentBadge")}
                />
              )}
            </a>

            {/* 8. المساعدة */}
            <a
              href="/help"
              data-testid="menu-help"
              aria-current={isHelpActive ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={menuItemClass(isHelpActive)}
            >
              <span className="flex min-w-0 items-center gap-3">
                <HelpCircle className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="truncate">{t("menuHelp")}</span>
              </span>
              {isHelpActive && (
                <span
                  className="size-2 shrink-0 rounded-full bg-gold"
                  aria-label={t("menuCurrentBadge")}
                />
              )}
            </a>

            <div className="my-1 border-t border-border/60" />

            {/* إدارة المول */}
            <a
              href="/admin"
              data-testid="menu-mall-admin"
              aria-current={currentPath === "/admin" ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs font-medium transition-colors",
                currentPath === "/admin"
                  ? "bg-muted font-semibold text-ink"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <span className="flex min-w-0 items-center gap-2.5">
                <Lock className="size-3.5 shrink-0 opacity-75" aria-hidden="true" />
                <span className="truncate">{t("admin")}</span>
              </span>
            </a>
          </nav>
        </SheetContent>
      </Sheet>
      {accountOpen && (
        <Suspense fallback={null}>
          <CustomerAccountDialog open={accountOpen} onOpenChange={setAccountOpen} />
        </Suspense>
      )}
      {trackOpen && (
        <Suspense fallback={null}>
          <TrackShipmentDialog open={trackOpen} onOpenChange={setTrackOpen} />
        </Suspense>
      )}
    </>
  );
}
