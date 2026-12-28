import type { User } from "@supabase/supabase-js";
import { KeyRound, LoaderCircle } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { toast } from "sonner";
import { isSupabaseConfigured } from "@/lib/supabase-env";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";

type CustomerAuthContextValue = {
  user: User | null;
  customerName: string;
  loading: boolean;
  configured: boolean;
  isPasswordRecovery: boolean;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const DEFAULT_AUTH_CONTEXT: CustomerAuthContextValue = {
  user: null,
  customerName: "",
  loading: false,
  configured: false,
  isPasswordRecovery: false,
  signOut: async () => {},
  refreshProfile: async () => {},
};

const CustomerAuthContext = createContext<CustomerAuthContextValue>(DEFAULT_AUTH_CONTEXT);

export function CustomerAuthProvider({ children }: { children: ReactNode }) {
  const { locale, t } = useLanguage();
  const configured = useMemo(() => isSupabaseConfigured(), []);
  const [user, setUser] = useState<User | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [loading, setLoading] = useState(configured);
  const [isPasswordRecovery, setIsPasswordRecovery] = useState(false);

  // Recovery dialog state
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const loadName = useCallback(async (nextUser: User | null) => {
    if (!nextUser) {
      setCustomerName("");
      return;
    }
    const { getCustomerDisplayName } = await import("@/lib/supabase-chat");
    const name = await getCustomerDisplayName(nextUser, "");
    setCustomerName(name);
  }, []);

  useEffect(() => {
    if (!configured) {
      setLoading(false);
      return;
    }

    let active = true;
    let unsubscribe: (() => void) | undefined;

    void import("@/integrations/supabase/client")
      .then(({ supabase }) => {
        if (!active) return;

        supabase.auth
          .getSession()
          .then(({ data }) => {
            if (!active) return;
            const sessionUser = data.session?.user ?? null;
            setUser(sessionUser);
            setLoading(false);
            void loadName(sessionUser);
          })
          .catch(() => {
            if (!active) return;
            setLoading(false);
          });

        const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
          if (!active) return;
          const nextUser = session?.user ?? null;
          setUser(nextUser);
          setLoading(false);
          if (event === "PASSWORD_RECOVERY") {
            setIsPasswordRecovery(true);
          }
          if (event === "SIGNED_OUT") {
            setCustomerName("");
            setIsPasswordRecovery(false);
          } else {
            void loadName(nextUser);
          }
        });
        unsubscribe = () => listener.subscription.unsubscribe();
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [configured, loadName]);

  const signOut = useCallback(async () => {
    if (configured) {
      const { signOutSupabase } = await import("@/lib/supabase-chat");
      await signOutSupabase();
    }
    setUser(null);
    setCustomerName("");
    setIsPasswordRecovery(false);
  }, [configured]);

  const refreshProfile = useCallback(async () => {
    await loadName(user);
  }, [loadName, user]);

  const handleUpdatePassword = async (event: FormEvent) => {
    event.preventDefault();
    if (newPassword.length < 6) {
      toast.error(t("authPasswordMinError"));
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error(t("authPasswordMismatch"));
      return;
    }
    setUpdatingPassword(true);
    try {
      const { updateSupabasePassword } = await import("@/lib/supabase-chat");
      await updateSupabasePassword(newPassword, locale);
      setNewPassword("");
      setConfirmPassword("");
      setIsPasswordRecovery(false);
      toast.success(t("authPasswordUpdated"));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("authGenericError"));
    } finally {
      setUpdatingPassword(false);
    }
  };

  const value = useMemo<CustomerAuthContextValue>(
    () => ({
      user,
      customerName,
      loading,
      configured,
      isPasswordRecovery,
      signOut,
      refreshProfile,
    }),
    [user, customerName, loading, configured, isPasswordRecovery, signOut, refreshProfile],
  );

  return (
    <CustomerAuthContext.Provider value={value}>
      {children}
      <Dialog open={isPasswordRecovery} onOpenChange={setIsPasswordRecovery}>
        <DialogContent
          dir={locale === "ar" ? "rtl" : "ltr"}
          className="w-[95vw] max-w-md mx-auto sm:max-w-sm rounded-3xl border-gold/45 bg-background p-5 sm:p-6"
        >
          <DialogHeader className="text-start">
            <DialogTitle className="flex items-center gap-2 text-base font-extrabold text-ink">
              <KeyRound className="size-5 text-gold" />
              <span>{t("authResetNewPasswordTitle")}</span>
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              {t("authResetNewPasswordDesc")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUpdatePassword} className="mt-3 space-y-3">
            <Input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder={t("authNewPasswordPlaceholder")}
              autoComplete="new-password"
              required
              minLength={6}
              className="h-11 rounded-xl border-gold/40 text-base sm:text-sm"
            />
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={t("authConfirmPasswordPlaceholder")}
              autoComplete="new-password"
              required
              minLength={6}
              className="h-11 rounded-xl border-gold/40 text-base sm:text-sm"
            />
            <Button
              type="submit"
              disabled={updatingPassword}
              className="h-11 w-full rounded-full border border-gold bg-ink text-sm font-bold text-champagne hover:bg-ink/90"
            >
              {updatingPassword && <LoaderCircle className="me-2 size-4 animate-spin text-gold" />}
              {t("authSaveNewPasswordBtn")}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </CustomerAuthContext.Provider>
  );
}

export function useCustomerAuth() {
  return useContext(CustomerAuthContext);
}
