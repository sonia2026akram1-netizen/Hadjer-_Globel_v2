import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CommercePanels } from "@/components/commerce-panels";
import { useLanguage } from "@/components/language-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/store-sections";
import { PRIVACY_DOCUMENT } from "@/lib/legal-texts";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: () => ({
    meta: [{ title: "سياسة الخصوصية | هاجر مول العالمي" }],
  }),
});

function PrivacyPage() {
  const { dir, t } = useLanguage();
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <div dir={dir} className="storefront flex min-h-screen flex-col overflow-x-clip bg-[#FAF8F5]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pb-12 pt-5 sm:px-6 sm:pt-7">
        <div className="space-y-6">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B]/70 transition-colors hover:text-[#0B132B]"
          >
            <BackIcon className="size-3.5 text-[#C8A24A]" aria-hidden="true" />
            <span>{t("infoBackToMall")}</span>
          </a>

          <header className="border-b border-[#C8A24A]/25 pb-4">
            <h1 className="text-2xl font-extrabold tracking-tight text-[#0B132B] sm:text-3xl">
              {PRIVACY_DOCUMENT.title}
            </h1>
            <div className="mt-2.5 h-[2px] w-14 rounded-full bg-[#C8A24A]" aria-hidden="true" />
            <p className="mt-2.5 text-xs font-medium text-[#0B132B]/60 tabular-nums">
              {PRIVACY_DOCUMENT.updatedLabel}: {PRIVACY_DOCUMENT.version}
            </p>
          </header>

          <article className="space-y-6 rounded-2xl border border-[#C8A24A]/20 bg-white p-5 shadow-[0_1px_4px_rgba(11,19,43,0.04)] sm:p-7">
            {PRIVACY_DOCUMENT.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-base font-extrabold text-[#0B132B] sm:text-lg">
                  {section.heading}
                </h2>
                <p className="text-sm leading-relaxed text-[#0B132B]/80 break-words sm:text-[15px]">
                  {section.body}
                </p>
              </section>
            ))}
          </article>
        </div>
      </main>
      <SiteFooter />
      <CommercePanels />
    </div>
  );
}
