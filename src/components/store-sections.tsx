import { Boxes, ClipboardCheck, Globe2, MessageCircleMore, Store, Truck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "./brand";
import { Link } from "@tanstack/react-router";
import { ADMIN_WHATSAPP_DISPLAY, ADMIN_WHATSAPP_NUMBER } from "@/lib/commerce-shared";
import { useLanguage } from "./language-provider";
import { PWAInstallButton } from "./pwa-install-button";
import { Button } from "./ui/button";

export function ValueStrip() {
  const { t } = useLanguage();
  const values = [
    { icon: Globe2, title: t("value1Title"), text: t("value1Text") },
    { icon: Store, title: t("value2Title"), text: t("value2Text") },
    { icon: Truck, title: t("value3Title"), text: t("value3Text") },
  ];
  return (
    <section className="border-b bg-champagne/20">
      <div className="mx-auto grid max-w-7xl divide-y px-5 sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-y-0 sm:px-8">
        {values.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-center justify-center gap-4 py-5 sm:px-5">
            <Icon className="size-6 shrink-0 text-gold" strokeWidth={1.5} />
            <div>
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="mt-0.5 text-xs text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks({ onOpenRentShop }: { onOpenRentShop?: () => void }) {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(
    () => typeof window === "undefined" || typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || revealed) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [revealed]);

  const steps = [
    {
      id: "step-1",
      badge: t("step1Badge"),
      icon: Store,
      title: t("step1Title"),
      text: t("step1Text"),
      cardAnim: "step-card-1",
      iconAnim: "step-icon-1",
    },
    {
      id: "step-2",
      badge: t("step2Badge"),
      icon: Boxes,
      title: t("step2Title"),
      text: t("step2Text"),
      cardAnim: "step-card-2",
      iconAnim: "step-icon-2",
    },
    {
      id: "step-3",
      badge: t("step3Badge"),
      icon: MessageCircleMore,
      title: t("step3Title"),
      text: t("step3Text"),
      cardAnim: "step-card-3",
      iconAnim: "step-icon-3",
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      data-steps-revealed={revealed ? "true" : "false"}
      className={`overflow-x-clip bg-ink py-16 text-ink-foreground sm:py-20 ${
        revealed ? "steps-revealed" : "steps-pending"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <span className="section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-bold text-ink-foreground">
            <span className="section-eyebrow-dot size-2 rounded-full" aria-hidden="true" />
            {t("stepsEyebrow")}
          </span>
          <h2 className="section-heading-light-animated mt-3 text-3xl font-extrabold sm:text-4xl">
            {t("stepsTitle")}
          </h2>
          <div className="section-divider-luxury mx-auto mt-3 w-28 sm:w-40" aria-hidden="true" />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 md:gap-6">
          {steps.map(({ id, badge, icon: Icon, title, text, cardAnim, iconAnim }) => (
            <article
              key={id}
              data-testid={id}
              className={`step-card-luxury ${cardAnim} flex flex-col items-center px-6 py-7 text-center`}
            >
              <span
                className={`step-icon-orb ${iconAnim} mx-auto grid size-16 place-items-center rounded-full border-2 border-gold/65 bg-gradient-to-br from-gold/25 via-ink to-ink text-gold shadow-[0_0_24px_-6px_color-mix(in_oklab,var(--gold)_60%,transparent)]`}
              >
                <Icon className="size-7" strokeWidth={1.6} />
              </span>

              <span className="step-reveal-badge mt-5 inline-flex items-center justify-center rounded-full border border-champagne/70 bg-gradient-to-r from-gold via-champagne to-gold px-4 py-1 text-xs font-extrabold tracking-wide text-ink shadow-[0_8px_20px_-8px_color-mix(in_oklab,var(--gold)_85%,transparent)] sm:text-sm">
                {badge}
              </span>

              <h3 className="step-reveal-title mt-4 text-lg font-bold text-champagne">{title}</h3>

              <p className="step-reveal-desc mx-auto mt-2.5 max-w-xs text-sm font-light leading-7 text-ink-foreground/90">
                {text}
              </p>
            </article>
          ))}
        </div>

        {onOpenRentShop && (
          <div className="mt-10 text-center">
            <Button
              size="lg"
              onClick={onOpenRentShop}
              className="open-shop-luxury-btn h-12 rounded-full px-8 text-sm font-bold sm:text-base"
            >
              <ClipboardCheck className="size-4 text-gold" /> {t("bookShopNow")}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer id="contact" className="bg-background">
      <div
        id="about"
        className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.2fr_0.8fr_0.8fr]"
      >
        <div>
          <Brand />
          <p className="mt-5 max-w-sm text-sm font-light leading-7 text-muted-foreground">
            {t("footerDesc")}
          </p>
          <PWAInstallButton />
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t("footerSections")}</h3>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-muted-foreground">
            <a href="#mall-shops" className="hover:text-gold">
              {t("navShops")}
            </a>
            <a href="#catalog" className="hover:text-gold">
              {t("allProducts")}
            </a>
            <a href="#how-it-works" className="hover:text-gold">
              {t("rentForMerchants")}
            </a>
            <a
              href={`https://wa.me/${ADMIN_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              {t("mallWhatsapp")}
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold">{t("footerHelpTitle")}</h3>
          <p dir="ltr" className="mt-4 w-fit text-sm font-medium">
            {ADMIN_WHATSAPP_DISPLAY}
          </p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">{t("footerDeliveryNote")}</p>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-xs text-muted-foreground sm:flex-row sm:px-8">
          <p>{t("rights")}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/terms"
              className="text-xs text-muted-foreground transition-colors hover:text-gold"
            >
              شروط الاستخدام
            </Link>
            <span aria-hidden="true" className="text-muted-foreground/40">
              ·
            </span>
            <Link
              to="/privacy"
              className="text-xs text-muted-foreground transition-colors hover:text-gold"
            >
              سياسة الخصوصية
            </Link>
            <Link
              to="/merchant"
              data-testid="footer-merchant-login-link"
              className="inline-flex items-center gap-2 rounded-full border border-gold/55 bg-background px-5 py-2.5 text-sm font-extrabold text-ink shadow-xs transition-colors hover:border-gold hover:bg-champagne/25 whitespace-nowrap"
            >
              <Store className="size-4 shrink-0 text-gold" />
              <span>{t("merchantLoginBtn")}</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
