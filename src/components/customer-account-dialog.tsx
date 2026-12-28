import { LoaderCircle, LockKeyhole, LogOut, ShieldCheck, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { requestPasswordReset, signInCustomer, signUpCustomer } from "@/lib/supabase-chat";
import { cn } from "@/lib/utils";
import { useCustomerAuth } from "./customer-auth-provider";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";

type AuthMode = "signin" | "signup" | "forgot";

export function CustomerAccountDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { locale, dir, t } = useLanguage();
  const { user, customerName, configured, loading, signOut } = useCustomerAuth();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);
    setResetSent(false);
    setSubmitting(true);
    try {
      if (mode === "signup") {
        await signUpCustomer({ name, email, password, locale });
        setPassword("");
        onOpenChange(false);
      } else if (mode === "signin") {
        await signInCustomer({ email, password, locale });
        setPassword("");
        onOpenChange(false);
      } else {
        await requestPasswordReset(email, locale);
        setResetSent(true);
        toast.success(t("authResetLinkSent"));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t("authGenericError"));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success(t("authSignedOutToast"));
      onOpenChange(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("authGenericError"));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={dir}
        className="w-[95vw] max-w-md mx-auto sm:max-w-sm overflow-y-auto overflow-x-hidden rounded-3xl border-gold/45 bg-background p-0 shadow-2xl"
      >
        <DialogHeader className="border-b border-gold/30 bg-ink px-5 py-4 text-start text-champagne">
          <DialogTitle className="flex items-center gap-2 text-base font-extrabold text-champagne">
            <UserRound className="size-5 text-gold" />
            <span>{user ? t("accountModalTitle") : t("menuMyAccount")}</span>
          </DialogTitle>
          <DialogDescription className="text-xs text-champagne/80">
            {user
              ? t("accountModalSignedInDesc")
              : mode === "forgot"
                ? t("authForgotPasswordDesc")
                : t("authChatGateDesc")}
          </DialogDescription>
        </DialogHeader>

        <div className="p-5">
          {!configured ? (
            <div className="flex flex-col items-center py-4 text-center">
              <span className="grid size-12 place-items-center rounded-full border border-gold/40 bg-champagne/25">
                <LockKeyhole className="size-5 text-gold" />
              </span>
              <p className="mt-3 text-sm font-extrabold text-ink">
                {t("authSupabaseNotConfiguredTitle")}
              </p>
              <p className="mt-1.5 text-xs leading-6 text-muted-foreground">
                {t("authSupabaseNotConfiguredDesc")}
              </p>
            </div>
          ) : loading ? (
            <div className="grid min-h-[160px] place-items-center">
              <LoaderCircle className="size-6 animate-spin text-gold" />
            </div>
          ) : user ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-2xl border border-gold/35 bg-champagne/20 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-champagne">
                  <UserRound className="size-5 text-gold" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold text-muted-foreground">
                    {t("authSignedInAs")}
                  </p>
                  <p className="truncate text-sm font-extrabold text-ink">
                    {customerName || t("accountModalTitle")}
                  </p>
                </div>
              </div>
              <p className="flex items-center gap-2 text-[11px] leading-5 text-muted-foreground">
                <ShieldCheck className="size-4 shrink-0 text-gold" />
                <span>{t("authPrivacyNote")}</span>
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => void handleSignOut()}
                className="h-11 w-full gap-2 rounded-full border-border text-xs font-bold hover:border-red-300 hover:bg-red-50 hover:text-red-700"
              >
                <LogOut className="size-4" />
                <span>{t("authSignOutBtn")}</span>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {mode !== "forgot" && (
                <div className="grid grid-cols-2 gap-1 rounded-full border border-gold/35 bg-muted/40 p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signin");
                      setError(null);
                    }}
                    className={cn(
                      "rounded-full py-2 text-xs font-bold transition",
                      mode === "signin"
                        ? "bg-ink text-champagne shadow-xs"
                        : "text-muted-foreground hover:text-ink",
                    )}
                  >
                    {t("authTabSignIn")}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signup");
                      setError(null);
                    }}
                    className={cn(
                      "rounded-full py-2 text-xs font-bold transition",
                      mode === "signup"
                        ? "bg-ink text-champagne shadow-xs"
                        : "text-muted-foreground hover:text-ink",
                    )}
                  >
                    {t("authTabSignUp")}
                  </button>
                </div>
              )}

              <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
                {mode === "signup" && (
                  <div className="space-y-1">
                    <label htmlFor="acct-auth-name" className="text-[11px] font-bold text-ink">
                      {t("authNameLabel")}
                    </label>
                    <Input
                      id="acct-auth-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t("authNamePlaceholder")}
                      className="h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label htmlFor="acct-auth-email" className="text-[11px] font-bold text-ink">
                    {t("authEmailLabel")}
                  </label>
                  <Input
                    id="acct-auth-email"
                    type="email"
                    required
                    dir="ltr"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("authEmailPlaceholder")}
                    className="h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
                  />
                </div>

                {mode !== "forgot" && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="acct-auth-password"
                        className="text-[11px] font-bold text-ink"
                      >
                        {t("authPasswordLabel")}
                      </label>
                      {mode === "signin" && (
                        <button
                          type="button"
                          onClick={() => {
                            setMode("forgot");
                            setError(null);
                            setResetSent(false);
                          }}
                          className="text-[11px] font-semibold text-gold hover:underline"
                        >
                          {t("authForgotPasswordLink")}
                        </button>
                      )}
                    </div>
                    <Input
                      id="acct-auth-password"
                      type="password"
                      required
                      minLength={mode === "signup" ? 6 : 1}
                      dir="ltr"
                      autoComplete={mode === "signup" ? "new-password" : "current-password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={t("authPasswordPlaceholder")}
                      className="h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
                    />
                  </div>
                )}

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-700"
                  >
                    {error}
                  </p>
                )}

                {resetSent && (
                  <p
                    role="status"
                    className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-800"
                  >
                    {t("authResetLinkSent")}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={submitting}
                  className="h-11 w-full rounded-full border-2 border-gold bg-ink text-xs font-extrabold text-champagne shadow-md transition hover:bg-ink/90"
                >
                  {submitting && <LoaderCircle className="me-2 size-4 animate-spin text-gold" />}
                  {mode === "signup"
                    ? t("authTabSignUp")
                    : mode === "signin"
                      ? t("authTabSignIn")
                      : t("authSendResetLinkBtn")}
                </Button>

                {mode === "forgot" && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signin");
                      setError(null);
                      setResetSent(false);
                    }}
                    className="block w-full text-center text-[11px] font-semibold text-muted-foreground hover:text-ink"
                  >
                    {t("authBackToSignIn")}
                  </button>
                )}
              </form>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
