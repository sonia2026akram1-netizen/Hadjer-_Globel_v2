import { createFileRoute } from "@tanstack/react-router";
import {
  ChevronDown,
  CreditCard,
  HelpCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
  UserCheck,
  Volume2,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { PublicInfoLayout } from "@/components/public-info-layout";
import { speak } from "@/lib/voice";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/help")({
  component: HelpPage,
});

type FaqCategory = "all" | "buying" | "delivery" | "payment" | "merchant" | "account";

function HelpPage() {
  const { locale, t } = useLanguage();
  const [openKey, setOpenKey] = useState<string | null>("q1");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>("all");
  const listenAnswerLabel =
    locale === "fr"
      ? "Écouter la réponse"
      : locale === "en"
        ? "Listen to answer"
        : locale === "tr"
          ? "Cevabı dinle"
          : locale === "zh"
            ? "朗读答案"
            : "استمع للجواب";

  const categories = [
    { id: "all" as const, label: t("helpFilterAll"), icon: Sparkles },
    { id: "buying" as const, label: t("helpCatBuying"), icon: ShoppingBag },
    { id: "delivery" as const, label: t("helpCatDelivery"), icon: Truck },
    { id: "payment" as const, label: t("helpCatPayment"), icon: CreditCard },
    { id: "merchant" as const, label: t("helpCatMerchant"), icon: Store },
    { id: "account" as const, label: t("helpCatAccount"), icon: UserCheck },
  ];

  const groups = useMemo(
    () => [
      {
        id: "buying" as const,
        title: t("helpCatBuying"),
        icon: ShoppingBag,
        items: [
          { key: "q1", q: t("helpQ1"), a: t("helpA1") },
          { key: "q2", q: t("helpQ2"), a: t("helpA2") },
          { key: "q3", q: t("helpQ3"), a: t("helpA3") },
        ],
      },
      {
        id: "delivery" as const,
        title: t("helpCatDelivery"),
        icon: Truck,
        items: [
          { key: "q4", q: t("helpQ4"), a: t("helpA4") },
          { key: "q5", q: t("helpQ5"), a: t("helpA5") },
        ],
      },
      {
        id: "payment" as const,
        title: t("helpCatPayment"),
        icon: CreditCard,
        items: [
          { key: "q_pay1", q: t("helpQ_Pay1"), a: t("helpA_Pay1") },
          { key: "q_pay2", q: t("helpQ_Pay2"), a: t("helpA_Pay2") },
        ],
      },
      {
        id: "merchant" as const,
        title: t("helpCatMerchant"),
        icon: Store,
        items: [
          { key: "q_merch1", q: t("helpQ_Merch1"), a: t("helpA_Merch1") },
          { key: "q_merch2", q: t("helpQ_Merch2"), a: t("helpA_Merch2") },
        ],
      },
      {
        id: "account" as const,
        title: t("helpCatAccount"),
        icon: UserCheck,
        items: [
          { key: "q6", q: t("helpQ6"), a: t("helpA6") },
          { key: "q7", q: t("helpQ7"), a: t("helpA7") },
        ],
      },
    ],
    [t],
  );

  const query = searchQuery.trim().toLowerCase();

  const filteredGroups = useMemo(() => {
    return groups
      .filter((group) => selectedCategory === "all" || group.id === selectedCategory)
      .map((group) => {
        if (!query) return group;
        const matchingItems = group.items.filter(
          (item) => item.q.toLowerCase().includes(query) || item.a.toLowerCase().includes(query),
        );
        return {
          ...group,
          items: matchingItems,
        };
      })
      .filter((group) => group.items.length > 0);
  }, [groups, selectedCategory, query]);

  const totalFilteredCount = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.items.length, 0),
    [filteredGroups],
  );

  const customHeader = (
    <header className="relative mt-6 overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-b from-champagne/35 via-card/90 to-card p-6 shadow-xs sm:p-8">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="relative">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-champagne/60 px-3 py-1 text-xs font-bold text-ink shadow-2xs">
          <HelpCircle className="size-3.5 text-gold shrink-0" aria-hidden="true" />
          <span>{t("helpCenterBadge")}</span>
        </div>

        <h1 className="mt-3 text-xl font-extrabold tracking-tight text-ink sm:text-2xl lg:text-3xl">
          {t("helpHeaderTitle")}
        </h1>
        <p className="mt-2 max-w-2xl text-xs sm:text-sm leading-relaxed text-muted-foreground">
          {t("helpHeaderDesc")}
        </p>

        {/* Live Instant Search Bar */}
        <div className="relative mt-5 max-w-xl">
          <Search
            className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-gold"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (openKey === null) setOpenKey("q1");
            }}
            placeholder={t("helpSearchPlaceholder")}
            aria-label={t("helpSearchPlaceholder")}
            className="h-11 w-full rounded-2xl border border-gold/35 bg-background pe-9 ps-10 text-xs sm:text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/70 focus:border-gold focus:outline-hidden focus:ring-1 focus:ring-gold [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-ink transition-colors"
              aria-label={t("helpClearSearch")}
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );

  return (
    <PublicInfoLayout customHeader={customHeader}>
      {/* Category Tabs / Pills */}
      <div className="-mx-4 sm:mx-0">
        <div className="flex items-center gap-2 overflow-x-auto px-4 sm:px-0 pb-2 pt-1 scrollbar-none no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer shadow-2xs",
                  isActive
                    ? "border-gold/60 bg-ink text-champagne shadow-xs"
                    : "border-border/80 bg-card text-muted-foreground hover:border-gold/40 hover:text-ink hover:bg-champagne/20",
                )}
              >
                <Icon
                  className={cn(
                    "size-3.5 shrink-0",
                    isActive ? "text-gold" : "text-muted-foreground",
                  )}
                  aria-hidden="true"
                />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accordion Questions List or Empty State */}
      {totalFilteredCount > 0 ? (
        <div className="space-y-4">
          {filteredGroups.map((group) => {
            const Icon = group.icon;
            return (
              <section
                key={group.id}
                className="overflow-hidden rounded-2xl border border-gold/25 bg-card shadow-xs transition-shadow duration-200 hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2 border-b border-gold/20 bg-champagne/25 px-4 py-3 sm:px-5 sm:py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="grid size-7 place-items-center rounded-lg border border-gold/30 bg-background/90 text-gold shadow-2xs">
                      <Icon className="size-3.5" aria-hidden="true" />
                    </div>
                    <h2 className="text-xs sm:text-sm font-bold text-ink">{group.title}</h2>
                  </div>
                  <span className="rounded-full border border-gold/20 bg-background/80 px-2 py-0.5 text-[10px] font-bold text-muted-foreground tabular-nums">
                    {group.items.length} {t("helpQuestionsCount")}
                  </span>
                </div>

                <div className="divide-y divide-border/60">
                  {group.items.map((item) => {
                    const isOpen = openKey === item.key;
                    return (
                      <div key={item.key} className="transition-colors">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenKey(isOpen ? null : item.key)}
                          className="flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4 text-start text-xs sm:text-sm font-semibold text-ink transition-colors hover:bg-champagne/15 cursor-pointer"
                        >
                          <span className="leading-snug">{item.q}</span>
                          <div
                            className={cn(
                              "grid size-6 shrink-0 place-items-center rounded-full border border-border/80 bg-background transition-transform duration-200",
                              isOpen && "border-gold/50 bg-champagne/30 rotate-180",
                            )}
                          >
                            <ChevronDown className="size-3.5 text-gold" aria-hidden="true" />
                          </div>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-2 sm:px-5 sm:pb-5 sm:pt-2 text-xs sm:text-[13px] leading-relaxed text-muted-foreground/95 border-t border-border/30 bg-background/40">
                            <p>{item.a}</p>
                            <button
                              type="button"
                              data-testid={`faq-listen-btn-${item.key}`}
                              onClick={() => speak(`${item.q}. ${item.a}`, locale)}
                              className="mt-3 inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#C8A24A]/50 bg-[#FAF8F5] px-3.5 py-1.5 text-[11px] font-bold text-[#0B132B] transition hover:border-[#C8A24A] hover:bg-[#F3E9D2] active:scale-95 cursor-pointer"
                            >
                              <Volume2
                                className="size-3.5 shrink-0 text-[#C8A24A]"
                                aria-hidden="true"
                              />
                              <span>{listenAnswerLabel}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gold/40 bg-card/60 p-8 text-center sm:p-12">
          <HelpCircle className="mx-auto size-10 text-gold/70" aria-hidden="true" />
          <h3 className="mt-3 text-sm font-bold text-ink sm:text-base">{t("helpNoResults")}</h3>
          <p className="mt-1 text-xs text-muted-foreground max-w-sm mx-auto">
            {t("helpNoResultsDesc")}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="mt-4 inline-flex h-9 items-center rounded-full border border-gold/50 bg-ink px-4 text-xs font-bold text-champagne shadow-xs transition hover:bg-ink/90 cursor-pointer"
          >
            {t("helpResetSearch")}
          </button>
        </div>
      )}

      {/* Support & Contact shortcut card */}
      <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-gold/30 bg-champagne/20 p-4 sm:p-5">
        <div className="text-center sm:text-start">
          <p className="text-xs sm:text-sm font-bold text-ink">{t("supportHelpShortcutTitle")}</p>
          <p className="mt-0.5 text-[11px] sm:text-xs text-muted-foreground">
            {t("supportHelpShortcutDesc")}
          </p>
        </div>
        <a
          href="/support"
          className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-gold/60 bg-ink px-6 py-3.5 text-xs sm:text-sm font-bold text-champagne shadow-sm transition hover:bg-ink/90 hover:border-gold active:scale-98 text-center leading-normal"
        >
          {t("helpMoreSupportBtn")}
        </a>
      </div>
    </PublicInfoLayout>
  );
}
