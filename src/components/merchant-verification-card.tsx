import { BadgeCheck, FileCheck2, ShieldCheck } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  getMerchantVerification,
  saveMerchantVerification,
  subscribeMerchantVerification,
} from "@/lib/merchant-verification";
import type { AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const VERIFY_COPY: Record<
  AppLocale,
  {
    missingError: string;
    verifiedSuccess: string;
    title: string;
    subtitle: string;
    closeBtn: string;
    updateBtn: string;
    verifyNowBtn: string;
    rcLabel: string;
    rcPlaceholder: string;
    nifLabel: string;
    nifPlaceholder: string;
    proofLabel: string;
    proofPlaceholder: string;
    hint: string;
    saveBtn: string;
  }
> = {
  ar: {
    missingError: "يرجى إدخال رقم السجل التجاري أو الرقم الجبائي على الأقل.",
    verifiedSuccess: "تم توثيق الحساب وتفعيل شارة «تاجر موثق ✓» بجانب اسم محلك.",
    title: "توثيق حساب التاجر (اختياري)",
    subtitle:
      "أضف رقم السجل التجاري والرقم الجبائي لإظهار شارة «تاجر موثق ✓» الذهبية بجانب اسم محلك وصفحات منتجاتك.",
    closeBtn: "إخفاء النموذج",
    updateBtn: "تحديث بيانات التوثيق",
    verifyNowBtn: "توثيق الحساب الآن",
    rcLabel: "رقم السجل التجاري (RC)",
    rcPlaceholder: "مثال: 16/00-1234567 B 24",
    nifLabel: "الرقم الجبائي (NIF)",
    nifPlaceholder: "مثال: 002416012345678",
    proofLabel: "نوع النشاط / ملاحظة (اختياري)",
    proofPlaceholder: "مثال: تاجر جملة وتجزئة أزياء",
    hint: "التوثيق اختياري ويعزز ثقة الزبائن في متجرك ويزيد معدل تأكيد الطلبات.",
    saveBtn: "حفظ وتفعيل شارة تاجر موثق ✓",
  },
  fr: {
    missingError: "Saisissez le Registre de Commerce ou le NIF.",
    verifiedSuccess: "Compte vérifié — badge affiché sur votre boutique ✓",
    title: "Vérification du compte (optionnel)",
    subtitle: "Ajoutez votre Registre de Commerce / NIF pour afficher le badge Marchand vérifié ✓.",
    closeBtn: "Fermer",
    updateBtn: "Mettre à jour",
    verifyNowBtn: "Vérifier mon compte",
    rcLabel: "Registre de Commerce (RC)",
    rcPlaceholder: "Ex : 16/00-1234567 B 24",
    nifLabel: "Numéro Fiscal (NIF)",
    nifPlaceholder: "Ex : 002416012345678",
    proofLabel: "Activité / Note (optionnel)",
    proofPlaceholder: "Grossiste & détaillant mode",
    hint: "La vérification est optionnelle et renforce la confiance des acheteurs.",
    saveBtn: "Enregistrer et activer le badge ✓",
  },
  en: {
    missingError: "Please enter Commercial Register or Tax ID (NIF).",
    verifiedSuccess: "Account verified — badge is now live on your shop ✓",
    title: "Merchant Verification (optional)",
    subtitle:
      "Add your Commercial Register / Tax ID (NIF) to display the Verified Merchant ✓ badge.",
    closeBtn: "Close",
    updateBtn: "Update Details",
    verifyNowBtn: "Verify Now",
    rcLabel: "Commercial Register (RC)",
    rcPlaceholder: "e.g. 16/00-1234567 B 24",
    nifLabel: "Tax ID Number (NIF)",
    nifPlaceholder: "e.g. 002416012345678",
    proofLabel: "Activity / Note (optional)",
    proofPlaceholder: "Wholesale & retail fashion",
    hint: "Verification is optional and boosts buyer confidence in your store.",
    saveBtn: "Save & Activate Verified Badge ✓",
  },
  tr: {
    missingError: "Lütfen Ticaret Sicil No veya Vergi No (NIF) bilgisini girin.",
    verifiedSuccess: "Hesap doğrulandı — rozet mağazanızda aktif ✓",
    title: "Satıcı Hesap Doğrulaması (isteğe bağlı)",
    subtitle:
      "Mağaza adınızın yanında altın Doğrulanmış Satıcı ✓ rozetini göstermek için Ticaret Sicil / Vergi No ekleyin.",
    closeBtn: "Formu gizle",
    updateBtn: "Bilgileri güncelle",
    verifyNowBtn: "Hesabı şimdi doğrula",
    rcLabel: "Ticaret Sicil No (RC)",
    rcPlaceholder: "Örn: 16/00-1234567 B 24",
    nifLabel: "Vergi Kimlik No (NIF)",
    nifPlaceholder: "Örn: 002416012345678",
    proofLabel: "Faaliyet / Not (isteğe bağlı)",
    proofPlaceholder: "Örn: Toptan ve perakende moda",
    hint: "Doğrulama isteğe bağlıdır, müşteri güvenini ve sipariş onay oranını artırır.",
    saveBtn: "Kaydet ve Doğrulanmış Rozeti Aç ✓",
  },
  zh: {
    missingError: "请至少填写商业注册号或税号（NIF）。",
    verifiedSuccess: "账户已认证 — 金色认证徽章已在店铺页面显示 ✓",
    title: "商家账户认证（可选）",
    subtitle: "填写商业注册号 / 税号（NIF），即可在店铺名称与商品页展示金色「认证商家 ✓」徽章。",
    closeBtn: "收起表单",
    updateBtn: "更新认证信息",
    verifyNowBtn: "立即认证账户",
    rcLabel: "商业注册号 (RC)",
    rcPlaceholder: "例如：16/00-1234567 B 24",
    nifLabel: "税号 (NIF)",
    nifPlaceholder: "例如：002416012345678",
    proofLabel: "主营业务 / 备注（可选）",
    proofPlaceholder: "例如：服饰批发与零售",
    hint: "认证为可选项，有助于提升买家信任度并提高订单确认率。",
    saveBtn: "保存并启用认证徽章 ✓",
  },
};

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
  const copy = VERIFY_COPY[locale];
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
      toast.error(copy.missingError);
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
    toast.success(copy.verifiedSuccess);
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
              <h2 className="text-sm font-extrabold text-ink">{copy.title}</h2>
              {isVerified && <VerifiedMerchantBadge compact />}
            </div>
            <p className="mt-0.5 text-[11px] leading-5 text-muted-foreground">{copy.subtitle}</p>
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
          <span>{expanded ? copy.closeBtn : isVerified ? copy.updateBtn : copy.verifyNowBtn}</span>
        </Button>
      </div>

      {expanded && (
        <form
          onSubmit={handleSubmit}
          className="grid gap-3.5 border-t border-gold/25 bg-muted/25 p-4 sm:grid-cols-3 sm:p-5"
        >
          <div className="space-y-1.5">
            <Label htmlFor="verify-rc" className="text-xs font-bold">
              {copy.rcLabel}
            </Label>
            <Input
              id="verify-rc"
              dir="ltr"
              value={commercialRegister}
              onChange={(e) => setCommercialRegister(e.target.value)}
              placeholder={copy.rcPlaceholder}
              className="h-10 bg-background text-start text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="verify-nif" className="text-xs font-bold">
              {copy.nifLabel}
            </Label>
            <Input
              id="verify-nif"
              dir="ltr"
              value={nif}
              onChange={(e) => setNif(e.target.value)}
              placeholder={copy.nifPlaceholder}
              className="h-10 bg-background text-start text-xs font-mono"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="verify-proof" className="text-xs font-bold">
              {copy.proofLabel}
            </Label>
            <Input
              id="verify-proof"
              value={activityProof}
              onChange={(e) => setActivityProof(e.target.value)}
              placeholder={copy.proofPlaceholder}
              className="h-10 bg-background text-xs"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-3">
            <p className="text-[11px] text-muted-foreground">{copy.hint}</p>
            <div className="flex items-center gap-2">
              <Button
                type="submit"
                size="sm"
                className="h-9 rounded-full border border-gold bg-ink px-5 text-xs font-bold text-champagne hover:bg-ink/90"
              >
                <BadgeCheck className="size-3.5 text-gold" />
                {copy.saveBtn}
              </Button>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
