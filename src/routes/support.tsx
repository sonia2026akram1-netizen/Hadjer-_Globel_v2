import { createFileRoute } from "@tanstack/react-router";
import { Clock, HelpCircle, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/components/language-provider";
import { PublicInfoLayout } from "@/components/public-info-layout";

export const Route = createFileRoute("/support")({
  component: SupportPage,
});

function SupportPage() {
  const { t } = useLanguage();

  const channels = [
    { icon: Phone, label: t("supportPhoneLabel") },
    { icon: MessageCircle, label: t("supportWhatsappLabel") },
    { icon: Mail, label: t("supportEmailLabel") },
    { icon: Clock, label: t("supportHoursLabel") },
    { icon: MapPin, label: t("supportAddressLabel") },
  ];

  return (
    <PublicInfoLayout
      eyebrow={t("supportEyebrow")}
      title={t("supportTitle")}
      intro={t("supportIntro")}
    >
      <section className="rounded-3xl border border-gold/30 bg-card p-6 shadow-xs">
        <div className="divide-y divide-border">
          {channels.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <span className="flex items-center gap-3 text-sm font-bold text-ink">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span>{label}</span>
              </span>
              <span className="inline-flex rounded-lg border border-dashed border-gold/50 bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
                {t("infoToBeFilled")}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-gold/35 bg-champagne/20 p-6 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <HelpCircle className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden="true" />
          <div>
            <h2 className="text-sm font-extrabold text-ink">{t("supportHelpShortcutTitle")}</h2>
            <p className="mt-1 text-xs leading-6 text-muted-foreground">
              {t("supportHelpShortcutDesc")}
            </p>
          </div>
        </div>
        <a
          href="/help"
          className="inline-flex h-10 shrink-0 items-center rounded-full border border-gold bg-ink px-5 text-xs font-bold text-champagne transition hover:bg-ink/90"
        >
          {t("supportGoHelpBtn")}
        </a>
      </section>
    </PublicInfoLayout>
  );
}
