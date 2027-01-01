import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowUpCircle,
  CheckCircle2,
  Clock,
  Coins,
  Crown,
  Gift,
  History,
  KeyRound,
  LoaderCircle,
  LogOut,
  Package,
  Percent,
  Phone,
  Plus,
  Power,
  RefreshCw,
  ShieldCheck,
  Store,
  UserCheck,
  Wallet,
  XCircle,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  approvePendingMallShop,
  assignMallShopManager,
  createMallShop,
  extendMallShopTrial,
  getMallOwnerOverview,
  listMallCommissionPayments,
  recordMallCommissionPayment,
  rejectPendingMallShop,
  setMallShopActive,
  setMallShopSubscriptionPaid,
  setMallShopVip,
  updateMallShopCommission,
  upgradeMallShopPackage,
} from "@/lib/commerce.functions";
import {
  DORMANT_SHOP_DAYS,
  FREE_TRIAL_DAYS,
  type CommissionPaymentRecord,
  type CommissionType,
  type MallOwnerOverview,
  type MallOwnerShopSummary,
  type PublicSessionInfo,
  type ShopActivityStatus,
} from "@/lib/commerce-shared";
import { MALL_PAVILIONS, type MallPavilionKey } from "@/lib/mall";
import { localizeCommissionSummary, localizePavilion, type AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { Brand } from "./brand";
import { LanguageMenuButton } from "./language-menu-button";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

function fmtAmount(value: number, currency = "DZD", locale: AppLocale = "ar") {
  const numLocale =
    locale === "ar"
      ? "fr-DZ"
      : locale === "fr"
        ? "fr-FR"
        : locale === "tr"
          ? "tr-TR"
          : locale === "zh"
            ? "zh-CN"
            : "en-US";
  return `${new Intl.NumberFormat(numLocale, { maximumFractionDigits: 2 }).format(value)} ${currency}`;
}

function getActivityLabels(locale: AppLocale) {
  switch (locale) {
    case "fr":
      return {
        all: "Tous",
        active: "Actif",
        dormant: `Inactif (+${DORMANT_SHOP_DAYS}j)`,
        empty: "Vide (0 prod.)",
        products: "Produits",
        lastLogin: "Dernière connexion",
        neverLoggedIn: "Aucune connexion",
        today: "aujourd'hui",
        daysAgo: (d: number) => `il y a ${d} j`,
        noMatching: "Aucune boutique ne correspond à ce filtre.",
      };
    case "en":
      return {
        all: "All",
        active: "Active",
        dormant: `Dormant (${DORMANT_SHOP_DAYS}d+)`,
        empty: "Empty (0 items)",
        products: "Products",
        lastLogin: "Last login",
        neverLoggedIn: "Never logged in",
        today: "today",
        daysAgo: (d: number) => `${d}d ago`,
        noMatching: "No shops match this filter.",
      };
    case "tr":
      return {
        all: "Tümü",
        active: "Aktif",
        dormant: `Pasif (+${DORMANT_SHOP_DAYS}g)`,
        empty: "Boş (0 ürün)",
        products: "Ürün",
        lastLogin: "Son giriş",
        neverLoggedIn: "Henüz giriş yok",
        today: "bugün",
        daysAgo: (d: number) => `${d} gün önce`,
        noMatching: "Bu filtreyle eşleşen mağaza yok.",
      };
    case "zh":
      return {
        all: "全部",
        active: "活跃",
        dormant: `休眠 (${DORMANT_SHOP_DAYS}天+)`,
        empty: "空店 (0商品)",
        products: "商品",
        lastLogin: "上次登录",
        neverLoggedIn: "尚未登录",
        today: "今天",
        daysAgo: (d: number) => `${d}天前`,
        noMatching: "没有符合此筛选条件的店铺。",
      };
    default:
      return {
        all: "الكل",
        active: "نشط",
        dormant: `خامل (+${DORMANT_SHOP_DAYS} يوم)`,
        empty: "فارغ (0 منتج)",
        products: "المنتجات",
        lastLogin: "آخر دخول",
        neverLoggedIn: "لم يسجّل دخولاً بعد",
        today: "اليوم",
        daysAgo: (d: number) => (d === 1 ? "منذ يوم" : d === 2 ? "منذ يومين" : `منذ ${d} يوم`),
        noMatching: "لا توجد محلات مطابقة لهذا الفلتر.",
      };
  }
}

function formatLastLogin(
  lastLoginAt: string | null | undefined,
  labels: ReturnType<typeof getActivityLabels>,
) {
  if (!lastLoginAt) return labels.neverLoggedIn;
  const ms = Date.parse(lastLoginAt);
  if (!Number.isFinite(ms)) return labels.neverLoggedIn;
  const dateStr = lastLoginAt.slice(0, 10);
  const diffDays = Math.max(0, Math.floor((Date.now() - ms) / 86_400_000));
  const relative = diffDays === 0 ? labels.today : labels.daysAgo(diffDays);
  return `${dateStr} (${relative})`;
}

export function MallOwnerDashboard({
  session,
  onLogout,
}: {
  session: PublicSessionInfo;
  onLogout: () => void;
}) {
  const { locale, dir, t } = useLanguage();
  const loadOverviewFn = useServerFn(getMallOwnerOverview);
  const createShopFn = useServerFn(createMallShop);
  const toggleActiveFn = useServerFn(setMallShopActive);
  const approvePendingFn = useServerFn(approvePendingMallShop);
  const rejectPendingFn = useServerFn(rejectPendingMallShop);
  const extendTrialFn = useServerFn(extendMallShopTrial);
  const upgradePackageFn = useServerFn(upgradeMallShopPackage);
  const toggleVipFn = useServerFn(setMallShopVip);
  const togglePaidMonthFn = useServerFn(setMallShopSubscriptionPaid);
  const updateCommissionFn = useServerFn(updateMallShopCommission);
  const assignManagerFn = useServerFn(assignMallShopManager);
  const recordPaymentFn = useServerFn(recordMallCommissionPayment);
  const listPaymentsFn = useServerFn(listMallCommissionPayments);

  const [overview, setOverview] = useState<MallOwnerOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [activityFilter, setActivityFilter] = useState<"all" | ShopActivityStatus>("all");

  const [addOpen, setAddOpen] = useState(false);
  const [commissionShop, setCommissionShop] = useState<MallOwnerShopSummary | null>(null);
  const [managerShop, setManagerShop] = useState<MallOwnerShopSummary | null>(null);
  const [paymentShop, setPaymentShop] = useState<MallOwnerShopSummary | null>(null);
  const [historyShop, setHistoryShop] = useState<MallOwnerShopSummary | null>(null);
  const [paymentHistory, setPaymentHistory] = useState<CommissionPaymentRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);

  const [newName, setNewName] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [newPavilion, setNewPavilion] = useState<MallPavilionKey>("dz");
  const [newCity, setNewCity] = useState("");
  const [newReferredBy, setNewReferredBy] = useState("");
  const [newIsVip, setNewIsVip] = useState(false);
  const [newCommType, setNewCommType] = useState<CommissionType>("percentage");
  const [newCommValue, setNewCommValue] = useState("5");
  const [newMgrName, setNewMgrName] = useState("");
  const [newMgrUser, setNewMgrUser] = useState("");

  const [editCommType, setEditCommType] = useState<CommissionType>("percentage");
  const [editCommValue, setEditCommValue] = useState("5");
  const [editCommCurrency, setEditCommCurrency] = useState<"DZD" | "EUR" | "USD" | "TRY" | "TND">(
    "DZD",
  );

  const [mgrDisplayName, setMgrDisplayName] = useState("");
  const [mgrUsername, setMgrUsername] = useState("");
  const [mgrPassword, setMgrPassword] = useState("");

  const [payAmount, setPayAmount] = useState("");
  const [payNote, setPayNote] = useState("");

  const loadOverview = async () => {
    setLoading(true);
    try {
      const data = await loadOverviewFn({ data: { token: session.token } });
      setOverview(data);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("loadingShops"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadOverview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.token]);

  const createShopMutation = useMutation({
    mutationFn: createShopFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      setAddOpen(false);
      setNewName("");
      setNewPhone("");
      setNewCity("");
      setNewReferredBy("");
      setNewIsVip(false);
      setNewCommValue("5");
      setNewMgrName("");
      setNewMgrUser("");
      toast.success(
        locale === "fr"
          ? `Boutique « ${res.shop.name} » créée avec son compte propriétaire`
          : locale === "en"
            ? `Shop "${res.shop.name}" and its owner account created`
            : locale === "tr"
              ? `"${res.shop.name}" mağazası ve sahip hesabı oluşturuldu`
              : locale === "zh"
                ? `已创建店铺“${res.shop.name}”及其店主账户`
                : `تمت إضافة المحل «${res.shop.name}» وإنشاء حساب صاحبه بنجاح`,
      );
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const toggleMutation = useMutation({
    mutationFn: toggleActiveFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      toast.success(
        res.shop.isActive
          ? `${res.shop.name} — ${t("activeStatus")}`
          : `${res.shop.name} — ${t("suspendedStatus")}`,
      );
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const approveMutation = useMutation({
    mutationFn: approvePendingFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      toast.success(`${res.shop.name} — ${t("activeStatus")}`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const rejectMutation = useMutation({
    mutationFn: rejectPendingFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      toast.success(`${res.shop.name} — ${t("suspendedStatus")}`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const extendTrialMutation = useMutation({
    mutationFn: extendTrialFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      toast.success(`${res.shop.name} — ${t("extendTrialBtn")}`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const upgradePackageMutation = useMutation({
    mutationFn: upgradePackageFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      toast.success(`${res.shop.name} — ${res.shop.planName ?? t("upgradePaidPlanBtn")}`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const vipMutation = useMutation({
    mutationFn: toggleVipFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      toast.success(`${res.shop.name}: ${res.shop.isVip ? t("vipEnabled") : t("vipBadge")}`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const paidMonthMutation = useMutation({
    mutationFn: togglePaidMonthFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      toast.success(
        `${res.shop.name}: ${res.shop.subscriptionPaidMonth ? t("paidThisMonth") : t("unpaidThisMonth")}`,
      );
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const commissionMutation = useMutation({
    mutationFn: updateCommissionFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      setCommissionShop(null);
      toast.success(`${t("commissionBtn")}: ${res.shop.name}`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const managerMutation = useMutation({
    mutationFn: assignManagerFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      setManagerShop(null);
      setMgrPassword("");
      toast.success(`${t("saveManagerBtn")}: ${res.shop.name}`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const paymentMutation = useMutation({
    mutationFn: recordPaymentFn,
    onSuccess: (res) => {
      setOverview(res.overview);
      setPaymentShop(null);
      setPayAmount("");
      setPayNote("");
      toast.success(`${t("recordPaymentBtn")}: ${res.shop.name}`);
    },
    onError: (err) => toast.error(err instanceof Error ? err.message : "Error"),
  });

  const openHistory = async (shop: MallOwnerShopSummary) => {
    setHistoryShop(shop);
    setHistoryLoading(true);
    try {
      const list = await listPaymentsFn({ data: { token: session.token, shopId: shop.id } });
      setPaymentHistory(list);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error");
    } finally {
      setHistoryLoading(false);
    }
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const val = Number(newCommValue);
    if (!Number.isFinite(val) || val < 0) return;
    createShopMutation.mutate({
      data: {
        token: session.token,
        shop: {
          name: newName,
          phone: newPhone,
          pavilion: newPavilion,
          city: newCity,
          ...(newReferredBy.trim() ? { referredByCode: newReferredBy.trim().toUpperCase() } : {}),
          isVip: newIsVip,
          commissionType: newCommType,
          commissionValue: val,
          commissionCurrency: "DZD",
          managerDisplayName: newMgrName,
          managerUsername: newMgrUser,
        },
      },
    });
  };

  const pavilionOptions = MALL_PAVILIONS.filter(
    (p): p is (typeof MALL_PAVILIONS)[number] & { id: MallPavilionKey } => p.id !== "all",
  );

  const pendingShops = overview?.shops.filter((shop) => !shop.isActive) ?? [];
  const activeShops = overview?.shops.filter((shop) => shop.isActive) ?? [];
  const activityLabels = getActivityLabels(locale);
  const activityCounts = {
    all: activeShops.length,
    active: activeShops.filter((s) => s.activityStatus === "active").length,
    dormant: activeShops.filter((s) => s.activityStatus === "dormant").length,
    empty: activeShops.filter((s) => s.activityStatus === "empty").length,
  };
  const filteredActiveShops =
    activityFilter === "all"
      ? activeShops
      : activeShops.filter((shop) => shop.activityStatus === activityFilter);
  const expiredTrialShops = activeShops.filter(
    (shop) => shop.packageType === "free_trial" && shop.isTrialExpired,
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-muted/30" dir={dir}>
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:h-20 sm:px-8">
          <div className="min-w-0 shrink">
            <Brand compact />
          </div>
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <span className="hidden items-center gap-1.5 rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-bold text-champagne sm:inline-flex">
              <ShieldCheck className="size-3.5 text-gold" />
              {t("mallOwnerHeaderBadge")}
            </span>
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="size-9 rounded-full p-0 sm:h-9 sm:w-auto sm:px-3"
            >
              <Link to="/" aria-label={t("mallStorefrontLink")} title={t("mallStorefrontLink")}>
                <Store className="size-4" />
                <span className="hidden sm:inline">{t("mallStorefrontLink")}</span>
              </Link>
            </Button>
            <LanguageMenuButton />
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("logout")}
              title={t("logout")}
              onClick={onLogout}
              className="size-9 shrink-0 rounded-full"
            >
              <LogOut className="size-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 pb-8 sm:px-8 sm:py-8 sm:pb-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-wider text-gold">{t("ownerEyebrow")}</p>
            <h1 className="mt-1 text-2xl font-extrabold">{t("ownerTitle")}</h1>
            <p className="mt-1 text-xs leading-6 text-muted-foreground">{t("ownerSubtitle")}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="h-10 rounded-full px-4"
              onClick={() => void loadOverview()}
              disabled={loading}
            >
              <RefreshCw className={cn("size-4", loading && "animate-spin")} /> {t("refresh")}
            </Button>
            <Button
              size="lg"
              className="h-10 rounded-full border border-gold/55 bg-ink px-5 text-xs font-bold text-champagne hover:bg-ink/90"
              onClick={() => setAddOpen(true)}
            >
              <Plus className="size-4 text-gold" /> {t("addNewShop")}
            </Button>
          </div>
        </div>

        {overview?.supabaseConfigured === false && (
          <div
            role="alert"
            data-testid="supabase-demo-warning"
            className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/70 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-950"
          >
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber-600" />
            <p>
              <strong>وضع تجريبي مؤقت:</strong> مفاتيح Supabase غير محمّلة في هذه البيئة (
              <span dir="ltr" className="font-mono">
                SUPABASE_URL
              </span>{" "}
              /{" "}
              <span dir="ltr" className="font-mono">
                SUPABASE_SERVICE_ROLE_KEY
              </span>
              ). الأرقام والتعديلات الظاهرة مؤقتة في الذاكرة ولن تُحفظ بعد إعادة التشغيل أو النشر حتى
              تُفعّل المفاتيح.
            </p>
          </div>
        )}

        <section
          aria-label={t("totalDueCommissions")}
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-gold/40 bg-card p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t("totalDueCommissions")}</span>
              <Coins className="size-4 text-gold" />
            </div>
            <p dir="ltr" className="mt-2.5 text-start text-2xl font-extrabold tabular-nums">
              {fmtAmount(
                overview?.totals.totalDue ?? 0,
                overview?.totals.currency ?? "DZD",
                locale,
              )}
            </p>
            <p className="mt-1 text-[10px] text-muted-foreground">{t("totalDueCommissionsNote")}</p>
          </div>

          <div className="rounded-2xl border border-success/35 bg-card p-5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>{t("totalPaidCommissions")}</span>
              <CheckCircle2 className="size-4 text-success" />
            </div>
            <p
              dir="ltr"
              className="mt-2.5 text-start text-2xl font-extrabold text-success tabular-nums"
            >
              {fmtAmount(
                overview?.totals.totalPaid ?? 0,
                overview?.totals.currency ?? "DZD",
                locale,
              )}
            </p>
            <p className="mt-1 text-[10px] text-muted-foreground">
              {t("totalPaidCommissionsNote")}
            </p>
          </div>

          <div className="rounded-2xl border border-gold/55 bg-ink p-5 text-champagne">
            <div className="flex items-center justify-between text-xs text-champagne/80">
              <span>{t("totalRemainingCommissions")}</span>
              <Wallet className="size-4 text-gold" />
            </div>
            <p
              dir="ltr"
              className="mt-2.5 text-start text-2xl font-extrabold text-gold tabular-nums"
            >
              {fmtAmount(
                overview?.totals.totalRemaining ?? 0,
                overview?.totals.currency ?? "DZD",
                locale,
              )}
            </p>
            <p className="mt-1 text-[10px] text-champagne/70">
              {t("totalRemainingCommissionsNote")}
            </p>
          </div>
        </section>

        <section
          className="mt-7 space-y-3"
          data-testid="pending-shop-requests-section"
          aria-label={t("pendingRequestsTitle")}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Clock className="size-4 text-amber-600" />
              <span>{t("pendingRequestsTitle")}</span>
              {pendingShops.length > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-amber-500/20 px-1.5 text-[11px] font-extrabold text-amber-800 tabular-nums">
                  {pendingShops.length}
                </span>
              )}
            </h2>
          </div>

          {!loading && pendingShops.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gold/35 bg-card/70 px-5 py-4 text-xs text-muted-foreground">
              {t("pendingRequestsEmpty")}
            </div>
          ) : loading ? null : (
            <div className="grid gap-3 md:grid-cols-2">
              {pendingShops.map((shop) => {
                const pav = localizePavilion(shop.pavilion, locale);
                return (
                  <article
                    key={shop.id}
                    data-testid={`pending-shop-card-${shop.id}`}
                    className="flex flex-col justify-between rounded-2xl border-2 border-amber-400/50 bg-card p-5 shadow-xs"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-base font-extrabold text-ink">
                            {shop.name}
                          </h3>
                          <p className="mt-1 text-xs font-semibold text-muted-foreground">
                            {pav.flag} {pav.label}
                            {shop.city ? ` — ${shop.city}` : ""}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-extrabold text-amber-800">
                          {t("pendingBadge")}
                        </span>
                      </div>

                      <div className="mt-3 space-y-1.5 rounded-xl bg-muted/45 px-3 py-2.5 text-xs">
                        <p>
                          <span className="text-muted-foreground">{t("managerLabel")}</span>{" "}
                          <strong className="text-foreground">
                            {shop.managerDisplayName || t("noManagerYet")}
                          </strong>
                          {shop.managerUsername ? (
                            <span dir="ltr" className="ms-1.5 font-mono text-[11px] text-gold">
                              @{shop.managerUsername}
                            </span>
                          ) : null}
                        </p>
                        <p className="flex items-center gap-1.5">
                          <Phone className="size-3.5 text-gold" />
                          <span dir="ltr" className="tabular-nums">
                            {shop.phone}
                          </span>
                        </p>
                        <p className="text-[11px] text-muted-foreground">
                          {t("registeredAtLabel")}{" "}
                          <span dir="ltr" className="font-mono">
                            {shop.createdAt.slice(0, 10)}
                          </span>
                        </p>
                        {(shop.planName || shop.packageType) && (
                          <p className="flex flex-wrap items-center gap-1.5 text-[11px]">
                            <span className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-background px-2.5 py-0.5 font-bold text-ink">
                              {shop.packageType === "free_trial" && (
                                <Gift className="size-3 text-emerald-600" />
                              )}
                              <span>{shop.planName || shop.packageType}</span>
                            </span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 border-t pt-3.5">
                      <Button
                        type="button"
                        size="sm"
                        data-testid={`approve-pending-shop-${shop.id}`}
                        disabled={approveMutation.isPending || rejectMutation.isPending}
                        onClick={() =>
                          approveMutation.mutate({
                            data: { token: session.token, shopId: shop.id },
                          })
                        }
                        className="h-9 flex-1 rounded-full bg-emerald-600 px-4 text-xs font-extrabold text-white hover:bg-emerald-700"
                      >
                        <UserCheck className="size-3.5" />
                        {t("approveShopBtn")}
                      </Button>

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        data-testid={`reject-pending-shop-${shop.id}`}
                        disabled={approveMutation.isPending || rejectMutation.isPending}
                        onClick={() =>
                          rejectMutation.mutate({
                            data: { token: session.token, shopId: shop.id },
                          })
                        }
                        className="h-9 rounded-full border-destructive/40 px-4 text-xs font-bold text-destructive hover:bg-destructive/5"
                      >
                        <XCircle className="size-3.5" />
                        {t("rejectShopBtn")}
                      </Button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {expiredTrialShops.length > 0 && (
          <section
            className="mt-7 space-y-3"
            data-testid="expired-trial-shops-section"
            aria-label={t("expiredTrialsTitle")}
          >
            <h2 className="flex items-center gap-2 text-base font-bold text-destructive">
              <AlertTriangle className="size-4" />
              <span>{t("expiredTrialsTitle")}</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-destructive/15 px-1.5 text-[11px] font-extrabold text-destructive tabular-nums">
                {expiredTrialShops.length}
              </span>
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {expiredTrialShops.map((shop) => (
                <article
                  key={`expired-${shop.id}`}
                  data-testid={`expired-trial-card-${shop.id}`}
                  className="flex flex-col justify-between rounded-2xl border-2 border-destructive/40 bg-card p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-extrabold text-ink">{shop.name}</h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {shop.planName || shop.packageType}
                        {shop.trialEndsAt ? ` · ${shop.trialEndsAt.slice(0, 10)}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-destructive/15 px-2.5 py-0.5 text-[11px] font-extrabold text-destructive">
                      {t("trialExpiredBadge")}
                    </span>
                  </div>
                  <div className="mt-3.5 flex flex-wrap gap-2 border-t pt-3">
                    <Button
                      type="button"
                      size="sm"
                      data-testid={`extend-trial-${shop.id}`}
                      disabled={extendTrialMutation.isPending || upgradePackageMutation.isPending}
                      onClick={() =>
                        extendTrialMutation.mutate({
                          data: {
                            token: session.token,
                            shopId: shop.id,
                            extraDays: FREE_TRIAL_DAYS,
                          },
                        })
                      }
                      variant="outline"
                      className="h-8 rounded-full border-emerald-600/50 px-3 text-[11px] font-bold text-emerald-700 hover:bg-emerald-50"
                    >
                      <Clock className="size-3.5" />
                      {t("extendTrialBtn")}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      data-testid={`upgrade-monthly-${shop.id}`}
                      disabled={extendTrialMutation.isPending || upgradePackageMutation.isPending}
                      onClick={() =>
                        upgradePackageMutation.mutate({
                          data: { token: session.token, shopId: shop.id, packageType: "monthly" },
                        })
                      }
                      className="h-8 rounded-full bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90"
                    >
                      <ArrowUpCircle className="size-3.5 text-gold" />
                      {t("upgradePaidPlanBtn")}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="mt-7 space-y-3" aria-label={t("shopsListTitle")}>
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <h2 className="text-base font-bold">{t("shopsListTitle")}</h2>
            {!loading && activeShops.length > 0 && (
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label={t("shopsListTitle")}
              >
                {(
                  [
                    { key: "all", label: activityLabels.all, count: activityCounts.all },
                    { key: "active", label: activityLabels.active, count: activityCounts.active },
                    {
                      key: "dormant",
                      label: activityLabels.dormant,
                      count: activityCounts.dormant,
                    },
                    { key: "empty", label: activityLabels.empty, count: activityCounts.empty },
                  ] as const
                ).map((item) => {
                  const selected = activityFilter === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      data-testid={`shop-activity-filter-${item.key}`}
                      onClick={() => setActivityFilter(item.key)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition-colors",
                        selected
                          ? item.key === "dormant"
                            ? "border-destructive bg-destructive text-destructive-foreground"
                            : item.key === "empty"
                              ? "border-amber-600 bg-amber-600 text-white"
                              : item.key === "active"
                                ? "border-emerald-600 bg-emerald-600 text-white"
                                : "border-ink bg-ink text-champagne"
                          : "border-border bg-card text-muted-foreground hover:border-gold/50 hover:text-foreground",
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        className={cn(
                          "rounded-full px-1.5 py-0.2 text-[10px] tabular-nums",
                          selected ? "bg-white/20" : "bg-muted text-foreground",
                        )}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {loading ? (
            <div className="rounded-2xl border bg-card p-10 text-center text-xs text-muted-foreground">
              <LoaderCircle className="mx-auto mb-2 size-5 animate-spin text-gold" />
              {t("loadingShops")}
            </div>
          ) : !overview || activeShops.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center text-xs text-muted-foreground">
              {t("noShopsYet")}
            </div>
          ) : filteredActiveShops.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-gold/45 bg-card p-8 text-center text-xs text-muted-foreground">
              {activityLabels.noMatching}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {filteredActiveShops.map((shop) => (
                <article
                  key={shop.id}
                  data-testid={`active-shop-card-${shop.id}`}
                  className={cn(
                    "flex flex-col justify-between rounded-2xl border bg-card p-5 transition-colors",
                    shop.isActive ? "border-border" : "border-destructive/30 opacity-75",
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-base font-extrabold">{shop.name}</h3>
                          {shop.isVip && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold text-ink">
                              <Crown className="size-3" /> {t("vipBadge")}
                            </span>
                          )}
                          {shop.packageType === "free_trial" && (
                            <span
                              data-testid={`shop-trial-badge-${shop.id}`}
                              className={cn(
                                "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold",
                                shop.isTrialExpired
                                  ? "bg-destructive/15 text-destructive"
                                  : "bg-emerald-500/15 text-emerald-800",
                              )}
                            >
                              <Gift className="size-3" />
                              {shop.isTrialExpired
                                ? t("trialExpiredBadge")
                                : `${t("trialEndsPrefix")} ${shop.trialEndsAt ? shop.trialEndsAt.slice(0, 10) : `${shop.trialDays ?? FREE_TRIAL_DAYS}d`}`}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Phone className="size-3.5 text-gold" />
                          <span dir="ltr" className="tabular-nums">
                            {shop.phone}
                          </span>
                        </p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-3 py-1 text-[11px] font-bold",
                          shop.isActive
                            ? "bg-success/10 text-success"
                            : "bg-destructive/10 text-destructive",
                        )}
                      >
                        {shop.isActive ? t("activeStatus") : t("suspendedStatus")}
                      </span>
                    </div>

                    <div
                      data-testid={`shop-activity-bar-${shop.id}`}
                      className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/70 bg-background px-3 py-2 text-[11px]"
                    >
                      <span
                        data-testid={`shop-activity-badge-${shop.id}`}
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold",
                          shop.activityStatus === "active"
                            ? "bg-emerald-500/15 text-emerald-700"
                            : shop.activityStatus === "empty"
                              ? "bg-amber-500/15 text-amber-800"
                              : "bg-destructive/15 text-destructive",
                        )}
                      >
                        {shop.activityStatus === "active" ? (
                          <CheckCircle2 className="size-3" />
                        ) : shop.activityStatus === "empty" ? (
                          <AlertTriangle className="size-3" />
                        ) : (
                          <Clock className="size-3" />
                        )}
                        {shop.activityStatus === "active"
                          ? activityLabels.active
                          : shop.activityStatus === "empty"
                            ? activityLabels.empty
                            : activityLabels.dormant}
                      </span>

                      <div className="flex flex-wrap items-center gap-3 text-muted-foreground">
                        <span
                          data-testid={`shop-product-count-${shop.id}`}
                          className="inline-flex items-center gap-1 font-semibold text-foreground"
                        >
                          <Package className="size-3.5 text-gold" />
                          <span>{activityLabels.products}:</span>
                          <span className="tabular-nums">{shop.productCount}</span>
                        </span>
                        <span
                          data-testid={`shop-last-login-${shop.id}`}
                          className="inline-flex items-center gap-1"
                        >
                          <Clock className="size-3 text-gold" />
                          <span>{activityLabels.lastLogin}:</span>
                          <span className="font-medium text-foreground tabular-nums">
                            {formatLastLogin(shop.lastLoginAt, activityLabels)}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/45 px-3 py-2 text-xs">
                      <span className="flex items-center gap-1.5 font-semibold text-foreground">
                        <Percent className="size-3.5 text-gold" />
                        {t("commissionLabel")}{" "}
                        {localizeCommissionSummary(
                          shop.commissionType,
                          shop.commissionValue,
                          shop.commissionCurrency,
                          locale,
                        )}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {shop.managerUsername ? (
                          <>
                            {t("managerLabel")}{" "}
                            <span dir="ltr" className="font-semibold text-foreground">
                              @{shop.managerUsername}
                            </span>
                          </>
                        ) : (
                          t("noManagerYet")
                        )}
                      </span>
                    </div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold/25 bg-background px-3 py-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Gift className="size-3.5 text-gold" />
                        {t("referralCodeLabel")}{" "}
                        <span dir="ltr" className="font-extrabold text-ink">
                          {shop.referralCode}
                        </span>
                        <span className="text-muted-foreground">
                          ({shop.activeReferredCount}/3 {t("activeShortLabel")})
                        </span>
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                          shop.hasReferralDiscount30
                            ? "bg-success/15 text-success"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {shop.hasReferralDiscount30
                          ? `${t("discount30ActiveLabel")} (${fmtAmount(shop.discountedMonthlyFeeDzd, "DZD", locale)})`
                          : `${t("fullSubscriptionLabel")} (${fmtAmount(shop.monthlyPlanPriceDzd, "DZD", locale)})`}
                      </span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-center sm:grid-cols-4">
                      <div className="rounded-xl border border-gold/25 bg-champagne/15 p-2.5">
                        <p className="text-[10px] text-muted-foreground">
                          {t("deliveredSalesLabel")}
                        </p>
                        <p
                          dir="ltr"
                          data-testid={`shop-delivered-sales-${shop.id}`}
                          className="mt-1 text-xs font-extrabold text-ink tabular-nums"
                        >
                          {fmtAmount(
                            shop.deliveredSalesTotal ?? 0,
                            shop.commissionCurrency,
                            locale,
                          )}
                        </p>
                      </div>
                      <div className="rounded-xl border bg-background p-2.5">
                        <p className="text-[10px] text-muted-foreground">{t("dueLabel")}</p>
                        <p
                          dir="ltr"
                          data-testid={`shop-due-commission-${shop.id}`}
                          className="mt-1 text-xs font-extrabold tabular-nums"
                        >
                          {fmtAmount(shop.dueCommission, shop.commissionCurrency, locale)}
                        </p>
                      </div>
                      <div className="rounded-xl border border-success/25 bg-background p-2.5">
                        <p className="text-[10px] text-muted-foreground">{t("paidLabel")}</p>
                        <p
                          dir="ltr"
                          className="mt-1 text-xs font-extrabold text-success tabular-nums"
                        >
                          {fmtAmount(shop.paidCommission, shop.commissionCurrency, locale)}
                        </p>
                      </div>
                      <div className="rounded-xl border border-gold/40 bg-ink p-2.5 text-champagne">
                        <p className="text-[10px] text-champagne/75">{t("remainingLabel")}</p>
                        <p dir="ltr" className="mt-1 text-xs font-extrabold text-gold tabular-nums">
                          {fmtAmount(shop.remainingCommission, shop.commissionCurrency, locale)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t pt-3.5">
                    {shop.packageType === "free_trial" && (
                      <>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          data-testid={`active-extend-trial-${shop.id}`}
                          disabled={
                            extendTrialMutation.isPending || upgradePackageMutation.isPending
                          }
                          onClick={() =>
                            extendTrialMutation.mutate({
                              data: {
                                token: session.token,
                                shopId: shop.id,
                                extraDays: FREE_TRIAL_DAYS,
                              },
                            })
                          }
                          className="h-8 rounded-full border-emerald-600/45 text-[11px] font-bold text-emerald-700 hover:bg-emerald-50"
                        >
                          <Clock className="size-3.5" />
                          {t("extendTrialBtn")}
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          data-testid={`active-upgrade-paid-${shop.id}`}
                          disabled={
                            extendTrialMutation.isPending || upgradePackageMutation.isPending
                          }
                          onClick={() =>
                            upgradePackageMutation.mutate({
                              data: {
                                token: session.token,
                                shopId: shop.id,
                                packageType: "monthly",
                              },
                            })
                          }
                          className="h-8 rounded-full border-gold bg-gold/15 text-[11px] font-extrabold text-ink hover:bg-gold/25"
                        >
                          <ArrowUpCircle className="size-3.5 text-gold" />
                          {t("upgradePaidPlanBtn")}
                        </Button>
                      </>
                    )}
                    <Button
                      type="button"
                      size="sm"
                      disabled={toggleMutation.isPending}
                      variant="outline"
                      onClick={() =>
                        toggleMutation.mutate({
                          data: { token: session.token, shopId: shop.id, isActive: !shop.isActive },
                        })
                      }
                      className={cn(
                        "h-8 rounded-full text-[11px] font-bold",
                        shop.isActive
                          ? "border-destructive/40 text-destructive hover:bg-destructive/5"
                          : "border-success/40 text-success hover:bg-success/5",
                      )}
                    >
                      <Power className="size-3.5" />
                      {shop.isActive ? t("suspendAction") : t("activateAction")}
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      disabled={vipMutation.isPending}
                      variant="outline"
                      onClick={() =>
                        vipMutation.mutate({
                          data: { token: session.token, shopId: shop.id, isVip: !shop.isVip },
                        })
                      }
                      className={cn(
                        "h-8 rounded-full text-[11px] font-bold",
                        shop.isVip
                          ? "border-gold bg-gold/20 text-ink hover:bg-gold/30"
                          : "border-gold/40 text-foreground hover:border-gold",
                      )}
                    >
                      <Crown className="size-3.5 text-gold" />
                      {shop.isVip ? t("vipEnabled") : t("enableVip")}
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      disabled={paidMonthMutation.isPending}
                      variant="outline"
                      onClick={() =>
                        paidMonthMutation.mutate({
                          data: {
                            token: session.token,
                            shopId: shop.id,
                            paidThisMonth: !shop.subscriptionPaidMonth,
                          },
                        })
                      }
                      className={cn(
                        "h-8 rounded-full text-[11px] font-bold",
                        shop.subscriptionPaidMonth
                          ? "border-success/45 bg-success/10 text-success"
                          : "border-border text-muted-foreground",
                      )}
                    >
                      <CheckCircle2 className="size-3.5" />
                      {shop.subscriptionPaidMonth ? t("paidThisMonth") : t("unpaidThisMonth")}
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-8 rounded-full text-[11px]"
                      onClick={() => {
                        setCommissionShop(shop);
                        setEditCommType(shop.commissionType);
                        setEditCommValue(String(shop.commissionValue));
                        setEditCommCurrency(
                          (shop.commissionCurrency as "DZD" | "EUR" | "USD" | "TRY" | "TND") ||
                            "DZD",
                        );
                      }}
                    >
                      <Percent className="size-3.5 text-gold" /> {t("commissionBtn")}
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="h-8 rounded-full text-[11px]"
                      onClick={() => {
                        setManagerShop(shop);
                        setMgrDisplayName(shop.managerDisplayName ?? "");
                        setMgrUsername(shop.managerUsername ?? "");
                        setMgrPassword("");
                      }}
                    >
                      <KeyRound className="size-3.5 text-gold" />
                      {shop.managerUsername ? t("updateManagerBtn") : t("createManagerBtn")}
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      className="h-8 rounded-full border border-gold/55 bg-ink px-3.5 text-[11px] font-bold text-champagne"
                      onClick={() => {
                        setPaymentShop(shop);
                        setPayAmount(
                          shop.remainingCommission > 0 ? String(shop.remainingCommission) : "",
                        );
                        setPayNote("");
                      }}
                    >
                      <Wallet className="size-3.5 text-gold" /> {t("recordPaymentBtn")}
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-8 rounded-full text-[11px]"
                      onClick={() => void openHistory(shop)}
                    >
                      <History className="size-3.5" /> {t("paymentHistoryBtn")}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Dialog: Add New Shop + Manager Account */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent
          className="max-h-[92vh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden sm:max-w-lg"
          dir={dir}
        >
          <DialogHeader>
            <DialogTitle>{t("addShopDialogTitle")}</DialogTitle>
            <DialogDescription>{t("addShopDialogDesc")}</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddSubmit} className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs">{t("shopNameLabel")}</Label>
                <Input
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Boutique Lumière"
                  className="h-10 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">{t("shopPhoneLabel")}</Label>
                <Input
                  required
                  dir="ltr"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  placeholder="+213 555 00 00 00"
                  className="h-10 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">{t("pavilionFieldLabel")}</Label>
                <select
                  value={newPavilion}
                  onChange={(e) => setNewPavilion(e.target.value as MallPavilionKey)}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-xs"
                >
                  {pavilionOptions.map((p) => {
                    const localized = localizePavilion(p.id, locale, p.flag);
                    return (
                      <option key={p.id} value={p.id}>
                        {localized.flag} {localized.label}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">{t("cityOptionalLabel")}</Label>
                <Input
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  placeholder={
                    locale === "ar"
                      ? "الجزائر العاصمة"
                      : locale === "fr"
                        ? "Alger"
                        : locale === "tr"
                          ? "İstanbul"
                          : locale === "zh"
                            ? "阿尔及尔"
                            : "Algiers"
                  }
                  className="h-10 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">{t("inviterReferralCodeLabel")}</Label>
                <Input
                  dir="ltr"
                  value={newReferredBy}
                  onChange={(e) => setNewReferredBy(e.target.value)}
                  placeholder="HM-01"
                  className="h-10 text-xs uppercase"
                />
              </div>
              <div className="flex items-end">
                <label className="flex h-10 w-full cursor-pointer items-center gap-2 rounded-md border border-gold/40 bg-background px-3 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={newIsVip}
                    onChange={(e) => setNewIsVip(e.target.checked)}
                    className="size-4 accent-gold"
                  />
                  <Crown className="size-3.5 text-gold" />
                  <span>{t("enableVipCheckbox")}</span>
                </label>
              </div>
            </div>

            <div className="grid gap-3 rounded-xl border border-gold/30 bg-muted/30 p-3.5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs">{t("commissionTypeLabel")}</Label>
                <select
                  value={newCommType}
                  onChange={(e) => setNewCommType(e.target.value as CommissionType)}
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-xs"
                >
                  <option value="percentage">{t("commissionTypePercentage")}</option>
                  <option value="fixed_per_order">{t("commissionTypeFixed")}</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">
                  {newCommType === "percentage"
                    ? t("percentageLabel")
                    : `${t("amountLabel")} (DZD)`}
                </Label>
                <Input
                  type="number"
                  min={0}
                  max={newCommType === "percentage" ? 100 : 1000000}
                  step="any"
                  required
                  dir="ltr"
                  value={newCommValue}
                  onChange={(e) => setNewCommValue(e.target.value)}
                  className="h-10 text-xs tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-3 rounded-xl border p-3.5">
              <p className="text-xs font-bold text-gold">{t("shopManagerAccountHeading")}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label className="text-xs">{t("managerDisplayNameLabel")}</Label>
                  <Input
                    required
                    value={newMgrName}
                    onChange={(e) => setNewMgrName(e.target.value)}
                    placeholder="Sarah Benali"
                    className="h-10 text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">{t("englishUsernameLabel")}</Label>
                  <Input
                    required
                    dir="ltr"
                    value={newMgrUser}
                    onChange={(e) => setNewMgrUser(e.target.value)}
                    placeholder="nour_owner"
                    className="h-10 text-xs"
                  />
                </div>
              </div>
            </div>

            <Button
              type="submit"
              disabled={createShopMutation.isPending}
              className="h-11 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne"
            >
              {createShopMutation.isPending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                t("createShopAndManagerBtn")
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog: Update Shop Commission */}
      <Dialog open={Boolean(commissionShop)} onOpenChange={(o) => !o && setCommissionShop(null)}>
        <DialogContent className="w-[95vw] max-w-md mx-auto overflow-x-hidden" dir={dir}>
          <DialogHeader>
            <DialogTitle>
              {t("editCommissionTitle")} — {commissionShop?.name}
            </DialogTitle>
            <DialogDescription>{t("editCommissionDesc")}</DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!commissionShop) return;
              commissionMutation.mutate({
                data: {
                  token: session.token,
                  commission: {
                    shopId: commissionShop.id,
                    commissionType: editCommType,
                    commissionValue: Number(editCommValue),
                    commissionCurrency: editCommCurrency,
                  },
                },
              });
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label className="text-xs">{t("calculationMethodLabel")}</Label>
              <select
                value={editCommType}
                onChange={(e) => setEditCommType(e.target.value as CommissionType)}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-xs"
              >
                <option value="percentage">{t("commissionTypePercentage")}</option>
                <option value="fixed_per_order">{t("commissionTypeFixed")}</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs">
                  {editCommType === "percentage" ? t("percentageLabel") : t("amountLabel")}
                </Label>
                <Input
                  type="number"
                  min={0}
                  max={editCommType === "percentage" ? 100 : 1000000}
                  step="any"
                  required
                  dir="ltr"
                  value={editCommValue}
                  onChange={(e) => setEditCommValue(e.target.value)}
                  className="h-10 text-xs tabular-nums"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">{t("currencyLabel")}</Label>
                <select
                  value={editCommCurrency}
                  onChange={(e) =>
                    setEditCommCurrency(e.target.value as "DZD" | "EUR" | "USD" | "TRY" | "TND")
                  }
                  className="h-10 w-full rounded-md border border-input bg-background px-3 text-xs"
                >
                  {["DZD", "EUR", "USD", "TRY", "TND"].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <Button
              type="submit"
              disabled={commissionMutation.isPending}
              className="h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne"
            >
              {commissionMutation.isPending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                t("saveCommissionBtn")
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog: Create / Update Shop Manager Account */}
      <Dialog open={Boolean(managerShop)} onOpenChange={(o) => !o && setManagerShop(null)}>
        <DialogContent className="w-[95vw] max-w-md mx-auto overflow-x-hidden" dir={dir}>
          <DialogHeader>
            <DialogTitle>
              {t("managerAccountTitle")} — {managerShop?.name}
            </DialogTitle>
            <DialogDescription>{t("managerAccountDesc")}</DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!managerShop) return;
              managerMutation.mutate({
                data: {
                  token: session.token,
                  manager: {
                    shopId: managerShop.id,
                    displayName: mgrDisplayName,
                    username: mgrUsername,
                    password: mgrPassword,
                  },
                },
              });
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label className="text-xs">{t("managerDisplayNameLabel")}</Label>
              <Input
                required
                value={mgrDisplayName}
                onChange={(e) => setMgrDisplayName(e.target.value)}
                className="h-10 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">{t("englishUsernameLabel")}</Label>
              <Input
                required
                dir="ltr"
                value={mgrUsername}
                onChange={(e) => setMgrUsername(e.target.value)}
                className="h-10 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">{t("newPassword8PlusLabel")}</Label>
              <Input
                required
                minLength={8}
                type="password"
                dir="ltr"
                value={mgrPassword}
                onChange={(e) => setMgrPassword(e.target.value)}
                className="h-10 text-xs"
              />
            </div>
            <Button
              type="submit"
              disabled={managerMutation.isPending}
              className="h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne"
            >
              {managerMutation.isPending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                t("saveManagerBtn")
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog: Record Commission Payment */}
      <Dialog open={Boolean(paymentShop)} onOpenChange={(o) => !o && setPaymentShop(null)}>
        <DialogContent className="w-[95vw] max-w-md mx-auto overflow-x-hidden" dir={dir}>
          <DialogHeader>
            <DialogTitle>
              {t("recordCommissionPaymentTitle")} — {paymentShop?.name}
            </DialogTitle>
            <DialogDescription>
              {t("currentRemainingLabel")}{" "}
              <span dir="ltr" className="font-bold text-foreground">
                {fmtAmount(
                  paymentShop?.remainingCommission ?? 0,
                  paymentShop?.commissionCurrency ?? "DZD",
                  locale,
                )}
              </span>
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!paymentShop) return;
              const amt = Number(payAmount);
              if (!Number.isFinite(amt) || amt <= 0) return;
              paymentMutation.mutate({
                data: {
                  token: session.token,
                  payment: { shopId: paymentShop.id, amount: amt, note: payNote },
                },
              });
            }}
            className="space-y-4"
          >
            <div className="space-y-1.5">
              <Label className="text-xs">
                {t("paidAmountLabel")} ({paymentShop?.commissionCurrency ?? "DZD"})
              </Label>
              <Input
                type="number"
                min={0.01}
                step="any"
                required
                dir="ltr"
                value={payAmount}
                onChange={(e) => setPayAmount(e.target.value)}
                className="h-10 text-xs tabular-nums"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">{t("noteOptionalLabel")}</Label>
              <Input
                value={payNote}
                onChange={(e) => setPayNote(e.target.value)}
                placeholder="..."
                className="h-10 text-xs"
              />
            </div>
            <Button
              type="submit"
              disabled={paymentMutation.isPending}
              className="h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne"
            >
              {paymentMutation.isPending ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                t("confirmPaymentBtn")
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog: Commission Payment History */}
      <Dialog open={Boolean(historyShop)} onOpenChange={(o) => !o && setHistoryShop(null)}>
        <DialogContent className="w-[95vw] max-w-md mx-auto overflow-x-hidden" dir={dir}>
          <DialogHeader>
            <DialogTitle>
              {t("paymentHistoryTitle")} — {historyShop?.name}
            </DialogTitle>
            <DialogDescription>{t("paymentHistoryDesc")}</DialogDescription>
          </DialogHeader>
          {historyLoading ? (
            <p className="py-6 text-center text-xs text-muted-foreground">{t("loadingGeneric")}</p>
          ) : paymentHistory.length === 0 ? (
            <p className="py-6 text-center text-xs text-muted-foreground">
              {t("noCommissionPaymentsYet")}
            </p>
          ) : (
            <div className="max-h-72 space-y-2 overflow-y-auto">
              {paymentHistory.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between rounded-xl border p-3 text-xs"
                >
                  <div>
                    <p className="font-semibold">{p.note}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {new Date(p.createdAt).toLocaleString(
                        locale === "en"
                          ? "en-US"
                          : locale === "tr"
                            ? "tr-TR"
                            : locale === "zh"
                              ? "zh-CN"
                              : "fr-FR",
                      )}{" "}
                      · {p.recordedBy}
                    </p>
                  </div>
                  <span dir="ltr" className="font-extrabold text-success tabular-nums">
                    {fmtAmount(p.amount, p.currency, locale)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>

      <div className="mx-auto max-w-6xl px-4 pt-6 pb-[max(8rem,calc(6rem+env(safe-area-inset-bottom)))] sm:hidden">
        <Button
          onClick={onLogout}
          variant="outline"
          className="h-12 w-full rounded-full border-destructive/40 bg-card text-destructive shadow-sm hover:bg-destructive/10"
        >
          <LogOut className="size-4" /> {t("logout")}
        </Button>
      </div>
    </div>
  );
}
