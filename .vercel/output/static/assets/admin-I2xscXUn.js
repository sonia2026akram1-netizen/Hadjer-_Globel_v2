import { r as __toESM } from "./rolldown-runtime-DC62tzP2.js";
import { Et as require_jsx_runtime, J as cn, Ot as require_react, Tt as createLucideIcon, ct as localizeCommissionSummary, pt as localizePavilion, q as Button, rt as useLanguage } from "./dist-CVSYuQSx.js";
import { n as useServerFn } from "./createServerFn-qEt8mvKK.js";
import { t as Link } from "./link-B7VqbjB3.js";
import { t as useMutation } from "./useMutation-DYsVxLCb.js";
import { A as CircleCheck } from "./chat-invoice-card-DqD4-uBr.js";
import { a as User, c as Gift, i as Wallet, n as consumePendingMallOwnerSession, o as UserCheck, s as RefreshCw, t as AdminDashboard } from "./admin-dashboard-Bfr67gxk.js";
import { t as CircleX } from "./circle-x-10vqmzdN.js";
import { n as Clock, t as Phone } from "./phone-DsfYLCKw.js";
import { t as TriangleAlert } from "./triangle-alert-ChM82quh.js";
import { A as setMallShopActive, D as restoreCommerceSession, E as rejectPendingMallShop, F as updateMallShopCommission, M as setMallShopVip, R as upgradeMallShopPackage, S as logoutCommerceSession, b as loginOwnerSession, c as getAdminAuthStatus, i as createMallShop, j as setMallShopSubscriptionPaid, n as assignMallShopManager, o as enterPreviewMallOwnerSession, s as extendMallShopTrial, t as approvePendingMallShop, u as getMallOwnerOverview, v as listMallCommissionPayments, w as recordMallCommissionPayment, x as loginStaffAccount } from "./commerce.functions-D_qFs4Oy.js";
import { t as LockKeyhole } from "./lock-keyhole-16NEHwCE.js";
import { t as LogOut } from "./log-out-DdYLa_qD.js";
import { t as ShieldCheck } from "./shield-check-BZYJrqKd.js";
import { S as MALL_PAVILIONS } from "./shipping-core-DmLNdsWW.js";
import { A as toast, D as DialogDescription, E as DialogContent, G as LoaderCircle, K as KeyRound, O as DialogHeader, P as Store, Q as Crown, T as Dialog, _ as LanguageMenuButton, i as Brand, k as DialogTitle, nt as ArrowLeft, tt as ArrowRight, w as Input, z as Plus } from "./index-BCCYsoId.js";
import { t as Label } from "./label-DCLfa-O2.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleArrowUp = createLucideIcon("circle-arrow-up", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m16 12-4-4-4 4",
		key: "177agl"
	}],
	["path", {
		d: "M12 16V8",
		key: "1sbj14"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Coins = createLucideIcon("coins", [
	["path", {
		d: "M13.744 17.736a6 6 0 1 1-7.48-7.48",
		key: "bq4yh3"
	}],
	["path", {
		d: "M15 6h1v4",
		key: "11y1tn"
	}],
	["path", {
		d: "m6.134 14.768.866-.5 2 3.464",
		key: "17snzx"
	}],
	["circle", {
		cx: "16",
		cy: "8",
		r: "6",
		key: "14bfc9"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var History = createLucideIcon("history", [
	["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}],
	["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}],
	["path", {
		d: "M12 7v5l4 2",
		key: "1fdv2h"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Percent = createLucideIcon("percent", [
	["line", {
		x1: "19",
		x2: "5",
		y1: "5",
		y2: "19",
		key: "1x9vlm"
	}],
	["circle", {
		cx: "6.5",
		cy: "6.5",
		r: "2.5",
		key: "4mh3h7"
	}],
	["circle", {
		cx: "17.5",
		cy: "17.5",
		r: "2.5",
		key: "1mdrzq"
	}]
]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Power = createLucideIcon("power", [["path", {
	d: "M12 2v10",
	key: "mnfbl"
}], ["path", {
	d: "M18.4 6.6a9 9 0 1 1-12.77.04",
	key: "obofu9"
}]]);
//#endregion
//#region src/components/mall-owner-dashboard.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function fmtAmount(value, currency = "DZD", locale = "ar") {
	const numLocale = locale === "ar" ? "fr-DZ" : locale === "fr" ? "fr-FR" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "en-US";
	return `${new Intl.NumberFormat(numLocale, { maximumFractionDigits: 2 }).format(value)} ${currency}`;
}
function MallOwnerDashboard({ session, onLogout }) {
	const { locale, dir, t } = useLanguage();
	const loadOverviewFn = useServerFn(getMallOwnerOverview);
	const createShopFn = useServerFn(createMallShop);
	const toggleActiveFn = useServerFn(setMallShopActive);
	const approvePendingFn = useServerFn(approvePendingMallShop);
	const rejectPendingFn = useServerFn(rejectPendingMallShop);
	const extendTrialFn = useServerFn(extendMallShopTrial);
	const upgradePackageFn = useServerFn(upgradeMallShopPackage);
	const toggleVipFn = useServerFn(setMallShopVip);
	const togglePaidMonthFn = useServerFn(setMallShopSubscriptionPaid);
	const updateCommissionFn = useServerFn(updateMallShopCommission);
	const assignManagerFn = useServerFn(assignMallShopManager);
	const recordPaymentFn = useServerFn(recordMallCommissionPayment);
	const listPaymentsFn = useServerFn(listMallCommissionPayments);
	const [overview, setOverview] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	const [addOpen, setAddOpen] = (0, import_react.useState)(false);
	const [commissionShop, setCommissionShop] = (0, import_react.useState)(null);
	const [managerShop, setManagerShop] = (0, import_react.useState)(null);
	const [paymentShop, setPaymentShop] = (0, import_react.useState)(null);
	const [historyShop, setHistoryShop] = (0, import_react.useState)(null);
	const [paymentHistory, setPaymentHistory] = (0, import_react.useState)([]);
	const [historyLoading, setHistoryLoading] = (0, import_react.useState)(false);
	const [newName, setNewName] = (0, import_react.useState)("");
	const [newPhone, setNewPhone] = (0, import_react.useState)("");
	const [newPavilion, setNewPavilion] = (0, import_react.useState)("dz");
	const [newCity, setNewCity] = (0, import_react.useState)("");
	const [newReferredBy, setNewReferredBy] = (0, import_react.useState)("");
	const [newIsVip, setNewIsVip] = (0, import_react.useState)(false);
	const [newCommType, setNewCommType] = (0, import_react.useState)("percentage");
	const [newCommValue, setNewCommValue] = (0, import_react.useState)("5");
	const [newMgrName, setNewMgrName] = (0, import_react.useState)("");
	const [newMgrUser, setNewMgrUser] = (0, import_react.useState)("");
	const [newMgrPass, setNewMgrPass] = (0, import_react.useState)("");
	const [editCommType, setEditCommType] = (0, import_react.useState)("percentage");
	const [editCommValue, setEditCommValue] = (0, import_react.useState)("5");
	const [editCommCurrency, setEditCommCurrency] = (0, import_react.useState)("DZD");
	const [mgrDisplayName, setMgrDisplayName] = (0, import_react.useState)("");
	const [mgrUsername, setMgrUsername] = (0, import_react.useState)("");
	const [mgrPassword, setMgrPassword] = (0, import_react.useState)("");
	const [payAmount, setPayAmount] = (0, import_react.useState)("");
	const [payNote, setPayNote] = (0, import_react.useState)("");
	const loadOverview = async () => {
		setLoading(true);
		try {
			const data = await loadOverviewFn({ data: { token: session.token } });
			setOverview(data);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : t("loadingShops"));
		} finally {
			setLoading(false);
		}
	};
	(0, import_react.useEffect)(() => {
		loadOverview();
	}, [session.token]);
	const createShopMutation = useMutation({
		mutationFn: createShopFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			setAddOpen(false);
			setNewName("");
			setNewPhone("");
			setNewCity("");
			setNewReferredBy("");
			setNewIsVip(false);
			setNewCommValue("5");
			setNewMgrName("");
			setNewMgrUser("");
			setNewMgrPass("");
			toast.success(locale === "fr" ? `Boutique « ${res.shop.name} » créée avec son compte propriétaire` : locale === "en" ? `Shop "${res.shop.name}" and its owner account created` : locale === "tr" ? `"${res.shop.name}" mağazası ve sahip hesabı oluşturuldu` : locale === "zh" ? `已创建店铺“${res.shop.name}”及其店主账户` : `تمت إضافة المحل «${res.shop.name}» وإنشاء حساب صاحبه بنجاح`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const toggleMutation = useMutation({
		mutationFn: toggleActiveFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			toast.success(res.shop.isActive ? `${res.shop.name} — ${t("activeStatus")}` : `${res.shop.name} — ${t("suspendedStatus")}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const approveMutation = useMutation({
		mutationFn: approvePendingFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			toast.success(`${res.shop.name} — ${t("activeStatus")}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const rejectMutation = useMutation({
		mutationFn: rejectPendingFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			toast.success(`${res.shop.name} — ${t("suspendedStatus")}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const extendTrialMutation = useMutation({
		mutationFn: extendTrialFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			toast.success(`${res.shop.name} — ${t("extendTrialBtn")}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const upgradePackageMutation = useMutation({
		mutationFn: upgradePackageFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			toast.success(`${res.shop.name} — ${res.shop.planName ?? t("upgradePaidPlanBtn")}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const vipMutation = useMutation({
		mutationFn: toggleVipFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			toast.success(`${res.shop.name}: ${res.shop.isVip ? t("vipEnabled") : t("vipBadge")}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const paidMonthMutation = useMutation({
		mutationFn: togglePaidMonthFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			toast.success(`${res.shop.name}: ${res.shop.subscriptionPaidMonth ? t("paidThisMonth") : t("unpaidThisMonth")}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const commissionMutation = useMutation({
		mutationFn: updateCommissionFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			setCommissionShop(null);
			toast.success(`${t("commissionBtn")}: ${res.shop.name}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const managerMutation = useMutation({
		mutationFn: assignManagerFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			setManagerShop(null);
			setMgrPassword("");
			toast.success(`${t("saveManagerBtn")}: ${res.shop.name}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const paymentMutation = useMutation({
		mutationFn: recordPaymentFn,
		onSuccess: (res) => {
			setOverview(res.overview);
			setPaymentShop(null);
			setPayAmount("");
			setPayNote("");
			toast.success(`${t("recordPaymentBtn")}: ${res.shop.name}`);
		},
		onError: (err) => toast.error(err instanceof Error ? err.message : "Error")
	});
	const openHistory = async (shop) => {
		setHistoryShop(shop);
		setHistoryLoading(true);
		try {
			const list = await listPaymentsFn({ data: {
				token: session.token,
				shopId: shop.id
			} });
			setPaymentHistory(list);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Error");
		} finally {
			setHistoryLoading(false);
		}
	};
	const handleAddSubmit = (e) => {
		e.preventDefault();
		const val = Number(newCommValue);
		if (!Number.isFinite(val) || val < 0) return;
		createShopMutation.mutate({ data: {
			token: session.token,
			shop: {
				name: newName,
				phone: newPhone,
				pavilion: newPavilion,
				city: newCity,
				...newReferredBy.trim() ? { referredByCode: newReferredBy.trim().toUpperCase() } : {},
				isVip: newIsVip,
				commissionType: newCommType,
				commissionValue: val,
				commissionCurrency: "DZD",
				managerDisplayName: newMgrName,
				managerUsername: newMgrUser,
				managerPassword: newMgrPass
			}
		} });
	};
	const pavilionOptions = MALL_PAVILIONS.filter((p) => p.id !== "all");
	const pendingShops = overview?.shops.filter((shop) => !shop.isActive) ?? [];
	const activeShops = overview?.shops.filter((shop) => shop.isActive) ?? [];
	const expiredTrialShops = activeShops.filter((shop) => shop.packageType === "free_trial" && shop.isTrialExpired);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-muted/30",
		dir,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-30 border-b bg-background/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, { compact: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "hidden items-center gap-1.5 rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-bold text-champagne sm:inline-flex",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5 text-gold" }), t("mallOwnerHeaderBadge")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								size: "sm",
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-4" }),
										" ",
										t("mallStorefrontLink")
									]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageMenuButton, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": t("logout"),
								onClick: onLogout,
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" })
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] font-bold tracking-wider text-gold",
								children: t("ownerEyebrow")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-1 text-2xl font-extrabold",
								children: t("ownerTitle")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs leading-6 text-muted-foreground",
								children: t("ownerSubtitle")
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "outline",
								size: "sm",
								className: "h-10 rounded-full px-4",
								onClick: () => void loadOverview(),
								disabled: loading,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { className: cn("size-4", loading && "animate-spin") }),
									" ",
									t("refresh")
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "lg",
								className: "h-10 rounded-full border border-gold/55 bg-ink px-5 text-xs font-bold text-champagne hover:bg-ink/90",
								onClick: () => setAddOpen(true),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4 text-gold" }),
									" ",
									t("addNewShop")
								]
							})]
						})]
					}),
					overview?.supabaseConfigured === false && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						role: "alert",
						"data-testid": "supabase-demo-warning",
						className: "mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/70 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-950",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-amber-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "وضع تجريبي مؤقت:" }),
							" مفاتيح Supabase غير محمّلة في هذه البيئة (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: "font-mono",
								children: "SUPABASE_URL"
							}),
							" ",
							"/",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: "font-mono",
								children: "SUPABASE_SERVICE_ROLE_KEY"
							}),
							"). الأرقام والتعديلات الظاهرة مؤقتة في الذاكرة ولن تُحفظ بعد إعادة التشغيل أو النشر حتى تُفعّل المفاتيح."
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						"aria-label": t("totalDueCommissions"),
						className: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-gold/40 bg-card p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("totalDueCommissions") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Coins, { className: "size-4 text-gold" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "mt-2.5 text-start text-2xl font-extrabold tabular-nums",
										children: fmtAmount(overview?.totals.totalDue ?? 0, overview?.totals.currency ?? "DZD", locale)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[10px] text-muted-foreground",
										children: t("totalDueCommissionsNote")
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-success/35 bg-card p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("totalPaidCommissions") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 text-success" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "mt-2.5 text-start text-2xl font-extrabold text-success tabular-nums",
										children: fmtAmount(overview?.totals.totalPaid ?? 0, overview?.totals.currency ?? "DZD", locale)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[10px] text-muted-foreground",
										children: t("totalPaidCommissionsNote")
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-2xl border border-gold/55 bg-ink p-5 text-champagne",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs text-champagne/80",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("totalRemainingCommissions") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4 text-gold" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										dir: "ltr",
										className: "mt-2.5 text-start text-2xl font-extrabold text-gold tabular-nums",
										children: fmtAmount(overview?.totals.totalRemaining ?? 0, overview?.totals.currency ?? "DZD", locale)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-[10px] text-champagne/70",
										children: t("totalRemainingCommissionsNote")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-7 space-y-3",
						"data-testid": "pending-shop-requests-section",
						"aria-label": t("pendingRequestsTitle"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "flex items-center gap-2 text-base font-bold",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-4 text-amber-600" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("pendingRequestsTitle") }),
									pendingShops.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid h-5 min-w-5 place-items-center rounded-full bg-amber-500/20 px-1.5 text-[11px] font-extrabold text-amber-800 tabular-nums",
										children: pendingShops.length
									})
								]
							})
						}), !loading && pendingShops.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-dashed border-gold/35 bg-card/70 px-5 py-4 text-xs text-muted-foreground",
							children: t("pendingRequestsEmpty")
						}) : loading ? null : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: pendingShops.map((shop) => {
								const pav = localizePavilion(shop.pavilion, locale);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									"data-testid": `pending-shop-card-${shop.id}`,
									className: "flex flex-col justify-between rounded-2xl border-2 border-amber-400/50 bg-card p-5 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "truncate text-base font-extrabold text-ink",
												children: shop.name
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 text-xs font-semibold text-muted-foreground",
												children: [
													pav.flag,
													" ",
													pav.label,
													shop.city ? ` — ${shop.city}` : ""
												]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "shrink-0 rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-extrabold text-amber-800",
											children: t("pendingBadge")
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 space-y-1.5 rounded-xl bg-muted/45 px-3 py-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "text-muted-foreground",
													children: t("managerLabel")
												}),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
													className: "text-foreground",
													children: shop.managerDisplayName || t("noManagerYet")
												}),
												shop.managerUsername ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													dir: "ltr",
													className: "ms-1.5 font-mono text-[11px] text-gold",
													children: ["@", shop.managerUsername]
												}) : null
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "tabular-nums",
													children: shop.phone
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-[11px] text-muted-foreground",
												children: [
													t("registeredAtLabel"),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														dir: "ltr",
														className: "font-mono",
														children: shop.createdAt.slice(0, 10)
													})
												]
											}),
											(shop.planName || shop.packageType) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "flex flex-wrap items-center gap-1.5 text-[11px]",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 rounded-full border border-gold/40 bg-background px-2.5 py-0.5 font-bold text-ink",
													children: [shop.packageType === "free_trial" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "size-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: shop.planName || shop.packageType })]
												})
											})
										]
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 flex flex-wrap gap-2 border-t pt-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											"data-testid": `approve-pending-shop-${shop.id}`,
											disabled: approveMutation.isPending || rejectMutation.isPending,
											onClick: () => approveMutation.mutate({ data: {
												token: session.token,
												shopId: shop.id
											} }),
											className: "h-9 flex-1 rounded-full bg-emerald-600 px-4 text-xs font-extrabold text-white hover:bg-emerald-700",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "size-3.5" }), t("approveShopBtn")]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "outline",
											"data-testid": `reject-pending-shop-${shop.id}`,
											disabled: approveMutation.isPending || rejectMutation.isPending,
											onClick: () => rejectMutation.mutate({ data: {
												token: session.token,
												shopId: shop.id
											} }),
											className: "h-9 rounded-full border-destructive/40 px-4 text-xs font-bold text-destructive hover:bg-destructive/5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleX, { className: "size-3.5" }), t("rejectShopBtn")]
										})]
									})]
								}, shop.id);
							})
						})]
					}),
					expiredTrialShops.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-7 space-y-3",
						"data-testid": "expired-trial-shops-section",
						"aria-label": t("expiredTrialsTitle"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 text-base font-bold text-destructive",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("expiredTrialsTitle") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid h-5 min-w-5 place-items-center rounded-full bg-destructive/15 px-1.5 text-[11px] font-extrabold text-destructive tabular-nums",
									children: expiredTrialShops.length
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: expiredTrialShops.map((shop) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								"data-testid": `expired-trial-card-${shop.id}`,
								className: "flex flex-col justify-between rounded-2xl border-2 border-destructive/40 bg-card p-4 shadow-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "truncate text-base font-extrabold text-ink",
											children: shop.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [shop.planName || shop.packageType, shop.trialEndsAt ? ` · ${shop.trialEndsAt.slice(0, 10)}` : ""]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0 rounded-full bg-destructive/15 px-2.5 py-0.5 text-[11px] font-extrabold text-destructive",
										children: t("trialExpiredBadge")
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3.5 flex flex-wrap gap-2 border-t pt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										"data-testid": `extend-trial-${shop.id}`,
										disabled: extendTrialMutation.isPending || upgradePackageMutation.isPending,
										onClick: () => extendTrialMutation.mutate({ data: {
											token: session.token,
											shopId: shop.id,
											extraDays: 30
										} }),
										variant: "outline",
										className: "h-8 rounded-full border-emerald-600/50 px-3 text-[11px] font-bold text-emerald-700 hover:bg-emerald-50",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }), t("extendTrialBtn")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										size: "sm",
										"data-testid": `upgrade-monthly-${shop.id}`,
										disabled: extendTrialMutation.isPending || upgradePackageMutation.isPending,
										onClick: () => upgradePackageMutation.mutate({ data: {
											token: session.token,
											shopId: shop.id,
											packageType: "monthly"
										} }),
										className: "h-8 rounded-full bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "size-3.5 text-gold" }), t("upgradePaidPlanBtn")]
									})]
								})]
							}, `expired-${shop.id}`))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-7 space-y-3",
						"aria-label": t("shopsListTitle"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-base font-bold",
							children: t("shopsListTitle")
						}), loading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border bg-card p-10 text-center text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto mb-2 size-5 animate-spin text-gold" }), t("loadingShops")]
						}) : !overview || activeShops.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center text-xs text-muted-foreground",
							children: t("noShopsYet")
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-4 md:grid-cols-2",
							children: activeShops.map((shop) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								"data-testid": `active-shop-card-${shop.id}`,
								className: cn("flex flex-col justify-between rounded-2xl border bg-card p-5 transition-colors", shop.isActive ? "border-border" : "border-destructive/30 opacity-75"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
														className: "truncate text-base font-extrabold",
														children: shop.name
													}),
													shop.isVip && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "inline-flex shrink-0 items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold text-ink",
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3" }),
															" ",
															t("vipBadge")
														]
													}),
													shop.packageType === "free_trial" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														"data-testid": `shop-trial-badge-${shop.id}`,
														className: cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold", shop.isTrialExpired ? "bg-destructive/15 text-destructive" : "bg-emerald-500/15 text-emerald-800"),
														children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "size-3" }), shop.isTrialExpired ? t("trialExpiredBadge") : `${t("trialEndsPrefix")} ${shop.trialEndsAt ? shop.trialEndsAt.slice(0, 10) : `${shop.trialDays ?? 30}d`}`]
													})
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1 flex items-center gap-1.5 text-xs text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5 text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "tabular-nums",
													children: shop.phone
												})]
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("shrink-0 rounded-full px-3 py-1 text-[11px] font-bold", shop.isActive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"),
											children: shop.isActive ? t("activeStatus") : t("suspendedStatus")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/45 px-3 py-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "flex items-center gap-1.5 font-semibold text-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "size-3.5 text-gold" }),
												t("commissionLabel"),
												" ",
												localizeCommissionSummary(shop.commissionType, shop.commissionValue, shop.commissionCurrency, locale)
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[11px] text-muted-foreground",
											children: shop.managerUsername ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
												t("managerLabel"),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													dir: "ltr",
													className: "font-semibold text-foreground",
													children: ["@", shop.managerUsername]
												})
											] }) : t("noManagerYet")
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold/25 bg-background px-3 py-2 text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "inline-flex items-center gap-1.5 font-semibold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gift, { className: "size-3.5 text-gold" }),
												t("referralCodeLabel"),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													dir: "ltr",
													className: "font-extrabold text-ink",
													children: shop.referralCode
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-muted-foreground",
													children: [
														"(",
														shop.activeReferredCount,
														"/3 ",
														t("activeShortLabel"),
														")"
													]
												})
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: cn("rounded-full px-2.5 py-0.5 text-[10px] font-bold", shop.hasReferralDiscount30 ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"),
											children: shop.hasReferralDiscount30 ? `${t("discount30ActiveLabel")} (${fmtAmount(shop.discountedMonthlyFeeDzd, "DZD", locale)})` : `${t("fullSubscriptionLabel")} (${fmtAmount(shop.monthlyPlanPriceDzd, "DZD", locale)})`
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-3 grid grid-cols-2 gap-2 text-center sm:grid-cols-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-gold/25 bg-champagne/15 p-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-muted-foreground",
													children: t("deliveredSalesLabel")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "ltr",
													"data-testid": `shop-delivered-sales-${shop.id}`,
													className: "mt-1 text-xs font-extrabold text-ink tabular-nums",
													children: fmtAmount(shop.deliveredSalesTotal ?? 0, shop.commissionCurrency, locale)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border bg-background p-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-muted-foreground",
													children: t("dueLabel")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "ltr",
													"data-testid": `shop-due-commission-${shop.id}`,
													className: "mt-1 text-xs font-extrabold tabular-nums",
													children: fmtAmount(shop.dueCommission, shop.commissionCurrency, locale)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-success/25 bg-background p-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-muted-foreground",
													children: t("paidLabel")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "ltr",
													className: "mt-1 text-xs font-extrabold text-success tabular-nums",
													children: fmtAmount(shop.paidCommission, shop.commissionCurrency, locale)
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "rounded-xl border border-gold/40 bg-ink p-2.5 text-champagne",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] text-champagne/75",
													children: t("remainingLabel")
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													dir: "ltr",
													className: "mt-1 text-xs font-extrabold text-gold tabular-nums",
													children: fmtAmount(shop.remainingCommission, shop.commissionCurrency, locale)
												})]
											})
										]
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex flex-wrap gap-2 border-t pt-3.5",
									children: [
										shop.packageType === "free_trial" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "outline",
											"data-testid": `active-extend-trial-${shop.id}`,
											disabled: extendTrialMutation.isPending || upgradePackageMutation.isPending,
											onClick: () => extendTrialMutation.mutate({ data: {
												token: session.token,
												shopId: shop.id,
												extraDays: 30
											} }),
											className: "h-8 rounded-full border-emerald-600/45 text-[11px] font-bold text-emerald-700 hover:bg-emerald-50",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-3.5" }), t("extendTrialBtn")]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "outline",
											"data-testid": `active-upgrade-paid-${shop.id}`,
											disabled: extendTrialMutation.isPending || upgradePackageMutation.isPending,
											onClick: () => upgradePackageMutation.mutate({ data: {
												token: session.token,
												shopId: shop.id,
												packageType: "monthly"
											} }),
											className: "h-8 rounded-full border-gold bg-gold/15 text-[11px] font-extrabold text-ink hover:bg-gold/25",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleArrowUp, { className: "size-3.5 text-gold" }), t("upgradePaidPlanBtn")]
										})] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											disabled: toggleMutation.isPending,
											variant: "outline",
											onClick: () => toggleMutation.mutate({ data: {
												token: session.token,
												shopId: shop.id,
												isActive: !shop.isActive
											} }),
											className: cn("h-8 rounded-full text-[11px] font-bold", shop.isActive ? "border-destructive/40 text-destructive hover:bg-destructive/5" : "border-success/40 text-success hover:bg-success/5"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Power, { className: "size-3.5" }), shop.isActive ? t("suspendAction") : t("activateAction")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											disabled: vipMutation.isPending,
											variant: "outline",
											onClick: () => vipMutation.mutate({ data: {
												token: session.token,
												shopId: shop.id,
												isVip: !shop.isVip
											} }),
											className: cn("h-8 rounded-full text-[11px] font-bold", shop.isVip ? "border-gold bg-gold/20 text-ink hover:bg-gold/30" : "border-gold/40 text-foreground hover:border-gold"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3.5 text-gold" }), shop.isVip ? t("vipEnabled") : t("enableVip")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											disabled: paidMonthMutation.isPending,
											variant: "outline",
											onClick: () => paidMonthMutation.mutate({ data: {
												token: session.token,
												shopId: shop.id,
												paidThisMonth: !shop.subscriptionPaidMonth
											} }),
											className: cn("h-8 rounded-full text-[11px] font-bold", shop.subscriptionPaidMonth ? "border-success/45 bg-success/10 text-success" : "border-border text-muted-foreground"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" }), shop.subscriptionPaidMonth ? t("paidThisMonth") : t("unpaidThisMonth")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "outline",
											className: "h-8 rounded-full text-[11px]",
											onClick: () => {
												setCommissionShop(shop);
												setEditCommType(shop.commissionType);
												setEditCommValue(String(shop.commissionValue));
												setEditCommCurrency(shop.commissionCurrency || "DZD");
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Percent, { className: "size-3.5 text-gold" }),
												" ",
												t("commissionBtn")
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "outline",
											className: "h-8 rounded-full text-[11px]",
											onClick: () => {
												setManagerShop(shop);
												setMgrDisplayName(shop.managerDisplayName ?? "");
												setMgrUsername(shop.managerUsername ?? "");
												setMgrPassword("");
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "size-3.5 text-gold" }), shop.managerUsername ? t("updateManagerBtn") : t("createManagerBtn")]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											className: "h-8 rounded-full border border-gold/55 bg-ink px-3.5 text-[11px] font-bold text-champagne",
											onClick: () => {
												setPaymentShop(shop);
												setPayAmount(shop.remainingCommission > 0 ? String(shop.remainingCommission) : "");
												setPayNote("");
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-3.5 text-gold" }),
												" ",
												t("recordPaymentBtn")
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											size: "sm",
											variant: "ghost",
											className: "h-8 rounded-full text-[11px]",
											onClick: () => void openHistory(shop),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(History, { className: "size-3.5" }),
												" ",
												t("paymentHistoryBtn")
											]
										})
									]
								})]
							}, shop.id))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: addOpen,
				onOpenChange: setAddOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "max-h-[92vh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden sm:max-w-lg",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: t("addShopDialogTitle") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("addShopDialogDesc") })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleAddSubmit,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs",
											children: t("shopNameLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											required: true,
											value: newName,
											onChange: (e) => setNewName(e.target.value),
											placeholder: "Boutique Lumière",
											className: "h-10 text-xs"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs",
											children: t("shopPhoneLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											required: true,
											dir: "ltr",
											value: newPhone,
											onChange: (e) => setNewPhone(e.target.value),
											placeholder: "+213 555 00 00 00",
											className: "h-10 text-xs"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs",
											children: t("pavilionFieldLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
											value: newPavilion,
											onChange: (e) => setNewPavilion(e.target.value),
											className: "h-10 w-full rounded-md border border-input bg-background px-3 text-xs",
											children: pavilionOptions.map((p) => {
												const localized = localizePavilion(p.id, locale, p.flag);
												return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
													value: p.id,
													children: [
														localized.flag,
														" ",
														localized.label
													]
												}, p.id);
											})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs",
											children: t("cityOptionalLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: newCity,
											onChange: (e) => setNewCity(e.target.value),
											placeholder: locale === "ar" ? "الجزائر العاصمة" : locale === "fr" ? "Alger" : locale === "tr" ? "İstanbul" : locale === "zh" ? "阿尔及尔" : "Algiers",
											className: "h-10 text-xs"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs",
											children: t("inviterReferralCodeLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											dir: "ltr",
											value: newReferredBy,
											onChange: (e) => setNewReferredBy(e.target.value),
											placeholder: "HM-01",
											className: "h-10 text-xs uppercase"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex items-end",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
											className: "flex h-10 w-full cursor-pointer items-center gap-2 rounded-md border border-gold/40 bg-background px-3 text-xs font-bold",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													checked: newIsVip,
													onChange: (e) => setNewIsVip(e.target.checked),
													className: "size-4 accent-gold"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "size-3.5 text-gold" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("enableVipCheckbox") })
											]
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-3 rounded-xl border border-gold/30 bg-muted/30 p-3.5 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs",
										children: t("commissionTypeLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: newCommType,
										onChange: (e) => setNewCommType(e.target.value),
										className: "h-10 w-full rounded-md border border-input bg-background px-3 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "percentage",
											children: t("commissionTypePercentage")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "fixed_per_order",
											children: t("commissionTypeFixed")
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs",
										children: newCommType === "percentage" ? t("percentageLabel") : `${t("amountLabel")} (DZD)`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										max: newCommType === "percentage" ? 100 : 1e6,
										step: "any",
										required: true,
										dir: "ltr",
										value: newCommValue,
										onChange: (e) => setNewCommValue(e.target.value),
										className: "h-10 text-xs tabular-nums"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-3 rounded-xl border p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-bold text-gold",
										children: t("shopManagerAccountHeading")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs",
												children: t("managerDisplayNameLabel")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												required: true,
												value: newMgrName,
												onChange: (e) => setNewMgrName(e.target.value),
												placeholder: "Sarah Benali",
												className: "h-10 text-xs"
											})]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												className: "text-xs",
												children: t("englishUsernameLabel")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												required: true,
												dir: "ltr",
												value: newMgrUser,
												onChange: (e) => setNewMgrUser(e.target.value),
												placeholder: "nour_owner",
												className: "h-10 text-xs"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											className: "text-xs",
											children: t("password8CharsLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											required: true,
											minLength: 8,
											type: "password",
											dir: "ltr",
											value: newMgrPass,
											onChange: (e) => setNewMgrPass(e.target.value),
											placeholder: "••••••••",
											className: "h-10 text-xs"
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: createShopMutation.isPending,
								className: "h-11 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
								children: createShopMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : t("createShopAndManagerBtn")
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(commissionShop),
				onOpenChange: (o) => !o && setCommissionShop(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "w-[95vw] max-w-md mx-auto overflow-x-hidden",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
						t("editCommissionTitle"),
						" — ",
						commissionShop?.name
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("editCommissionDesc") })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							if (!commissionShop) return;
							commissionMutation.mutate({ data: {
								token: session.token,
								commission: {
									shopId: commissionShop.id,
									commissionType: editCommType,
									commissionValue: Number(editCommValue),
									commissionCurrency: editCommCurrency
								}
							} });
						},
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: t("calculationMethodLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									value: editCommType,
									onChange: (e) => setEditCommType(e.target.value),
									className: "h-10 w-full rounded-md border border-input bg-background px-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "percentage",
										children: t("commissionTypePercentage")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "fixed_per_order",
										children: t("commissionTypeFixed")
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs",
										children: editCommType === "percentage" ? t("percentageLabel") : t("amountLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										max: editCommType === "percentage" ? 100 : 1e6,
										step: "any",
										required: true,
										dir: "ltr",
										value: editCommValue,
										onChange: (e) => setEditCommValue(e.target.value),
										className: "h-10 text-xs tabular-nums"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										className: "text-xs",
										children: t("currencyLabel")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
										value: editCommCurrency,
										onChange: (e) => setEditCommCurrency(e.target.value),
										className: "h-10 w-full rounded-md border border-input bg-background px-3 text-xs",
										children: [
											"DZD",
											"EUR",
											"USD",
											"TRY",
											"TND"
										].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: c,
											children: c
										}, c))
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: commissionMutation.isPending,
								className: "h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
								children: commissionMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : t("saveCommissionBtn")
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(managerShop),
				onOpenChange: (o) => !o && setManagerShop(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "w-[95vw] max-w-md mx-auto overflow-x-hidden",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
						t("managerAccountTitle"),
						" — ",
						managerShop?.name
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("managerAccountDesc") })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							if (!managerShop) return;
							managerMutation.mutate({ data: {
								token: session.token,
								manager: {
									shopId: managerShop.id,
									displayName: mgrDisplayName,
									username: mgrUsername,
									password: mgrPassword
								}
							} });
						},
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: t("managerDisplayNameLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									required: true,
									value: mgrDisplayName,
									onChange: (e) => setMgrDisplayName(e.target.value),
									className: "h-10 text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: t("englishUsernameLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									required: true,
									dir: "ltr",
									value: mgrUsername,
									onChange: (e) => setMgrUsername(e.target.value),
									className: "h-10 text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: t("newPassword8PlusLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									required: true,
									minLength: 8,
									type: "password",
									dir: "ltr",
									value: mgrPassword,
									onChange: (e) => setMgrPassword(e.target.value),
									className: "h-10 text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: managerMutation.isPending,
								className: "h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
								children: managerMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : t("saveManagerBtn")
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(paymentShop),
				onOpenChange: (o) => !o && setPaymentShop(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "w-[95vw] max-w-md mx-auto overflow-x-hidden",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
						t("recordCommissionPaymentTitle"),
						" — ",
						paymentShop?.name
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
						t("currentRemainingLabel"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							dir: "ltr",
							className: "font-bold text-foreground",
							children: fmtAmount(paymentShop?.remainingCommission ?? 0, paymentShop?.commissionCurrency ?? "DZD", locale)
						})
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault();
							if (!paymentShop) return;
							const amt = Number(payAmount);
							if (!Number.isFinite(amt) || amt <= 0) return;
							paymentMutation.mutate({ data: {
								token: session.token,
								payment: {
									shopId: paymentShop.id,
									amount: amt,
									note: payNote
								}
							} });
						},
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
									className: "text-xs",
									children: [
										t("paidAmountLabel"),
										" (",
										paymentShop?.commissionCurrency ?? "DZD",
										")"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "number",
									min: .01,
									step: "any",
									required: true,
									dir: "ltr",
									value: payAmount,
									onChange: (e) => setPayAmount(e.target.value),
									className: "h-10 text-xs tabular-nums"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									className: "text-xs",
									children: t("noteOptionalLabel")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: payNote,
									onChange: (e) => setPayNote(e.target.value),
									placeholder: "...",
									className: "h-10 text-xs"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: paymentMutation.isPending,
								className: "h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
								children: paymentMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : t("confirmPaymentBtn")
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: Boolean(historyShop),
				onOpenChange: (o) => !o && setHistoryShop(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "w-[95vw] max-w-md mx-auto overflow-x-hidden",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, { children: [
						t("paymentHistoryTitle"),
						" — ",
						historyShop?.name
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: t("paymentHistoryDesc") })] }), historyLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-6 text-center text-xs text-muted-foreground",
						children: t("loadingGeneric")
					}) : paymentHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-6 text-center text-xs text-muted-foreground",
						children: t("noCommissionPaymentsYet")
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-h-72 space-y-2 overflow-y-auto",
						children: paymentHistory.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between rounded-xl border p-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: p.note
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[10px] text-muted-foreground",
								children: [
									new Date(p.createdAt).toLocaleString(locale === "en" ? "en-US" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "fr-FR"),
									" ",
									"· ",
									p.recordedBy
								]
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								dir: "ltr",
								className: "font-extrabold text-success tabular-nums",
								children: fmtAmount(p.amount, p.currency, locale)
							})]
						}, p.id))
					})]
				})
			})
		]
	});
}
//#endregion
//#region src/routes/admin.tsx?tsr-split=component
function AdminPage() {
	const { locale, dir, t } = useLanguage();
	const [loginMode, setLoginMode] = (0, import_react.useState)("mall_owner");
	const [password, setPassword] = (0, import_react.useState)("");
	const [username, setUsername] = (0, import_react.useState)("");
	const [staffPassword, setStaffPassword] = (0, import_react.useState)("");
	const [session, setSession] = (0, import_react.useState)(null);
	const [products, setProducts] = (0, import_react.useState)([]);
	const [authStatus, setAuthStatus] = (0, import_react.useState)(null);
	const [checkingPreview, setCheckingPreview] = (0, import_react.useState)(true);
	const [manualLogout, setManualLogout] = (0, import_react.useState)(false);
	const statusFn = useServerFn(getAdminAuthStatus);
	const previewEnterFn = useServerFn(enterPreviewMallOwnerSession);
	const restoreFn = useServerFn(restoreCommerceSession);
	const ownerLoginFn = useServerFn(loginOwnerSession);
	const staffLoginFn = useServerFn(loginStaffAccount);
	const logoutFn = useServerFn(logoutCommerceSession);
	(0, import_react.useEffect)(() => {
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
		Promise.allSettled([statusFn(), restoreFn()]).then(async ([statusRes, restoreRes]) => {
			if (!active) return;
			const res = statusRes.status === "fulfilled" ? statusRes.value : {
				demoMode: true,
				previewBypassEnabled: false,
				envPasswordConfigured: false,
				passwordClaimed: false,
				optionalServices: {
					supabase: false,
					telegram: false,
					resend: false,
					sheets: false
				}
			};
			setAuthStatus(res);
			if (restoreRes.status === "fulfilled" && restoreRes.value.session && !manualLogout) {
				setSession(restoreRes.value.session);
				setProducts(restoreRes.value.products);
				return;
			}
			if (res.previewBypassEnabled && !manualLogout) try {
				const entered = await previewEnterFn();
				if (active) {
					setAuthStatus(entered.status);
					setSession(entered.session);
					setProducts([]);
				}
			} catch {}
		}).catch(() => {
			if (active) setAuthStatus({
				demoMode: true,
				previewBypassEnabled: false,
				envPasswordConfigured: false,
				passwordClaimed: false,
				optionalServices: {
					supabase: false,
					telegram: false,
					resend: false,
					sheets: false
				}
			});
		}).finally(() => {
			if (active) setCheckingPreview(false);
		});
		return () => {
			active = false;
		};
	}, []);
	const previewEnterMutation = useMutation({
		mutationFn: () => previewEnterFn(),
		onSuccess: (res) => {
			setManualLogout(false);
			setAuthStatus(res.status);
			setSession(res.session);
			setProducts([]);
		}
	});
	const ownerLogin = useMutation({
		mutationFn: ownerLoginFn,
		onSuccess: (res) => {
			setSession(res.session);
			setProducts([]);
			setPassword("");
		}
	});
	const staffLogin = useMutation({
		mutationFn: staffLoginFn,
		onSuccess: (res) => {
			setSession(res.session);
			setProducts(res.products);
			setStaffPassword("");
		}
	});
	const isPreviewBypass = authStatus?.previewBypassEnabled === true;
	const isEnvPasswordLocked = !isPreviewBypass && authStatus?.envPasswordConfigured !== true;
	const submitOwner = (event) => {
		event.preventDefault();
		ownerLogin.mutate({ data: { password } });
	};
	const submitStaff = (event) => {
		event.preventDefault();
		staffLogin.mutate({ data: {
			username,
			password: staffPassword
		} });
	};
	const handleLogout = () => {
		setManualLogout(true);
		if (session?.token) logoutFn({ data: { token: session.token } }).catch(() => {});
		setSession(null);
		setProducts([]);
		setPassword("");
		setStaffPassword("");
	};
	if (session) {
		if (session.role === "mall_owner") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MallOwnerDashboard, {
			session,
			onLogout: handleLogout
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminDashboard, {
			initialProducts: products,
			session,
			onLogout: handleLogout
		});
	}
	const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
	if (checkingPreview) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "paper-texture relative flex min-h-screen items-center justify-center px-4 py-10",
		dir,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute end-4 top-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageMenuButton, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				"aria-label": t("brandHomeAria"),
				className: "inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
					alt: t("brandHomeAria"),
					className: "block h-16 w-auto max-w-full object-contain sm:h-20"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin text-gold" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("openingDashboardLoader") })]
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "paper-texture relative flex min-h-screen items-center justify-center px-4 pt-16 pb-10 sm:py-10",
		dir,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/",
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
							"aria-label": t("brandHomeAria"),
							className: "inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
								alt: t("brandHomeAria"),
								className: "block h-16 w-auto max-w-full object-contain sm:h-20"
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 rounded-3xl border border-gold/30 bg-card p-6 shadow-xl shadow-black/5 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "mx-auto grid size-12 place-items-center rounded-full bg-champagne/40 text-gold",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "size-5" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "mt-5 text-center text-xl font-semibold",
								children: t("adminPortalTitle")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-center text-xs leading-6 text-muted-foreground",
								children: t("adminPortalSub")
							}),
							isPreviewBypass && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 rounded-xl border border-gold/40 bg-champagne/20 px-3.5 py-2.5 text-[11px] leading-5 text-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 font-bold text-ink",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-3.5 text-gold" }),
										" ",
										t("previewModeBadge")
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-muted-foreground",
									children: t("previewModeDesc")
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 grid grid-cols-2 gap-1 rounded-full bg-muted p-1 text-xs font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setLoginMode("mall_owner"),
									className: cn("rounded-full py-2 transition-colors", loginMode === "mall_owner" ? "bg-ink text-champagne" : "text-muted-foreground"),
									children: t("mallOwnerTab")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setLoginMode("shop"),
									className: cn("inline-flex items-center justify-center gap-1 rounded-full py-2 transition-colors", loginMode === "shop" ? "bg-ink text-champagne" : "text-muted-foreground"),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Store, { className: "size-3.5" }),
										" ",
										t("shopDashboardTab")
									]
								})]
							}),
							loginMode === "mall_owner" ? isPreviewBypass ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-center text-xs leading-6 text-muted-foreground",
										children: t("previewDirectEntryHint")
									}),
									previewEnterMutation.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "alert",
										className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
										children: previewEnterMutation.error instanceof Error ? previewEnterMutation.error.message : t("openingDashboardLoader")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										size: "lg",
										disabled: previewEnterMutation.isPending,
										onClick: () => previewEnterMutation.mutate(),
										className: "h-12 w-full rounded-full border border-gold/55 bg-ink text-champagne",
										children: previewEnterMutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
											" ",
											t("enteringLoader")
										] }) : t("enterMallOwnerDashboard")
									})
								]
							}) : isEnvPasswordLocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								role: "alert",
								"data-testid": "admin-env-locked",
								className: "mt-6 space-y-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-bold text-destructive",
									children: locale === "fr" ? "Accès verrouillé" : locale === "en" ? "Admin access locked" : locale === "tr" ? "Yönetici girişi kilitli" : locale === "zh" ? "管理员登录已锁定" : "الدخول مغلق"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs leading-6 text-foreground",
									children: locale === "fr" ? "Le mot de passe administrateur doit être défini uniquement dans les variables d'environnement du serveur (ADMIN_PANEL ou ADMIN_PANEL_PASSWORD)." : locale === "en" ? "Admin password must be configured exclusively via server environment variables (ADMIN_PANEL or ADMIN_PANEL_PASSWORD). UI setup is disabled." : locale === "tr" ? "Yönetici şifresi yalnızca sunucu ortam değişkenlerinden (ADMIN_PANEL veya ADMIN_PANEL_PASSWORD) ayarlanmalıdır. Arayüzden şifre belirleme kapalıdır." : locale === "zh" ? "正式环境中管理员密码仅支持通过服务器环境变量（ADMIN_PANEL 或 ADMIN_PANEL_PASSWORD）配置，已禁用从页面设置密码。" : "تعيين كلمة سر المدير من الواجهة معطل في النسخة المنشورة. يجب ضبطها من متغيرات البيئة فقط (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD)، ويبقى الدخول مغلقاً حتى يتم ضبطها."
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: submitOwner,
								className: "mt-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "admin-password",
												children: t("adminPasswordLabel")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													id: "admin-password",
													type: "password",
													required: true,
													minLength: 4,
													autoComplete: "current-password",
													dir: "ltr",
													value: password,
													onChange: (event) => setPassword(event.target.value),
													className: cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3"),
													placeholder: "••••••••"
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "text-[11px] leading-5 text-muted-foreground",
												children: t("mallOwnerIsolationNote")
											})
										]
									}),
									ownerLogin.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "alert",
										className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
										children: ownerLogin.error instanceof Error ? ownerLogin.error.message : t("enterAsMallOwner")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										size: "lg",
										disabled: ownerLogin.isPending,
										className: "h-12 w-full rounded-full bg-ink text-ink-foreground",
										children: ownerLogin.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }),
											" ",
											t("verifyingLoader")
										] }) : t("enterAsMallOwner")
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: submitStaff,
								className: "mt-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "staff-username",
											children: t("staffUsernameLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "staff-username",
												required: true,
												autoComplete: "username",
												dir: "ltr",
												value: username,
												onChange: (e) => setUsername(e.target.value),
												className: cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3"),
												placeholder: "shop_manager"
											})]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "staff-password",
											children: t("passwordLabel")
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "staff-password",
												type: "password",
												required: true,
												minLength: 6,
												autoComplete: "current-password",
												dir: "ltr",
												value: staffPassword,
												onChange: (e) => setStaffPassword(e.target.value),
												className: cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3"),
												placeholder: "••••••••"
											})]
										})]
									}),
									staffLogin.isError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "alert",
										className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
										children: staffLogin.error instanceof Error ? staffLogin.error.message : t("enterShopDashboard")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										size: "lg",
										disabled: staffLogin.isPending,
										className: "h-12 w-full rounded-full bg-ink text-ink-foreground",
										children: staffLogin.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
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
export { AdminPage as component };
