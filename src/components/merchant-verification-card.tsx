import { BadgeCheck, FileCheck2, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  getMerchantVerification,
  saveMerchantVerification,
  subscribeMerchantVerification,
} from "@/lib/merchant-verification";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function MerchantVerificationCard({
  shopId,
  defaultVerified = false,
  onVerifiedChange,
}: {
  shopId: string;
  defaultVerified?: boolean;
  onVerifiedChange?: (verified: boolean) => void;
}) {
  const { locale } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [commercialRegister, setCommercialRegister] = useState("");
  const [nif, setNif] = useState("");
  const [activityProof, setActivityProof] = useState("");
  const [isVerified, setIsVerified] = useState(defaultVerified);

  useEffect(() => {
    const sync = () => {
      const existing = getMerchantVerification(shopId);
      if (existing) {
        setCommercialRegister(existing.commercialRegister);
        setNif(existing.nif);
        setActivityProof(existing.activityProof ?? "");
        setIsVerified(existing.isVerified);
        onVerifiedChange?.(existing.isVerified);
      } else {
        setIsVerified(defaultVerified);
        onVerifiedChange?.(defaultVerified);
      }
    };
    sync();
    return subscribeMerchantVerification(sync);
  }, [shopId, defaultVerified, onVerifiedChange]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const rc = commercialRegister.trim();
    const taxId = nif.trim();
    if (!rc && !taxId) {
      toast.error(
        locale === "fr"
          ? "Saisissez le Registre de Commerce ou le NIF."
          : locale === "en"
            ? "Please enter Commercial Register or Tax ID (NIF)."
            : "يرجى إدخال رقم السجل التجاري أو الرقم الجبائي على الأقل.",
      );
      return;
    }
    const saved = saveMerchantVerification({
      shopId,
      commercialRegister: rc,
      nif: taxId,
      activityProof,
      isVerified: true,
    });
    setIsVerified(saved.isVerified);
    onVerifiedChange?.(saved.isVerified);
    toast.success(
      locale === "fr"
        ? "Compte vérifié — badge affiché sur votre boutique ✓"
        : locale === "en"
          ? "Account verified — badge is now live on your shop ✓"
          : "تم توثيق الحساب وتفعيل شارة «تاجر موثق ✓» بجانب اسم محلك.",
    );
    setExpanded(false);
  };

  return (
    <section
      data-testid="merchant-verification-card"
      className={cn(
        "no-print mt-4 overflow-hidden rounded-2xl border transition-colors",
        isVerified
          ? "border-gold/55 bg-gradient-to-l from-gold/10 via-card to-card"
          : "border-border bg-card",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-xl border",
              isVerified
                ? "border-gold/60 bg-ink text-gold"
                : "border-gold/35 bg-champagne/25 text-gold",
            )}
          >
            {isVerified ? <BadgeCheck className="size-5" /> : <ShieldCheck className="size-5" />}
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-sm font-extrabold text-ink">
                {locale === "fr"
                  ? "Vérification du compte (optionnel)"
                  : locale === "en"
                    ? "Merchant Verification (optional)"
                    : "توثيق حساب التاجر (اختياري)"}
              </h2>
              {isVerified && <VerifiedMerchantBadge compact />}
            </div>
            <p className="mt-0.5 text-[11px] leading-5 text-muted-foreground">
              {locale === "fr"
                ? "Ajoutez votre Registre de Commerce / NIF pour afficher le badge Marchand vérifié ✓."
                : locale === "en"
                  ? "Add your Commercial Register / Tax ID (NIF) to display the Verified Merchant ✓ badge."
                  : "أضف رقم السجل التجاري والرقم الجبائي لإظهار شارة «تاجر موثق ✓» الذهبية بجانب اسم محلك وصفحات منتجاتك."}
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant={isVerified ? "outline" : "default"}
          size="sm"
          onClick={() => setExpanded((prev) => !prev)}
          className={cn(
            "rounded-full px-4 text-xs font-bold",
            !isVerified && "border border-gold bg-ink text-champagne hover:bg-ink/90",
          )}
        >
          <FileCheck2 className="size-3.5 text-gold" />
          <span>
            {expanded
              ? locale === "ar"
                ? "إخفاء النموذج"
                : locale === "fr"
                  ? "Fermer"
                  : "Close"
              : isVerified
                ? locale === "ar"
                  ? "تحديث بيانات التوثيق"
                  : locale === "fr"
                    ? "Mettre à jour"
                    : "Update Details"
                : locale === "ar"
                  ? "توثيق الحساب الآن"
                  : locale === "fr"
                    ? "Vérifier mon compte"
                    : "Verify Now"}
          </span>
        </Button>
      </div>

      {expanded && (
        <form
          onSubmit={handleSubmit}
          className="grid gap-3.5 border-t border-gold/25 bg-muted/25 p-4 sm:grid-cols-3 sm:p-5"
        >
          <div className="space-y-1.5">
            <Label htmlFor="verify-rc" className="text-xs font-bold">
              {locale === "fr"
                ? "Registre de Commerce (RC)"
                : locale === "en"
                  ? "Commercial Register (RC)"
                  : "رقم السجل التجاري (RC)"}
            </Label>
            <Input
              id="verify-rc"
              dir="ltr"
              value={commercialRegister}
              onChange={(e) => setCommercialRegister(e.target.value)}
              placeholder="مثال: 16/00-1234567 B 24"
              className="h-10 bg-background text-start text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="verify-nif" className="text-xs font-bold">
              {locale === "fr"
                ? "Numéro Fiscal (NIF)"
                : locale === "en"
                  ? "Tax ID Number (NIF)"
                  : "الرقم الجبائي (NIF)"}
            </Label>
            <Input
              id="verify-nif"
              dir="ltr"
              value={nif}
              onChange={(e) => setNif(e.target.value)}
              placeholder="مثال: 002416012345678"
              className="h-10 bg-background text-start text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="verify-proof" className="text-xs font-bold">
              {locale === "fr"
                ? "Activité / Note (optionnel)"
                : locale === "en"
                  ? "Activity / Note (optional)"
                  : "نوع النشاط / ملاحظة (اختياري)"}
            </Label>
            <Input
              id="verify-proof"
              value={activityProof}
              onChange={(e) => setActivityProof(e.target.value)}
              placeholder={
                locale === "ar"
                  ? "مثال: تاجر جملة وتجزئة أزياء"
                  : locale === "fr"
                    ? "Grossiste & détaillant mode"
                    : "Wholesale & retail fashion"
              }
              className="h-10 bg-background text-xs"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-3">
            <p className="text-[11px] text-muted-foreground">
              {locale === "ar"
                ? "التوثيق اختياري ويعزز ثقة الزبائن في متجرك ويزيد معدل تأكيد الطلبات."
                : locale === "fr"
                  ? "La vérification est optionnelle et renforce la confiance des acheteurs."
                  : "Verification is optional and boosts buyer confidence in your store."}
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="submit"
                size="sm"
                className="h-9 rounded-full border border-gold bg-ink px-5 text-xs font-bold text-champagne hover:bg-ink/90"
              >
                <BadgeCheck className="size-3.5 text-gold" />
                {locale === "ar"
                  ? "حفظ وتفعيل شارة تاجر موثق ✓"
                  : locale === "fr"
                    ? "Enregistrer et activer le badge ✓"
                    : "Save & Activate Verified Badge ✓"}
              </Button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
