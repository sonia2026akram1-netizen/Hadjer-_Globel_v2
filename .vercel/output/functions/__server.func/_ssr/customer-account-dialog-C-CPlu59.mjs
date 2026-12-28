import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-DjIwipUS.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { t as LockKeyhole } from "../_libs/lucide-react30.mjs";
import { t as LogOut } from "../_libs/lucide-react31.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as UserRound } from "../_libs/lucide-react48.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as Input, r as DialogDescription, t as Dialog } from "./input-DopGhoK-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { l as signInCustomer, o as requestPasswordReset, u as signUpCustomer } from "./supabase-chat--Cv4ttaS.mjs";
import { n as useCustomerAuth } from "./customer-auth-provider-DgZEVUao.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/customer-account-dialog-C-CPlu59.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CustomerAccountDialog({ open, onOpenChange }) {
	const { locale, dir, t } = useLanguage();
	const { user, customerName, configured, loading, signOut } = useCustomerAuth();
	const [mode, setMode] = (0, import_react.useState)("signin");
	const [name, setName] = (0, import_react.useState)("");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [resetSent, setResetSent] = (0, import_react.useState)(false);
	const handleSubmit = async (event) => {
		event.preventDefault();
		setError(null);
		setResetSent(false);
		setSubmitting(true);
		try {
			if (mode === "signup") {
				await signUpCustomer({
					name,
					email,
					password,
					locale
				});
				setPassword("");
				onOpenChange(false);
			} else if (mode === "signin") {
				await signInCustomer({
					email,
					password,
					locale
				});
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			dir,
			className: "w-[95vw] max-w-md mx-auto sm:max-w-sm overflow-y-auto overflow-x-hidden rounded-3xl border-gold/45 bg-background p-0 shadow-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
				className: "border-b border-gold/30 bg-ink px-5 py-4 text-start text-champagne",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
					className: "flex items-center gap-2 text-base font-extrabold text-champagne",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: user ? t("accountModalTitle") : t("menuMyAccount") })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "text-xs text-champagne/80",
					children: user ? t("accountModalSignedInDesc") : mode === "forgot" ? t("authForgotPasswordDesc") : t("authChatGateDesc")
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "p-5",
				children: !configured ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col items-center py-4 text-center",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-12 place-items-center rounded-full border border-gold/40 bg-champagne/25",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "size-5 text-gold" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm font-extrabold text-ink",
							children: t("authSupabaseNotConfiguredTitle")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs leading-6 text-muted-foreground",
							children: t("authSupabaseNotConfiguredDesc")
						})
					]
				}) : loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid min-h-[160px] place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-6 animate-spin text-gold" })
				}) : user ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-3 rounded-2xl border border-gold/35 bg-champagne/20 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "grid size-11 shrink-0 place-items-center rounded-full bg-ink text-champagne",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, { className: "size-5 text-gold" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold text-muted-foreground",
									children: t("authSignedInAs")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-extrabold text-ink",
									children: customerName || t("accountModalTitle")
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-2 text-[11px] leading-5 text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 shrink-0 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("authPrivacyNote") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => void handleSignOut(),
							className: "h-11 w-full gap-2 rounded-full border-border text-xs font-bold hover:border-red-300 hover:bg-red-50 hover:text-red-700",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("authSignOutBtn") })]
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [mode !== "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid grid-cols-2 gap-1 rounded-full border border-gold/35 bg-muted/40 p-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setMode("signin");
								setError(null);
							},
							className: cn("rounded-full py-2 text-xs font-bold transition", mode === "signin" ? "bg-ink text-champagne shadow-xs" : "text-muted-foreground hover:text-ink"),
							children: t("authTabSignIn")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => {
								setMode("signup");
								setError(null);
							},
							className: cn("rounded-full py-2 text-xs font-bold transition", mode === "signup" ? "bg-ink text-champagne shadow-xs" : "text-muted-foreground hover:text-ink"),
							children: t("authTabSignUp")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => void handleSubmit(e),
						className: "space-y-3",
						children: [
							mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "acct-auth-name",
									className: "text-[11px] font-bold text-ink",
									children: t("authNameLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "acct-auth-name",
									type: "text",
									required: true,
									minLength: 2,
									maxLength: 80,
									autoComplete: "name",
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: t("authNamePlaceholder"),
									className: "h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "acct-auth-email",
									className: "text-[11px] font-bold text-ink",
									children: t("authEmailLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "acct-auth-email",
									type: "email",
									required: true,
									dir: "ltr",
									autoComplete: "email",
									value: email,
									onChange: (e) => setEmail(e.target.value),
									placeholder: t("authEmailPlaceholder"),
									className: "h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
								})]
							}),
							mode !== "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "acct-auth-password",
										className: "text-[11px] font-bold text-ink",
										children: t("authPasswordLabel")
									}), mode === "signin" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setMode("forgot");
											setError(null);
											setResetSent(false);
										},
										className: "text-[11px] font-semibold text-gold hover:underline",
										children: t("authForgotPasswordLink")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "acct-auth-password",
									type: "password",
									required: true,
									minLength: mode === "signup" ? 6 : 1,
									dir: "ltr",
									autoComplete: mode === "signup" ? "new-password" : "current-password",
									value: password,
									onChange: (e) => setPassword(e.target.value),
									placeholder: t("authPasswordPlaceholder"),
									className: "h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
								})]
							}),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-700",
								children: error
							}),
							resetSent && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "status",
								className: "rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-800",
								children: t("authResetLinkSent")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "submit",
								disabled: submitting,
								className: "h-11 w-full rounded-full border-2 border-gold bg-ink text-xs font-extrabold text-champagne shadow-md transition hover:bg-ink/90",
								children: [submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "me-2 size-4 animate-spin text-gold" }), mode === "signup" ? t("authTabSignUp") : mode === "signin" ? t("authTabSignIn") : t("authSendResetLinkBtn")]
							}),
							mode === "forgot" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setMode("signin");
									setError(null);
									setResetSent(false);
								},
								className: "block w-full text-center text-[11px] font-semibold text-muted-foreground hover:text-ink",
								children: t("authBackToSignIn")
							})
						]
					})]
				})
			})]
		})
	});
}
//#endregion
export { CustomerAccountDialog };
