import { ArrowLeft, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { CommercePanels } from "./commerce-panels";
import { useLanguage } from "./language-provider";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./store-sections";

export function PublicInfoLayout({
  eyebrow,
  title,
  intro,
  children,
  customHeader,
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  children: ReactNode;
  customHeader?: ReactNode;
}) {
  const { dir, t } = useLanguage();
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div dir={dir} className="storefront flex min-h-screen flex-col overflow-x-clip bg-background">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 pt-6 pb-6 sm:px-6 sm:pt-8 sm:pb-8 lg:px-8">
        <a
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-background px-4 py-2 text-xs font-bold text-foreground transition-colors hover:border-gold hover:bg-ink hover:text-champagne shadow-xs"
        >
          <BackIcon className="size-3.5 text-gold" aria-hidden="true" />
          <span>{t("infoBackToMall")}</span>
        </a>

        {customHeader ? (
          customHeader
        ) : (
          <header className="mt-6 rounded-3xl border border-gold/35 bg-ink px-6 py-8 text-champagne shadow-sm sm:px-10 sm:py-10">
            {eyebrow && <p className="text-xs font-bold tracking-wider text-gold">{eyebrow}</p>}
            {title && <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">{title}</h1>}
            {intro && <p className="mt-3 max-w-2xl text-sm leading-7 text-champagne/85">{intro}</p>}
          </header>
        )}

        <div className="mt-6 space-y-5 sm:space-y-6">{children}</div>
      </main>
      <SiteFooter />
      <CommercePanels />
    </div>
  );
}
