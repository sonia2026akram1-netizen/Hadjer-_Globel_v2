import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~_code-Dag81-MN~about-CQqazFyW~admin-BpCWsUB4~help-CPiZirAM~mer~foc2o3zo+[...].mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router2.mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { n as ArrowLeft, t as ArrowRight } from "../_libs/lucide-react2.mjs";
import { r as User } from "../_libs/lucide-react5.mjs";
import { n as EyeOff, t as Eye } from "../_libs/lucide-react23.mjs";
import { t as KeyRound } from "../_libs/lucide-react28.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { o as Input } from "./input-De4MNM-t.mjs";
import { t as Label } from "./label-BIPKV-Kd.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query6.mjs";
import { t as LanguageMenuButton } from "./image-compress-Fjx9r0Rk.mjs";
import { D as restoreCommerceSession, S as logoutCommerceSession, x as loginStaffAccount } from "./commerce.functions-DjsQoeJP.mjs";
import { r as setPendingMallOwnerSession, t as AdminDashboard } from "./admin-dashboard-CISDDWod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/merchant-Bp5x8v_g.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/routes/merchant.tsx?tsr-split=component";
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
	if (session) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AdminDashboard, {
		initialProducts: products,
		session,
		onLogout: handleLogout
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 79,
		columnNumber: 12
	}, this);
	const submitLogin = (event) => {
		event.preventDefault();
		loginMutation.mutate({ data: {
			username,
			password
		} });
	};
	const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
		className: "paper-texture relative flex min-h-screen items-center justify-center px-4 pt-16 pb-10 sm:py-10",
		dir,
		lang: locale,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/",
				"data-testid": "merchant-back-home-btn",
				"aria-label": t("backToStore"),
				className: "absolute start-4 top-4 inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background/90 px-3 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-gold/60 hover:bg-muted/60",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BackIcon, {
					className: "size-4 shrink-0",
					"aria-hidden": "true"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 93,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("backToStore") }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 94,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 92,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "absolute end-4 top-4",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LanguageMenuButton, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 97,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 96,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "text-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
							to: "/",
							"data-testid": "merchant-logo-home-link",
							"aria-label": t("brandHomeAria"),
							className: "inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-ring",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "logo-wave-wrap max-w-full",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
									src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
									alt: t("brandHomeAria"),
									className: "block h-16 w-auto max-w-full object-contain sm:h-20"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 103,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									"aria-hidden": "true",
									className: "logo-gleam-overlay"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 104,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 102,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 101,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 100,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-8 rounded-3xl border border-gold/35 bg-card p-6 shadow-xl shadow-black/5 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "text-center text-xl font-extrabold text-ink",
								children: t("merchantPortalTitle")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 109,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 text-center text-xs leading-6 text-muted-foreground",
								children: t("merchantPortalSub")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 112,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
								onSubmit: submitLogin,
								className: "mt-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "merchant-username",
											children: t("staffUsernameLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 118,
											columnNumber: 15
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(User, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 120,
												columnNumber: 17
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												id: "merchant-username",
												"data-testid": "merchant-login-username",
												required: true,
												autoComplete: "username",
												dir: "ltr",
												value: username,
												onChange: (e) => setUsername(e.target.value),
												className: cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3"),
												placeholder: t("openShopUsernamePlaceholder")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 121,
												columnNumber: 17
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 119,
											columnNumber: 15
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 117,
										columnNumber: 13
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "merchant-password",
											children: t("passwordLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 126,
											columnNumber: 15
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "relative",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KeyRound, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 128,
													columnNumber: 17
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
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
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 129,
													columnNumber: 17
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
													type: "button",
													"data-testid": "merchant-password-toggle",
													"aria-label": showPassword ? t("hidePasswordAria") : t("showPasswordAria"),
													onClick: () => setShowPassword((prev) => !prev),
													className: "absolute inset-y-0 end-0 flex items-center px-3 text-muted-foreground transition-colors hover:text-foreground",
													children: showPassword ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EyeOff, { className: "size-4" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 131,
														columnNumber: 35
													}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Eye, { className: "size-4" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 131,
														columnNumber: 67
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 130,
													columnNumber: 17
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 127,
											columnNumber: 15
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 125,
										columnNumber: 13
									}, this),
									loginMutation.isError && /* @__PURE__ */ (void 0)("p", {
										role: "alert",
										"data-testid": "merchant-login-error",
										className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
										children: loginMutation.error instanceof Error ? loginMutation.error.message : t("enterShopDashboard")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 136,
										columnNumber: 39
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										type: "submit",
										size: "lg",
										"data-testid": "merchant-login-submit",
										disabled: loginMutation.isPending,
										className: "h-12 w-full rounded-full border border-gold/55 bg-ink text-champagne hover:bg-ink/90",
										children: loginMutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "animate-spin" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 142,
												columnNumber: 19
											}, this),
											" ",
											t("verifyingLoader")
										] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 141,
											columnNumber: 42
										}, this) : t("enterShopDashboard")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 140,
										columnNumber: 13
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 116,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 108,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						asChild: true,
						variant: "ghost",
						className: "mt-5 w-full rounded-full text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
							to: "/",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BackIcon, {}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 150,
									columnNumber: 13
								}, this),
								" ",
								t("backToStore")
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 149,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 148,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 99,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 91,
		columnNumber: 10
	}, this);
}
//#endregion
export { MerchantPortalPage as component };
