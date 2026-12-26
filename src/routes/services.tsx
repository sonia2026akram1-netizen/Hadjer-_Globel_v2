import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Store, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "@/components/language-provider";
import { OpenShopDialog } from "@/components/open-shop-dialog";
import { PublicInfoLayout } from "@/components/public-info-layout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useLanguage();
  const [openShop, setOpenShop] = useState(false);

  return (
    <PublicInfoLayout
      eyebrow={t("servicesEyebrow")}
      title={t("servicesTitle")}
      intro={t("servicesIntro")}
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-gold/30 bg-card p-5 shadow-xs">
          <span className="grid size-10 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold">
            <Store className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-sm font-extrabold text-ink">{t("servicesCard1Title")}</h2>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">{t("servicesCard1Desc")}</p>
        </article>
        <article className="rounded-2xl border border-gold/30 bg-card p-5 shadow-xs">
          <span className="grid size-10 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold">
            <MessageCircle className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-sm font-extrabold text-ink">{t("servicesCard2Title")}</h2>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">{t("servicesCard2Desc")}</p>
        </article>
        <article className="rounded-2xl border border-gold/30 bg-card p-5 shadow-xs">
          <span className="grid size-10 place-items-center rounded-xl border border-gold/40 bg-champagne/20 text-gold">
            <FileText className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-sm font-extrabold text-ink">{t("servicesCard3Title")}</h2>
          <p className="mt-2 text-xs leading-6 text-muted-foreground">{t("servicesCard3Desc")}</p>
        </article>
      </div>

      {/* Clear empty placeholders — NO invented prices, phone numbers, addresses, or promises */}
      <section className="rounded-3xl border border-gold/30 bg-card p-6 shadow-xs">
        <div className="divide-y divide-border">
          <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-bold text-ink">
              {t("servicesPlaceholderPricingLabel")}
            </span>
            <span className="rounded-lg border border-dashed border-gold/50 bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
              {t("infoToBeFilled")}
            </span>
          </div>
          <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-bold text-ink">{t("servicesPlaceholderTermsLabel")}</span>
            <span className="rounded-lg border border-dashed border-gold/50 bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
              {t("infoToBeFilled")}
            </span>
          </div>
          <div className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-xs font-bold text-ink">
              {t("servicesPlaceholderContactLabel")}
            </span>
            <span className="rounded-lg border border-dashed border-gold/50 bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
              {t("infoToBeFilled")}
            </span>
          </div>
        </div>
        <p className="mt-3 text-[11px] leading-5 text-muted-foreground">
          {t("servicesPlaceholderNote")}
        </p>

        <div className="mt-6 flex justify-center sm:justify-start">
          <Button
            type="button"
            data-testid="services-open-shop-btn"
            onClick={() => setOpenShop(true)}
            className="h-12 gap-2 rounded-full border-2 border-gold bg-ink px-8 text-sm font-extrabold text-champagne shadow-md hover:bg-ink/90"
          >
            <Store className="size-4 text-gold" aria-hidden="true" />
            <span>{t("servicesOpenShopBtn")}</span>
          </Button>
        </div>
      </section>

      <OpenShopDialog
        open={openShop}
        onOpenChange={setOpenShop}
        onShopCreated={() => {
          toast.success(t("openShopSuccessTitle"));
        }}
      />
    </PublicInfoLayout>
  );
}
