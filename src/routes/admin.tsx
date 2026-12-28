import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  LoaderCircle,
  LockKeyhole,
  ShieldCheck,
  Store,
  User,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import {
  enterPreviewMallOwnerSession,
  getAdminAuthStatus,
  loginOwnerSession,
  loginStaffAccount,
  logoutCommerceSession,
  restoreCommerceSession,
} from "@/lib/commerce.functions";
import type { AdminAuthStatus, PublicSessionInfo } from "@/lib/commerce-shared";
import type { Product } from "@/lib/catalog";
import { consumePendingMallOwnerSession } from "@/lib/session-handoff";
import { AdminDashboard } from "@/components/admin-dashboard";
import { MallOwnerDashboard } from "@/components/mall-owner-dashboard";
import { LanguageMenuButton } from "@/components/language-menu-button";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
  head: () => ({
    meta: [
      { title: "إدارة المول والمحلات | هاجر مول العالمي" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

function AdminPage() {
  const { locale, dir, t } = useLanguage();
  const [loginMode, setLoginMode] = useState<"mall_owner" | "shop">("mall_owner");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [staffPassword, setStaffPassword] = useState("");
  const [session, setSession] = useState<PublicSessionInfo | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [checkingPreview, setCheckingPreview] = useState(true);
  const [manualLogout, setManualLogout] = useState(false);

  const statusFn = useServerFn(getAdminAuthStatus);
  const previewEnterFn = useServerFn(enterPreviewMallOwnerSession);
  const restoreFn = useServerFn(restoreCommerceSession);
  const ownerLoginFn = useServerFn(loginOwnerSession);
  const staffLoginFn = useServerFn(loginStaffAccount);
  const logoutFn = useServerFn(logoutCommerceSession);

  useEffect(() => {
    let active = true;
    const handedOff = consumePendingMallOwnerSession();
    if (handedOff) {
      setSession(handedOff);
      setProducts([]);
      setCheckingPreview(false);
      return () => {
        active = false;
      };
    }
    void Promise.allSettled([statusFn(), restoreFn()])
      .then(async ([statusRes, restoreRes]) => {
        if (!active) return;
        const res =
          statusRes.status === "fulfilled"
            ? statusRes.value
            : {
                demoMode: true,
                previewBypassEnabled: false,
                envPasswordConfigured: false,
                passwordClaimed: false,
                optionalServices: {
                  supabase: false,
                  telegram: false,
                  resend: false,
                  sheets: false,
                },
              };
        setAuthStatus(res);

        if (restoreRes.status === "fulfilled" && restoreRes.value.session && !manualLogout) {
          setSession(restoreRes.value.session);
          setProducts(restoreRes.value.products);
          return;
        }

        // Preview-only auto-entry (strictly gated on server by NODE_ENV !== "production").
        if (res.previewBypassEnabled && !manualLogout) {
          try {
            const entered = await previewEnterFn();
            if (active) {
              setAuthStatus(entered.status);
              setSession(entered.session);
              setProducts([]);
            }
          } catch {
            // Fall through safely to locked login screen if server denies preview entry
          }
        }
      })
      .catch(() => {
        // Fail closed on error so production is never unlocked accidentally
        if (active) {
          setAuthStatus({
            demoMode: true,
            previewBypassEnabled: false,
            envPasswordConfigured: false,
            passwordClaimed: false,
            optionalServices: { supabase: false, telegram: false, resend: false, sheets: false },
          });
        }
      })
      .finally(() => {
        if (active) setCheckingPreview(false);
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const previewEnterMutation = useMutation({
    mutationFn: () => previewEnterFn(),
    onSuccess: (res) => {
      setManualLogout(false);
      setAuthStatus(res.status);
      setSession(res.session);
      setProducts([]);
    },
  });

  const ownerLogin = useMutation({
    mutationFn: ownerLoginFn,
    onSuccess: (res) => {
      setSession(res.session);
      setProducts([]);
      setPassword("");
    },
  });

  const staffLogin = useMutation({
    mutationFn: staffLoginFn,
    onSuccess: (res) => {
      setSession(res.session);
      setProducts(res.products);
      setStaffPassword("");
    },
  });

  const isPreviewBypass = authStatus?.previewBypassEnabled === true;
  const isEnvPasswordLocked = !isPreviewBypass && authStatus?.envPasswordConfigured !== true;

  const submitOwner = (event: FormEvent) => {
    event.preventDefault();
    ownerLogin.mutate({ data: { password } });
  };

  const submitStaff = (event: FormEvent) => {
    event.preventDefault();
    staffLogin.mutate({ data: { username, password: staffPassword } });
  };

  const handleLogout = () => {
    setManualLogout(true);
    if (session?.token) {
      void logoutFn({ data: { token: session.token } }).catch(() => {});
    }
    setSession(null);
    setProducts([]);
    setPassword("");
    setStaffPassword("");
  };

  if (session) {
    if (session.role === "mall_owner") {
      return <MallOwnerDashboard session={session} onLogout={handleLogout} />;
    }
    return <AdminDashboard initialProducts={products} session={session} onLogout={handleLogout} />;
  }

  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  if (checkingPreview) {
    return (
      <main
        className="paper-texture relative flex min-h-screen items-center justify-center px-4 py-10"
        dir={dir}
      >
        <div className="absolute end-4 top-4">
          <LanguageMenuButton />
        </div>
        <div className="text-center">
          <Link
            to="/"
            aria-label={t("brandHomeAria")}
            className="inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90"
          >
            <img
              src="/assets/aistudio/hadjer-mall-header_e44629df.png"
              alt={t("brandHomeAria")}
              className="block h-16 w-auto max-w-full object-contain sm:h-20"
            />
          </Link>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <LoaderCircle className="size-4 animate-spin text-gold" />
            <span>{t("openingDashboardLoader")}</span>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      className="paper-texture relative flex min-h-screen items-center justify-center px-4 pt-16 pb-10 sm:py-10"
      dir={dir}
    >
      <Link
        to="/"
        aria-label={t("backToStore")}
        className="absolute start-4 top-4 inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background/90 px-3 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-gold/60 hover:bg-muted/60"
      >
        <BackIcon className="size-4 shrink-0" aria-hidden="true" />
        <span>{t("backToStore")}</span>
      </Link>
      <div className="absolute end-4 top-4">
        <LanguageMenuButton />
      </div>
      <div className="w-full max-w-md">
        <div className="text-center">
          <Link
            to="/"
            aria-label={t("brandHomeAria")}
            className="inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90"
          >
            <img
              src="/assets/aistudio/hadjer-mall-header_e44629df.png"
              alt={t("brandHomeAria")}
              className="block h-16 w-auto max-w-full object-contain sm:h-20"
            />
          </Link>
        </div>
        <div className="mt-8 rounded-3xl border border-gold/30 bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-champagne/40 text-gold">
            <LockKeyhole className="size-5" />
          </span>
          <h1 className="mt-5 text-center text-xl font-semibold">{t("adminPortalTitle")}</h1>
          <p className="mt-2 text-center text-xs leading-6 text-muted-foreground">
            {t("adminPortalSub")}
          </p>

          {isPreviewBypass && (
            <div className="mt-4 rounded-xl border border-gold/40 bg-champagne/20 px-3.5 py-2.5 text-[11px] leading-5 text-foreground">
              <span className="inline-flex items-center gap-1.5 font-bold text-ink">
                <ShieldCheck className="size-3.5 text-gold" /> {t("previewModeBadge")}
              </span>
              <p className="mt-0.5 text-muted-foreground">{t("previewModeDesc")}</p>
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-1 rounded-full bg-muted p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setLoginMode("mall_owner")}
              className={cn(
                "rounded-full py-2 transition-colors",
                loginMode === "mall_owner" ? "bg-ink text-champagne" : "text-muted-foreground",
              )}
            >
              {t("mallOwnerTab")}
            </button>
            <button
              type="button"
              onClick={() => setLoginMode("shop")}
              className={cn(
                "inline-flex items-center justify-center gap-1 rounded-full py-2 transition-colors",
                loginMode === "shop" ? "bg-ink text-champagne" : "text-muted-foreground",
              )}
            >
              <Store className="size-3.5" /> {t("shopDashboardTab")}
            </button>
          </div>

          {loginMode === "mall_owner" ? (
            isPreviewBypass ? (
              <div className="mt-6 space-y-4">
                <p className="text-center text-xs leading-6 text-muted-foreground">
                  {t("previewDirectEntryHint")}
                </p>
                {previewEnterMutation.isError && (
                  <p
                    role="alert"
                    className="rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive"
                  >
                    {previewEnterMutation.error instanceof Error
                      ? previewEnterMutation.error.message
                      : t("openingDashboardLoader")}
                  </p>
                )}
                <Button
                  type="button"
                  size="lg"
                  disabled={previewEnterMutation.isPending}
                  onClick={() => previewEnterMutation.mutate()}
                  className="h-12 w-full rounded-full border border-gold/55 bg-ink text-champagne"
                >
                  {previewEnterMutation.isPending ? (
                    <>
                      <LoaderCircle className="animate-spin" /> {t("enteringLoader")}
                    </>
                  ) : (
                    t("enterMallOwnerDashboard")
                  )}
                </Button>
              </div>
            ) : isEnvPasswordLocked ? (
              <div
                role="alert"
                data-testid="admin-env-locked"
                className="mt-6 space-y-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-center"
              >
                <p className="text-sm font-bold text-destructive">
                  {locale === "fr"
                    ? "Accès verrouillé"
                    : locale === "en"
                      ? "Admin access locked"
                      : locale === "tr"
                        ? "Yönetici girişi kilitli"
                        : locale === "zh"
                          ? "管理员登录已锁定"
                          : "الدخول مغلق"}
                </p>
                <p className="text-xs leading-6 text-foreground">
                  {locale === "fr"
                    ? "Le mot de passe administrateur doit être défini uniquement dans les variables d'environnement du serveur (ADMIN_PANEL ou ADMIN_PANEL_PASSWORD)."
                    : locale === "en"
                      ? "Admin password must be configured exclusively via server environment variables (ADMIN_PANEL or ADMIN_PANEL_PASSWORD). UI setup is disabled."
                      : locale === "tr"
                        ? "Yönetici şifresi yalnızca sunucu ortam değişkenlerinden (ADMIN_PANEL veya ADMIN_PANEL_PASSWORD) ayarlanmalıdır. Arayüzden şifre belirleme kapalıdır."
                        : locale === "zh"
                          ? "正式环境中管理员密码仅支持通过服务器环境变量（ADMIN_PANEL 或 ADMIN_PANEL_PASSWORD）配置，已禁用从页面设置密码。"
                          : "تعيين كلمة سر المدير من الواجهة معطل في النسخة المنشورة. يجب ضبطها من متغيرات البيئة فقط (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD)، ويبقى الدخول مغلقاً حتى يتم ضبطها."}
                </p>
              </div>
            ) : (
              <form onSubmit={submitOwner} className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="admin-password">{t("adminPasswordLabel")}</Label>
                  <div className="relative">
                    <KeyRound className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="admin-password"
                      type="password"
                      required
                      minLength={4}
                      autoComplete="current-password"
                      dir="ltr"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className={cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3")}
                      placeholder="••••••••"
                    />
                  </div>
                  <p className="text-[11px] leading-5 text-muted-foreground">
                    {t("mallOwnerIsolationNote")}
                  </p>
                </div>
                {ownerLogin.isError && (
                  <p
                    role="alert"
                    className="rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive"
                  >
                    {ownerLogin.error instanceof Error
                      ? ownerLogin.error.message
                      : t("enterAsMallOwner")}
                  </p>
                )}
                <Button
                  type="submit"
                  size="lg"
                  disabled={ownerLogin.isPending}
                  className="h-12 w-full rounded-full bg-ink text-ink-foreground"
                >
                  {ownerLogin.isPending ? (
                    <>
                      <LoaderCircle className="animate-spin" /> {t("verifyingLoader")}
                    </>
                  ) : (
                    t("enterAsMallOwner")
                  )}
                </Button>
              </form>
            )
          ) : (
            <form onSubmit={submitStaff} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="staff-username">{t("staffUsernameLabel")}</Label>
                <div className="relative">
                  <User className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="staff-username"
                    required
                    autoComplete="username"
                    dir="ltr"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className={cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3")}
                    placeholder="shop_manager"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-password">{t("passwordLabel")}</Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="staff-password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="current-password"
                    dir="ltr"
                    value={staffPassword}
                    onChange={(e) => setStaffPassword(e.target.value)}
                    className={cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3")}
                    placeholder="••••••••"
                  />
                </div>
              </div>
              {staffLogin.isError && (
                <p
                  role="alert"
                  className="rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive"
                >
                  {staffLogin.error instanceof Error
                    ? staffLogin.error.message
                    : t("enterShopDashboard")}
                </p>
              )}
              <Button
                type="submit"
                size="lg"
                disabled={staffLogin.isPending}
                className="h-12 w-full rounded-full bg-ink text-ink-foreground"
              >
                {staffLogin.isPending ? (
                  <>
                    <LoaderCircle className="animate-spin" /> {t("verifyingLoader")}
                  </>
                ) : (
                  t("enterShopDashboard")
                )}
              </Button>
            </form>
          )}
        </div>
        <Button asChild variant="ghost" className="mt-5 w-full rounded-full text-muted-foreground">
          <Link to="/">
            <BackIcon /> {t("backToStore")}
          </Link>
        </Button>
      </div>
    </main>
  );
}
