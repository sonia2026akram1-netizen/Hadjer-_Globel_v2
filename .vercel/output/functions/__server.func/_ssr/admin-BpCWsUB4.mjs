import { o as __toESM } from "../_runtime.mjs";
import { o as MALL_PAVILIONS } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { N as localizePavilion, O as localizeCommissionSummary } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~_code-Dag81-MN~about-CQqazFyW~admin-BpCWsUB4~help-CPiZirAM~mer~foc2o3zo+[...].mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { n as ArrowLeft, t as ArrowRight } from "../_libs/lucide-react2.mjs";
import { S as Gift, a as UserCheck, g as RefreshCw, r as User, t as Wallet } from "../_libs/lucide-react5.mjs";
import { r as CircleCheck } from "../_libs/lucide-react10.mjs";
import { a as CircleArrowUp, i as Coins, n as Percent, r as History, t as Power } from "../_libs/lucide-react15.mjs";
import { t as CircleX } from "../_libs/lucide-react16.mjs";
import { n as Clock, t as Phone } from "../_libs/lucide-react17.mjs";
import { t as TriangleAlert } from "../_libs/lucide-react19.mjs";
import { t as Crown } from "../_libs/lucide-react20.mjs";
import { t as KeyRound } from "../_libs/lucide-react28.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { t as LockKeyhole } from "../_libs/lucide-react30.mjs";
import { t as LogOut } from "../_libs/lucide-react31.mjs";
import { t as Plus } from "../_libs/lucide-react39.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as Store } from "../_libs/lucide-react45.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as Input, r as DialogDescription, t as Dialog } from "./input-De4MNM-t.mjs";
import { t as Label } from "./label-BIPKV-Kd.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query6.mjs";
import { t as Brand } from "./brand-_0MuLPxF.mjs";
import { t as LanguageMenuButton } from "./image-compress-Fjx9r0Rk.mjs";
import { A as setMallShopActive, D as restoreCommerceSession, E as rejectPendingMallShop, F as updateMallShopCommission, M as setMallShopVip, R as upgradeMallShopPackage, S as logoutCommerceSession, b as loginOwnerSession, c as getAdminAuthStatus, i as createMallShop, j as setMallShopSubscriptionPaid, n as assignMallShopManager, o as enterPreviewMallOwnerSession, s as extendMallShopTrial, t as approvePendingMallShop, u as getMallOwnerOverview, v as listMallCommissionPayments, w as recordMallCommissionPayment, x as loginStaffAccount } from "./commerce.functions-DjsQoeJP.mjs";
import { n as consumePendingMallOwnerSession, t as AdminDashboard } from "./admin-dashboard-CISDDWod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-BpCWsUB4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/app/applet/src/components/mall-owner-dashboard.tsx";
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
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "min-h-screen bg-muted/30",
		dir,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
				className: "sticky top-0 z-30 border-b bg-background/95 backdrop-blur",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:h-20 sm:px-8",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Brand, { compact: true }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 335,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "hidden items-center gap-1.5 rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-bold text-champagne sm:inline-flex",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "size-3.5 text-gold" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 338,
									columnNumber: 15
								}, this), t("mallOwnerHeaderBadge")]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 337,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								asChild: true,
								variant: "ghost",
								size: "sm",
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
									to: "/",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, { className: "size-4" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 343,
											columnNumber: 17
										}, this),
										" ",
										t("mallStorefrontLink")
									]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 342,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 341,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LanguageMenuButton, {}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 346,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								variant: "ghost",
								size: "icon",
								"aria-label": t("logout"),
								onClick: onLogout,
								className: "rounded-full",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LogOut, { className: "size-4" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 354,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 347,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 336,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 334,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 333,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
				className: "mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-[11px] font-bold tracking-wider text-gold",
								children: t("ownerEyebrow")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 363,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "mt-1 text-2xl font-extrabold",
								children: t("ownerTitle")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 364,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-1 text-xs leading-6 text-muted-foreground",
								children: t("ownerSubtitle")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 365,
								columnNumber: 13
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 362,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								variant: "outline",
								size: "sm",
								className: "h-10 rounded-full px-4",
								onClick: () => void loadOverview(),
								disabled: loading,
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RefreshCw, { className: cn("size-4", loading && "animate-spin") }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 375,
										columnNumber: 15
									}, this),
									" ",
									t("refresh")
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 368,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								size: "lg",
								className: "h-10 rounded-full border border-gold/55 bg-ink px-5 text-xs font-bold text-champagne hover:bg-ink/90",
								onClick: () => setAddOpen(true),
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, { className: "size-4 text-gold" }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 382,
										columnNumber: 15
									}, this),
									" ",
									t("addNewShop")
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 377,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 367,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 361,
						columnNumber: 9
					}, this),
					overview?.supabaseConfigured === false && /* @__PURE__ */ (void 0)("div", {
						role: "alert",
						"data-testid": "supabase-demo-warning",
						className: "mt-5 flex items-start gap-3 rounded-2xl border border-amber-400/70 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-950",
						children: [/* @__PURE__ */ (void 0)(TriangleAlert, { className: "mt-0.5 size-4 shrink-0 text-amber-600" }, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 393,
							columnNumber: 13
						}, this), /* @__PURE__ */ (void 0)("p", { children: [
							/* @__PURE__ */ (void 0)("strong", { children: "وضع تجريبي مؤقت:" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 395,
								columnNumber: 15
							}, this),
							" مفاتيح Supabase غير محمّلة في هذه البيئة (",
							/* @__PURE__ */ (void 0)("span", {
								dir: "ltr",
								className: "font-mono",
								children: "SUPABASE_URL"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 396,
								columnNumber: 15
							}, this),
							" ",
							"/",
							" ",
							/* @__PURE__ */ (void 0)("span", {
								dir: "ltr",
								className: "font-mono",
								children: "SUPABASE_SERVICE_ROLE_KEY"
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 400,
								columnNumber: 15
							}, this),
							"). الأرقام والتعديلات الظاهرة مؤقتة في الذاكرة ولن تُحفظ بعد إعادة التشغيل أو النشر حتى تُفعّل المفاتيح."
						] }, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 394,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 388,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						"aria-label": t("totalDueCommissions"),
						className: "mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "rounded-2xl border border-gold/40 bg-card p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center justify-between text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("totalDueCommissions") }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 415,
											columnNumber: 15
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Coins, { className: "size-4 text-gold" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 416,
											columnNumber: 15
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 414,
										columnNumber: 13
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										dir: "ltr",
										className: "mt-2.5 text-start text-2xl font-extrabold tabular-nums",
										children: fmtAmount(overview?.totals.totalDue ?? 0, overview?.totals.currency ?? "DZD", locale)
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 418,
										columnNumber: 13
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-1 text-[10px] text-muted-foreground",
										children: t("totalDueCommissionsNote")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 425,
										columnNumber: 13
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 413,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "rounded-2xl border border-success/35 bg-card p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center justify-between text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("totalPaidCommissions") }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 430,
											columnNumber: 15
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleCheck, { className: "size-4 text-success" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 431,
											columnNumber: 15
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 429,
										columnNumber: 13
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										dir: "ltr",
										className: "mt-2.5 text-start text-2xl font-extrabold text-success tabular-nums",
										children: fmtAmount(overview?.totals.totalPaid ?? 0, overview?.totals.currency ?? "DZD", locale)
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 433,
										columnNumber: 13
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-1 text-[10px] text-muted-foreground",
										children: t("totalPaidCommissionsNote")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 443,
										columnNumber: 13
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 428,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "rounded-2xl border border-gold/55 bg-ink p-5 text-champagne",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center justify-between text-xs text-champagne/80",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("totalRemainingCommissions") }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 450,
											columnNumber: 15
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Wallet, { className: "size-4 text-gold" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 451,
											columnNumber: 15
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 449,
										columnNumber: 13
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										dir: "ltr",
										className: "mt-2.5 text-start text-2xl font-extrabold text-gold tabular-nums",
										children: fmtAmount(overview?.totals.totalRemaining ?? 0, overview?.totals.currency ?? "DZD", locale)
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 453,
										columnNumber: 13
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "mt-1 text-[10px] text-champagne/70",
										children: t("totalRemainingCommissionsNote")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 463,
										columnNumber: 13
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 448,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 409,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "mt-7 space-y-3",
						"data-testid": "pending-shop-requests-section",
						"aria-label": t("pendingRequestsTitle"),
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
								className: "flex items-center gap-2 text-base font-bold",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Clock, { className: "size-4 text-amber-600" }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 476,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("pendingRequestsTitle") }, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 477,
										columnNumber: 15
									}, this),
									pendingShops.length > 0 && /* @__PURE__ */ (void 0)("span", {
										className: "grid h-5 min-w-5 place-items-center rounded-full bg-amber-500/20 px-1.5 text-[11px] font-extrabold text-amber-800 tabular-nums",
										children: pendingShops.length
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 479,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 475,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 474,
							columnNumber: 11
						}, this), !loading && pendingShops.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "rounded-2xl border border-dashed border-gold/35 bg-card/70 px-5 py-4 text-xs text-muted-foreground",
							children: t("pendingRequestsEmpty")
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 487,
							columnNumber: 13
						}, this) : loading ? null : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: pendingShops.map((shop) => {
								const pav = localizePavilion(shop.pavilion, locale);
								return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
									"data-testid": `pending-shop-card-${shop.id}`,
									className: "flex flex-col justify-between rounded-2xl border-2 border-amber-400/50 bg-card p-5 shadow-xs",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-start justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
												className: "truncate text-base font-extrabold text-ink",
												children: shop.name
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 503,
												columnNumber: 27
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "mt-1 text-xs font-semibold text-muted-foreground",
												children: [
													pav.flag,
													" ",
													pav.label,
													shop.city ? ` — ${shop.city}` : ""
												]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 506,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 502,
											columnNumber: 25
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "shrink-0 rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-extrabold text-amber-800",
											children: t("pendingBadge")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 511,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 501,
										columnNumber: 23
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-3 space-y-1.5 rounded-xl bg-muted/45 px-3 py-2.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "text-muted-foreground",
													children: t("managerLabel")
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 518,
													columnNumber: 27
												}, this),
												" ",
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
													className: "text-foreground",
													children: shop.managerDisplayName || t("noManagerYet")
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 519,
													columnNumber: 27
												}, this),
												shop.managerUsername ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													dir: "ltr",
													className: "ms-1.5 font-mono text-[11px] text-gold",
													children: ["@", shop.managerUsername]
												}, void 0, true, {
													fileName: _jsxFileName$1,
													lineNumber: 523,
													columnNumber: 29
												}, this) : null
											] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 517,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "flex items-center gap-1.5",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Phone, { className: "size-3.5 text-gold" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 529,
													columnNumber: 27
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													dir: "ltr",
													className: "tabular-nums",
													children: shop.phone
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 530,
													columnNumber: 27
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 528,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "text-[11px] text-muted-foreground",
												children: [
													t("registeredAtLabel"),
													" ",
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														dir: "ltr",
														className: "font-mono",
														children: shop.createdAt.slice(0, 10)
													}, void 0, false, {
														fileName: _jsxFileName$1,
														lineNumber: 536,
														columnNumber: 27
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 534,
												columnNumber: 25
											}, this),
											(shop.planName || shop.packageType) && /* @__PURE__ */ (void 0)("p", {
												className: "flex flex-wrap items-center gap-1.5 text-[11px]",
												children: /* @__PURE__ */ (void 0)("span", {
													className: "inline-flex items-center gap-1 rounded-full border border-gold/40 bg-background px-2.5 py-0.5 font-bold text-ink",
													children: [shop.packageType === "free_trial" && /* @__PURE__ */ (void 0)(Gift, { className: "size-3 text-emerald-600" }, void 0, false, {
														fileName: _jsxFileName$1,
														lineNumber: 544,
														columnNumber: 33
													}, this), /* @__PURE__ */ (void 0)("span", { children: shop.planName || shop.packageType }, void 0, false, {
														fileName: _jsxFileName$1,
														lineNumber: 546,
														columnNumber: 31
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName$1,
													lineNumber: 542,
													columnNumber: 29
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 541,
												columnNumber: 27
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 516,
										columnNumber: 23
									}, this)] }, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 500,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-4 flex flex-wrap gap-2 border-t pt-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
											type: "button",
											size: "sm",
											"data-testid": `approve-pending-shop-${shop.id}`,
											disabled: approveMutation.isPending || rejectMutation.isPending,
											onClick: () => approveMutation.mutate({ data: {
												token: session.token,
												shopId: shop.id
											} }),
											className: "h-9 flex-1 rounded-full bg-emerald-600 px-4 text-xs font-extrabold text-white hover:bg-emerald-700",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(UserCheck, { className: "size-3.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 566,
												columnNumber: 25
											}, this), t("approveShopBtn")]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 554,
											columnNumber: 23
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleX, { className: "size-3.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 583,
												columnNumber: 25
											}, this), t("rejectShopBtn")]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 570,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 553,
										columnNumber: 21
									}, this)]
								}, shop.id, true, {
									fileName: _jsxFileName$1,
									lineNumber: 495,
									columnNumber: 19
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 491,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 469,
						columnNumber: 9
					}, this),
					expiredTrialShops.length > 0 && /* @__PURE__ */ (void 0)("section", {
						className: "mt-7 space-y-3",
						"data-testid": "expired-trial-shops-section",
						"aria-label": t("expiredTrialsTitle"),
						children: [/* @__PURE__ */ (void 0)("h2", {
							className: "flex items-center gap-2 text-base font-bold text-destructive",
							children: [
								/* @__PURE__ */ (void 0)(TriangleAlert, { className: "size-4" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 601,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("span", { children: t("expiredTrialsTitle") }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 602,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ (void 0)("span", {
									className: "grid h-5 min-w-5 place-items-center rounded-full bg-destructive/15 px-1.5 text-[11px] font-extrabold text-destructive tabular-nums",
									children: expiredTrialShops.length
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 603,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 600,
							columnNumber: 13
						}, this), /* @__PURE__ */ (void 0)("div", {
							className: "grid gap-3 md:grid-cols-2",
							children: expiredTrialShops.map((shop) => /* @__PURE__ */ (void 0)("article", {
								"data-testid": `expired-trial-card-${shop.id}`,
								className: "flex flex-col justify-between rounded-2xl border-2 border-destructive/40 bg-card p-4 shadow-xs",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (void 0)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (void 0)("h3", {
											className: "truncate text-base font-extrabold text-ink",
											children: shop.name
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 616,
											columnNumber: 23
										}, this), /* @__PURE__ */ (void 0)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [shop.planName || shop.packageType, shop.trialEndsAt ? ` · ${shop.trialEndsAt.slice(0, 10)}` : ""]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 617,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 615,
										columnNumber: 21
									}, this), /* @__PURE__ */ (void 0)("span", {
										className: "shrink-0 rounded-full bg-destructive/15 px-2.5 py-0.5 text-[11px] font-extrabold text-destructive",
										children: t("trialExpiredBadge")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 622,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 614,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("div", {
									className: "mt-3.5 flex flex-wrap gap-2 border-t pt-3",
									children: [/* @__PURE__ */ (void 0)(Button, {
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
										children: [/* @__PURE__ */ (void 0)(Clock, { className: "size-3.5" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 644,
											columnNumber: 23
										}, this), t("extendTrialBtn")]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 627,
										columnNumber: 21
									}, this), /* @__PURE__ */ (void 0)(Button, {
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
										children: [/* @__PURE__ */ (void 0)(CircleArrowUp, { className: "size-3.5 text-gold" }, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 659,
											columnNumber: 23
										}, this), t("upgradePaidPlanBtn")]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 647,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 626,
									columnNumber: 19
								}, this)]
							}, `expired-${shop.id}`, true, {
								fileName: _jsxFileName$1,
								lineNumber: 609,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 607,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 595,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
						className: "mt-7 space-y-3",
						"aria-label": t("shopsListTitle"),
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
							className: "text-base font-bold",
							children: t("shopsListTitle")
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 670,
							columnNumber: 11
						}, this), loading ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "rounded-2xl border bg-card p-10 text-center text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "mx-auto mb-2 size-5 animate-spin text-gold" }, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 674,
								columnNumber: 15
							}, this), t("loadingShops")]
						}, void 0, true, {
							fileName: _jsxFileName$1,
							lineNumber: 673,
							columnNumber: 13
						}, this) : !overview || activeShops.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "rounded-2xl border border-dashed border-gold/45 bg-card p-10 text-center text-xs text-muted-foreground",
							children: t("noShopsYet")
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 678,
							columnNumber: 13
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid gap-4 md:grid-cols-2",
							children: activeShops.map((shop) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
								"data-testid": `active-shop-card-${shop.id}`,
								className: cn("flex flex-col justify-between rounded-2xl border bg-card p-5 transition-colors", shop.isActive ? "border-border" : "border-destructive/30 opacity-75"),
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
														className: "truncate text-base font-extrabold",
														children: shop.name
													}, void 0, false, {
														fileName: _jsxFileName$1,
														lineNumber: 696,
														columnNumber: 27
													}, this),
													shop.isVip && /* @__PURE__ */ (void 0)("span", {
														className: "inline-flex shrink-0 items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[10px] font-extrabold text-ink",
														children: [
															/* @__PURE__ */ (void 0)(Crown, { className: "size-3" }, void 0, false, {
																fileName: _jsxFileName$1,
																lineNumber: 699,
																columnNumber: 31
															}, this),
															" ",
															t("vipBadge")
														]
													}, void 0, true, {
														fileName: _jsxFileName$1,
														lineNumber: 698,
														columnNumber: 29
													}, this),
													shop.packageType === "free_trial" && /* @__PURE__ */ (void 0)("span", {
														"data-testid": `shop-trial-badge-${shop.id}`,
														className: cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold", shop.isTrialExpired ? "bg-destructive/15 text-destructive" : "bg-emerald-500/15 text-emerald-800"),
														children: [/* @__PURE__ */ (void 0)(Gift, { className: "size-3" }, void 0, false, {
															fileName: _jsxFileName$1,
															lineNumber: 712,
															columnNumber: 31
														}, this), shop.isTrialExpired ? t("trialExpiredBadge") : `${t("trialEndsPrefix")} ${shop.trialEndsAt ? shop.trialEndsAt.slice(0, 10) : `${shop.trialDays ?? 30}d`}`]
													}, void 0, true, {
														fileName: _jsxFileName$1,
														lineNumber: 703,
														columnNumber: 29
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 695,
												columnNumber: 25
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "mt-1 flex items-center gap-1.5 text-xs text-muted-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Phone, { className: "size-3.5 text-gold" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 720,
													columnNumber: 27
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													dir: "ltr",
													className: "tabular-nums",
													children: shop.phone
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 721,
													columnNumber: 27
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 719,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 694,
											columnNumber: 23
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: cn("shrink-0 rounded-full px-3 py-1 text-[11px] font-bold", shop.isActive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"),
											children: shop.isActive ? t("activeStatus") : t("suspendedStatus")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 726,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 693,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/45 px-3 py-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "flex items-center gap-1.5 font-semibold text-foreground",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Percent, { className: "size-3.5 text-gold" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 740,
													columnNumber: 25
												}, this),
												t("commissionLabel"),
												" ",
												localizeCommissionSummary(shop.commissionType, shop.commissionValue, shop.commissionCurrency, locale)
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 739,
											columnNumber: 23
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "text-[11px] text-muted-foreground",
											children: shop.managerUsername ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
												t("managerLabel"),
												" ",
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													dir: "ltr",
													className: "font-semibold text-foreground",
													children: ["@", shop.managerUsername]
												}, void 0, true, {
													fileName: _jsxFileName$1,
													lineNumber: 753,
													columnNumber: 29
												}, this)
											] }, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 751,
												columnNumber: 27
											}, this) : t("noManagerYet")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 749,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 738,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gold/25 bg-background px-3 py-2 text-[11px]",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "inline-flex items-center gap-1.5 font-semibold",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Gift, { className: "size-3.5 text-gold" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 765,
													columnNumber: 25
												}, this),
												t("referralCodeLabel"),
												" ",
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													dir: "ltr",
													className: "font-extrabold text-ink",
													children: shop.referralCode
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 767,
													columnNumber: 25
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "text-muted-foreground",
													children: [
														"(",
														shop.activeReferredCount,
														"/3 ",
														t("activeShortLabel"),
														")"
													]
												}, void 0, true, {
													fileName: _jsxFileName$1,
													lineNumber: 770,
													columnNumber: 25
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 764,
											columnNumber: 23
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: cn("rounded-full px-2.5 py-0.5 text-[10px] font-bold", shop.hasReferralDiscount30 ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"),
											children: shop.hasReferralDiscount30 ? `${t("discount30ActiveLabel")} (${fmtAmount(shop.discountedMonthlyFeeDzd, "DZD", locale)})` : `${t("fullSubscriptionLabel")} (${fmtAmount(shop.monthlyPlanPriceDzd, "DZD", locale)})`
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 774,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 763,
										columnNumber: 21
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "mt-3 grid grid-cols-2 gap-2 text-center sm:grid-cols-4",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "rounded-xl border border-gold/25 bg-champagne/15 p-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													className: "text-[10px] text-muted-foreground",
													children: t("deliveredSalesLabel")
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 790,
													columnNumber: 25
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													dir: "ltr",
													"data-testid": `shop-delivered-sales-${shop.id}`,
													className: "mt-1 text-xs font-extrabold text-ink tabular-nums",
													children: fmtAmount(shop.deliveredSalesTotal ?? 0, shop.commissionCurrency, locale)
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 793,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 789,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "rounded-xl border bg-background p-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													className: "text-[10px] text-muted-foreground",
													children: t("dueLabel")
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 806,
													columnNumber: 25
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													dir: "ltr",
													"data-testid": `shop-due-commission-${shop.id}`,
													className: "mt-1 text-xs font-extrabold tabular-nums",
													children: fmtAmount(shop.dueCommission, shop.commissionCurrency, locale)
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 807,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 805,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "rounded-xl border border-success/25 bg-background p-2.5",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													className: "text-[10px] text-muted-foreground",
													children: t("paidLabel")
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 816,
													columnNumber: 25
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													dir: "ltr",
													className: "mt-1 text-xs font-extrabold text-success tabular-nums",
													children: fmtAmount(shop.paidCommission, shop.commissionCurrency, locale)
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 817,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 815,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "rounded-xl border border-gold/40 bg-ink p-2.5 text-champagne",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													className: "text-[10px] text-champagne/75",
													children: t("remainingLabel")
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 825,
													columnNumber: 25
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													dir: "ltr",
													className: "mt-1 text-xs font-extrabold text-gold tabular-nums",
													children: fmtAmount(shop.remainingCommission, shop.commissionCurrency, locale)
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 826,
													columnNumber: 25
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName$1,
												lineNumber: 824,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 788,
										columnNumber: 21
									}, this)
								] }, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 692,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-4 flex flex-wrap gap-2 border-t pt-3.5",
									children: [
										shop.packageType === "free_trial" && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)(Button, {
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
											children: [/* @__PURE__ */ (void 0)(Clock, { className: "size-3.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 855,
												columnNumber: 27
											}, this), t("extendTrialBtn")]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 836,
											columnNumber: 25
										}, this), /* @__PURE__ */ (void 0)(Button, {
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
											children: [/* @__PURE__ */ (void 0)(CircleArrowUp, { className: "size-3.5 text-gold" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 877,
												columnNumber: 27
											}, this), t("upgradePaidPlanBtn")]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 858,
											columnNumber: 25
										}, this)] }, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 835,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Power, { className: "size-3.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 899,
												columnNumber: 23
											}, this), shop.isActive ? t("suspendAction") : t("activateAction")]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 882,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Crown, { className: "size-3.5 text-gold" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 920,
												columnNumber: 23
											}, this), shop.isVip ? t("vipEnabled") : t("enableVip")]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 903,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CircleCheck, { className: "size-3.5" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 945,
												columnNumber: 23
											}, this), shop.subscriptionPaidMonth ? t("paidThisMonth") : t("unpaidThisMonth")]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 924,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Percent, { className: "size-3.5 text-gold" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 964,
													columnNumber: 23
												}, this),
												" ",
												t("commissionBtn")
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 949,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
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
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KeyRound, { className: "size-3.5 text-gold" }, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 979,
												columnNumber: 23
											}, this), shop.managerUsername ? t("updateManagerBtn") : t("createManagerBtn")]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 967,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
											type: "button",
											size: "sm",
											className: "h-8 rounded-full border border-gold/55 bg-ink px-3.5 text-[11px] font-bold text-champagne",
											onClick: () => {
												setPaymentShop(shop);
												setPayAmount(shop.remainingCommission > 0 ? String(shop.remainingCommission) : "");
												setPayNote("");
											},
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Wallet, { className: "size-3.5 text-gold" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 995,
													columnNumber: 23
												}, this),
												" ",
												t("recordPaymentBtn")
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 983,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
											type: "button",
											size: "sm",
											variant: "ghost",
											className: "h-8 rounded-full text-[11px]",
											onClick: () => void openHistory(shop),
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(History, { className: "size-3.5" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1005,
													columnNumber: 23
												}, this),
												" ",
												t("paymentHistoryBtn")
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 998,
											columnNumber: 21
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 833,
									columnNumber: 19
								}, this)]
							}, shop.id, true, {
								fileName: _jsxFileName$1,
								lineNumber: 684,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 682,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 669,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$1,
				lineNumber: 360,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
				open: addOpen,
				onOpenChange: setAddOpen,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
					className: "max-h-[92vh] w-[95vw] max-w-md mx-auto overflow-y-auto overflow-x-hidden sm:max-w-lg",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, { children: t("addShopDialogTitle") }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1022,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, { children: t("addShopDialogDesc") }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1023,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1021,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
						onSubmit: handleAddSubmit,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "grid gap-3 sm:grid-cols-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											className: "text-xs",
											children: t("shopNameLabel")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1028,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											required: true,
											value: newName,
											onChange: (e) => setNewName(e.target.value),
											placeholder: "Boutique Lumière",
											className: "h-10 text-xs"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1029,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1027,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											className: "text-xs",
											children: t("shopPhoneLabel")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1038,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											required: true,
											dir: "ltr",
											value: newPhone,
											onChange: (e) => setNewPhone(e.target.value),
											placeholder: "+213 555 00 00 00",
											className: "h-10 text-xs"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1039,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1037,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											className: "text-xs",
											children: t("pavilionFieldLabel")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1049,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
											value: newPavilion,
											onChange: (e) => setNewPavilion(e.target.value),
											className: "h-10 w-full rounded-md border border-input bg-background px-3 text-xs",
											children: pavilionOptions.map((p) => {
												const localized = localizePavilion(p.id, locale, p.flag);
												return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
													value: p.id,
													children: [
														localized.flag,
														" ",
														localized.label
													]
												}, p.id, true, {
													fileName: _jsxFileName$1,
													lineNumber: 1058,
													columnNumber: 23
												}, this);
											})
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1050,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1048,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											className: "text-xs",
											children: t("cityOptionalLabel")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1066,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											value: newCity,
											onChange: (e) => setNewCity(e.target.value),
											placeholder: locale === "ar" ? "الجزائر العاصمة" : locale === "fr" ? "Alger" : locale === "tr" ? "İstanbul" : locale === "zh" ? "阿尔及尔" : "Algiers",
											className: "h-10 text-xs"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1067,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1065,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											className: "text-xs",
											children: t("inviterReferralCodeLabel")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1085,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											dir: "ltr",
											value: newReferredBy,
											onChange: (e) => setNewReferredBy(e.target.value),
											placeholder: "HM-01",
											className: "h-10 text-xs uppercase"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1086,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1084,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-end",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
											className: "flex h-10 w-full cursor-pointer items-center gap-2 rounded-md border border-gold/40 bg-background px-3 text-xs font-bold",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
													type: "checkbox",
													checked: newIsVip,
													onChange: (e) => setNewIsVip(e.target.checked),
													className: "size-4 accent-gold"
												}, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1096,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Crown, { className: "size-3.5 text-gold" }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1102,
													columnNumber: 19
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("enableVipCheckbox") }, void 0, false, {
													fileName: _jsxFileName$1,
													lineNumber: 1103,
													columnNumber: 19
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1095,
											columnNumber: 17
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1094,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1026,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "grid gap-3 rounded-xl border border-gold/30 bg-muted/30 p-3.5 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										className: "text-xs",
										children: t("commissionTypeLabel")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1110,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
										value: newCommType,
										onChange: (e) => setNewCommType(e.target.value),
										className: "h-10 w-full rounded-md border border-input bg-background px-3 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
											value: "percentage",
											children: t("commissionTypePercentage")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1116,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
											value: "fixed_per_order",
											children: t("commissionTypeFixed")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1117,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1111,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1109,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										className: "text-xs",
										children: newCommType === "percentage" ? t("percentageLabel") : `${t("amountLabel")} (DZD)`
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1121,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										type: "number",
										min: 0,
										max: newCommType === "percentage" ? 100 : 1e6,
										step: "any",
										required: true,
										dir: "ltr",
										value: newCommValue,
										onChange: (e) => setNewCommValue(e.target.value),
										className: "h-10 text-xs tabular-nums"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1126,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1120,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1108,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-3 rounded-xl border p-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-xs font-bold text-gold",
										children: t("shopManagerAccountHeading")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1141,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "grid gap-3 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
												className: "text-xs",
												children: t("managerDisplayNameLabel")
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1144,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												required: true,
												value: newMgrName,
												onChange: (e) => setNewMgrName(e.target.value),
												placeholder: "Sarah Benali",
												className: "h-10 text-xs"
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1145,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1143,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
												className: "text-xs",
												children: t("englishUsernameLabel")
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1154,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												required: true,
												dir: "ltr",
												value: newMgrUser,
												onChange: (e) => setNewMgrUser(e.target.value),
												placeholder: "nour_owner",
												className: "h-10 text-xs"
											}, void 0, false, {
												fileName: _jsxFileName$1,
												lineNumber: 1155,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$1,
											lineNumber: 1153,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1142,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											className: "text-xs",
											children: t("password8CharsLabel")
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1166,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											required: true,
											minLength: 8,
											type: "password",
											dir: "ltr",
											value: newMgrPass,
											onChange: (e) => setNewMgrPass(e.target.value),
											placeholder: "••••••••",
											className: "h-10 text-xs"
										}, void 0, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1167,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$1,
										lineNumber: 1165,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1140,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "submit",
								disabled: createShopMutation.isPending,
								className: "h-11 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
								children: createShopMutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1186,
									columnNumber: 17
								}, this) : t("createShopAndManagerBtn")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1180,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1025,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1017,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1016,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
				open: Boolean(commissionShop),
				onOpenChange: (o) => !o && setCommissionShop(null),
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
					className: "w-[95vw] max-w-md mx-auto overflow-x-hidden",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, { children: [
						t("editCommissionTitle"),
						" — ",
						commissionShop?.name
					] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1199,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, { children: t("editCommissionDesc") }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1202,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1198,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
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
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									className: "text-xs",
									children: t("calculationMethodLabel")
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1223,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
									value: editCommType,
									onChange: (e) => setEditCommType(e.target.value),
									className: "h-10 w-full rounded-md border border-input bg-background px-3 text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
										value: "percentage",
										children: t("commissionTypePercentage")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1229,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
										value: "fixed_per_order",
										children: t("commissionTypeFixed")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1230,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1224,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1222,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										className: "text-xs",
										children: editCommType === "percentage" ? t("percentageLabel") : t("amountLabel")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1235,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										type: "number",
										min: 0,
										max: editCommType === "percentage" ? 100 : 1e6,
										step: "any",
										required: true,
										dir: "ltr",
										value: editCommValue,
										onChange: (e) => setEditCommValue(e.target.value),
										className: "h-10 text-xs tabular-nums"
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1238,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1234,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										className: "text-xs",
										children: t("currencyLabel")
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1251,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", {
										value: editCommCurrency,
										onChange: (e) => setEditCommCurrency(e.target.value),
										className: "h-10 w-full rounded-md border border-input bg-background px-3 text-xs",
										children: [
											"DZD",
											"EUR",
											"USD",
											"TRY",
											"TND"
										].map((c) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", {
											value: c,
											children: c
										}, c, false, {
											fileName: _jsxFileName$1,
											lineNumber: 1260,
											columnNumber: 21
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName$1,
										lineNumber: 1252,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1250,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1233,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "submit",
								disabled: commissionMutation.isPending,
								className: "h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
								children: commissionMutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1273,
									columnNumber: 17
								}, this) : t("saveCommissionBtn")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1267,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1204,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1197,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1196,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
				open: Boolean(managerShop),
				onOpenChange: (o) => !o && setManagerShop(null),
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
					className: "w-[95vw] max-w-md mx-auto overflow-x-hidden",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, { children: [
						t("managerAccountTitle"),
						" — ",
						managerShop?.name
					] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1286,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, { children: t("managerAccountDesc") }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1289,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1285,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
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
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									className: "text-xs",
									children: t("managerDisplayNameLabel")
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1310,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									required: true,
									value: mgrDisplayName,
									onChange: (e) => setMgrDisplayName(e.target.value),
									className: "h-10 text-xs"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1311,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1309,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									className: "text-xs",
									children: t("englishUsernameLabel")
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1319,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									required: true,
									dir: "ltr",
									value: mgrUsername,
									onChange: (e) => setMgrUsername(e.target.value),
									className: "h-10 text-xs"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1320,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1318,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									className: "text-xs",
									children: t("newPassword8PlusLabel")
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1329,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									required: true,
									minLength: 8,
									type: "password",
									dir: "ltr",
									value: mgrPassword,
									onChange: (e) => setMgrPassword(e.target.value),
									className: "h-10 text-xs"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1330,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1328,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "submit",
								disabled: managerMutation.isPending,
								className: "h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
								children: managerMutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1346,
									columnNumber: 17
								}, this) : t("saveManagerBtn")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1340,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1291,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1284,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1283,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
				open: Boolean(paymentShop),
				onOpenChange: (o) => !o && setPaymentShop(null),
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
					className: "w-[95vw] max-w-md mx-auto overflow-x-hidden",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, { children: [
						t("recordCommissionPaymentTitle"),
						" — ",
						paymentShop?.name
					] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1359,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, { children: [
						t("currentRemainingLabel"),
						" ",
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							dir: "ltr",
							className: "font-bold text-foreground",
							children: fmtAmount(paymentShop?.remainingCommission ?? 0, paymentShop?.commissionCurrency ?? "DZD", locale)
						}, void 0, false, {
							fileName: _jsxFileName$1,
							lineNumber: 1364,
							columnNumber: 15
						}, this)
					] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1362,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1358,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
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
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									className: "text-xs",
									children: [
										t("paidAmountLabel"),
										" (",
										paymentShop?.commissionCurrency ?? "DZD",
										")"
									]
								}, void 0, true, {
									fileName: _jsxFileName$1,
									lineNumber: 1389,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									type: "number",
									min: .01,
									step: "any",
									required: true,
									dir: "ltr",
									value: payAmount,
									onChange: (e) => setPayAmount(e.target.value),
									className: "h-10 text-xs tabular-nums"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1392,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1388,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
									className: "text-xs",
									children: t("noteOptionalLabel")
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1404,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
									value: payNote,
									onChange: (e) => setPayNote(e.target.value),
									placeholder: "...",
									className: "h-10 text-xs"
								}, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1405,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1403,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "submit",
								disabled: paymentMutation.isPending,
								className: "h-10 w-full rounded-full border border-gold/55 bg-ink text-xs font-bold text-champagne",
								children: paymentMutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin" }, void 0, false, {
									fileName: _jsxFileName$1,
									lineNumber: 1418,
									columnNumber: 17
								}, this) : t("confirmPaymentBtn")
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1412,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1373,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1357,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1356,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
				open: Boolean(historyShop),
				onOpenChange: (o) => !o && setHistoryShop(null),
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
					className: "w-[95vw] max-w-md mx-auto overflow-x-hidden",
					dir,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, { children: [
						t("paymentHistoryTitle"),
						" — ",
						historyShop?.name
					] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1431,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, { children: t("paymentHistoryDesc") }, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1434,
						columnNumber: 13
					}, this)] }, void 0, true, {
						fileName: _jsxFileName$1,
						lineNumber: 1430,
						columnNumber: 11
					}, this), historyLoading ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "py-6 text-center text-xs text-muted-foreground",
						children: t("loadingGeneric")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1437,
						columnNumber: 13
					}, this) : paymentHistory.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "py-6 text-center text-xs text-muted-foreground",
						children: t("noCommissionPaymentsYet")
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1439,
						columnNumber: 13
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "max-h-72 space-y-2 overflow-y-auto",
						children: paymentHistory.map((p) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-center justify-between rounded-xl border p-3 text-xs",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "font-semibold",
								children: p.note
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1450,
								columnNumber: 21
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-[10px] text-muted-foreground",
								children: [
									new Date(p.createdAt).toLocaleString(locale === "en" ? "en-US" : locale === "tr" ? "tr-TR" : locale === "zh" ? "zh-CN" : "fr-FR"),
									" ",
									"· ",
									p.recordedBy
								]
							}, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1451,
								columnNumber: 21
							}, this)] }, void 0, true, {
								fileName: _jsxFileName$1,
								lineNumber: 1449,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								dir: "ltr",
								className: "font-extrabold text-success tabular-nums",
								children: fmtAmount(p.amount, p.currency, locale)
							}, void 0, false, {
								fileName: _jsxFileName$1,
								lineNumber: 1464,
								columnNumber: 19
							}, this)]
						}, p.id, true, {
							fileName: _jsxFileName$1,
							lineNumber: 1445,
							columnNumber: 17
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName$1,
						lineNumber: 1443,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$1,
					lineNumber: 1429,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 1428,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 332,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/src/routes/admin.tsx?tsr-split=component";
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
		if (session.role === "mall_owner") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MallOwnerDashboard, {
			session,
			onLogout: handleLogout
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 166,
			columnNumber: 14
		}, this);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AdminDashboard, {
			initialProducts: products,
			session,
			onLogout: handleLogout
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 168,
			columnNumber: 12
		}, this);
	}
	const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
	if (checkingPreview) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
		className: "paper-texture relative flex min-h-screen items-center justify-center px-4 py-10",
		dir,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "absolute end-4 top-4",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LanguageMenuButton, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 174,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 173,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/",
				"aria-label": t("brandHomeAria"),
				className: "inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
					src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
					alt: t("brandHomeAria"),
					className: "block h-16 w-auto max-w-full object-contain sm:h-20"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 178,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 177,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin text-gold" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 181,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("openingDashboardLoader") }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 182,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 180,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 176,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 172,
		columnNumber: 12
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", {
		className: "paper-texture relative flex min-h-screen items-center justify-center px-4 pt-16 pb-10 sm:py-10",
		dir,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/",
				"aria-label": t("backToStore"),
				className: "absolute start-4 top-4 inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background/90 px-3 text-xs font-semibold text-foreground shadow-xs transition-colors hover:border-gold/60 hover:bg-muted/60",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(BackIcon, {
					className: "size-4 shrink-0",
					"aria-hidden": "true"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 189,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("backToStore") }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 190,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 188,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "absolute end-4 top-4",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LanguageMenuButton, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 193,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 192,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "w-full max-w-md",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "text-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
							to: "/",
							"aria-label": t("brandHomeAria"),
							className: "inline-flex items-center justify-center rounded-xl transition-opacity hover:opacity-90",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
								src: "/assets/aistudio/hadjer-mall-header_e44629df.png",
								alt: t("brandHomeAria"),
								className: "block h-16 w-auto max-w-full object-contain sm:h-20"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 198,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 197,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 196,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-8 rounded-3xl border border-gold/30 bg-card p-6 shadow-xl shadow-black/5 sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "mx-auto grid size-12 place-items-center rounded-full bg-champagne/40 text-gold",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LockKeyhole, { className: "size-5" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 203,
									columnNumber: 13
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 202,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
								className: "mt-5 text-center text-xl font-semibold",
								children: t("adminPortalTitle")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 205,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2 text-center text-xs leading-6 text-muted-foreground",
								children: t("adminPortalSub")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 206,
								columnNumber: 11
							}, this),
							isPreviewBypass && /* @__PURE__ */ (void 0)("div", {
								className: "mt-4 rounded-xl border border-gold/40 bg-champagne/20 px-3.5 py-2.5 text-[11px] leading-5 text-foreground",
								children: [/* @__PURE__ */ (void 0)("span", {
									className: "inline-flex items-center gap-1.5 font-bold text-ink",
									children: [
										/* @__PURE__ */ (void 0)(ShieldCheck, { className: "size-3.5 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 212,
											columnNumber: 17
										}, this),
										" ",
										t("previewModeBadge")
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 211,
									columnNumber: 15
								}, this), /* @__PURE__ */ (void 0)("p", {
									className: "mt-0.5 text-muted-foreground",
									children: t("previewModeDesc")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 214,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 210,
								columnNumber: 31
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-5 grid grid-cols-2 gap-1 rounded-full bg-muted p-1 text-xs font-bold",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									onClick: () => setLoginMode("mall_owner"),
									className: cn("rounded-full py-2 transition-colors", loginMode === "mall_owner" ? "bg-ink text-champagne" : "text-muted-foreground"),
									children: t("mallOwnerTab")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 218,
									columnNumber: 13
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									onClick: () => setLoginMode("shop"),
									className: cn("inline-flex items-center justify-center gap-1 rounded-full py-2 transition-colors", loginMode === "shop" ? "bg-ink text-champagne" : "text-muted-foreground"),
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, { className: "size-3.5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 222,
											columnNumber: 15
										}, this),
										" ",
										t("shopDashboardTab")
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 221,
									columnNumber: 13
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 217,
								columnNumber: 11
							}, this),
							loginMode === "mall_owner" ? isPreviewBypass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "mt-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "text-center text-xs leading-6 text-muted-foreground",
										children: t("previewDirectEntryHint")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 227,
										columnNumber: 17
									}, this),
									previewEnterMutation.isError && /* @__PURE__ */ (void 0)("p", {
										role: "alert",
										className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
										children: previewEnterMutation.error instanceof Error ? previewEnterMutation.error.message : t("openingDashboardLoader")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 230,
										columnNumber: 50
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										type: "button",
										size: "lg",
										disabled: previewEnterMutation.isPending,
										onClick: () => previewEnterMutation.mutate(),
										className: "h-12 w-full rounded-full border border-gold/55 bg-ink text-champagne",
										children: previewEnterMutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "animate-spin" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 235,
												columnNumber: 23
											}, this),
											" ",
											t("enteringLoader")
										] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 234,
											columnNumber: 53
										}, this) : t("enterMallOwnerDashboard")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 233,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 226,
								columnNumber: 59
							}, this) : isEnvPasswordLocked ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								role: "alert",
								"data-testid": "admin-env-locked",
								className: "mt-6 space-y-3 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-sm font-bold text-destructive",
									children: locale === "fr" ? "Accès verrouillé" : locale === "en" ? "Admin access locked" : locale === "tr" ? "Yönetici girişi kilitli" : locale === "zh" ? "管理员登录已锁定" : "الدخول مغلق"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 239,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs leading-6 text-foreground",
									children: locale === "fr" ? "Le mot de passe administrateur doit être défini uniquement dans les variables d'environnement du serveur (ADMIN_PANEL ou ADMIN_PANEL_PASSWORD)." : locale === "en" ? "Admin password must be configured exclusively via server environment variables (ADMIN_PANEL or ADMIN_PANEL_PASSWORD). UI setup is disabled." : locale === "tr" ? "Yönetici şifresi yalnızca sunucu ortam değişkenlerinden (ADMIN_PANEL veya ADMIN_PANEL_PASSWORD) ayarlanmalıdır. Arayüzden şifre belirleme kapalıdır." : locale === "zh" ? "正式环境中管理员密码仅支持通过服务器环境变量（ADMIN_PANEL 或 ADMIN_PANEL_PASSWORD）配置，已禁用从页面设置密码。" : "تعيين كلمة سر المدير من الواجهة معطل في النسخة المنشورة. يجب ضبطها من متغيرات البيئة فقط (ADMIN_PANEL أو ADMIN_PANEL_PASSWORD)، ويبقى الدخول مغلقاً حتى يتم ضبطها."
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 242,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 238,
								columnNumber: 46
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
								onSubmit: submitOwner,
								className: "mt-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
												htmlFor: "admin-password",
												children: t("adminPasswordLabel")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 247,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "relative",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KeyRound, { className: "absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 249,
													columnNumber: 21
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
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
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 250,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 248,
												columnNumber: 19
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "text-[11px] leading-5 text-muted-foreground",
												children: t("mallOwnerIsolationNote")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 252,
												columnNumber: 19
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 246,
										columnNumber: 17
									}, this),
									ownerLogin.isError && /* @__PURE__ */ (void 0)("p", {
										role: "alert",
										className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
										children: ownerLogin.error instanceof Error ? ownerLogin.error.message : t("enterAsMallOwner")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 256,
										columnNumber: 40
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										type: "submit",
										size: "lg",
										disabled: ownerLogin.isPending,
										className: "h-12 w-full rounded-full bg-ink text-ink-foreground",
										children: ownerLogin.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "animate-spin" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 261,
												columnNumber: 23
											}, this),
											" ",
											t("verifyingLoader")
										] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 260,
											columnNumber: 43
										}, this) : t("enterAsMallOwner")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 259,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 245,
								columnNumber: 24
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
								onSubmit: submitStaff,
								className: "mt-6 space-y-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "staff-username",
											children: t("staffUsernameLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 266,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(User, { className: "absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 268,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
												id: "staff-username",
												required: true,
												autoComplete: "username",
												dir: "ltr",
												value: username,
												onChange: (e) => setUsername(e.target.value),
												className: cn("h-12 text-start", dir === "rtl" ? "pr-10 pl-3" : "pl-10 pr-3"),
												placeholder: "shop_manager"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 269,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 267,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 265,
										columnNumber: 15
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
											htmlFor: "staff-password",
											children: t("passwordLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 273,
											columnNumber: 17
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "relative",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KeyRound, { className: "pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 275,
												columnNumber: 19
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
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
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 276,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 274,
											columnNumber: 17
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 272,
										columnNumber: 15
									}, this),
									staffLogin.isError && /* @__PURE__ */ (void 0)("p", {
										role: "alert",
										className: "rounded-xl bg-destructive/10 p-3 text-xs leading-5 text-destructive",
										children: staffLogin.error instanceof Error ? staffLogin.error.message : t("enterShopDashboard")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 279,
										columnNumber: 38
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										type: "submit",
										size: "lg",
										disabled: staffLogin.isPending,
										className: "h-12 w-full rounded-full bg-ink text-ink-foreground",
										children: staffLogin.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "animate-spin" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 284,
												columnNumber: 21
											}, this),
											" ",
											t("verifyingLoader")
										] }, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 283,
											columnNumber: 41
										}, this) : t("enterShopDashboard")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 282,
										columnNumber: 15
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 264,
								columnNumber: 25
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 201,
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
									lineNumber: 291,
									columnNumber: 13
								}, this),
								" ",
								t("backToStore")
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 290,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 289,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 195,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 187,
		columnNumber: 10
	}, this);
}
//#endregion
export { AdminPage as component };
