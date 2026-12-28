import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Eye, EyeOff, KeyRound, LoaderCircle, User } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import type { Product } from "@/lib/catalog";
import {
  loginStaffAccount,
  logoutCommerceSession,
  restoreCommerceSession,
} from "@/lib/commerce.functions";
import type { PublicSessionInfo } from "@/lib/commerce-shared";
import { setPendingMallOwnerSession } from "@/lib/session-handoff";
import { AdminDashboard } from "@/components/admin-dashboard";
import { LanguageMenuButton } from "@/components/language-menu-button";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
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

  const loginFn = useServerFn(loginStaffAccount);
  const logoutFn = useServerFn(logoutCommerceSession);
  const restoreFn = useServerFn(restoreCommerceSession);

  useEffect(() => {
    let active = true;
    void restoreFn()
      .then((res) => {
        if (!active || !res.session) return;
        if (res.session.role === "mall_owner") {
          setPendingMallOwnerSession(res.session);
          void navigate({ to: "/admin" });
          return;
        }
        setSession(res.session);
        setProducts(res.products);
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
    onSuccess: (res) => {
      setPassword("");
      if (res.session.role === "mall_owner") {
        setPendingMallOwnerSession(res.session);
        void navigate({ to: "/admin" });
        return;
      }
      setSession(res.session);
      setProducts(res.products);
    },
  });

  const handleLogout = () => {
    if (session?.token) {
      void logoutFn({ data: { token: session.token } }).catch(() => {});
    }
    setSession(null);
    setProducts([]);
    setPassword("");
  };

  if (session) {
    return <AdminDashboard initialProducts={products} session={session} onLogout={handleLogout} />;
  }

  const submitLogin = (event: FormEvent) => {
    event.preventDefault();
    loginMutation.mutate({ data: { username, password } });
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
        <div className="mt-8 rounded-3xl border border-gold/35 bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
          <h1 className="text-center text-xl font-extrabold text-ink">
            {t("merchantPortalTitle")}
          </h1>
          <p className="mt-2 text-center text-xs leading-6 text-muted-foreground">
            {t("merchantPortalSub")}
          </p>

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

        <Button asChild variant="ghost" className="mt-5 w-full rounded-full text-muted-foreground">
          <Link to="/">
            <BackIcon /> {t("backToStore")}
          </Link>
        </Button>
      </div>
    </main>
  );
}
