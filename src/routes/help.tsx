import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { PublicInfoLayout } from "@/components/public-info-layout";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/help")({
  component: HelpPage,
});

function HelpPage() {
  const { t } = useLanguage();
  const [openKey, setOpenKey] = useState<string | null>("q1");

  const groups = [
    {
      title: t("helpCatBuying"),
      items: [
        { key: "q1", q: t("helpQ1"), a: t("helpA1") },
        { key: "q2", q: t("helpQ2"), a: t("helpA2") },
        { key: "q3", q: t("helpQ3"), a: t("helpA3") },
      ],
    },
    {
      title: t("helpCatDelivery"),
      items: [
        { key: "q4", q: t("helpQ4"), a: t("helpA4") },
        { key: "q5", q: t("helpQ5"), a: t("helpA5") },
      ],
    },
    {
      title: t("helpCatAccount"),
      items: [
        { key: "q6", q: t("helpQ6"), a: t("helpA6") },
        { key: "q7", q: t("helpQ7"), a: t("helpA7") },
      ],
    },
  ];

  return (
    <PublicInfoLayout eyebrow={t("helpEyebrow")} title={t("helpTitle")} intro={t("helpIntro")}>
      {groups.map((group) => (
        <section
          key={group.title}
          className="overflow-hidden rounded-3xl border border-gold/30 bg-card shadow-xs"
        >
          <div className="flex items-center gap-2 border-b border-gold/25 bg-champagne/20 px-5 py-3.5">
            <HelpCircle className="size-4 text-gold" aria-hidden="true" />
            <h2 className="text-sm font-extrabold text-ink">{group.title}</h2>
          </div>
          <div className="divide-y divide-border">
            {group.items.map((item) => {
              const isOpen = openKey === item.key;
              return (
                <div key={item.key}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenKey(isOpen ? null : item.key)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-start text-sm font-bold text-ink transition-colors hover:bg-muted/40"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        "size-4 shrink-0 text-gold transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs leading-7 text-muted-foreground">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}

      <div className="flex justify-center pt-2">
        <a
          href="/support"
          className="inline-flex h-11 items-center rounded-full border border-gold bg-ink px-6 text-xs font-bold text-champagne transition hover:bg-ink/90"
        >
          {t("helpMoreSupportBtn")}
        </a>
      </div>
    </PublicInfoLayout>
  );
}
