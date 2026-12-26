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
  setupInitialAdminPassword,
} from "@/lib/commerce.functions";
import type { AdminAuthStatus, PublicSessionInfo } from "@/lib/commerce-shared";
import type { Product } from "@/lib/catalog";
import { AdminDashboard } from "@/components/admin-dashboard";
import { MallOwnerDashboard } from "@/components/mall-owner-dashboard";
import { Brand } from "@/components/brand";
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
  const [confirmPassword, setConfirmPassword] = useState("");
  const [setupError, setSetupError] = useState("");
  const [username, setUsername] = useState("");
  const [staffPassword, setStaffPassword] = useState("");
  const [session, setSession] = useState<PublicSessionInfo | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [authStatus, setAuthStatus] = useState<AdminAuthStatus | null>(null);
  const [checkingPreview, setCheckingPreview] = useState(true);
  const [manualLogout, setManualLogout] = useState(false);

  const statusFn = useServerFn(getAdminAuthStatus);
  const previewEnterFn = useServerFn(enterPreviewMallOwnerSession);
  const setupFn = useServerFn(setupInitialAdminPassword);
  const ownerLoginFn = useServerFn(loginOwnerSession);
  const staffLoginFn = useServerFn(loginStaffAccount);
  const logoutFn = useServerFn(logoutCommerceSession);

  useEffect(() => {
    let active = true;
    void statusFn()
      .then(async (res) => {
        if (!active) return;
        setAuthStatus(res);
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

  const setupMutation = useMutation({
    mutationFn: setupFn,
    onSuccess: (res) => {
      setAuthStatus(res.status);
      setSession(res.session);
      setProducts([]);
      setPassword("");
      setConfirmPassword("");
      setSetupError("");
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
  const needsFirstRunSetup =
    authStatus !== null &&
    !isPreviewBypass &&
    !authStatus.envPasswordConfigured &&
    !authStatus.passwordClaimed;

  const submitSetup = (event: FormEvent) => {
    event.preventDefault();
    setSetupError("");
    if (password.trim().length < 8) {
      setSetupError(
        locale === "fr"
          ? "Le mot de passe doit contenir au moins 8 caractères"
          : locale === "en"
            ? "Admin password must be at least 8 characters"
            : "كلمة سر الإدارة يجب أن تكون 8 أحرف على الأقل",
      );
      return;
    }
    if (password !== confirmPassword) {
      setSetupError(
        locale === "fr"
          ? "Les mots de passe ne correspondent pas"
          : locale === "en"
            ? "Passwords do not match"
            : "كلمتا السر غير متطابقتين",
      );
      return;
    }
    setupMutation.mutate({ data: { password } });
  };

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
    setConfirmPassword("");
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
          <Brand />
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
      className="paper-texture relative flex min-h-screen items-center justify-center px-4 py-10"
      dir={dir}
    >
      <div className="absolute end-4 top-4">
        <LanguageMenuButton />
      </div>
      <div className="w-full max-w-md">
        <div className="text-center">
          <Brand />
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
            ) : needsFirstRunSetup ? (
              <form onSubmit={submitSetup} className="mt-6 space-y-4">
                <div className="rounded-xl bg-muted/50 p-3 text-[11px] leading-5 text-muted-foreground">
                  {t("setupAdminPasswordHint")}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="setup-admin-password">{t("newAdminPasswordLabel")}</Label>
                  <div className="relative">
                    <KeyRound className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="setup-admin-password"
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      dir="ltr"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      className="h-12 ps-10 text-start"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="setup-admin-password-confirm">{t("confirmPasswordLabel")}</Label>
                  <div className="relative">
                    <KeyRound className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="setup-admin-password-confirm"
                      type="password"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      dir="ltr"
                      value={confirmPassword}
                      onChange={(event) => setConfirmPassword(event.target.value)}
                      className="h-12 ps-10 text-start"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
                {(setupError || setupMutation.isError) && (
                  <p
                    role="alert"
                    className="rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive"
                  >
                    {setupError ||
                      (setupMutation.error instanceof Error
                        ? setupMutation.error.message
                        : t("savePasswordAndEnter"))}
                  </p>
                )}
                <Button
                  type="submit"
                  size="lg"
                  disabled={setupMutation.isPending}
                  className="h-12 w-full rounded-full bg-ink text-ink-foreground"
                >
                  {setupMutation.isPending ? (
                    <>
                      <LoaderCircle className="animate-spin" /> {t("enteringLoader")}
                    </>
                  ) : (
                    t("savePasswordAndEnter")
                  )}
                </Button>
              </form>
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
                      className="h-12 ps-10 text-start"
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
                    className="h-12 ps-10 text-start"
                    placeholder="shop_manager"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="staff-password">{t("passwordLabel")}</Label>
                <div className="relative">
                  <KeyRound className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="staff-password"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="current-password"
                    dir="ltr"
                    value={staffPassword}
                    onChange={(e) => setStaffPassword(e.target.value)}
                    className="h-12 ps-10 text-start"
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
