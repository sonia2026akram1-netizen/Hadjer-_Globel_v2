import { useServerFn } from "@tanstack/react-start";
import {
  ArrowDown,
  Check,
  Copy,
  Crown,
  Eye,
  EyeOff,
  Info,
  LoaderCircle,
  MessageCircleMore,
  Send,
  Sparkles,
  Store,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { formatPrice } from "@/lib/catalog";
import { registerPendingShop } from "@/lib/commerce.functions";
import { ADMIN_WHATSAPP_DISPLAY, type ShopPackageType } from "@/lib/commerce-shared";
import { PRIVACY_VERSION, TERMS_VERSION } from "@/lib/legal-texts";
import {
  MALL_PAVILIONS,
  RENTAL_PLANS,
  type MallPavilionKey,
  type MallShop,
  type RentalPlan,
} from "@/lib/mall";
import { localizePavilion, localizeRentalPlan } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { getRentShopWhatsAppUrl } from "@/lib/whatsapp";
import { useLanguage } from "./language-provider";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

const pavilionOptions = MALL_PAVILIONS.filter(
  (p): p is typeof p & { id: MallPavilionKey } => p.id !== "all",
);

const FEATURED_PLANS = RENTAL_PLANS.filter(
  (p) => p.id === "free_trial" || p.id === "monthly" || p.id === "lifetime",
);

type SubmittedShopSummary = {
  id: string;
  name: string;
  owner: string;
  phone: string;
  pavilion: MallPavilionKey;
  city: string;
  specialty: string;
  planId: ShopPackageType;
  isVerified: boolean;
  recoveryCode?: string;
};

export function OpenShopDialog({
  open,
  defaultPavilion = "dz",
  onOpenChange,
  onShopCreated: _onShopCreated,
}: {
  open: boolean;
  defaultPavilion?: MallPavilionKey;
  onOpenChange: (open: boolean) => void;
  onShopCreated?: (shop: MallShop) => void;
}) {
  const { locale, dir, t } = useLanguage();
  const registerFn = useServerFn(registerPendingShop);
  const [owner, setOwner] = useState("");
  const [name, setName] = useState("");
  const [pavilion, setPavilion] = useState<MallPavilionKey>(defaultPavilion);
  const [specialty, setSpecialty] = useState("");
  const [phone, setPhone] = useState("");
  const [planId, setPlanId] = useState<ShopPackageType>("lifetime");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedLegal, setAcceptedLegal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdShop, setCreatedShop] = useState<SubmittedShopSummary | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const formSectionRef = useRef<HTMLFormElement>(null);
  const ownerInputRef = useRef<HTMLInputElement>(null);

  const scrollToForm = () => {
    const scroller = scrollContainerRef.current;
    const formEl = formSectionRef.current;
    if (scroller && formEl) {
      const targetTop =
        formEl.getBoundingClientRect().top -
        scroller.getBoundingClientRect().top +
        scroller.scrollTop;
      scroller.scrollTo({ top: Math.max(0, targetTop - 12), behavior: "smooth" });
      window.setTimeout(() => {
        ownerInputRef.current?.focus({ preventScroll: true });
      }, 320);
    }
  };

  useEffect(() => {
    if (open) {
      setPavilion(defaultPavilion);
      setError("");
      setCreatedShop(null);
      setShowPassword(false);
      setAcceptedLegal(false);
      setRecoveryCode("");
      setCopiedCode(false);
    }
  }, [open, defaultPavilion]);

  const selectedPlan: RentalPlan =
    FEATURED_PLANS.find((plan) => plan.id === planId) ?? FEATURED_PLANS[0]!;
  const localizedSelectedPlan = localizeRentalPlan(selectedPlan.id, locale);
  const pavilionInfo = localizePavilion(pavilion, locale);

  const validateFields = () => {
    const trimmedOwner = owner.trim();
    const trimmedName = name.trim();
    const trimmedSpecialty = specialty.trim();
    const trimmedPhone = phone.trim();
    const normalizedUsername = username.trim().toLowerCase();

    if (trimmedOwner.length < 2) {
      setError(
        locale === "fr"
          ? "Veuillez saisir votre nom complet."
          : locale === "en"
            ? "Please enter your full name."
            : locale === "tr"
              ? "Lütfen adınızı ve soyadınızı girin."
              : locale === "zh"
                ? "请输入您的姓名。"
                : "يرجى إدخال الاسم الكامل للتاجر.",
      );
      return null;
    }
    if (trimmedName.length < 2) {
      setError(
        locale === "fr"
          ? "Veuillez saisir le nom de la boutique (2+ caractères)."
          : locale === "en"
            ? "Please enter the shop name (at least 2 characters)."
            : locale === "tr"
              ? "Lütfen mağaza adını girin (en az 2 karakter)."
              : locale === "zh"
                ? "请输入店铺名称（至少 2 个字符）。"
                : "يرجى إدخال اسم المحل (حرفان على الأقل).",
      );
      return null;
    }
    if (trimmedSpecialty.length < 2) {
      setError(
        locale === "fr"
          ? "Veuillez préciser la spécialité de votre boutique."
          : locale === "en"
            ? "Please enter your shop specialty."
            : locale === "tr"
              ? "Lütfen mağazanızın uzmanlık alanını belirtin."
              : locale === "zh"
                ? "请输入店铺经营类目。"
                : "يرجى إدخال تخصص المحل (مثال: ملابس نسائية، تجميل...).",
      );
      return null;
    }
    if (!/^\+?[0-9\s-]{8,20}$/.test(trimmedPhone)) {
      setError(
        locale === "fr"
          ? "Veuillez saisir un numéro de téléphone / WhatsApp valide."
          : locale === "en"
            ? "Please enter a valid phone or WhatsApp number."
            : locale === "tr"
              ? "Lütfen geçerli bir telefon veya WhatsApp numarası girin."
              : locale === "zh"
                ? "请输入有效的电话或 WhatsApp 号码。"
                : "يرجى إدخال رقم هاتف / واتساب صحيح.",
      );
      return null;
    }
    if (!/^[a-z0-9_.-]{3,32}$/.test(normalizedUsername)) {
      setError(
        locale === "fr"
          ? "Nom d'utilisateur : 3 à 32 caractères (lettres anglaises, chiffres, _, ., -)."
          : locale === "en"
            ? "Username must be 3-32 characters (English letters, numbers, _, ., -)."
            : locale === "tr"
              ? "Kullanıcı adı 3-32 karakter olmalıdır (İngilizce harf, rakam, _, ., -)."
              : locale === "zh"
                ? "用户名需为 3-32 位英文字母、数字或 _ . -。"
                : "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً (بدون مسافات).",
      );
      return null;
    }
    if (password.length < 8) {
      setError(
        locale === "fr"
          ? "Le mot de passe doit contenir au moins 8 caractères."
          : locale === "en"
            ? "Password must be at least 8 characters long."
            : locale === "tr"
              ? "Şifre en az 8 karakter olmalıdır."
              : locale === "zh"
                ? "密码长度至少需要 8 位字符。"
                : "كلمة السر يجب أن لا تقل عن 8 أحرف.",
      );
      return null;
    }
    const trimmedRec = recoveryCode.trim();
    if (trimmedRec && trimmedRec.length < 4) {
      setError(
        locale === "ar"
          ? "الرمز السري للاسترجاع يجب أن لا يقل عن 4 خانات"
          : "Recovery code must be at least 4 characters long",
      );
      return null;
    }

    return {
      ownerName: trimmedOwner,
      shopName: trimmedName,
      pavilion,
      city: pavilionInfo.country,
      specialty: trimmedSpecialty,
      phone: trimmedPhone,
      planId,
      username: normalizedUsername,
      password,
      termsVersion: TERMS_VERSION,
      privacyVersion: PRIVACY_VERSION,
      ...(trimmedRec ? { recoveryCode: trimmedRec } : {}),
    };
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting || !acceptedLegal) return;
    setError("");
    const payload = validateFields();
    if (!payload) return;
    setSubmitting(true);
    try {
      const res = await registerFn({ data: payload });
      setPassword("");
      setRecoveryCode("");
      setError("");
      setCreatedShop({
        id: res.shopId,
        name: res.shopName,
        owner: res.ownerName,
        phone: res.phone,
        pavilion: res.pavilion,
        city: res.city,
        specialty: res.specialty,
        planId: res.planId,
        isVerified: res.planId === "lifetime",
        recoveryCode: res.recoveryCode,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "تعذر إرسال طلب تسجيل المحل");
    } finally {
      setSubmitting(false);
    }
  };

  const createdPavilion = createdShop ? localizePavilion(createdShop.pavilion, locale) : null;
  const currencyUnit = locale === "ar" ? "دج" : "DZD";
  const formatSaasPriceNumber = (price: number) =>
    new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(price);
  const freeTrialPlan = FEATURED_PLANS.find((plan) => plan.id === "free_trial");
  const freeTrialNote = freeTrialPlan ? localizeRentalPlan("free_trial", locale).note : undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="flex max-h-[92svh] w-[95vw] max-w-md mx-auto flex-col gap-0 overflow-clip rounded-3xl border border-[#D4AF37]/45 bg-[#FFFEFA] p-0 shadow-2xl sm:max-w-2xl sm:rounded-3xl sm:p-0 md:max-w-4xl"
        dir={dir}
      >
        {createdShop && createdPavilion ? (
          <div
            className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-5 py-6 text-center sm:px-8 sm:py-8"
            data-testid="open-shop-pending-success"
          >
            <span className="mx-auto grid size-16 place-items-center rounded-full border-2 border-emerald-500/40 bg-emerald-500/15 text-emerald-600">
              <Check className="size-8" />
            </span>
            <DialogHeader className="mt-4 text-center sm:text-center">
              <DialogTitle className="whitespace-normal break-words text-xl font-extrabold text-ink">
                {t("openShopPendingSuccessTitle")}
              </DialogTitle>
              <DialogDescription className="mt-2 flex flex-wrap items-center justify-center gap-2 whitespace-normal break-words text-sm leading-7">
                <strong className="break-words text-foreground">{createdShop.name}</strong>
                {createdShop.isVerified && <VerifiedMerchantBadge compact />}
                <span className="break-words">
                  — {createdPavilion.flag} {createdPavilion.label}
                </span>
              </DialogDescription>
            </DialogHeader>
            <div className="mx-auto mt-5 w-full max-w-md min-w-0 space-y-1.5 break-words rounded-2xl border border-gold/35 bg-champagne/20 p-4 text-start text-sm leading-7">
              <p>
                <strong>
                  {locale === "fr"
                    ? "Nom :"
                    : locale === "en"
                      ? "Name:"
                      : locale === "tr"
                        ? "Ad:"
                        : locale === "zh"
                          ? "姓名："
                          : "الاسم:"}
                </strong>{" "}
                {createdShop.owner}
              </p>
              <p>
                <strong>
                  {locale === "fr"
                    ? "Spécialité :"
                    : locale === "en"
                      ? "Specialty:"
                      : locale === "tr"
                        ? "Uzmanlık:"
                        : locale === "zh"
                          ? "主营："
                          : "التخصص:"}
                </strong>{" "}
                {createdShop.specialty}
              </p>
              <p>
                <strong>
                  {locale === "fr"
                    ? "Téléphone :"
                    : locale === "en"
                      ? "Phone:"
                      : locale === "tr"
                        ? "Telefon:"
                        : locale === "zh"
                          ? "电话："
                          : "رقم الهاتف:"}
                </strong>{" "}
                <span dir="ltr" className="font-mono">
                  {createdShop.phone}
                </span>
              </p>
              <p>
                <strong>
                  {locale === "fr"
                    ? "Formule choisie :"
                    : locale === "en"
                      ? "Selected plan:"
                      : locale === "tr"
                        ? "Seçilen paket:"
                        : locale === "zh"
                          ? "所选套餐："
                          : "الباقة المختارة:"}
                </strong>{" "}
                {localizedSelectedPlan.name} —{" "}
                <span
                  dir="ltr"
                  className="inline-block whitespace-nowrap font-extrabold text-ink tabular-nums"
                >
                  {selectedPlan.price === 0 ? t("freePriceLabel") : formatPrice(selectedPlan.price)}
                </span>{" "}
                ({localizedSelectedPlan.period})
              </p>
            </div>

            {createdShop.recoveryCode && (
              <div
                data-testid="open-shop-recovery-code-card"
                className="mx-auto mt-4 w-full max-w-md rounded-2xl border-2 border-gold/70 bg-champagne/30 p-4 text-start shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-ink">
                    {t("merchantRecoveryCodeCardTitle")}
                  </span>
                  <span
                    data-testid="open-shop-recovery-code-display"
                    className="rounded-md border border-gold/60 bg-background px-3 py-1 font-mono text-base font-black tracking-widest text-ink select-all tabular-nums"
                  >
                    {createdShop.recoveryCode}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-5 text-neutral-700">
                  {t("merchantRecoveryCodeCardHint")}
                </p>
                <div className="mt-3 flex justify-end">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="open-shop-copy-recovery-btn"
                    onClick={() => {
                      if (createdShop.recoveryCode) {
                        void navigator.clipboard?.writeText?.(createdShop.recoveryCode);
                        setCopiedCode(true);
                        setTimeout(() => setCopiedCode(false), 2500);
                      }
                    }}
                    className="h-8 gap-1.5 rounded-full border-gold/60 text-xs font-bold hover:bg-gold/20"
                  >
                    {copiedCode ? (
                      <Check className="size-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="size-3.5 text-gold" />
                    )}
                    <span>{copiedCode ? t("copiedToClipboard") : t("copyRecoveryCodeBtn")}</span>
                  </Button>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="min-h-12 h-auto w-full flex-1 rounded-full bg-emerald-600 px-4 py-2.5 text-center text-sm font-extrabold leading-snug whitespace-normal break-words text-white shadow-md hover:bg-emerald-700 sm:max-w-xs"
              >
                <a
                  href={getRentShopWhatsAppUrl(createdShop, selectedPlan)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircleMore className="size-4 shrink-0" />
                  <span className="whitespace-normal break-words text-center">
                    {locale === "fr"
                      ? "Envoyer via WhatsApp Admin"
                      : locale === "en"
                        ? "Send to Admin WhatsApp"
                        : locale === "tr"
                          ? "Yönetici WhatsApp'ına Gönder"
                          : locale === "zh"
                            ? "发送至管理员 WhatsApp"
                            : "إرسال البيانات عبر واتساب الإدارة"}
                  </span>
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="min-h-12 h-auto rounded-full border-gold/50 px-6 py-2.5 font-bold whitespace-normal break-words"
                onClick={() => onOpenChange(false)}
              >
                {t("viewShopInMall")}
              </Button>
            </div>
          </div>
        ) : (
          <div className="relative flex min-h-0 flex-1 flex-col overflow-clip">
            {/* Fixed Modal Header */}
            <DialogHeader className="relative flex-none items-start space-y-0 overflow-clip border-b border-[#D4AF37]/25 bg-gradient-to-b from-[#FAF5E9] to-[#FFFEFA] px-4 pb-3.5 pt-4 pe-14 text-start sm:px-6 sm:pb-4 sm:pt-5 sm:pe-14">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
              <div className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#0B132B] px-2.5 py-0.5 text-[10px] font-bold text-[#F5D77F] sm:text-[11px]">
                <Store className="size-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{t("merchantRentalSystemLabel")}</span>
              </div>
              <DialogTitle className="mt-2 whitespace-normal break-words text-base font-extrabold leading-snug text-[#0B132B] sm:text-xl">
                {t("openShopModalTitle")}
              </DialogTitle>
              <DialogDescription className="mt-1 text-[11px] leading-5 text-neutral-600 sm:text-xs">
                {locale === "fr"
                  ? "Choisissez votre formule puis complétez vos informations en toute sécurité."
                  : locale === "en"
                    ? "Choose your plan and complete the form below to submit securely."
                    : locale === "tr"
                      ? "Paketinizi seçin ve talebinizi güvenle göndermek için formu doldurun."
                      : locale === "zh"
                        ? "选择您的套餐并填写下方资料，安全提交开店申请。"
                        : "افتح أبواب محلك للزبائن في الجزائر والخارج — اختر باقتك وانطلق في صرح تجاري يربط أسواق الجزائر، فرنسا، تونس، تركيا، والصين."}
              </DialogDescription>
            </DialogHeader>

            {/* Smooth Scrollable Body */}
            <div
              ref={scrollContainerRef}
              className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 pb-28 sm:px-6 sm:py-5 sm:pb-28"
            >
              {/* Step 1: Compact Vertical Package Cards (3-col on sm+) */}
              <div data-testid="subscription-plans-comparison">
                <p className="mb-3 flex items-center gap-1.5 text-xs font-extrabold text-[#0B132B] sm:text-sm">
                  <Sparkles className="size-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span>
                    {locale === "fr"
                      ? "1. Choisissez votre formule d'abonnement"
                      : locale === "en"
                        ? "1. Choose your subscription plan"
                        : locale === "tr"
                          ? "1. Abonelik paketinizi seçin"
                          : locale === "zh"
                            ? "1. 选择您的入驻方案"
                            : "1. اختر باقة الاشتراك المناسبة لمحلك:"}
                  </span>
                </p>

                <div className="flex flex-col gap-3 sm:grid sm:grid-cols-3 sm:items-stretch sm:gap-3">
                  {FEATURED_PLANS.map((plan) => {
                    const isLifetime = plan.id === "lifetime";
                    const isMonthly = plan.id === "monthly";
                    const isFreeTrial = plan.id === "free_trial";
                    const active = planId === plan.id;
                    const localizedPlan = localizeRentalPlan(plan.id, locale);
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        data-testid={`plan-card-${plan.id}`}
                        aria-pressed={active}
                        onClick={() => setPlanId(plan.id)}
                        className={cn(
                          "pricing-card-enter group relative flex w-full min-w-0 flex-col justify-between rounded-2xl p-3.5 text-start transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] sm:h-full sm:p-4",
                          active
                            ? "border-2 border-[#D4AF37] bg-[#0B132B] text-[#FBF7EE] shadow-lg shadow-[#0B132B]/20 ring-2 ring-[#D4AF37]/25"
                            : "border border-[#E5DEC9] bg-[#FFFEFA] text-[#0B132B] shadow-2xs hover:border-[#D4AF37]/65 hover:bg-[#FCF8EE]",
                        )}
                      >
                        {/* Top golden ribbon accent on active or monthly */}
                        {(active || isMonthly) && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                          />
                        )}

                        <div className="w-full min-w-0">
                          {/* Top row: Plan Badges + Corner Check Indicator */}
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                              {/* Badge */}
                              <div className="flex flex-wrap items-center gap-1.5">
                                {isFreeTrial ? (
                                  <span
                                    data-testid="free-plan-badge"
                                    className={cn(
                                      "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold leading-snug",
                                      active
                                        ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-300"
                                        : "border-emerald-600/30 bg-emerald-50 text-emerald-800",
                                    )}
                                  >
                                    {locale === "fr"
                                      ? "Gratuite — Cadeau de bienvenue (30 j)"
                                      : locale === "en"
                                        ? "Free — Welcome Gift (30 days)"
                                        : locale === "tr"
                                          ? "Ücretsiz — Hoş Geldin (30 gün)"
                                          : locale === "zh"
                                            ? "免费 — 迎新礼 (30 天)"
                                            : "مجانية — هدية الترحيب (30 يوماً)"}
                                  </span>
                                ) : isMonthly ? (
                                  <span
                                    data-testid="monthly-popular-badge"
                                    className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F0CF6B] via-[#D4AF37] to-[#C29B2B] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B132B] whitespace-nowrap shadow-2xs"
                                  >
                                    <Sparkles className="size-2.5 shrink-0" aria-hidden="true" />
                                    <span>
                                      {locale === "fr"
                                        ? "La plus demandée"
                                        : locale === "en"
                                          ? "Most Popular"
                                          : locale === "tr"
                                            ? "En Çok Tercih Edilen"
                                            : locale === "zh"
                                              ? "最受欢迎"
                                              : "الأكثر طلباً"}
                                    </span>
                                  </span>
                                ) : isLifetime ? (
                                  <span
                                    data-testid="lifetime-limited-badge"
                                    className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F0CF6B] via-[#D4AF37] to-[#C29B2B] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0B132B] whitespace-nowrap shadow-2xs"
                                  >
                                    <Crown className="size-2.5 shrink-0" aria-hidden="true" />
                                    <span>
                                      {locale === "fr"
                                        ? "Offre limitée"
                                        : locale === "en"
                                          ? "Limited"
                                          : locale === "tr"
                                            ? "Sınırlı"
                                            : locale === "zh"
                                              ? "限时"
                                              : "عرض محدود"}
                                    </span>
                                  </span>
                                ) : null}
                              </div>

                              {/* Plan title */}
                              <span
                                className={cn(
                                  "text-sm font-extrabold leading-snug",
                                  active ? "text-[#FBF7EE]" : "text-[#0B132B]",
                                )}
                              >
                                {localizedPlan.name}
                              </span>
                            </div>

                            {/* Corner Checkmark Indicator */}
                            <span
                              aria-hidden="true"
                              className={cn(
                                "grid size-6 shrink-0 place-items-center rounded-full border transition-all duration-200",
                                active
                                  ? "border-[#F0CF6B] bg-[#D4AF37] text-[#0B132B] shadow-sm shadow-[#D4AF37]/30"
                                  : "border-[#D4CBB4] bg-white text-transparent group-hover:border-[#D4AF37]/70",
                              )}
                            >
                              <Check className="size-3.5" strokeWidth={3} />
                            </span>
                          </div>

                          {/* Price row — prevents currency unit wrap */}
                          <div
                            className={cn(
                              "mt-2.5 flex flex-wrap items-baseline gap-1.5 border-b pb-2.5",
                              active ? "border-[#D4AF37]/25" : "border-[#E5DEC9]",
                            )}
                          >
                            <span className="inline-flex shrink-0 items-baseline gap-0.5 whitespace-nowrap">
                              <span
                                dir="ltr"
                                className={cn(
                                  "text-xl font-black tracking-tight tabular-nums sm:text-2xl",
                                  active ? "text-[#F5D77F]" : "text-[#0B132B]",
                                )}
                              >
                                {formatSaasPriceNumber(plan.price)}
                              </span>
                              <span
                                className={cn(
                                  "text-xs font-extrabold whitespace-nowrap",
                                  active ? "text-[#F5D77F]" : "text-[#0B132B]/80",
                                )}
                              >
                                {currencyUnit}
                              </span>
                            </span>
                            <span
                              className={cn(
                                "whitespace-nowrap text-[11px] font-medium",
                                active ? "text-[#E8DFC8]/80" : "text-neutral-500",
                              )}
                            >
                              / {localizedPlan.period}
                            </span>
                          </div>

                          {/* Feature bullets (max 3 concise items) */}
                          <ul className="mt-2.5 space-y-1.5 text-start">
                            {localizedPlan.features.slice(0, 3).map((feature) => (
                              <li key={feature} className="flex min-w-0 items-start gap-2">
                                <Check
                                  className={cn(
                                    "mt-0.5 size-3.5 shrink-0",
                                    active ? "text-[#D4AF37]" : "text-[#B88F28]",
                                  )}
                                  strokeWidth={2.75}
                                  aria-hidden="true"
                                />
                                <span
                                  className={cn(
                                    "min-w-0 flex-1 text-xs font-medium leading-snug break-words",
                                    active ? "text-[#FBF7EE]/90" : "text-neutral-700",
                                  )}
                                >
                                  {feature}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Status pill inside card */}
                        <div
                          className={cn(
                            "mt-3 flex h-8 w-full items-center justify-center gap-1.5 rounded-xl px-2 text-center text-[11px] font-bold whitespace-nowrap transition-colors",
                            active
                              ? "border border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#F5D77F]"
                              : "border border-[#E5DEC9] bg-[#F6F2E8] text-[#0B132B]/80 group-hover:border-[#D4AF37]/50 group-hover:bg-[#EFE6D2] group-hover:text-[#0B132B]",
                          )}
                        >
                          {active && (
                            <Check
                              className="size-3.5 shrink-0 text-[#D4AF37]"
                              strokeWidth={2.75}
                            />
                          )}
                          <span>
                            {active
                              ? locale === "fr"
                                ? "Sélectionnée"
                                : locale === "en"
                                  ? "Selected"
                                  : locale === "tr"
                                    ? "Seçildi"
                                    : locale === "zh"
                                      ? "已选择"
                                      : "الباقة المختارة"
                              : locale === "fr"
                                ? "Choisir"
                                : locale === "en"
                                  ? "Select"
                                  : locale === "tr"
                                    ? "Seç"
                                    : locale === "zh"
                                      ? "选择"
                                      : "اختيار الباقة"}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {freeTrialNote && (
                  <div
                    data-testid="plan-note-free_trial"
                    className="mt-3 flex items-start gap-2 rounded-xl border border-[#E5DEC9]/80 bg-[#FAF7F0] p-2.5 text-[11px] leading-5 text-neutral-600"
                  >
                    <TooltipProvider delayDuration={150}>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            aria-label={freeTrialNote}
                            className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full text-[#B88F28] hover:text-[#0B132B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                          >
                            <Info className="size-3.5" aria-hidden="true" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent
                          side="top"
                          dir={dir}
                          className="max-w-xs border border-[#D4AF37]/40 bg-[#0B132B] px-3 py-2 text-xs leading-5 text-[#FBF7EE]"
                        >
                          {freeTrialNote}
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <p className="min-w-0 whitespace-normal break-words">{freeTrialNote}</p>
                  </div>
                )}
              </div>

              {/* Step 2: Merchant Registration Form */}
              <form
                ref={formSectionRef}
                onSubmit={handleSubmit}
                className="mt-6 scroll-mt-4 rounded-2xl border border-[#D4AF37]/30 bg-[#FAF7F0]/80 p-4 sm:p-5"
              >
                <p className="mb-3.5 text-xs font-extrabold text-[#0B132B] sm:text-sm">
                  {locale === "fr"
                    ? "2. Formulaire d'inscription du marchand"
                    : locale === "en"
                      ? "2. Merchant registration form"
                      : locale === "tr"
                        ? "2. Satıcı kayıt formu"
                        : locale === "zh"
                          ? "2. 商家注册表"
                          : "2. نموذج تسجيل التاجر:"}
                </p>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="min-w-0 space-y-1.5">
                    <Label htmlFor="rent-shop-owner" className="text-xs font-bold">
                      {locale === "fr"
                        ? "Nom complet"
                        : locale === "en"
                          ? "Full name"
                          : locale === "tr"
                            ? "Ad Soyad"
                            : locale === "zh"
                              ? "姓名"
                              : "الاسم"}
                    </Label>
                    <Input
                      ref={ownerInputRef}
                      id="rent-shop-owner"
                      required
                      value={owner}
                      onChange={(e) => setOwner(e.target.value)}
                      placeholder={
                        locale === "ar"
                          ? "الاسم الكامل للتاجر"
                          : locale === "tr"
                            ? "Ad Soyad"
                            : locale === "zh"
                              ? "商家全名"
                              : "Full name"
                      }
                      className="h-10 bg-background"
                    />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label htmlFor="rent-shop-name" className="text-xs font-bold">
                      {t("shopNameLabel")}
                    </Label>
                    <Input
                      id="rent-shop-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={
                        locale === "ar"
                          ? "مثال: دار النور للأزياء"
                          : locale === "tr"
                            ? "Örn. Nur Moda Evi"
                            : locale === "zh"
                              ? "例如：明光服饰店"
                              : "Boutique Lumière"
                      }
                      className="h-10 bg-background"
                    />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label className="text-xs font-bold">
                      {locale === "fr"
                        ? "Pavillon / Pays"
                        : locale === "en"
                          ? "Pavilion / Country"
                          : locale === "tr"
                            ? "Bölüm / Ülke"
                            : locale === "zh"
                              ? "展馆 / 国家"
                              : "الجناح / الدولة"}
                    </Label>
                    <Select
                      dir={dir}
                      value={pavilion}
                      onValueChange={(v) => setPavilion(v as MallPavilionKey)}
                    >
                      <SelectTrigger className="h-10 w-full gap-2 rounded-lg border-input bg-background px-3 text-sm font-medium focus:border-gold focus:ring-gold/40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent
                        dir={dir}
                        className="rounded-xl border border-gold/40 bg-background p-1.5 shadow-xl"
                      >
                        {pavilionOptions.map((item) => {
                          const localized = localizePavilion(item.id, locale, item.flag);
                          return (
                            <SelectItem
                              key={item.id}
                              value={item.id}
                              className="py-2.5 ps-3 pe-9 text-sm"
                            >
                              {localized.flag} {localized.label}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label htmlFor="rent-shop-specialty" className="text-xs font-bold">
                      {locale === "fr"
                        ? "Spécialité"
                        : locale === "en"
                          ? "Specialty"
                          : locale === "tr"
                            ? "Uzmanlık Alanı"
                            : locale === "zh"
                              ? "主营类目"
                              : "التخصص"}
                    </Label>
                    <Input
                      id="rent-shop-specialty"
                      required
                      value={specialty}
                      onChange={(e) => setSpecialty(e.target.value)}
                      placeholder={
                        locale === "fr"
                          ? "Mode, cosmétiques, déco..."
                          : locale === "en"
                            ? "Fashion, cosmetics, decor..."
                            : locale === "tr"
                              ? "Moda, kozmetik, ev dekoru..."
                              : locale === "zh"
                                ? "女装、美妆、家居装饰..."
                                : "مثال: ملابس نسائية، عطور، أواني..."
                      }
                      className="h-10 bg-background"
                    />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label htmlFor="rent-shop-phone" className="text-xs font-bold">
                      {locale === "fr"
                        ? "Numéro de téléphone"
                        : locale === "en"
                          ? "Phone number"
                          : locale === "tr"
                            ? "Telefon numarası"
                            : locale === "zh"
                              ? "联系电话"
                              : "رقم الهاتف"}
                    </Label>
                    <Input
                      id="rent-shop-phone"
                      dir="ltr"
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+213 555 00 00 00"
                      className="h-10 bg-background text-start tabular-nums"
                    />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label className="text-xs font-bold">
                      {locale === "fr"
                        ? "Formule choisie"
                        : locale === "en"
                          ? "Selected plan"
                          : locale === "tr"
                            ? "Seçilen paket"
                            : locale === "zh"
                              ? "已选方案"
                              : "الباقة المختارة"}
                    </Label>
                    <Select
                      dir={dir}
                      value={planId}
                      onValueChange={(v) => setPlanId(v as ShopPackageType)}
                    >
                      <SelectTrigger
                        data-testid="open-shop-plan-select"
                        className="h-10 w-full gap-2 rounded-lg border-gold/50 bg-background px-3 text-sm font-semibold focus:border-gold focus:ring-gold/40 [&>span]:flex [&>span]:w-full [&>span]:min-w-0 [&>span]:items-center [&>span]:pe-1"
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent
                        dir={dir}
                        className="rounded-xl border border-gold/40 bg-background p-1.5 shadow-xl"
                      >
                        {FEATURED_PLANS.map((plan) => {
                          const localized = localizeRentalPlan(plan.id, locale);
                          return (
                            <SelectItem
                              key={plan.id}
                              value={plan.id}
                              className="py-2.5 ps-3 pe-9 text-sm"
                            >
                              <span className="flex w-full min-w-0 items-center justify-between gap-3">
                                <span className="min-w-0 truncate font-semibold">
                                  {localized.name}
                                </span>
                                <span className="inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap text-xs font-extrabold text-ink tabular-nums group-data-[state=checked]:text-gold">
                                  <span dir="ltr">{formatSaasPriceNumber(plan.price)}</span>
                                  <span>{currencyUnit}</span>
                                </span>
                              </span>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label htmlFor="rent-shop-username" className="text-xs font-bold">
                      {t("openShopUsernameLabel")}
                    </Label>
                    <Input
                      id="rent-shop-username"
                      data-testid="open-shop-username-input"
                      dir="ltr"
                      required
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder={t("openShopUsernamePlaceholder")}
                      className="h-10 bg-background text-start"
                    />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <Label htmlFor="rent-shop-password" className="text-xs font-bold">
                      {t("openShopPasswordLabel")}
                    </Label>
                    <div className="relative">
                      <Input
                        id="rent-shop-password"
                        data-testid="open-shop-password-input"
                        dir="ltr"
                        required
                        minLength={8}
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className={cn(
                          "h-10 bg-background text-start",
                          dir === "rtl" ? "pl-10 pr-3" : "pr-10 pl-3",
                        )}
                      />
                      <button
                        type="button"
                        data-testid="open-shop-password-toggle"
                        aria-label={showPassword ? t("hidePasswordAria") : t("showPasswordAria")}
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute inset-y-0 end-0 flex w-10 items-center justify-center rounded-e-md text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-1.5 sm:col-span-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="rent-shop-recovery" className="text-xs font-bold">
                        {t("openShopRecoveryCodeLabel")}
                      </Label>
                      <button
                        type="button"
                        data-testid="open-shop-generate-recovery-btn"
                        onClick={() => {
                          const rand = Math.floor(100000 + Math.random() * 900000).toString();
                          setRecoveryCode(rand);
                        }}
                        className="text-[11px] font-bold text-gold hover:underline focus-visible:outline-none"
                      >
                        {locale === "ar" ? "توليد كود تلقائي" : "Generate code"}
                      </button>
                    </div>
                    <Input
                      id="rent-shop-recovery"
                      data-testid="open-shop-recovery-input"
                      dir="ltr"
                      value={recoveryCode}
                      onChange={(e) => setRecoveryCode(e.target.value)}
                      placeholder={t("openShopRecoveryCodePlaceholder")}
                      className="h-10 bg-background font-mono text-start"
                    />
                    <p className="text-[11px] leading-4 text-muted-foreground">
                      {t("openShopRecoveryCodeHint")}
                    </p>
                  </div>
                </div>

                <p className="mt-2.5 text-[11px] leading-5 text-muted-foreground">
                  {t("openShopPasswordHint")}
                </p>

                <label className="mt-4 flex cursor-pointer items-start gap-2.5 rounded-xl border border-[#C8A24A]/35 bg-white px-3 py-2.5 text-xs leading-5 text-[#0B132B]">
                  <input
                    type="checkbox"
                    checked={acceptedLegal}
                    onChange={(e) => setAcceptedLegal(e.target.checked)}
                    data-testid="open-shop-legal-checkbox"
                    className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#0B132B]"
                    required
                  />
                  <span>
                    قرأت وأوافق على{" "}
                    <a
                      href="/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#8C6D1F] underline underline-offset-2 hover:text-[#0B132B]"
                    >
                      شروط الاستخدام
                    </a>{" "}
                    و{" "}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#8C6D1F] underline underline-offset-2 hover:text-[#0B132B]"
                    >
                      سياسة الخصوصية
                    </a>
                  </span>
                </label>

                {error && (
                  <p
                    role="alert"
                    className="mt-3.5 whitespace-normal break-words rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-semibold text-destructive"
                  >
                    {error}
                  </p>
                )}

                <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting || !acceptedLegal}
                    data-testid="open-shop-whatsapp-btn"
                    className="inline-flex min-h-12 h-auto w-full flex-1 items-center justify-center gap-2 rounded-full border border-gold/60 bg-ink px-4 py-2.5 text-center text-sm font-extrabold leading-snug whitespace-normal break-words text-champagne shadow-lg shadow-black/15 transition hover:bg-ink/90 active:scale-[0.99]"
                  >
                    {submitting ? (
                      <>
                        <LoaderCircle className="size-5 shrink-0 animate-spin" />
                        <span className="whitespace-normal break-words text-center">
                          {t("openShopSubmittingLabel")}
                        </span>
                      </>
                    ) : (
                      <>
                        <Send className="size-4 shrink-0 text-gold" />
                        <span className="whitespace-normal break-words text-center">
                          {t("openShopSubmitBtn")}
                        </span>
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="min-h-12 h-auto rounded-full border-gold/45 px-6 py-2.5 font-bold whitespace-normal break-words"
                    onClick={() => onOpenChange(false)}
                  >
                    {t("cancel")}
                  </Button>
                </div>
                <p
                  dir="ltr"
                  className="mt-2.5 text-center text-[11px] font-medium text-muted-foreground"
                >
                  WhatsApp Admin: {ADMIN_WHATSAPP_DISPLAY}
                </p>
              </form>
            </div>

            {/* Sticky Bottom Footer inside Modal */}
            <div className="absolute inset-x-0 bottom-0 z-10 border-t border-[#D4AF37]/30 bg-[#FFFEFA]/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_rgba(11,19,43,0.10)] backdrop-blur-md sm:px-6 sm:py-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                <div className="flex min-w-0 items-center justify-between gap-2 sm:flex-col sm:items-start sm:gap-0">
                  <span className="min-w-0 truncate text-[11px] font-bold text-[#0B132B] sm:text-xs">
                    {localizedSelectedPlan.name}
                  </span>
                  <span className="inline-flex shrink-0 items-baseline gap-0.5 whitespace-nowrap text-xs font-black text-[#B88F28] tabular-nums sm:text-sm">
                    <span dir="ltr">{formatSaasPriceNumber(selectedPlan.price)}</span>
                    <span>{currencyUnit}</span>
                  </span>
                </div>
                <Button
                  type="button"
                  data-testid="sticky-continue-plan-btn"
                  onClick={scrollToForm}
                  className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-[#0B132B] px-5 text-xs font-extrabold text-[#F5D77F] shadow-md transition hover:bg-[#14224A] active:scale-[0.99] sm:w-auto sm:min-w-[240px] sm:text-sm"
                >
                  <span className="truncate">
                    {locale === "fr"
                      ? "Choisir cette formule et continuer"
                      : locale === "en"
                        ? "Select this plan & continue"
                        : locale === "tr"
                          ? "Bu paketi seç ve devam et"
                          : locale === "zh"
                            ? "选择此方案并继续"
                            : "اختيار هذه الباقة والمتابعة"}
                  </span>
                  <ArrowDown className="size-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
