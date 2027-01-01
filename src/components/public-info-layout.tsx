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
          <header className="mt-6 flex flex-col items-start gap-2.5">
            {(eyebrow || title) && (
              <div className="gold-title-plaque px-5 py-3 sm:px-7 sm:py-3.5">
                {eyebrow && (
                  <p className="relative z-10 text-[11px] font-bold tracking-wider text-ink/75">
                    {eyebrow}
                  </p>
                )}
                {title && (
                  <h1 className="relative z-10 mt-0.5 text-xl font-extrabold leading-tight text-ink sm:text-2xl">
                    {title}
                  </h1>
                )}
              </div>
            )}
            {intro && (
              <p className="max-w-2xl text-xs leading-6 text-muted-foreground sm:text-sm sm:leading-7">
                {intro}
              </p>
            )}
          </header>
        )}

        <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">{children}</div>
      </main>
      <SiteFooter />
      <CommercePanels />
    </div>
  );
}
