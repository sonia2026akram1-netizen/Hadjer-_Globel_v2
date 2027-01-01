import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  LoaderCircle,
  ShieldCheck,
  User,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { Product } from "@/lib/catalog";
import {
  loginStaffAccount,
  logoutCommerceSession,
  resetMerchantPassword,
  restoreCommerceSession,
} from "@/lib/commerce.functions";
import type { PublicSessionInfo } from "@/lib/commerce-shared";
import {
  acceptMerchantLegalTerms,
  getMerchantLegalConsentStatus,
} from "@/lib/legal-consents.functions";
import type { LegalConsentRecord } from "@/lib/legal-consents.server";
import {
  PRIVACY_DOCUMENT,
  PRIVACY_VERSION,
  TERMS_DOCUMENT,
  TERMS_VERSION,
} from "@/lib/legal-texts";
import { setPendingMallOwnerSession } from "@/lib/session-handoff";
import { AdminDashboard } from "@/components/admin-dashboard";
import { LanguageMenuButton } from "@/components/language-menu-button";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/merchant")({
  component: MerchantPortalPage,
  head: () => ({
    meta: [
      { title: "دخول التجار | هاجر مول العالمي" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
});

function MerchantPortalPage() {
  const { locale, dir, t } = useLanguage();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [session, setSession] = useState<PublicSessionInfo | null>(null);
  const [products, setProducts] = useState<Product[]>([]);

  // Recovery / Reset mode states
  const [isResetMode, setIsResetMode] = useState(false);
  const [resetUsername, setResetUsername] = useState("");
  const [resetRecoveryCode, setResetRecoveryCode] = useState("");
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  const [showResetRecoveryCode, setShowResetRecoveryCode] = useState(false);
  const [showResetNewPassword, setShowResetNewPassword] = useState(false);
  const [resetSuccess, setResetSuccess] = useState("");
  const [resetError, setResetError] = useState("");

  const [consentChecked, setConsentChecked] = useState(false);
  const [consentRequired, setConsentRequired] = useState(false);
  const [consentAccepting, setConsentAccepting] = useState(false);
  const [latestConsent, setLatestConsent] = useState<LegalConsentRecord | null>(null);

  const loginFn = useServerFn(loginStaffAccount);
  const logoutFn = useServerFn(logoutCommerceSession);
  const restoreFn = useServerFn(restoreCommerceSession);
  const resetFn = useServerFn(resetMerchantPassword);
  const consentStatusFn = useServerFn(getMerchantLegalConsentStatus);
  const acceptConsentFn = useServerFn(acceptMerchantLegalTerms);

  const verifyConsentForSession = async (nextSession: PublicSessionInfo) => {
    if (nextSession.role === "mall_owner") {
      setConsentRequired(false);
      setConsentChecked(true);
      return;
    }
    try {
      const status = await consentStatusFn({ data: { token: nextSession.token } });
      setLatestConsent(status.latestConsent);
      setConsentRequired(!status.acceptedCurrentVersion);
    } catch {
      // Fail gracefully by requiring confirmation without crashing
      setLatestConsent(null);
      setConsentRequired(true);
    } finally {
      setConsentChecked(true);
    }
  };

  useEffect(() => {
    let active = true;
    void restoreFn()
      .then(async (res) => {
        if (!active || !res.session) return;
        if (res.session.role === "mall_owner") {
          setPendingMallOwnerSession(res.session);
          void navigate({ to: "/admin" });
          return;
        }
        setSession(res.session);
        setProducts(res.products);
        await verifyConsentForSession(res.session);
      })
      .catch(() => {
        // Ignore missing/expired cookie and show clean login form
      });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loginMutation = useMutation({
    mutationFn: loginFn,
    onSuccess: async (res) => {
      setPassword("");
      if (res.session.role === "mall_owner") {
        setPendingMallOwnerSession(res.session);
        void navigate({ to: "/admin" });
        return;
      }
      setConsentChecked(false);
      setSession(res.session);
      setProducts(res.products);
      await verifyConsentForSession(res.session);
    },
  });

  const resetMutation = useMutation({
    mutationFn: resetFn,
    onSuccess: (res) => {
      setResetSuccess(res.message || t("merchantResetSuccessNotice"));
      setUsername(resetUsername);
      setPassword("");
      setResetRecoveryCode("");
      setResetNewPassword("");
      setResetConfirmPassword("");
      setResetError("");
      setIsResetMode(false);
    },
    onError: (err) => {
      setResetError(err instanceof Error ? err.message : "تعذر استرجاع كلمة المرور");
    },
  });

  const handleLogout = () => {
    if (session?.token) {
      void logoutFn({ data: { token: session.token } }).catch(() => {});
    }
    setSession(null);
    setProducts([]);
    setPassword("");
    setConsentChecked(false);
    setConsentRequired(false);
    setLatestConsent(null);
  };

  const handleAcceptTerms = async () => {
    if (!session || consentAccepting) return;
    setConsentAccepting(true);
    try {
      const res = await acceptConsentFn({ data: { token: session.token } });
      if (res.record) {
        setLatestConsent(res.record);
      } else {
        setLatestConsent({
          termsVersion: TERMS_VERSION,
          privacyVersion: PRIVACY_VERSION,
          acceptedAt: new Date().toISOString(),
        });
      }
      setConsentRequired(false);
    } catch {
      // Allow retry without crashing
    } finally {
      setConsentAccepting(false);
    }
  };

  if (session) {
    if (!consentChecked) {
      return (
        <main
          dir={dir}
          className="flex min-h-screen items-center justify-center bg-[#FAF8F5] text-[#0B132B]"
        >
          <LoaderCircle className="size-7 animate-spin text-[#C8A24A]" aria-label="جاري التحقق" />
        </main>
      );
    }

    if (consentRequired && session.role !== "mall_owner") {
      return (
        <main dir={dir} className="min-h-screen bg-[#FAF8F5]">
          <Dialog open onOpenChange={() => {}}>
            <DialogContent
              dir={dir}
              data-testid="merchant-legal-consent-dialog"
              onEscapeKeyDown={(event) => event.preventDefault()}
              onPointerDownOutside={(event) => event.preventDefault()}
              className="mx-auto w-[calc(100vw-2rem)] max-w-[420px] rounded-3xl border border-[#C8A24A]/55 bg-[#FAF8F5] p-6 text-[#0B132B] shadow-2xl [&>button]:hidden"
            >
              <DialogHeader className="text-start">
                <DialogTitle className="flex items-center gap-2 text-lg font-extrabold text-[#0B132B]">
                  <ShieldCheck className="size-5 shrink-0 text-[#C8A24A]" />
                  <span>تحديث الشروط</span>
                </DialogTitle>
                <DialogDescription className="pt-1 text-xs leading-relaxed text-[#0B132B]/75">
                  قبل الدخول إلى لوحة التاجر، يرجى الاطلاع والموافقة على النسخة الحالية من شروط
                  الاستخدام وسياسة الخصوصية ({TERMS_VERSION}).
                </DialogDescription>
              </DialogHeader>

              <div className="mt-2 space-y-2 rounded-2xl border border-[#C8A24A]/25 bg-white p-3.5 text-xs leading-relaxed text-[#0B132B]/80">
                <p>{TERMS_DOCUMENT.summary}</p>
                <p>{PRIVACY_DOCUMENT.summary}</p>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-4 text-xs font-bold">
                <a
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8C6D1F] underline underline-offset-2 hover:text-[#0B132B]"
                >
                  قراءة الشروط
                </a>
                <a
                  href="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8C6D1F] underline underline-offset-2 hover:text-[#0B132B]"
                >
                  قراءة سياسة الخصوصية
                </a>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <Button
                  type="button"
                  disabled={consentAccepting}
                  data-testid="merchant-accept-legal-btn"
                  onClick={() => void handleAcceptTerms()}
                  className="h-11 w-full rounded-full border border-[#C8A24A] bg-[#0B132B] text-sm font-bold text-[#F5D77F] hover:bg-[#162447]"
                >
                  {consentAccepting ? (
                    <LoaderCircle className="size-4 animate-spin text-[#F5D77F]" />
                  ) : (
                    "أوافق على الشروط"
                  )}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleLogout}
                  className="h-9 w-full rounded-full text-xs text-muted-foreground hover:text-destructive"
                >
                  تسجيل الخروج
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </main>
      );
    }

    return (
      <AdminDashboard
        initialProducts={products}
        session={session}
        onLogout={handleLogout}
        legalConsent={latestConsent}
      />
    );
  }

  const submitLogin = (event: FormEvent) => {
    event.preventDefault();
    loginMutation.mutate({ data: { username, password } });
  };

  const submitReset = (event: FormEvent) => {
    event.preventDefault();
    setResetError("");
    if (resetNewPassword.length < 8) {
      setResetError(
        locale === "ar"
          ? "كلمة المرور يجب أن لا تقل عن 8 أحرف"
          : "Password must be at least 8 characters long",
      );
      return;
    }
    if (resetNewPassword !== resetConfirmPassword) {
      setResetError(
        locale === "ar" ? "كلمتا المرور غير متطابقتين" : "Passwords do not match",
      );
      return;
    }
    resetMutation.mutate({
      data: {
        username: resetUsername,
        recoveryCode: resetRecoveryCode,
        newPassword: resetNewPassword,
      },
    });
  };

  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;

  return (
    <main
      className="paper-texture relative flex min-h-screen items-center justify-center px-4 pt-16 pb-10 sm:py-10"
      dir={dir}
      lang={locale}
    >
      <Link
        to="/"
        data-testid="merchant-back-home-btn"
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
            data-testid="merchant-logo-home-link"
            aria-label={t("brandHomeAria")}
            className="inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring"
          >
            <span className="logo-wave-wrap max-w-full">
              <img
                src="/assets/aistudio/hadjer-mall-header_e44629df.png"
                alt={t("brandHomeAria")}
                className="block h-16 w-auto max-w-full object-contain sm:h-20"
              />
              <span aria-hidden="true" className="logo-gleam-overlay" />
            </span>
          </Link>
        </div>

        {isResetMode ? (
          <div className="mt-8 rounded-3xl border border-gold/35 bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
            <h1 className="text-center text-xl font-extrabold text-ink">
              {t("merchantResetPasswordTitle")}
            </h1>
            <p className="mt-2 text-center text-xs leading-6 text-muted-foreground">
              {t("merchantResetPasswordDesc")}
            </p>

            <form onSubmit={submitReset} className="mt-6 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="reset-username">{t("staffUsernameLabel")}</Label>
                <div className="relative">
                  <User className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="reset-username"
                    data-testid="merchant-reset-username"
                    required
                    autoComplete="username"
                    dir="ltr"
                    value={resetUsername}
                    onChange={(e) => setResetUsername(e.target.value)}
                    className={cn("h-11 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3")}
                    placeholder={t("openShopUsernamePlaceholder")}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reset-recovery-code">{t("merchantRecoveryCodeLabel")}</Label>
                <div className="relative">
                  <ShieldCheck className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="reset-recovery-code"
                    data-testid="merchant-reset-recovery-code"
                    required
                    type={showResetRecoveryCode ? "text" : "password"}
                    dir="ltr"
                    value={resetRecoveryCode}
                    onChange={(e) => setResetRecoveryCode(e.target.value)}
                    className={cn("h-11 text-start font-mono", dir === "rtl" ? "pr-10 pl-11" : "pl-10 pr-11")}
                    placeholder={t("merchantRecoveryCodePlaceholder")}
                  />
                  <button
                    type="button"
                    data-testid="merchant-recovery-code-toggle"
                    aria-label={showResetRecoveryCode ? t("hidePasswordAria") : t("showPasswordAria")}
                    onClick={() => setShowResetRecoveryCode((prev) => !prev)}
                    className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showResetRecoveryCode ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reset-new-password">{t("merchantNewPasswordLabel")}</Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="reset-new-password"
                    data-testid="merchant-reset-new-password"
                    type={showResetNewPassword ? "text" : "password"}
                    required
                    minLength={8}
                    dir="ltr"
                    value={resetNewPassword}
                    onChange={(e) => setResetNewPassword(e.target.value)}
                    className={cn("h-11 text-start", dir === "rtl" ? "pr-10 pl-11" : "pl-10 pr-11")}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    data-testid="merchant-new-password-toggle"
                    aria-label={showResetNewPassword ? t("hidePasswordAria") : t("showPasswordAria")}
                    onClick={() => setShowResetNewPassword((prev) => !prev)}
                    className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showResetNewPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="reset-confirm-password">{t("merchantConfirmPasswordLabel")}</Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="reset-confirm-password"
                    data-testid="merchant-reset-confirm-password"
                    type={showResetNewPassword ? "text" : "password"}
                    required
                    minLength={8}
                    dir="ltr"
                    value={resetConfirmPassword}
                    onChange={(e) => setResetConfirmPassword(e.target.value)}
                    className={cn("h-11 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3")}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {resetError && (
                <p
                  role="alert"
                  data-testid="merchant-reset-error"
                  className="rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive"
                >
                  {resetError}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                data-testid="merchant-reset-submit"
                disabled={resetMutation.isPending}
                className="h-11 w-full rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90"
              >
                {resetMutation.isPending ? (
                  <>
                    <LoaderCircle className="animate-spin" /> {t("verifyingLoader")}
                  </>
                ) : (
                  t("merchantResetSubmitBtn")
                )}
              </Button>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  data-testid="merchant-reset-back-btn"
                  onClick={() => {
                    setIsResetMode(false);
                    setResetError("");
                  }}
                  className="text-xs font-semibold text-muted-foreground hover:text-foreground"
                >
                  {t("authBackToSignIn")}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-gold/35 bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
            <h1 className="text-center text-xl font-extrabold text-ink">
              {t("merchantPortalTitle")}
            </h1>
            <p className="mt-2 text-center text-xs leading-6 text-muted-foreground">
              {t("merchantPortalSub")}
            </p>

            {resetSuccess && (
              <div
                role="status"
                data-testid="merchant-reset-success-banner"
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-bold leading-5 text-emerald-700"
              >
                <Check className="size-4 shrink-0 text-emerald-600" />
                <span>{resetSuccess}</span>
              </div>
            )}

            <form onSubmit={submitLogin} className="mt-6 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="merchant-username">{t("staffUsernameLabel")}</Label>
                <div className="relative">
                  <User className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="merchant-username"
                    data-testid="merchant-login-username"
                    required
                    autoComplete="username"
                    dir="ltr"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className={cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3")}
                    placeholder={t("openShopUsernamePlaceholder")}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="merchant-password">{t("passwordLabel")}</Label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="merchant-password"
                    data-testid="merchant-login-password"
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={6}
                    autoComplete="current-password"
                    dir="ltr"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-11" : "pl-10 pr-11")}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    data-testid="merchant-password-toggle"
                    aria-label={showPassword ? t("hidePasswordAria") : t("showPasswordAria")}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    data-testid="merchant-forgot-password-btn"
                    onClick={() => {
                      setIsResetMode(true);
                      setResetUsername(username);
                      setResetError("");
                      setResetSuccess("");
                    }}
                    className="text-xs font-semibold text-gold hover:underline focus-visible:outline-none"
                  >
                    {t("merchantForgotPassword")}
                  </button>
                </div>
              </div>

              {loginMutation.isError && (
                <p
                  role="alert"
                  data-testid="merchant-login-error"
                  className="rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive"
                >
                  {loginMutation.error instanceof Error
                    ? loginMutation.error.message
                    : t("enterShopDashboard")}
                </p>
              )}

              <Button
                type="submit"
                size="lg"
                data-testid="merchant-login-submit"
                disabled={loginMutation.isPending}
                className="h-12 w-full rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90"
              >
                {loginMutation.isPending ? (
                  <>
                    <LoaderCircle className="animate-spin" /> {t("verifyingLoader")}
                  </>
                ) : (
                  t("enterShopDashboard")
                )}
              </Button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
