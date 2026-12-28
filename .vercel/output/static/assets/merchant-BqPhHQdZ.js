import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { Et as require_jsx_runtime, J as cn, Ot as require_react, q as Button, rt as useLanguage } from "./dist-CVSYuQSx.js";
import { n as useServerFn } from "./createServerFn-qEt8mvKK.js";
import { t as Link } from "./link-B7VqbjB3.js";
import { t as useNavigate } from "./useNavigate-CWQR1hmi.js";
import { t as useMutation } from "./useMutation-DYsVxLCb.js";
import { a as User, r as setPendingMallOwnerSession, t as AdminDashboard } from "./admin-dashboard-Bfr67gxk.js";
import { B as EyeOff, D as restoreCommerceSession, S as logoutCommerceSession, x as loginStaffAccount, z as Eye } from "./commerce.functions-D_qFs4Oy.js";
import { G as LoaderCircle, K as KeyRound, _ as LanguageMenuButton, nt as ArrowLeft, tt as ArrowRight, w as Input } from "./index-BCCYsoId.js";
import { t as Label } from "./label-DCLfa-O2.js";
//#region src/routes/merchant.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MerchantPortalPage() {
	const { locale, dir, t } = useLanguage();
	const navigate = useNavigate();
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [session, setSession] = (0, import_react.useState)(null);
	const [products, setProducts] = (0, import_react.useState)([]);
	const loginFn = useServerFn(loginStaffAccount);
	const logoutFn = useServerFn(logoutCommerceSession);
	const restoreFn = useServerFn(restoreCommerceSession);
	(0, import_react.useEffect)(() => {
		let active = true;
		restoreFn().then((res) => {
			if (!active || !res.session) return;
			if (res.session.role === "mall_owner") {
				setPendingMallOwnerSession(res.session);
				navigate({ to: "/admin" });
				return;
			}
			setSession(res.session);
			setProducts(res.products);
		}).catch(() => {});
		return () => {
			active = false;
		};
	}, []);
	const loginMutation = useMutation({
		mutationFn: loginFn,
		onSuccess: (res) => {
			setPassword("");
			if (res.session.role === "mall_owner") {
				setPendingMallOwnerSession(res.session);
				navigate({ to: "/admin" });
				return;
			}
			setSession(res.session);
			setProducts(res.products);
		}
	});
	const handleLogout = () => {
		if (session?.token) logoutFn({ data: { token: session.token } }).catch(() => {});
		setSession(null);
		setProducts([]);
		setPassword("");
	};
	if (session) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboard, {
		initialProducts: products,
		session,
		onLogout: handleLogout
	});
	const submitLogin = (event) => {
		event.preventDefault();
		loginMutation.mutate({ data: {
			username,
			password
		} });
	};
	const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "paper-texture relative flex min-h-screen items-center justify-center px-4 pt-16 pb-10 sm:py-10",
		dir,
		lang: locale,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
				"data-testid": "merchant-back-home-btn",
				"aria-label": t("backToStore"),
				className: "absolute start-4 top-4 inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background/90 px-3 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-gold/60 hover:bg-muted/60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackIcon, {
					className: "size-4 shrink-0",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("backToStore") })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute end-4 top-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageMenuButton, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-center",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							"data-testid": "merchant-logo-home-link",
							"aria-label": t("brandHomeAria"),
							className: "inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "logo-wave-wrap max-w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
									alt: t("brandHomeAria"),
									className: "block h-16 w-auto max-w-full object-contain sm:h-20"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "logo-gleam-overlay"
								})]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 rounded-3xl border border-gold/35 bg-card p-6 shadow-xl shadow-black/5 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-center text-xl font-extrabold text-ink",
								children: t("merchantPortalTitle")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-center text-xs leading-6 text-muted-foreground",
								children: t("merchantPortalSub")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: submitLogin,
								className: "mt-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "merchant-username",
											children: t("staffUsernameLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "merchant-username",
												"data-testid": "merchant-login-username",
												required: true,
												autoComplete: "username",
												dir: "ltr",
												value: username,
												onChange: (e) => setUsername(e.target.value),
												className: cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3"),
												placeholder: t("openShopUsernamePlaceholder")
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "merchant-password",
											children: t("passwordLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "merchant-password",
													"data-testid": "merchant-login-password",
													type: showPassword ? "text" : "password",
													required: true,
													minLength: 6,
													autoComplete: "current-password",
													dir: "ltr",
													value: password,
													onChange: (e) => setPassword(e.target.value),
													className: cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-11" : "pl-10 pr-11"),
													placeholder: "••••••••"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													"data-testid": "merchant-password-toggle",
													"aria-label": showPassword ? t("hidePasswordAria") : t("showPasswordAria"),
													onClick: () => setShowPassword((prev) => !prev),
													className: "absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground",
													children: showPassword ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EyeOff, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" })
												})
											]
										})]
									}),
									loginMutation.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "alert",
										"data-testid": "merchant-login-error",
										className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
										children: loginMutation.error instanceof Error ? loginMutation.error.message : t("enterShopDashboard")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										size: "lg",
										"data-testid": "merchant-login-submit",
										disabled: loginMutation.isPending,
										className: "h-12 w-full rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90",
										children: loginMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
											" ",
											t("verifyingLoader")
										] }) : t("enterShopDashboard")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						className: "mt-5 w-full rounded-full text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BackIcon, {}),
								" ",
								t("backToStore")
							]
						})
					})
				]
			})
		]
	});
}
//#endregion
export { MerchantPortalPage as component };
