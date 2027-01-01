import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BarChart3,
  Copy,
  Eye,
  EyeOff,
  Gift,
  Globe,
  ImagePlus,
  LogOut,
  Megaphone,
  MessageCircle,
  Package,
  Pencil,
  Plus,
  Receipt,
  ScanLine,
  ShieldBan,
  ShoppingBag,
  Sparkles,
  Store,
  Tag,
  TrendingUp,
  Truck,
  Users,
  UsersRound,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { setAdminProductVisibility } from "@/lib/admin.functions";
import { generateAutoModelCode } from "@/lib/barcode";
import { catalogQueryOptions } from "@/lib/catalog-query";
import { formatPrice, type Product } from "@/lib/catalog";
import { subscribeChatUpdated } from "@/lib/chat";
import { getAdminChatUnreadCount } from "@/lib/chat.functions";
import { getShopSubscriptionStatus } from "@/lib/commerce.functions";
import {
  FREE_TRIAL_MAX_PRODUCTS,
  isShopTrialExpired,
  type PublicSessionInfo,
  type ShopSubscriptionStatus,
} from "@/lib/commerce-shared";
import {
  getShopInitial,
  normalizeShopLogoKey,
  processLogoFileToDataUrl,
  readStoredShopLogo,
  saveStoredShopLogo,
  subscribeShopLogo,
} from "@/lib/shop-logo";
import { formatMarketPrice } from "@/lib/pricing";
import {
  localizeCategory,
  localizeProductName,
  localizeStaffRole,
  localizeStatus,
  type AppLocale,
} from "@/lib/translations";
import { cn } from "@/lib/utils";
import { AdminChatInbox } from "./admin-chat-inbox";
import {
  CustomerLedgersPanel,
  DailySummaryBar,
  GoogleSheetsSettingsCard,
  ShopReferralCard,
  StaffAccountsPanel,
} from "./admin-commerce-panels";
import { AdminOperationsPanel } from "./admin-operations-panel";
import { AdminOrdersWorkbench } from "./admin-orders-workbench";
import { AdminProductForm } from "./admin-product-form";
import { AdminShippingPanel } from "./admin-shipping-panel";
import { BarcodeLabelDialog } from "./barcode-label-dialog";
import { BonDeVenteDialog } from "./bon-de-vente-dialog";
import { DailyCashRegisterCard } from "./daily-cash-register-card";
import { DirectSaleDialog } from "./direct-sale-dialog";
import { LanguageMenuButton } from "./language-menu-button";
import { useLanguage } from "./language-provider";
import { MerchantVerificationCard } from "./merchant-verification-card";
import { MarketingStudioPanel } from "./marketing-studio-panel";
import { PostGeneratorDialog } from "./post-generator-dialog";
import { QuickBarcodePosDialog } from "./quick-barcode-pos-dialog";
import { VerifiedMerchantBadge } from "./verified-merchant-badge";
import { Button } from "./ui/button";

type AdminTab =
  | "products"
  | "orders"
  | "messages"
  | "marketing"
  | "customers"
  | "shipping"
  | "reports"
  | "security"
  | "pixels"
  | "staff";

const ADMIN_UI_COPY: Record<
  AppLocale,
  {
    logoSaved: string;
    logoFailed: string;
    tabMessages: string;
    tabMarketing: string;
    logoBtnTitle: string;
    changeLogo: string;
    uploadLogo: string;
    quickPosBtn: string;
    promoPostBtn: string;
    printLabelBtn: string;
  }
> = {
  ar: {
    logoSaved: "تم حفظ شعار المحل بنجاح",
    logoFailed: "تعذر حفظ شعار المحل",
    tabMessages: "💬 رسائل الزبائن",
    tabMarketing: "استوديو التسويق",
    logoBtnTitle: "رفع أو تغيير شعار المحل (Logo)",
    changeLogo: "تغيير الشعار",
    uploadLogo: "رفع شعار المحل",
    quickPosBtn: "📷 الكاسة السريعة (بيع بالكود بار)",
    promoPostBtn: "📢 إنشاء منشور إشهاري",
    printLabelBtn: "🏷️ طباعة ملصق الكود",
  },
  fr: {
    logoSaved: "Logo de la boutique enregistré",
    logoFailed: "Impossible d'enregistrer le logo",
    tabMessages: "💬 Messages clients",
    tabMarketing: "Studio marketing",
    logoBtnTitle: "Téléverser ou changer le logo",
    changeLogo: "Changer le logo",
    uploadLogo: "Ajouter un logo",
    quickPosBtn: "📷 Caisse rapide (Code-barres)",
    promoPostBtn: "📢 Créer une affiche",
    printLabelBtn: "🏷️ Étiquette code",
  },
  en: {
    logoSaved: "Shop logo saved",
    logoFailed: "Could not save shop logo",
    tabMessages: "💬 Customer Messages",
    tabMarketing: "Marketing Studio",
    logoBtnTitle: "Upload or change shop logo",
    changeLogo: "Change Logo",
    uploadLogo: "Upload Shop Logo",
    quickPosBtn: "📷 Quick Barcode POS",
    promoPostBtn: "📢 Promo Poster",
    printLabelBtn: "🏷️ Print Label",
  },
  tr: {
    logoSaved: "Mağaza logosu kaydedildi",
    logoFailed: "Mağaza logosu kaydedilemedi",
    tabMessages: "💬 Müşteri Mesajları",
    tabMarketing: "Pazarlama Stüdyosu",
    logoBtnTitle: "Mağaza logosunu yükle veya değiştir",
    changeLogo: "Logoyu Değiştir",
    uploadLogo: "Mağaza Logosu Yükle",
    quickPosBtn: "📷 Hızlı Barkod Kasa",
    promoPostBtn: "📢 Tanıtım Afişi",
    printLabelBtn: "🏷️ Kod Etiketi Yazdır",
  },
  zh: {
    logoSaved: "店铺标志已保存",
    logoFailed: "无法保存店铺标志",
    tabMessages: "💬 顾客消息",
    tabMarketing: "营销工作室",
    logoBtnTitle: "上传或更换店铺标志 (Logo)",
    changeLogo: "更换标志",
    uploadLogo: "上传店铺标志",
    quickPosBtn: "📷 扫码快速收银 (POS)",
    promoPostBtn: "📢 生成推广海报",
    printLabelBtn: "🏷️ 打印条码标签",
  },
};

export function AdminDashboard({
  initialProducts,
  session,
  onLogout,
  legalConsent,
}: {
  initialProducts: Product[];
  session: PublicSessionInfo;
  onLogout: () => void;
  legalConsent?: { termsVersion: string; privacyVersion: string; acceptedAt: string } | null;
}) {
  const { locale, dir, t } = useLanguage();
  const ui = ADMIN_UI_COPY[locale];
  const isShopOwner = session.role === "shop_owner";
  const canManageOperations = session.role === "shop_owner" || session.role === "shop_manager";
  const canManageStaff = isShopOwner;
  const canViewProfitAndCost = isShopOwner;
  const isAccountant = session.role === "accountant";
  const canSeeFinance = canManageOperations || isAccountant;
  const canSeeOrders = canManageOperations || session.role === "order_agent";

  const [products, setProducts] = useState(initialProducts);
  const [activeTab, setActiveTab] = useState<AdminTab>(
    isAccountant ? "customers" : canSeeOrders && !canManageOperations ? "orders" : "products",
  );
  const [summaryRefresh, setSummaryRefresh] = useState(0);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [posterProduct, setPosterProduct] = useState<Product | null>(null);
  const [labelProduct, setLabelProduct] = useState<Product | null>(null);
  const [posOpen, setPosOpen] = useState(false);
  const [quickPosOpen, setQuickPosOpen] = useState(false);
  const [posReceiptOrder, setPosReceiptOrder] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const resolvedShopTitle = session.shopName ?? t("shopAdminFallbackTitle");
  const logoStorageKey = useMemo(
    () => normalizeShopLogoKey(session.shopId, session.shopName ?? "هاجر مول العالمي"),
    [session.shopId, session.shopName],
  );
  const [shopLogoUrl, setShopLogoUrl] = useState<string | null>(null);
  const [shopVerified, setShopVerified] = useState(
    () => (session.shopId ?? "dar-hadjer-dz") === "dar-hadjer-dz",
  );

  useEffect(() => {
    setShopLogoUrl(readStoredShopLogo(logoStorageKey));
    return subscribeShopLogo(logoStorageKey, setShopLogoUrl);
  }, [logoStorageKey]);

  const handleShopLogoChange = async (file: File | undefined) => {
    if (!file) return;
    try {
      const dataUrl = await processLogoFileToDataUrl(file, 256);
      saveStoredShopLogo(logoStorageKey, dataUrl);
      setShopLogoUrl(dataUrl);
      toast.success(ui.logoSaved);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : ui.logoFailed);
    }
  };
  const queryClient = useQueryClient();
  const visibilityFn = useServerFn(setAdminProductVisibility);
  const unreadCountFn = useServerFn(getAdminChatUnreadCount);
  const subscriptionFn = useServerFn(getShopSubscriptionStatus);
  const [unreadMessagesCount, setUnreadMessagesCount] = useState(0);

  const subscriptionQuery = useQuery({
    queryKey: ["shop-subscription-status", session.shopId ?? "default"],
    queryFn: () => subscriptionFn({ data: { token: session.token } }),
    initialData: session.subscription,
    staleTime: 15_000,
  });
  const subscription: ShopSubscriptionStatus | undefined =
    subscriptionQuery.data ?? session.subscription;
  const isFreeTrial = subscription?.packageType === "free_trial";
  const isTrialExpired = Boolean(
    subscription?.isTrialExpired ??
    (subscription
      ? isShopTrialExpired({
          packageType: subscription.packageType,
          trialEndsAt: subscription.trialEndsAt,
        })
      : false),
  );
  const maxFreeProducts = subscription?.maxProducts ?? FREE_TRIAL_MAX_PRODUCTS;
  const hasReachedProductLimit = isFreeTrial && products.length >= maxFreeProducts;

  const unreadQuery = useQuery({
    queryKey: ["admin-chat-unread", session.shopId ?? "default"],
    enabled: canSeeOrders,
    queryFn: () => unreadCountFn({ data: { token: session.token } }),
    refetchInterval: canSeeOrders ? 6000 : false,
  });

  useEffect(() => {
    if (typeof unreadQuery.data?.unreadCount === "number") {
      setUnreadMessagesCount(unreadQuery.data.unreadCount);
    }
  }, [unreadQuery.data?.unreadCount]);

  useEffect(() => {
    if (!canSeeOrders) return;
    return subscribeChatUpdated(() => {
      void queryClient.invalidateQueries({
        queryKey: ["admin-chat-unread", session.shopId ?? "default"],
      });
    });
  }, [canSeeOrders, queryClient, session.shopId]);

  const visibility = useMutation({
    mutationFn: visibilityFn,
    onSuccess: async ({ id, is_active }) => {
      setProducts((current) =>
        current.map((product) => (product.id === id ? { ...product, is_active } : product)),
      );
      await queryClient.invalidateQueries({ queryKey: catalogQueryOptions.queryKey });
    },
  });

  const activeCount = products.filter((product) => product.is_active).length;
  const outCount = products.filter((product) => product.status === "out_of_stock").length;
  const nextCode = useMemo(
    () => generateAutoModelCode(products.map((product) => product.code)),
    [products],
  );
  const nextOrder = Math.max(0, ...products.map((product) => product.sort_order)) + 1;

  const tabs: Array<{
    id: AdminTab;
    label: string;
    icon: typeof Package;
    visible: boolean;
    badge?: number;
  }> = [
    { id: "products", label: t("tabProducts"), icon: Package, visible: canManageOperations },
    { id: "orders", label: t("tabOrders"), icon: Receipt, visible: canSeeOrders || isAccountant },
    {
      id: "messages",
      label: ui.tabMessages,
      icon: MessageCircle,
      visible: canSeeOrders,
      badge: unreadMessagesCount,
    },
    {
      id: "marketing",
      label: ui.tabMarketing,
      icon: Sparkles,
      visible: canManageOperations,
    },
    { id: "customers", label: t("tabCustomers"), icon: Users, visible: canSeeFinance },
    { id: "shipping", label: t("tabShipping"), icon: Globe, visible: canManageOperations },
    { id: "reports", label: t("tabReports"), icon: BarChart3, visible: canManageOperations },
    { id: "security", label: t("tabSecurity"), icon: ShieldBan, visible: canManageOperations },
    { id: "pixels", label: t("tabPixels"), icon: TrendingUp, visible: canManageOperations },
    { id: "staff", label: t("tabStaff"), icon: UsersRound, visible: canManageStaff },
  ];
  const primaryTabs = tabs.filter(
    (tab) => tab.visible && tab.id !== "pixels" && tab.id !== "staff",
  );
  const adminTabs = tabs.filter(
    (tab) => tab.visible && (tab.id === "pixels" || tab.id === "staff"),
  );

  const copyLandingLink = (code: string) => {
    const url = `${window.location.origin}/p/${encodeURIComponent(code)}`;
    void navigator.clipboard?.writeText(url).then(
      () => toast.success(`${t("copyLandingLink")}: /p/${code}`),
      () => toast.info(url),
    );
  };

  return (
    <div className="min-h-screen bg-muted/30" dir={dir}>
      <header className="no-print sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-8">
          <Link
            to="/"
            data-testid="merchant-dashboard-logo-home-link"
            aria-label={t("brandHomeAria")}
            className="flex min-w-0 shrink items-center rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <span className="logo-wave-wrap max-w-full">
              <img
                src="/assets/aistudio/hadjer-mall-header_e44629df.png"
                alt={t("brandHomeAria")}
                className="block h-12 w-auto max-w-full object-contain sm:h-14"
              />
              <span aria-hidden="true" className="logo-gleam-overlay" />
            </span>
          </Link>
          <div className="flex items-center gap-1.5 sm:gap-2">
            <span className="hidden text-[11px] font-semibold text-muted-foreground sm:inline">
              {session.shopName ? (
                <strong className="text-foreground">{session.shopName}</strong>
              ) : null}
              {session.shopName ? " · " : ""}
              {session.displayName} ·{" "}
              <span className="text-gold">{localizeStaffRole(session.role, locale)}</span>
            </span>
            <Button asChild variant="ghost" size="sm" className="rounded-full px-2.5 sm:px-3">
              <Link to="/">
                <Store className="size-4" /> {t("mallShortLink")}
              </Link>
            </Button>
            <LanguageMenuButton />
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("logout")}
              onClick={onLogout}
              className="rounded-full"
            >
              <LogOut className="size-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-3.5 pt-5 pb-[max(7rem,calc(5rem+env(safe-area-inset-bottom)))] sm:px-8 sm:py-8 sm:pb-12">
        {(canSeeFinance || canSeeOrders) && (
          <DailyCashRegisterCard
            token={session.token}
            shopId={session.shopId}
            refreshKey={summaryRefresh}
            canReset={canManageOperations}
            canViewProfitAndCost={canViewProfitAndCost}
          />
        )}

        <div className="no-print flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="flex min-w-0 items-center gap-3.5">
            {canManageOperations && (
              <button
                type="button"
                onClick={() => logoInputRef.current?.click()}
                title={ui.logoBtnTitle}
                className="group relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-gold bg-ink text-xl font-extrabold text-champagne shadow-md transition hover:scale-105"
              >
                {shopLogoUrl ? (
                  <img
                    src={shopLogoUrl}
                    alt={resolvedShopTitle}
                    className="size-full object-cover"
                  />
                ) : (
                  <span>{getShopInitial(resolvedShopTitle)}</span>
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-ink/55 opacity-0 transition group-hover:opacity-100">
                  <ImagePlus className="size-4 text-champagne" />
                </span>
              </button>
            )}
            <div className="min-w-0">
              <p className="text-[10px] font-bold tracking-widest text-gold">
                {t("shopDashboardEyebrow")}
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-extrabold sm:text-2xl">{resolvedShopTitle}</h1>
                {shopVerified && <VerifiedMerchantBadge />}
                {canManageOperations && (
                  <button
                    type="button"
                    onClick={() => logoInputRef.current?.click()}
                    className="inline-flex items-center gap-1 rounded-full border border-gold/50 bg-champagne/25 px-2.5 py-0.5 text-[10px] font-bold text-ink transition hover:bg-champagne/45"
                  >
                    <ImagePlus className="size-3 text-gold" />
                    {shopLogoUrl ? ui.changeLogo : ui.uploadLogo}
                  </button>
                )}
              </div>
              <p className="mt-1 hidden text-xs text-muted-foreground sm:block">
                {t("shopDashboardSubtitle")}
              </p>
            </div>
            {canManageOperations && (
              <input
                ref={logoInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/svg+xml"
                className="sr-only"
                onChange={(e) => {
                  void handleShopLogoChange(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {canSeeOrders && (
              <>
                <Button
                  type="button"
                  size="lg"
                  disabled={isTrialExpired}
                  data-testid="quick-barcode-pos-btn"
                  onClick={() => setQuickPosOpen(true)}
                  className="h-11 flex-1 rounded-full border-2 border-gold bg-ink px-5 text-sm font-extrabold text-champagne shadow-md transition-transform hover:bg-ink/90 active:scale-[0.99] sm:flex-none"
                >
                  <ScanLine className="size-4 text-gold" /> {ui.quickPosBtn}
                </Button>
                <Button
                  type="button"
                  size="lg"
                  disabled={isTrialExpired}
                  onClick={() => setPosOpen(true)}
                  className="h-11 flex-1 rounded-full border border-gold/80 bg-gold px-6 text-sm font-extrabold text-ink shadow-md transition-transform hover:bg-champagne active:scale-[0.99] sm:flex-none"
                >
                  <ShoppingBag className="size-4" /> {t("newSaleBtn")}
                </Button>
              </>
            )}
            {canManageOperations && activeTab === "products" && (
              <Button
                size="lg"
                disabled={isTrialExpired}
                data-testid="add-model-btn"
                className="h-11 flex-1 rounded-full border border-ink bg-ink px-6 text-sm font-bold text-champagne shadow-md transition-transform hover:bg-ink/90 active:scale-[0.99] sm:flex-none"
                onClick={() => {
                  if (isTrialExpired) {
                    toast.error(t("trialExpiredBanner"));
                    return;
                  }
                  if (hasReachedProductLimit) {
                    toast.error(t("freePlanLimitReached"));
                    return;
                  }
                  setEditing(null);
                  setFormOpen(true);
                }}
              >
                <Plus className="size-4 text-gold" /> {t("addModelBtn")}
              </Button>
            )}
          </div>
        </div>

        {isTrialExpired && (
          <div
            role="alert"
            data-testid="trial-expired-readonly-banner"
            className="no-print mt-4 flex items-start gap-3 rounded-2xl border-2 border-destructive/45 bg-destructive/10 p-4 text-destructive"
          >
            <AlertTriangle className="mt-0.5 size-5 shrink-0" />
            <div className="min-w-0 space-y-1 text-xs leading-5">
              <p className="text-sm font-extrabold">{t("trialExpiredBanner")}</p>
              <p className="text-foreground/80">{t("trialReadOnlyNote")}</p>
            </div>
          </div>
        )}

        {isFreeTrial && !isTrialExpired && (
          <div
            data-testid="free-trial-status-banner"
            className="no-print mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-50/70 px-4 py-3 text-xs text-emerald-950"
          >
            <div className="flex flex-wrap items-center gap-2 font-bold">
              <Gift className="size-4 shrink-0 text-emerald-700" />
              <span>{subscription?.planName || t("welcomeGiftBadge")}</span>
              {subscription?.trialEndsAt && (
                <span className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold">
                  {t("trialEndsPrefix")}{" "}
                  <span dir="ltr" className="font-mono">
                    {subscription.trialEndsAt.slice(0, 10)}
                  </span>
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                data-testid="free-trial-product-counter"
                className="rounded-full border border-emerald-600/30 bg-white px-3 py-0.5 font-extrabold tabular-nums"
              >
                {t("planLimitCounterPrefix")}: {products.length} / {maxFreeProducts}
              </span>
              {hasReachedProductLimit && (
                <span
                  data-testid="free-trial-limit-warning"
                  className="rounded-full bg-amber-500/20 px-3 py-0.5 font-extrabold text-amber-900"
                >
                  {t("freePlanLimitReached")}
                </span>
              )}
            </div>
          </div>
        )}

        {canManageOperations && (
          <MerchantVerificationCard
            shopId={session.shopId ?? "dar-hadjer-dz"}
            defaultVerified={(session.shopId ?? "dar-hadjer-dz") === "dar-hadjer-dz"}
            onVerifiedChange={setShopVerified}
          />
        )}

        <div
          className="no-print mt-4 grid grid-cols-2 items-center gap-2 border-b pb-4 sm:mt-5 sm:flex sm:flex-wrap"
          role="tablist"
          aria-label={t("shopDashboardEyebrow")}
        >
          {primaryTabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex min-w-0 items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-center text-xs leading-tight font-bold transition-all sm:rounded-full sm:px-4 sm:py-2",
                  selected
                    ? "border-gold bg-gold text-ink shadow-sm ring-2 ring-gold/30 font-extrabold"
                    : "border-border bg-card text-foreground/80 hover:border-gold/50 hover:text-foreground",
                )}
              >
                <Icon className={cn("size-4 shrink-0", selected ? "text-ink" : "text-gold")} />
                <span className="truncate sm:whitespace-nowrap">{tab.label}</span>
                {typeof tab.badge === "number" && tab.badge > 0 && (
                  <span
                    data-testid={`tab-badge-${tab.id}`}
                    className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-extrabold text-white shadow-sm tabular-nums"
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}

          {adminTabs.length > 0 && primaryTabs.length > 0 && (
            <div
              aria-hidden="true"
              className="col-span-2 my-1 border-t border-gold/25 sm:col-span-1 sm:mx-1 sm:my-0 sm:h-6 sm:w-px sm:border-t-0 sm:bg-border"
            />
          )}

          {adminTabs.map((tab) => {
            const Icon = tab.icon;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex min-w-0 items-center justify-center gap-1.5 rounded-2xl border px-2.5 py-2.5 text-center text-xs leading-tight font-bold transition-all sm:rounded-full sm:px-4 sm:py-2",
                  selected
                    ? "border-gold bg-gold text-ink shadow-sm ring-2 ring-gold/30 font-extrabold"
                    : "border-border bg-card text-foreground/80 hover:border-gold/50 hover:text-foreground",
                )}
              >
                <Icon className={cn("size-4 shrink-0", selected ? "text-ink" : "text-gold")} />
                <span className="truncate sm:whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {canSeeFinance && (
          <div className="no-print">
            <DailySummaryBar token={session.token} refreshKey={summaryRefresh} />
            <ShopReferralCard token={session.token} />
          </div>
        )}

        {activeTab === "products" && canManageOperations && (
          <>
            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border bg-card p-4 sm:p-5">
                <Package className="size-5 text-gold" />
                <p className="mt-3 text-xl font-bold tabular-nums sm:text-2xl">
                  {isFreeTrial ? `${products.length} / ${maxFreeProducts}` : products.length}
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground sm:text-xs">
                  {t("kpiShopModels")}
                </p>
              </div>
              <div className="rounded-2xl border bg-card p-4 sm:p-5">
                <Eye className="size-5 text-gold" />
                <p className="mt-3 text-xl font-bold tabular-nums sm:text-2xl">{activeCount}</p>
                <p className="mt-1 text-[10px] text-muted-foreground sm:text-xs">
                  {t("kpiVisibleInStore")}
                </p>
              </div>
              <div className="rounded-2xl border bg-card p-4 sm:p-5">
                <ShoppingBag className="size-5 text-gold" />
                <p className="mt-3 text-xl font-bold tabular-nums sm:text-2xl">{outCount}</p>
                <p className="mt-1 text-[10px] text-muted-foreground sm:text-xs">
                  {t("kpiOutOfStock")}
                </p>
              </div>
            </div>
            {visibility.isError && (
              <p
                role="alert"
                className="mt-4 rounded-xl bg-destructive/10 p-3 text-xs text-destructive"
              >
                {visibility.error instanceof Error ? visibility.error.message : "Error"}
              </p>
            )}
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-card",
                    !product.is_active && "opacity-65",
                  )}
                >
                  <div className="flex gap-4 p-4">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      width={88}
                      height={110}
                      loading="lazy"
                      className="h-28 w-22 shrink-0 rounded-xl object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span dir="ltr" className="text-[10px] font-semibold tracking-wider">
                          {product.code}
                        </span>
                        <span
                          className={cn(
                            "text-[10px] font-bold",
                            product.is_active ? "text-success" : "text-muted-foreground",
                          )}
                        >
                          {product.is_active ? t("visibleStatus") : t("hiddenStatus")}
                        </span>
                      </div>
                      <h2 className="mt-2 truncate text-sm font-semibold">
                        {localizeProductName(product, locale)}
                      </h2>
                      <p className="mt-1 text-[10px] text-muted-foreground">
                        {localizeCategory(product.category, locale)} ·{" "}
                        {localizeStatus(product.status, locale)}
                      </p>
                      <p className="mt-3 text-sm font-bold tabular-nums">
                        {formatMarketPrice(product.unit_price, "DZD", locale)}
                      </p>
                      <button
                        type="button"
                        onClick={() => copyLandingLink(product.code)}
                        className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold text-gold hover:underline"
                      >
                        <Copy className="size-3" /> {t("copyLandingLink")} (/p/{product.code})
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 border-t border-gold/25">
                    <button
                      type="button"
                      onClick={() => setPosterProduct(product)}
                      className="flex h-10 items-center justify-center gap-1.5 border-e border-gold/25 bg-ink px-2 text-[11px] font-bold text-champagne transition hover:bg-ink/90"
                    >
                      <Megaphone className="size-3.5 text-gold" />
                      {ui.promoPostBtn}
                    </button>
                    <button
                      type="button"
                      data-testid={`print-label-btn-${product.code}`}
                      onClick={() => setLabelProduct(product)}
                      className="flex h-10 items-center justify-center gap-1.5 bg-champagne/25 px-2 text-[11px] font-bold text-ink transition hover:bg-champagne/45"
                    >
                      <Tag className="size-3.5 text-gold" />
                      {ui.printLabelBtn}
                    </button>
                  </div>
                  <div className="grid grid-cols-2 border-t">
                    <button
                      type="button"
                      disabled={isTrialExpired}
                      onClick={() => {
                        setEditing(product);
                        setFormOpen(true);
                      }}
                      className="flex h-11 items-center justify-center gap-2 border-e text-xs hover:bg-muted disabled:opacity-50"
                    >
                      <Pencil className="size-3.5" /> {t("editBtn")}
                    </button>
                    <button
                      type="button"
                      disabled={visibility.isPending || isTrialExpired}
                      onClick={() =>
                        visibility.mutate({
                          data: {
                            token: session.token,
                            id: product.id,
                            is_active: !product.is_active,
                          },
                        })
                      }
                      className="flex h-11 items-center justify-center gap-2 text-xs hover:bg-muted disabled:opacity-50"
                    >
                      {product.is_active ? (
                        <EyeOff className="size-3.5" />
                      ) : (
                        <Eye className="size-3.5" />
                      )}
                      {product.is_active ? t("hideBtn") : t("showBtn")}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {activeTab === "orders" && (
          <>
            <AdminOrdersWorkbench
              token={session.token}
              canPrintBatch={canSeeOrders}
              refreshKey={summaryRefresh}
              onOrderMutated={() => setSummaryRefresh((n) => n + 1)}
            />
            {canManageOperations && (
              <div className="mt-8 border-t pt-6">
                <h3 className="flex items-center gap-2 text-sm font-bold text-muted-foreground">
                  <Truck className="size-4 text-gold" /> {t("advancedIntlShippingTools")}
                </h3>
                <AdminShippingPanel mode="orders" products={products} token={session.token} />
              </div>
            )}
          </>
        )}

        {activeTab === "messages" && canSeeOrders && (
          <AdminChatInbox
            token={session.token}
            shopId={session.shopId}
            onUnreadChange={setUnreadMessagesCount}
          />
        )}

        {activeTab === "marketing" && canManageOperations && (
          <MarketingStudioPanel
            products={products}
            token={session.token}
            shopName={session.shopName ?? t("mallBrandName")}
            shopLogoDataUrl={shopLogoUrl}
          />
        )}

        {activeTab === "customers" && canSeeFinance && (
          <CustomerLedgersPanel
            token={session.token}
            onMutated={() => setSummaryRefresh((n) => n + 1)}
          />
        )}

        {activeTab === "shipping" && canManageOperations && (
          <AdminShippingPanel mode="routes" products={products} token={session.token} />
        )}

        {(activeTab === "reports" || activeTab === "security") && canManageOperations && (
          <AdminOperationsPanel
            mode={activeTab}
            token={session.token}
            canViewProfitAndCost={canViewProfitAndCost}
          />
        )}

        {activeTab === "pixels" && canManageOperations && (
          <>
            <GoogleSheetsSettingsCard token={session.token} />
            <AdminOperationsPanel
              mode="pixels"
              token={session.token}
              canViewProfitAndCost={canViewProfitAndCost}
            />
          </>
        )}

        {activeTab === "staff" && canManageStaff && <StaffAccountsPanel token={session.token} />}

        <div
          data-testid="merchant-legal-consent-status"
          className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-4 text-[11px] text-muted-foreground"
        >
          <span className="tabular-nums">
            آخر موافقة على الشروط:{" "}
            {legalConsent?.acceptedAt
              ? new Date(legalConsent.acceptedAt).toLocaleDateString("ar-DZ")
              : "غير مسجّل"}
            {legalConsent?.termsVersion ? ` (${legalConsent.termsVersion})` : ""}
          </span>
          <span className="inline-flex items-center gap-3">
            <a href="/terms" target="_blank" rel="noopener noreferrer" className="hover:text-gold">
              شروط الاستخدام
            </a>
            <a
              href="/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold"
            >
              سياسة الخصوصية
            </a>
          </span>
        </div>
      </main>

      {canManageOperations && (
        <AdminProductForm
          open={formOpen}
          product={editing}
          nextCode={nextCode}
          nextOrder={nextOrder}
          token={session.token}
          canViewProfitAndCost={canViewProfitAndCost}
          existingCodes={products.map((product) => product.code)}
          onOpenChange={setFormOpen}
          onSaved={async (saved) => {
            setProducts((current) => {
              const exists = current.some((product) => product.id === saved.id);
              return (
                exists
                  ? current.map((product) => (product.id === saved.id ? saved : product))
                  : [...current, saved]
              ).sort((a, b) => a.sort_order - b.sort_order);
            });
            setFormOpen(false);
            setSummaryRefresh((n) => n + 1);
            await queryClient.invalidateQueries({ queryKey: catalogQueryOptions.queryKey });
          }}
        />
      )}

      {canSeeOrders && (
        <>
          <DirectSaleDialog
            open={posOpen}
            token={session.token}
            onOpenChange={setPosOpen}
            onCompleted={({ orderNumber, products: updatedProducts }) => {
              setProducts(updatedProducts);
              setSummaryRefresh((n) => n + 1);
              setPosReceiptOrder(orderNumber);
              void queryClient.invalidateQueries({ queryKey: catalogQueryOptions.queryKey });
            }}
          />
          <QuickBarcodePosDialog
            open={quickPosOpen}
            onOpenChange={setQuickPosOpen}
            token={session.token}
            products={products}
            shopName={session.shopName ?? undefined}
            canViewProfitAndCost={canViewProfitAndCost}
            onSaleCompleted={({ products: updatedProducts }) => {
              setProducts(updatedProducts);
              setSummaryRefresh((n) => n + 1);
              void queryClient.invalidateQueries({ queryKey: catalogQueryOptions.queryKey });
            }}
            onOpenPrintReceipt={(orderNumber) => setPosReceiptOrder(orderNumber)}
          />
          <BonDeVenteDialog
            open={Boolean(posReceiptOrder)}
            orderNumber={posReceiptOrder}
            token={session.token}
            onOpenChange={(open) => !open && setPosReceiptOrder(null)}
            onUpdated={() => setSummaryRefresh((n) => n + 1)}
          />
        </>
      )}
      <PostGeneratorDialog
        open={Boolean(posterProduct)}
        product={posterProduct}
        shopId={session.shopId}
        shopName={session.shopName}
        token={session.token}
        onOpenChange={(open) => !open && setPosterProduct(null)}
      />
      <BarcodeLabelDialog
        open={Boolean(labelProduct)}
        product={labelProduct}
        shopName={session.shopName ?? undefined}
        onOpenChange={(open) => !open && setLabelProduct(null)}
      />
    </div>
  );
}
