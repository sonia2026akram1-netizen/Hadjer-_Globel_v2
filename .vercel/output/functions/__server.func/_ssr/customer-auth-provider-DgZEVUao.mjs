import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as useLanguage, t as Button } from "./button-DjIwipUS.mjs";
import { t as KeyRound } from "../_libs/lucide-react28.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as Input, r as DialogDescription, t as Dialog } from "./input-DopGhoK-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as isSupabaseConfigured } from "./supabase-env-CywJQ313.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/customer-auth-provider-DgZEVUao.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CustomerAuthContext = (0, import_react.createContext)({
	user: null,
	customerName: "",
	loading: false,
	configured: false,
	isPasswordRecovery: false,
	signOut: async () => {},
	refreshProfile: async () => {}
});
function CustomerAuthProvider({ children }) {
	const { locale, t } = useLanguage();
	const configured = (0, import_react.useMemo)(() => isSupabaseConfigured(), []);
	const [user, setUser] = (0, import_react.useState)(null);
	const [customerName, setCustomerName] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(configured);
	const [isPasswordRecovery, setIsPasswordRecovery] = (0, import_react.useState)(false);
	const [newPassword, setNewPassword] = (0, import_react.useState)("");
	const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
	const [updatingPassword, setUpdatingPassword] = (0, import_react.useState)(false);
	const loadName = (0, import_react.useCallback)(async (nextUser) => {
		if (!nextUser) {
			setCustomerName("");
			return;
		}
		const { getCustomerDisplayName } = await import("./supabase-chat--Cv4ttaS.mjs").then((n) => n.f).then((n) => n.f);
		const name = await getCustomerDisplayName(nextUser, "");
		setCustomerName(name);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!configured) {
			setLoading(false);
			return;
		}
		let active = true;
		let unsubscribe;
		import("./client-D6TnGLxp.mjs").then((n) => n.t).then((n) => n.t).then(({ supabase }) => {
			if (!active) return;
			supabase.auth.getSession().then(({ data }) => {
				if (!active) return;
				const sessionUser = data.session?.user ?? null;
				setUser(sessionUser);
				setLoading(false);
				loadName(sessionUser);
			}).catch(() => {
				if (!active) return;
				setLoading(false);
			});
			const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
				if (!active) return;
				const nextUser = session?.user ?? null;
				setUser(nextUser);
				setLoading(false);
				if (event === "PASSWORD_RECOVERY") setIsPasswordRecovery(true);
				if (event === "SIGNED_OUT") {
					setCustomerName("");
					setIsPasswordRecovery(false);
				} else loadName(nextUser);
			});
			unsubscribe = () => listener.subscription.unsubscribe();
		}).catch(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
			unsubscribe?.();
		};
	}, [configured, loadName]);
	const signOut = (0, import_react.useCallback)(async () => {
		if (configured) {
			const { signOutSupabase } = await import("./supabase-chat--Cv4ttaS.mjs").then((n) => n.f).then((n) => n.f);
			await signOutSupabase();
		}
		setUser(null);
		setCustomerName("");
		setIsPasswordRecovery(false);
	}, [configured]);
	const refreshProfile = (0, import_react.useCallback)(async () => {
		await loadName(user);
	}, [loadName, user]);
	const handleUpdatePassword = async (event) => {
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
			const { updateSupabasePassword } = await import("./supabase-chat--Cv4ttaS.mjs").then((n) => n.f).then((n) => n.f);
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
	const value = (0, import_react.useMemo)(() => ({
		user,
		customerName,
		loading,
		configured,
		isPasswordRecovery,
		signOut,
		refreshProfile
	}), [
		user,
		customerName,
		loading,
		configured,
		isPasswordRecovery,
		signOut,
		refreshProfile
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CustomerAuthContext.Provider, {
		value,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: isPasswordRecovery,
			onOpenChange: setIsPasswordRecovery,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				dir: locale === "ar" ? "rtl" : "ltr",
				className: "w-[95vw] max-w-md mx-auto sm:max-w-sm rounded-3xl border-gold/45 bg-background p-5 sm:p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "text-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "flex items-center gap-2 text-base font-extrabold text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("authResetNewPasswordTitle") })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-xs text-muted-foreground",
						children: t("authResetNewPasswordDesc")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleUpdatePassword,
					className: "mt-3 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "password",
							value: newPassword,
							onChange: (e) => setNewPassword(e.target.value),
							placeholder: t("authNewPasswordPlaceholder"),
							autoComplete: "new-password",
							required: true,
							minLength: 6,
							className: "h-11 rounded-xl border-gold/40 text-base sm:text-sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "password",
							value: confirmPassword,
							onChange: (e) => setConfirmPassword(e.target.value),
							placeholder: t("authConfirmPasswordPlaceholder"),
							autoComplete: "new-password",
							required: true,
							minLength: 6,
							className: "h-11 rounded-xl border-gold/40 text-base sm:text-sm"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							disabled: updatingPassword,
							className: "h-11 w-full rounded-full border border-gold bg-ink text-sm font-bold text-champagne hover:bg-ink/90",
							children: [updatingPassword && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "me-2 size-4 animate-spin text-gold" }), t("authSaveNewPasswordBtn")]
						})
					]
				})]
			})
		})]
	});
}
function useCustomerAuth() {
	return (0, import_react.useContext)(CustomerAuthContext);
}
//#endregion
export { useCustomerAuth as n, CustomerAuthProvider as t };
