import { BadgeCheck, Check, Crown, MessageCircleMore, Sparkles, Store } from "lucide-react";
import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { formatPrice } from "@/lib/catalog";
import {
  getDefaultShopImage,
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

const pavilionOptions = MALL_PAVILIONS.filter(
  (p): p is typeof p & { id: MallPavilionKey } => p.id !== "all",
);

const FEATURED_PLANS = RENTAL_PLANS.filter((p) => p.id === "monthly" || p.id === "lifetime");

export function OpenShopDialog({
  open,
  defaultPavilion = "dz",
  onOpenChange,
  onShopCreated,
}: {
  open: boolean;
  defaultPavilion?: MallPavilionKey;
  onOpenChange: (open: boolean) => void;
  onShopCreated: (shop: MallShop) => void;
}) {
  const { locale, dir, t } = useLanguage();
  const [owner, setOwner] = useState("");
  const [name, setName] = useState("");
  const [pavilion, setPavilion] = useState<MallPavilionKey>(defaultPavilion);
  const [specialty, setSpecialty] = useState("");
  const [phone, setPhone] = useState("");
  const [planId, setPlanId] = useState<"monthly" | "lifetime">("lifetime");
  const [error, setError] = useState("");
  const [createdShop, setCreatedShop] = useState<MallShop | null>(null);

  useEffect(() => {
    if (open) {
      setPavilion(defaultPavilion);
      setError("");
      setCreatedShop(null);
    }
  }, [open, defaultPavilion]);

  const selectedPlan: RentalPlan =
    FEATURED_PLANS.find((plan) => plan.id === planId) ?? FEATURED_PLANS[0]!;
  const localizedSelectedPlan = localizeRentalPlan(selectedPlan.id, locale);
  const pavilionInfo = localizePavilion(pavilion, locale);

  const previewWhatsAppUrl = useMemo(
    () =>
      getRentShopWhatsAppUrl(
        {
          owner: owner.trim() || "تاجر جديد",
          name: name.trim() || "محل جديد",
          pavilion,
          city: pavilionInfo.country,
          specialty: specialty.trim() || "عام",
          phone: phone.trim() || "غير محدد",
        },
        selectedPlan,
      ),
    [owner, name, pavilion, pavilionInfo.country, specialty, phone, selectedPlan],
  );

  const validateAndBuildShop = (): MallShop | null => {
    const trimmedOwner = owner.trim();
    const trimmedName = name.trim();
    const trimmedSpecialty = specialty.trim();
    const trimmedPhone = phone.trim();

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
    if (!/^\+?[0-9\s-]{8,18}$/.test(trimmedPhone)) {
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

    const isLifetime = planId === "lifetime";
    return {
      id: `shop-${Date.now()}`,
      name: trimmedName,
      owner: trimmedOwner,
      phone: trimmedPhone,
      pavilion,
      city: pavilionInfo.country,
      category: "clothing",
      specialty: trimmedSpecialty,
      description:
        locale === "fr"
          ? `Boutique inscrite dans ${pavilionInfo.label} (${localizedSelectedPlan.name}).`
          : locale === "en"
            ? `Registered shop in ${pavilionInfo.label} (${localizedSelectedPlan.name}).`
            : locale === "tr"
              ? `${pavilionInfo.label} içinde kayıtlı mağaza (${localizedSelectedPlan.name}).`
              : locale === "zh"
                ? `已注册于 ${pavilionInfo.label} 的店铺（${localizedSelectedPlan.name}）。`
                : `محل جديد مسجل في ${pavilionInfo.label} ضمن ${localizedSelectedPlan.name}.`,
      image: getDefaultShopImage("clothing"),
      productCodes: [],
      planId,
      rentedAt: new Date().toISOString().slice(0, 10),
      isUserCreated: true,
      isVip: isLifetime,
      isVerified: isLifetime,
      isLifetimeLicense: isLifetime,
    };
  };

  const handleWhatsAppClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setError("");
    const newShop = validateAndBuildShop();
    if (!newShop) {
      event.preventDefault();
      return;
    }
    onShopCreated(newShop);
    setCreatedShop(newShop);
  };

  const createdPavilion = createdShop ? localizePavilion(createdShop.pavilion, locale) : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-h-[92svh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-3xl border border-gold/45 bg-background p-5 shadow-2xl sm:p-7"
        dir={dir}
      >
        {createdShop && createdPavilion ? (
          <div className="py-5 text-center">
            <span className="mx-auto grid size-16 place-items-center rounded-full border-2 border-emerald-500/40 bg-emerald-500/15 text-emerald-600">
              <Check className="size-8" />
            </span>
            <DialogHeader className="mt-4 text-center">
              <DialogTitle className="text-xl font-extrabold text-ink">
                {t("openShopSuccessTitle")}
              </DialogTitle>
              <DialogDescription className="mt-2 flex flex-wrap items-center justify-center gap-2 text-sm leading-7">
                <strong className="text-foreground">{createdShop.name}</strong>
                {createdShop.isVerified && <VerifiedMerchantBadge compact />}
                <span>
                  — {createdPavilion.flag} {createdPavilion.label}
                </span>
              </DialogDescription>
            </DialogHeader>
            <div className="mx-auto mt-5 max-w-md space-y-1.5 rounded-2xl border border-gold/35 bg-champagne/20 p-4 text-start text-sm leading-7">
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
                <span className="font-extrabold text-ink tabular-nums">
                  {formatPrice(selectedPlan.price)}
                </span>{" "}
                ({localizedSelectedPlan.period})
              </p>
            </div>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="h-12 flex-1 rounded-full bg-emerald-600 px-6 text-sm font-extrabold text-white shadow-md hover:bg-emerald-700 sm:max-w-xs"
              >
                <a
                  href={getRentShopWhatsAppUrl(createdShop, selectedPlan)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircleMore className="size-4" />
                  <span>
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
                className="h-12 rounded-full border-gold/50 px-6 font-bold"
                onClick={() => onOpenChange(false)}
              >
                {t("viewShopInMall")}
              </Button>
            </div>
          </div>
        ) : (
          <>
            <DialogHeader className="border-b border-gold/25 pb-4 text-start">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-bold text-gold">
                <Store className="size-3.5" />
                <span>{t("merchantRentalSystemLabel")}</span>
              </div>
              <DialogTitle className="mt-2.5 text-xl font-extrabold text-ink sm:text-2xl">
                {t("openShopModalTitle")}
              </DialogTitle>
              <DialogDescription className="text-xs leading-6 text-muted-foreground sm:text-sm">
                {locale === "fr"
                  ? "Comparez nos deux formules ci-dessous puis complétez vos informations pour envoyer votre demande directement sur WhatsApp."
                  : locale === "en"
                    ? "Compare the two plans below and fill out the registration form to send your details directly to admin WhatsApp."
                    : locale === "tr"
                      ? "Aşağıdaki iki paketi karşılaştırın ve bilgilerinizi doğrudan yönetici WhatsApp'ına göndermek için kayıt formunu doldurun."
                      : locale === "zh"
                        ? "在下方对比两种入驻方案，并填写注册信息，一键发送至管理员 WhatsApp。"
                        : "قارن بين الباقتين بوضوح، ثم أكمل نموذج التسجيل بالأسفل لإرسال بياناتك المنسقة مباشرة إلى واتساب الإدارة."}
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

              <div className="grid gap-3.5 sm:grid-cols-2">
                {FEATURED_PLANS.map((plan) => {
                  const isLifetime = plan.id === "lifetime";
                  const active = planId === plan.id;
                  const localizedPlan = localizeRentalPlan(plan.id, locale);
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      data-testid={`plan-card-${plan.id}`}
                      aria-pressed={active}
                      onClick={() => setPlanId(plan.id as "monthly" | "lifetime")}
                      className={cn(
                        "relative flex flex-col overflow-hidden rounded-2xl border-2 p-4 text-start transition-all duration-200 sm:p-5",
                        isLifetime
                          ? active
                            ? "border-gold bg-ink text-champagne shadow-xl ring-2 ring-gold/45"
                            : "border-gold/55 bg-ink/95 text-champagne/95 hover:border-gold"
                          : active
                            ? "border-gold bg-champagne/30 text-ink shadow-md ring-2 ring-gold/30"
                            : "border-border bg-card text-foreground hover:border-gold/60",
                      )}
                    >
                      {isLifetime && (
                        <span className="absolute end-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-0.5 text-[10px] font-extrabold text-ink shadow-sm">
                          <Crown className="size-3" />
                          <span>
                            {locale === "fr"
                              ? "Offre limitée"
                              : locale === "en"
                                ? "Limited Offer"
                                : locale === "tr"
                                  ? "Sınırlı Teklif"
                                  : locale === "zh"
                                    ? "限时优惠"
                                    : "عرض محدود"}
                          </span>
                        </span>
                      )}

                      <div className="flex items-start justify-between gap-2 pe-16">
                        <p
                          className={cn(
                            "text-sm font-extrabold leading-snug sm:text-base",
                            isLifetime ? "text-gold" : "text-ink",
                          )}
                        >
                          {localizedPlan.name}
                        </p>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-baseline gap-2">
                        <span
                          className={cn(
                            "text-2xl font-extrabold tabular-nums",
                            isLifetime ? "text-champagne" : "text-ink",
                          )}
                        >
                          {formatPrice(plan.price)}
                        </span>
                        <span
                          className={cn(
                            "text-xs font-semibold",
                            isLifetime ? "text-champagne/75" : "text-muted-foreground",
                          )}
                        >
                          {localizedPlan.period}
                        </span>
                      </div>

                      <ul className="mt-3.5 space-y-2 text-xs leading-5">
                        {localizedPlan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span
                              className={cn(
                                "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
                                isLifetime ? "bg-gold/25 text-gold" : "bg-gold/20 text-ink",
                              )}
                            >
                              <Check className="size-2.5" strokeWidth={3} />
                            </span>
                            <span
                              className={cn(
                                "font-semibold",
                                isLifetime ? "text-champagne/95" : "text-foreground",
                              )}
                            >
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {isLifetime && (
                        <div className="mt-3 flex items-center gap-1.5 rounded-xl border border-gold/35 bg-white/5 px-3 py-1.5 text-[11px] font-bold text-gold">
                          <BadgeCheck className="size-4 shrink-0" />
                          <span>
                            {locale === "fr"
                              ? "Badge marchand vérifié inclus gratuitement"
                              : locale === "en"
                                ? "Free verified merchant badge included"
                                : locale === "tr"
                                  ? "Ücretsiz onaylı satıcı rozeti dahil"
                                  : locale === "zh"
                                    ? "免费赠送认证商家徽章"
                                    : "يشمل شارة تاجر موثق ✓ مجاناً"}
                          </span>
                        </div>
                      )}

                      <div
                        className={cn(
                          "mt-4 flex h-8 items-center justify-center rounded-full text-xs font-extrabold transition",
                          active
                            ? "bg-gold text-ink"
                            : isLifetime
                              ? "border border-gold/50 bg-transparent text-gold"
                              : "border border-border bg-muted/60 text-foreground",
                        )}
                      >
                        {active
                          ? locale === "fr"
                            ? "✓ Formule sélectionnée"
                            : locale === "en"
                              ? "✓ Selected Plan"
                              : locale === "tr"
                                ? "✓ Seçilen Paket"
                                : locale === "zh"
                                  ? "✓ 已选方案"
                                  : "✓ الباقة المختارة"
                          : locale === "fr"
                            ? "Sélectionner cette formule"
                            : locale === "en"
                              ? "Select this plan"
                              : locale === "tr"
                                ? "Bu paketi seç"
                                : locale === "zh"
                                  ? "选择此方案"
                                  : "اختيار هذه الباقة"}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Merchant Registration Form */}
            <div className="mt-6 rounded-2xl border border-gold/35 bg-muted/25 p-4 sm:p-5">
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

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div className="space-y-1.5">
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

                <div className="space-y-1.5">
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

                <div className="space-y-1.5">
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
                  <Select value={pavilion} onValueChange={(v) => setPavilion(v as MallPavilionKey)}>
                    <SelectTrigger className="h-10 w-full bg-background">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {pavilionOptions.map((item) => {
                        const localized = localizePavilion(item.id, locale, item.flag);
                        return (
                          <SelectItem key={item.id} value={item.id}>
                            {localized.flag} {localized.label}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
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

                <div className="space-y-1.5">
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

                <div className="space-y-1.5">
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
                    value={planId}
                    onValueChange={(v) => setPlanId(v as "monthly" | "lifetime")}
                  >
                    <SelectTrigger className="h-10 w-full border-gold/55 bg-background font-bold">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {FEATURED_PLANS.map((plan) => {
                        const localized = localizeRentalPlan(plan.id, locale);
                        return (
                          <SelectItem key={plan.id} value={plan.id}>
                            {localized.name} — {formatPrice(plan.price)}
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-3.5 rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-semibold text-destructive"
                >
                  {error}
                </p>
              )}

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={previewWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="open-shop-whatsapp-btn"
                  onClick={handleWhatsAppClick}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 text-sm font-extrabold text-white shadow-lg shadow-emerald-600/25 transition hover:bg-emerald-700 active:scale-[0.99]"
                >
                  <MessageCircleMore className="size-5 shrink-0" />
                  <span>
                    {locale === "fr"
                      ? "Envoyer ma demande sur WhatsApp"
                      : locale === "en"
                        ? "Send Registration via WhatsApp"
                        : locale === "tr"
                          ? "Kaydı WhatsApp ile Gönder"
                          : locale === "zh"
                            ? "通过 WhatsApp 发送入驻申请"
                            : "إرسال بيانات التسجيل مباشرة عبر واتساب الإدارة"}
                  </span>
                </a>
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  className="h-12 rounded-full border-gold/45 px-6 font-bold"
                  onClick={() => onOpenChange(false)}
                >
                  {t("cancel")}
                </Button>
              </div>
              <p
                dir="ltr"
                className="mt-2.5 text-center text-[11px] font-medium text-muted-foreground"
              >
                WhatsApp Admin: +213 656 95 05 35
              </p>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
