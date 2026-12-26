import { createFileRoute } from "@tanstack/react-router";
import { Building2, Compass, MapPin, ScrollText } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { PublicInfoLayout } from "@/components/public-info-layout";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLanguage();

  const sections = [
    { icon: Building2, label: t("aboutStoryLabel") },
    { icon: Compass, label: t("aboutVisionLabel") },
    { icon: MapPin, label: t("aboutLocationLabel") },
    { icon: ScrollText, label: t("aboutFoundedLabel") },
  ];

  return (
    <PublicInfoLayout eyebrow={t("aboutEyebrow")} title={t("aboutTitle")} intro={t("aboutIntro")}>
      <div className="grid gap-4 sm:grid-cols-2">
        {sections.map(({ icon: Icon, label }) => (
          <section key={label} className="rounded-3xl border border-gold/30 bg-card p-6 shadow-xs">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="text-sm font-extrabold text-ink">{label}</h2>
            </div>
            <div className="mt-4 min-h-[72px] rounded-2xl border border-dashed border-gold/50 bg-muted/35 p-4 text-xs leading-6 text-muted-foreground">
              {t("infoToBeFilled")}
            </div>
          </section>
        ))}
      </div>
      <p className="text-center text-xs text-muted-foreground">{t("aboutPlaceholderHint")}</p>
    </PublicInfoLayout>
  );
}
