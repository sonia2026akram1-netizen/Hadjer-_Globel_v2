import { useServerFn } from "@tanstack/react-start";
import {
  Check,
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
import { useEffect, useState, type FormEvent } from "react";
import { formatPrice } from "@/lib/catalog";
import { registerPendingShop } from "@/lib/commerce.functions";
import { ADMIN_WHATSAPP_DISPLAY, type ShopPackageType } from "@/lib/commerce-shared";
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
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdShop, setCreatedShop] = useState<SubmittedShopSummary | null>(null);

  useEffect(() => {
    if (open) {
      setPavilion(defaultPavilion);
      setError("");
      setCreatedShop(null);
      setShowPassword(false);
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
    };
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setError("");
    const payload = validateFields();
    if (!payload) return;
    setSubmitting(true);
    try {
      const res = await registerFn({ data: payload });
      setPassword("");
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
        className="max-h-[92svh] w-[95vw] max-w-md mx-auto sm:max-w-2xl md:max-w-5xl overflow-y-auto overflow-x-hidden rounded-3xl border border-gold/45 bg-background p-4 shadow-2xl sm:p-7"
        dir={dir}
      >
        {createdShop && createdPavilion ? (
          <div className="min-w-0 py-5 text-center" data-testid="open-shop-pending-success">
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
          <>
            <DialogHeader className="min-w-0 border-b border-gold/25 pb-4 pe-10 text-start">
              <div className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-bold text-gold whitespace-normal break-words">
                <Store className="size-3.5 shrink-0" />
                <span>{t("merchantRentalSystemLabel")}</span>
              </div>
              <DialogTitle className="mt-2.5 whitespace-normal break-words text-xl font-extrabold leading-snug text-ink sm:text-2xl">
                {t("openShopModalTitle")}
              </DialogTitle>
              <DialogDescription className="text-xs leading-6 text-muted-foreground sm:text-sm">
                {locale === "fr"
                  ? "Choisissez votre formule puis complétez vos informations pour enregistrer votre demande en toute sécurité."
                  : locale === "en"
                    ? "Choose your plan and complete the form below to securely submit your shop request."
                    : locale === "tr"
                      ? "Paketinizi seçin ve mağaza talebinizi güvenle göndermek için formu doldurun."
                      : locale === "zh"
                        ? "选择您的套餐并填写下方资料，安全提交开店申请。"
                        : "اختر الباقة المناسبة ثم أكمل النموذج لإرسال طلب فتح محلك بأمان."}
              </DialogDescription>
            </DialogHeader>

            {/* Step 1: Side-by-side Plan Comparison */}
            <div className="mt-5" data-testid="subscription-plans-comparison">
              <p className="mb-3 flex items-center gap-1.5 text-xs font-extrabold text-ink sm:text-sm">
                <Sparkles className="size-4 text-gold" />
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

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:items-stretch">
                {FEATURED_PLANS.map((plan) => {
                  const isLifetime = plan.id === "lifetime";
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
                        "pricing-card-enter group flex h-full w-full min-w-0 flex-col justify-between rounded-2xl border text-start transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold p-3 sm:p-3.5",
                        active
                          ? "border-gold bg-gradient-to-b from-champagne/20 via-background to-background ring-2 ring-gold/40 shadow-sm"
                          : "border-border/80 bg-card hover:border-gold/50 shadow-2xs",
                      )}
                    >
                      <div className="w-full min-w-0">
                        {/* Top row: Title + Badge, and Check indicator */}
                        <div className="flex items-center justify-between gap-1.5">
                          <div className="flex min-w-0 items-center gap-1.5 flex-wrap">
                            <span className="text-sm font-extrabold text-ink leading-tight">
                              {localizedPlan.name}
                            </span>
                            {isFreeTrial ? (
                              <span
                                data-testid="free-plan-badge"
                                className="inline-flex items-center rounded-full bg-emerald-600/15 border border-emerald-600/30 px-2 py-0.5 text-[10px] font-bold text-emerald-800 whitespace-nowrap"
                              >
                                {t("freeBadge")}
                              </span>
                            ) : isLifetime ? (
                              <span
                                data-testid="lifetime-limited-badge"
                                className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F0CF6B] via-[#D4AF37] to-[#BA8F29] px-2 py-0.5 text-[10px] font-extrabold text-[#111315] whitespace-nowrap shadow-2xs"
                              >
                                <Crown className="size-2.5 shrink-0" />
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
                            ) : (
                              <span className="inline-flex items-center rounded-full border border-gold/30 bg-champagne/30 px-2 py-0.5 text-[10px] font-semibold text-ink whitespace-nowrap">
                                {locale === "fr"
                                  ? "Flexible"
                                  : locale === "en"
                                    ? "Flexible"
                                    : locale === "tr"
                                      ? "Esnek"
                                      : locale === "zh"
                                        ? "灵活"
                                        : "مرنة"}
                              </span>
                            )}
                          </div>
                          <span
                            aria-hidden="true"
                            className={cn(
                              "grid size-4.5 shrink-0 place-items-center rounded-full border transition-colors",
                              active
                                ? "border-gold bg-ink text-gold"
                                : "border-neutral-300 bg-white text-transparent",
                            )}
                          >
                            <Check className="size-2.5" strokeWidth={3} />
                          </span>
                        </div>

                        {/* Price row */}
                        <div className="mt-1.5 flex flex-wrap items-baseline gap-1 border-b border-gold/15 pb-2">
                          <span className="inline-flex items-baseline gap-0.5 whitespace-nowrap">
                            <span
                              dir="ltr"
                              className="text-xl font-black tracking-tight text-ink tabular-nums"
                            >
                              {formatSaasPriceNumber(plan.price)}
                            </span>
                            <span className="text-[11px] font-bold text-neutral-600">
                              {currencyUnit}
                            </span>
                          </span>
                          <span className="whitespace-nowrap text-[11px] font-medium text-neutral-500">
                            / {localizedPlan.period}
                          </span>
                        </div>

                        {/* Feature bullets */}
                        <ul className="mt-2 space-y-1 text-start">
                          {localizedPlan.features.slice(0, 3).map((feature) => (
                            <li key={feature} className="flex min-w-0 items-center gap-1.5">
                              <Check
                                className="size-3 shrink-0 text-gold"
                                strokeWidth={2.75}
                                aria-hidden="true"
                              />
                              <span className="min-w-0 flex-1 truncate text-xs font-medium leading-snug text-neutral-700">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action status pill */}
                      <div
                        className={cn(
                          "mt-2.5 flex h-7.5 w-full items-center justify-center gap-1 rounded-lg px-2 text-center text-[11px] font-bold whitespace-nowrap transition-colors",
                          active
                            ? "border border-gold/60 bg-ink text-champagne shadow-xs"
                            : "border border-border/70 bg-muted/50 text-neutral-600 group-hover:border-gold/40 group-hover:bg-champagne/15 group-hover:text-ink",
                        )}
                      >
                        {active && (
                          <Check className="size-3 shrink-0 text-gold" strokeWidth={2.75} />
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
                  className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-5 text-muted-foreground"
                >
                  <TooltipProvider delayDuration={150}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          type="button"
                          aria-label={freeTrialNote}
                          className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full text-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          <Info className="size-3.5" aria-hidden="true" />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        dir={dir}
                        className="max-w-xs border border-gold/40 bg-ink px-3 py-2 text-xs leading-5 text-champagne"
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
              onSubmit={handleSubmit}
              className="mt-6 rounded-2xl border border-gold/35 bg-muted/25 p-4 sm:p-5"
            >
              <p className="mb-3.5 text-xs font-extrabold text-ink sm:text-sm">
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
              </div>

              <p className="mt-2.5 text-[11px] leading-5 text-muted-foreground">
                {t("openShopPasswordHint")}
              </p>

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
                  disabled={submitting}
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
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
