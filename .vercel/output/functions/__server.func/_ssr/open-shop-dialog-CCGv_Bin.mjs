import { o as __toESM } from "../_runtime.mjs";
import { c as RENTAL_PLANS, o as MALL_PAVILIONS, t as ADMIN_WHATSAPP_DISPLAY } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { s as formatPrice } from "./pricing-TrW4S6XA.mjs";
import { L as localizeRentalPlan, N as localizePavilion } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { t as Check } from "../_libs/lucide-react11.mjs";
import { t as Crown } from "../_libs/lucide-react20.mjs";
import { n as EyeOff, t as Eye } from "../_libs/lucide-react23.mjs";
import { n as Info, t as MessageCircleMore } from "../_libs/lucide-react27.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { t as Send } from "../_libs/lucide-react41.mjs";
import { t as Sparkles } from "../_libs/lucide-react44.mjs";
import { t as Store } from "../_libs/lucide-react45.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as Input, r as DialogDescription, t as Dialog } from "./input-De4MNM-t.mjs";
import { t as Label } from "./label-BIPKV-Kd.mjs";
import { t as getRentShopWhatsAppUrl } from "./whatsapp-C3nqNNac.mjs";
import { t as VerifiedMerchantBadge } from "./verified-merchant-badge-DGPLfCbL.mjs";
import { T as registerPendingShop } from "./commerce.functions-DjsQoeJP.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-DwPUtp9A.mjs";
import { a as TooltipTrigger$1, i as TooltipProvider$1, n as TooltipContent$1, r as TooltipPortal, t as Tooltip$1 } from "../_libs/radix-ui__react-tooltip.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/open-shop-dialog-CCGv_Bin.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/app/applet/src/components/ui/tooltip.tsx";
var TooltipProvider = TooltipProvider$1;
var Tooltip = Tooltip$1;
var TooltipTrigger = TooltipTrigger$1;
var TooltipContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipPortal, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipContent$1, {
	ref,
	sideOffset,
	className: cn("z-[110] overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-tooltip-content-transform-origin)", className),
	...props
}, void 0, false, {
	fileName: _jsxFileName$1,
	lineNumber: 19,
	columnNumber: 5
}, void 0) }, void 0, false, {
	fileName: _jsxFileName$1,
	lineNumber: 18,
	columnNumber: 3
}, void 0));
TooltipContent.displayName = TooltipContent$1.displayName;
var _jsxFileName = "/app/applet/src/components/open-shop-dialog.tsx";
var pavilionOptions = MALL_PAVILIONS.filter((p) => p.id !== "all");
var FEATURED_PLANS = RENTAL_PLANS.filter((p) => p.id === "free_trial" || p.id === "monthly" || p.id === "lifetime");
function OpenShopDialog({ open, defaultPavilion = "dz", onOpenChange, onShopCreated: _onShopCreated }) {
	const { locale, dir, t } = useLanguage();
	const registerFn = useServerFn(registerPendingShop);
	const [owner, setOwner] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [pavilion, setPavilion] = (0, import_react.useState)(defaultPavilion);
	const [specialty, setSpecialty] = (0, import_react.useState)("");
	const [phone, setPhone] = (0, import_react.useState)("");
	const [planId, setPlanId] = (0, import_react.useState)("lifetime");
	const [username, setUsername] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [createdShop, setCreatedShop] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (open) {
			setPavilion(defaultPavilion);
			setError("");
			setCreatedShop(null);
			setShowPassword(false);
		}
	}, [open, defaultPavilion]);
	const selectedPlan = FEATURED_PLANS.find((plan) => plan.id === planId) ?? FEATURED_PLANS[0];
	const localizedSelectedPlan = localizeRentalPlan(selectedPlan.id, locale);
	const pavilionInfo = localizePavilion(pavilion, locale);
	const validateFields = () => {
		const trimmedOwner = owner.trim();
		const trimmedName = name.trim();
		const trimmedSpecialty = specialty.trim();
		const trimmedPhone = phone.trim();
		const normalizedUsername = username.trim().toLowerCase();
		if (trimmedOwner.length < 2) {
			setError(locale === "fr" ? "Veuillez saisir votre nom complet." : locale === "en" ? "Please enter your full name." : locale === "tr" ? "Lütfen adınızı ve soyadınızı girin." : locale === "zh" ? "请输入您的姓名。" : "يرجى إدخال الاسم الكامل للتاجر.");
			return null;
		}
		if (trimmedName.length < 2) {
			setError(locale === "fr" ? "Veuillez saisir le nom de la boutique (2+ caractères)." : locale === "en" ? "Please enter the shop name (at least 2 characters)." : locale === "tr" ? "Lütfen mağaza adını girin (en az 2 karakter)." : locale === "zh" ? "请输入店铺名称（至少 2 个字符）。" : "يرجى إدخال اسم المحل (حرفان على الأقل).");
			return null;
		}
		if (trimmedSpecialty.length < 2) {
			setError(locale === "fr" ? "Veuillez préciser la spécialité de votre boutique." : locale === "en" ? "Please enter your shop specialty." : locale === "tr" ? "Lütfen mağazanızın uzmanlık alanını belirtin." : locale === "zh" ? "请输入店铺经营类目。" : "يرجى إدخال تخصص المحل (مثال: ملابس نسائية، تجميل...).");
			return null;
		}
		if (!/^\+?[0-9\s-]{8,20}$/.test(trimmedPhone)) {
			setError(locale === "fr" ? "Veuillez saisir un numéro de téléphone / WhatsApp valide." : locale === "en" ? "Please enter a valid phone or WhatsApp number." : locale === "tr" ? "Lütfen geçerli bir telefon veya WhatsApp numarası girin." : locale === "zh" ? "请输入有效的电话或 WhatsApp 号码。" : "يرجى إدخال رقم هاتف / واتساب صحيح.");
			return null;
		}
		if (!/^[a-z0-9_.-]{3,32}$/.test(normalizedUsername)) {
			setError(locale === "fr" ? "Nom d'utilisateur : 3 à 32 caractères (lettres anglaises, chiffres, _, ., -)." : locale === "en" ? "Username must be 3-32 characters (English letters, numbers, _, ., -)." : locale === "tr" ? "Kullanıcı adı 3-32 karakter olmalıdır (İngilizce harf, rakam, _, ., -)." : locale === "zh" ? "用户名需为 3-32 位英文字母、数字或 _ . -。" : "اسم المستخدم: 3-32 حرفاً إنجليزياً أو رقماً (بدون مسافات).");
			return null;
		}
		if (password.length < 8) {
			setError(locale === "fr" ? "Le mot de passe doit contenir au moins 8 caractères." : locale === "en" ? "Password must be at least 8 characters long." : locale === "tr" ? "Şifre en az 8 karakter olmalıdır." : locale === "zh" ? "密码长度至少需要 8 位字符。" : "كلمة السر يجب أن لا تقل عن 8 أحرف.");
			return null;
		}
		return {
			ownerName: trimmedOwner,
			shopName: trimmedName,
			pavilion,
			city: pavilionInfo.country,
			specialty: trimmedSpecialty,
			phone: trimmedPhone,
			planId,
			username: normalizedUsername,
			password
		};
	};
	const handleSubmit = async (event) => {
		event.preventDefault();
		if (submitting) return;
		setError("");
		const payload = validateFields();
		if (!payload) return;
		setSubmitting(true);
		try {
			const res = await registerFn({ data: payload });
			setPassword("");
			setError("");
			setCreatedShop({
				id: res.shopId,
				name: res.shopName,
				owner: res.ownerName,
				phone: res.phone,
				pavilion: res.pavilion,
				city: res.city,
				specialty: res.specialty,
				planId: res.planId,
				isVerified: res.planId === "lifetime"
			});
		} catch (err) {
			setError(err instanceof Error ? err.message : "تعذر إرسال طلب تسجيل المحل");
		} finally {
			setSubmitting(false);
		}
	};
	const createdPavilion = createdShop ? localizePavilion(createdShop.pavilion, locale) : null;
	const currencyUnit = locale === "ar" ? "دج" : "DZD";
	const formatSaasPriceNumber = (price) => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 0 }).format(price);
	const freeTrialNote = FEATURED_PLANS.find((plan) => plan.id === "free_trial") ? localizeRentalPlan("free_trial", locale).note : void 0;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
			className: "max-h-[92svh] w-[95vw] max-w-md mx-auto sm:max-w-2xl md:max-w-5xl overflow-y-auto overflow-x-hidden rounded-3xl border border-gold/45 bg-background p-4 shadow-2xl sm:p-7",
			dir,
			children: createdShop && createdPavilion ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "min-w-0 py-5 text-center",
				"data-testid": "open-shop-pending-success",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "mx-auto grid size-16 place-items-center rounded-full border-2 border-emerald-500/40 bg-emerald-500/15 text-emerald-600",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "size-8" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 247,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 246,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, {
						className: "mt-4 text-center sm:text-center",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
							className: "whitespace-normal break-words text-xl font-extrabold text-ink",
							children: t("openShopPendingSuccessTitle")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 250,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
							className: "mt-2 flex flex-wrap items-center justify-center gap-2 whitespace-normal break-words text-sm leading-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", {
									className: "break-words text-foreground",
									children: createdShop.name
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 254,
									columnNumber: 17
								}, this),
								createdShop.isVerified && /* @__PURE__ */ (void 0)(VerifiedMerchantBadge, { compact: true }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 255,
									columnNumber: 44
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "break-words",
									children: [
										"— ",
										createdPavilion.flag,
										" ",
										createdPavilion.label
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 256,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 253,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 249,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mx-auto mt-5 w-full max-w-md min-w-0 space-y-1.5 break-words rounded-2xl border border-gold/35 bg-champagne/20 p-4 text-start text-sm leading-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", { children: locale === "fr" ? "Nom :" : locale === "en" ? "Name:" : locale === "tr" ? "Ad:" : locale === "zh" ? "姓名：" : "الاسم:" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 263,
									columnNumber: 17
								}, this),
								" ",
								createdShop.owner
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 262,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", { children: locale === "fr" ? "Spécialité :" : locale === "en" ? "Specialty:" : locale === "tr" ? "Uzmanlık:" : locale === "zh" ? "主营：" : "التخصص:" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 277,
									columnNumber: 17
								}, this),
								" ",
								createdShop.specialty
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 276,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", { children: locale === "fr" ? "Téléphone :" : locale === "en" ? "Phone:" : locale === "tr" ? "Telefon:" : locale === "zh" ? "电话：" : "رقم الهاتف:" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 291,
									columnNumber: 17
								}, this),
								" ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									dir: "ltr",
									className: "font-mono",
									children: createdShop.phone
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 302,
									columnNumber: 17
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 290,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", { children: locale === "fr" ? "Formule choisie :" : locale === "en" ? "Selected plan:" : locale === "tr" ? "Seçilen paket:" : locale === "zh" ? "所选套餐：" : "الباقة المختارة:" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 307,
									columnNumber: 17
								}, this),
								" ",
								localizedSelectedPlan.name,
								" —",
								" ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									dir: "ltr",
									className: "inline-block whitespace-nowrap font-extrabold text-ink tabular-nums",
									children: selectedPlan.price === 0 ? t("freePriceLabel") : formatPrice(selectedPlan.price)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 319,
									columnNumber: 17
								}, this),
								" ",
								"(",
								localizedSelectedPlan.period,
								")"
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 306,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 261,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mt-6 flex flex-col justify-center gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							asChild: true,
							size: "lg",
							className: "min-h-12 h-auto w-full flex-1 rounded-full bg-emerald-600 px-4 py-2.5 text-center text-sm font-extrabold leading-snug whitespace-normal break-words text-white shadow-md hover:bg-emerald-700 sm:max-w-xs",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
								href: getRentShopWhatsAppUrl(createdShop, selectedPlan),
								target: "_blank",
								rel: "noopener noreferrer",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircleMore, { className: "size-4 shrink-0" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 339,
									columnNumber: 19
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "whitespace-normal break-words text-center",
									children: locale === "fr" ? "Envoyer via WhatsApp Admin" : locale === "en" ? "Send to Admin WhatsApp" : locale === "tr" ? "Yönetici WhatsApp'ına Gönder" : locale === "zh" ? "发送至管理员 WhatsApp" : "إرسال البيانات عبر واتساب الإدارة"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 340,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 334,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 329,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							variant: "outline",
							size: "lg",
							className: "min-h-12 h-auto rounded-full border-gold/50 px-6 py-2.5 font-bold whitespace-normal break-words",
							onClick: () => onOpenChange(false),
							children: t("viewShopInMall")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 353,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 328,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 245,
				columnNumber: 11
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, {
					className: "min-w-0 border-b border-gold/25 pb-4 pe-10 text-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-gold/45 bg-ink px-3 py-1 text-[11px] font-bold text-gold whitespace-normal break-words",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, { className: "size-3.5 shrink-0" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 367,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("merchantRentalSystemLabel") }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 368,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 366,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
							className: "mt-2.5 whitespace-normal break-words text-xl font-extrabold leading-snug text-ink sm:text-2xl",
							children: t("openShopModalTitle")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 370,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
							className: "text-xs leading-6 text-muted-foreground sm:text-sm",
							children: locale === "fr" ? "Choisissez votre formule puis complétez vos informations pour enregistrer votre demande en toute sécurité." : locale === "en" ? "Choose your plan and complete the form below to securely submit your shop request." : locale === "tr" ? "Paketinizi seçin ve mağaza talebinizi güvenle göndermek için formu doldurun." : locale === "zh" ? "选择您的套餐并填写下方资料，安全提交开店申请。" : "اختر الباقة المناسبة ثم أكمل النموذج لإرسال طلب فتح محلك بأمان."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 373,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 365,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-5",
					"data-testid": "subscription-plans-comparison",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mb-3 flex items-center gap-1.5 text-xs font-extrabold text-ink sm:text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, { className: "size-4 text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 389,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: locale === "fr" ? "1. Choisissez votre formule d'abonnement" : locale === "en" ? "1. Choose your subscription plan" : locale === "tr" ? "1. Abonelik paketinizi seçin" : locale === "zh" ? "1. 选择您的入驻方案" : "1. اختر باقة الاشتراك المناسبة لمحلك:" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 390,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 388,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid grid-cols-1 gap-3 md:grid-cols-3 md:items-stretch",
							children: FEATURED_PLANS.map((plan) => {
								const isLifetime = plan.id === "lifetime";
								const isFreeTrial = plan.id === "free_trial";
								const active = planId === plan.id;
								const localizedPlan = localizeRentalPlan(plan.id, locale);
								return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									"data-testid": `plan-card-${plan.id}`,
									"aria-pressed": active,
									onClick: () => setPlanId(plan.id),
									className: cn("pricing-card-enter group flex h-full w-full min-w-0 flex-col justify-between rounded-2xl border bg-white p-4 text-start transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-5", active ? "border-gold bg-champagne/10 ring-2 ring-gold/30 shadow-md" : "border-neutral-200 hover:border-gold/60 shadow-xs"),
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "w-full min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "mb-2.5 flex min-h-6 items-center justify-between gap-2",
												children: [isFreeTrial ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													"data-testid": "free-plan-badge",
													className: "inline-flex items-center rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-bold text-white whitespace-nowrap",
													children: t("freeBadge")
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 426,
													columnNumber: 29
												}, this) : isLifetime ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													"data-testid": "lifetime-limited-badge",
													className: "inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F0CF6B] via-[#D4AF37] to-[#BA8F29] px-2.5 py-0.5 text-[11px] font-bold text-[#111315] whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Crown, { className: "size-3 shrink-0" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 437,
														columnNumber: 31
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: locale === "fr" ? "Offre limitée" : locale === "en" ? "Limited" : locale === "tr" ? "Sınırlı" : locale === "zh" ? "限时" : "عرض محدود" }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 438,
														columnNumber: 31
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 433,
													columnNumber: 29
												}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "inline-flex items-center rounded-full border border-neutral-200 bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-700 whitespace-nowrap",
													children: locale === "fr" ? "Flexible" : locale === "en" ? "Flexible" : locale === "tr" ? "Esnek" : locale === "zh" ? "灵活" : "مرنة"
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 451,
													columnNumber: 29
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													"aria-hidden": "true",
													className: cn("grid size-5 shrink-0 place-items-center rounded-full border transition-colors", active ? "border-ink bg-ink text-gold" : "border-neutral-300 bg-white text-transparent"),
													children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, {
														className: "size-3",
														strokeWidth: 3
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 472,
														columnNumber: 29
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 463,
													columnNumber: 27
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 424,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "min-w-0 whitespace-normal break-words text-[15px] font-extrabold leading-snug text-ink",
												children: localizedPlan.name
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 476,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: "mt-2.5 flex flex-wrap items-baseline gap-1.5 border-b border-neutral-100 pb-3",
												children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "inline-flex items-baseline gap-1 whitespace-nowrap",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														dir: "ltr",
														className: "text-2xl font-black tracking-tight text-ink tabular-nums",
														children: formatSaasPriceNumber(plan.price)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 482,
														columnNumber: 29
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														className: "text-xs font-bold text-neutral-600",
														children: currencyUnit
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 488,
														columnNumber: 29
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 481,
													columnNumber: 27
												}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
													className: "whitespace-nowrap text-xs font-medium text-neutral-500",
													children: ["/ ", localizedPlan.period]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 492,
													columnNumber: 27
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 480,
												columnNumber: 25
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
												className: "mt-3 space-y-1.5 text-start",
												children: localizedPlan.features.slice(0, 3).map((feature) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
													className: "flex min-w-0 items-center gap-2",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, {
														className: "size-3.5 shrink-0 text-gold",
														strokeWidth: 2.75,
														"aria-hidden": "true"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 500,
														columnNumber: 31
													}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														className: "min-w-0 flex-1 whitespace-normal break-words text-xs font-medium leading-5 text-neutral-700",
														children: feature
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 505,
														columnNumber: 31
													}, this)]
												}, feature, true, {
													fileName: _jsxFileName,
													lineNumber: 499,
													columnNumber: 29
												}, this))
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 497,
												columnNumber: 25
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 423,
										columnNumber: 23
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: cn("mt-4 flex h-9 w-full items-center justify-center gap-1.5 rounded-xl px-3 text-center text-xs font-bold whitespace-nowrap transition-colors", active ? "border border-gold/60 bg-ink text-champagne" : "border border-neutral-200 bg-neutral-100 text-ink group-hover:bg-ink group-hover:text-white"),
										children: [active && /* @__PURE__ */ (void 0)(Check, {
											className: "size-3.5 shrink-0 text-gold",
											strokeWidth: 2.75
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 522,
											columnNumber: 27
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: active ? locale === "fr" ? "Sélectionnée" : locale === "en" ? "Selected" : locale === "tr" ? "Seçildi" : locale === "zh" ? "已选择" : "الباقة المختارة" : locale === "fr" ? "Choisir" : locale === "en" ? "Select" : locale === "tr" ? "Seç" : locale === "zh" ? "选择" : "اختيار الباقة" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 524,
											columnNumber: 25
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 513,
										columnNumber: 23
									}, this)]
								}, plan.id, true, {
									fileName: _jsxFileName,
									lineNumber: 410,
									columnNumber: 21
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 403,
							columnNumber: 15
						}, this),
						freeTrialNote && /* @__PURE__ */ (void 0)("div", {
							"data-testid": "plan-note-free_trial",
							className: "mt-2.5 flex items-start gap-1.5 text-[11px] leading-5 text-muted-foreground",
							children: [/* @__PURE__ */ (void 0)(TooltipProvider, {
								delayDuration: 150,
								children: /* @__PURE__ */ (void 0)(Tooltip, { children: [/* @__PURE__ */ (void 0)(TooltipTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (void 0)("button", {
										type: "button",
										"aria-label": freeTrialNote,
										className: "mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full text-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold",
										children: /* @__PURE__ */ (void 0)(Info, {
											className: "size-3.5",
											"aria-hidden": "true"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 564,
											columnNumber: 27
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 559,
										columnNumber: 25
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 558,
									columnNumber: 23
								}, this), /* @__PURE__ */ (void 0)(TooltipContent, {
									side: "top",
									dir,
									className: "max-w-xs border border-gold/40 bg-ink px-3 py-2 text-xs leading-5 text-champagne",
									children: freeTrialNote
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 567,
									columnNumber: 23
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 557,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 556,
								columnNumber: 19
							}, this), /* @__PURE__ */ (void 0)("p", {
								className: "min-w-0 whitespace-normal break-words",
								children: freeTrialNote
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 576,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 552,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 387,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
					onSubmit: handleSubmit,
					className: "mt-6 rounded-2xl border border-gold/35 bg-muted/25 p-4 sm:p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mb-3.5 text-xs font-extrabold text-ink sm:text-sm",
							children: locale === "fr" ? "2. Formulaire d'inscription du marchand" : locale === "en" ? "2. Merchant registration form" : locale === "tr" ? "2. Satıcı kayıt formu" : locale === "zh" ? "2. 商家注册表" : "2. نموذج تسجيل التاجر:"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 586,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid grid-cols-1 gap-3.5 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "rent-shop-owner",
										className: "text-xs font-bold",
										children: locale === "fr" ? "Nom complet" : locale === "en" ? "Full name" : locale === "tr" ? "Ad Soyad" : locale === "zh" ? "姓名" : "الاسم"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 600,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "rent-shop-owner",
										required: true,
										value: owner,
										onChange: (e) => setOwner(e.target.value),
										placeholder: locale === "ar" ? "الاسم الكامل للتاجر" : locale === "tr" ? "Ad Soyad" : locale === "zh" ? "商家全名" : "Full name",
										className: "h-10 bg-background"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 611,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 599,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "rent-shop-name",
										className: "text-xs font-bold",
										children: t("shopNameLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 630,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "rent-shop-name",
										required: true,
										value: name,
										onChange: (e) => setName(e.target.value),
										placeholder: locale === "ar" ? "مثال: دار النور للأزياء" : locale === "tr" ? "Örn. Nur Moda Evi" : locale === "zh" ? "例如：明光服饰店" : "Boutique Lumière",
										className: "h-10 bg-background"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 633,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 629,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										className: "text-xs font-bold",
										children: locale === "fr" ? "Pavillon / Pays" : locale === "en" ? "Pavilion / Country" : locale === "tr" ? "Bölüm / Ülke" : locale === "zh" ? "展馆 / 国家" : "الجناح / الدولة"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 652,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Select, {
										dir,
										value: pavilion,
										onValueChange: (v) => setPavilion(v),
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectTrigger, {
											className: "h-10 w-full gap-2 rounded-lg border-input bg-background px-3 text-sm font-medium focus:border-gold focus:ring-gold/40",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectValue, {}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 669,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 668,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectContent, {
											dir,
											className: "rounded-xl border border-gold/40 bg-background p-1.5 shadow-xl",
											children: pavilionOptions.map((item) => {
												const localized = localizePavilion(item.id, locale, item.flag);
												return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectItem, {
													value: item.id,
													className: "py-2.5 ps-3 pe-9 text-sm",
													children: [
														localized.flag,
														" ",
														localized.label
													]
												}, item.id, true, {
													fileName: _jsxFileName,
													lineNumber: 678,
													columnNumber: 27
												}, this);
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 671,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 663,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 651,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "rent-shop-specialty",
										className: "text-xs font-bold",
										children: locale === "fr" ? "Spécialité" : locale === "en" ? "Specialty" : locale === "tr" ? "Uzmanlık Alanı" : locale === "zh" ? "主营类目" : "التخصص"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 692,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "rent-shop-specialty",
										required: true,
										value: specialty,
										onChange: (e) => setSpecialty(e.target.value),
										placeholder: locale === "fr" ? "Mode, cosmétiques, déco..." : locale === "en" ? "Fashion, cosmetics, decor..." : locale === "tr" ? "Moda, kozmetik, ev dekoru..." : locale === "zh" ? "女装、美妆、家居装饰..." : "مثال: ملابس نسائية، عطور، أواني...",
										className: "h-10 bg-background"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 703,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 691,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "rent-shop-phone",
										className: "text-xs font-bold",
										children: locale === "fr" ? "Numéro de téléphone" : locale === "en" ? "Phone number" : locale === "tr" ? "Telefon numarası" : locale === "zh" ? "联系电话" : "رقم الهاتف"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 724,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "rent-shop-phone",
										dir: "ltr",
										required: true,
										type: "tel",
										value: phone,
										onChange: (e) => setPhone(e.target.value),
										placeholder: "+213 555 00 00 00",
										className: "h-10 bg-background text-start tabular-nums"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 735,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 723,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										className: "text-xs font-bold",
										children: locale === "fr" ? "Formule choisie" : locale === "en" ? "Selected plan" : locale === "tr" ? "Seçilen paket" : locale === "zh" ? "已选方案" : "الباقة المختارة"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 748,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Select, {
										dir,
										value: planId,
										onValueChange: (v) => setPlanId(v),
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectTrigger, {
											"data-testid": "open-shop-plan-select",
											className: "h-10 w-full gap-2 rounded-lg border-gold/50 bg-background px-3 text-sm font-semibold focus:border-gold focus:ring-gold/40 [&>span]:flex [&>span]:w-full [&>span]:min-w-0 [&>span]:items-center [&>span]:pe-1",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectValue, {}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 768,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 764,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectContent, {
											dir,
											className: "rounded-xl border border-gold/40 bg-background p-1.5 shadow-xl",
											children: FEATURED_PLANS.map((plan) => {
												const localized = localizeRentalPlan(plan.id, locale);
												return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SelectItem, {
													value: plan.id,
													className: "py-2.5 ps-3 pe-9 text-sm",
													children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														className: "flex w-full min-w-0 items-center justify-between gap-3",
														children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
															className: "min-w-0 truncate font-semibold",
															children: localized.name
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 783,
															columnNumber: 31
														}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
															className: "inline-flex shrink-0 items-baseline gap-1 whitespace-nowrap text-xs font-extrabold text-ink tabular-nums group-data-[state=checked]:text-gold",
															children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
																dir: "ltr",
																children: formatSaasPriceNumber(plan.price)
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 787,
																columnNumber: 33
															}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: currencyUnit }, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 788,
																columnNumber: 33
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 786,
															columnNumber: 31
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 782,
														columnNumber: 29
													}, this)
												}, plan.id, false, {
													fileName: _jsxFileName,
													lineNumber: 777,
													columnNumber: 27
												}, this);
											})
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 770,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 759,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 747,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "rent-shop-username",
										className: "text-xs font-bold",
										children: t("openShopUsernameLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 799,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										id: "rent-shop-username",
										"data-testid": "open-shop-username-input",
										dir: "ltr",
										required: true,
										autoComplete: "username",
										value: username,
										onChange: (e) => setUsername(e.target.value),
										placeholder: t("openShopUsernamePlaceholder"),
										className: "h-10 bg-background text-start"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 802,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 798,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "min-w-0 space-y-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Label, {
										htmlFor: "rent-shop-password",
										className: "text-xs font-bold",
										children: t("openShopPasswordLabel")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 816,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "relative",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											id: "rent-shop-password",
											"data-testid": "open-shop-password-input",
											dir: "ltr",
											required: true,
											minLength: 8,
											type: showPassword ? "text" : "password",
											autoComplete: "new-password",
											value: password,
											onChange: (e) => setPassword(e.target.value),
											placeholder: "••••••••",
											className: cn("h-10 bg-background text-start", dir === "rtl" ? "pl-10 pr-3" : "pr-10 pl-3")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 820,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
											type: "button",
											"data-testid": "open-shop-password-toggle",
											"aria-label": showPassword ? t("hidePasswordAria") : t("showPasswordAria"),
											onClick: () => setShowPassword((prev) => !prev),
											className: "absolute inset-y-0 end-0 flex w-10 items-center justify-center rounded-e-md text-muted-foreground transition-colors hover:text-foreground",
											children: showPassword ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(EyeOff, { className: "size-4" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 843,
												columnNumber: 39
											}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Eye, { className: "size-4" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 843,
												columnNumber: 71
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 836,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 819,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 815,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 598,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-2.5 text-[11px] leading-5 text-muted-foreground",
							children: t("openShopPasswordHint")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 849,
							columnNumber: 15
						}, this),
						error && /* @__PURE__ */ (void 0)("p", {
							role: "alert",
							className: "mt-3.5 whitespace-normal break-words rounded-xl border border-destructive/30 bg-destructive/10 p-3 text-xs font-semibold text-destructive",
							children: error
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 854,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-5 flex flex-col gap-2.5 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "submit",
								size: "lg",
								disabled: submitting,
								"data-testid": "open-shop-whatsapp-btn",
								className: "inline-flex min-h-12 h-auto w-full flex-1 items-center justify-center gap-2 rounded-full border border-gold/60 bg-ink px-4 py-2.5 text-center text-sm font-extrabold leading-snug whitespace-normal break-words text-champagne shadow-lg shadow-black/15 transition hover:bg-ink/90 active:scale-[0.99]",
								children: submitting ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-5 shrink-0 animate-spin" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 872,
									columnNumber: 23
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "whitespace-normal break-words text-center",
									children: t("openShopSubmittingLabel")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 873,
									columnNumber: 23
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 871,
									columnNumber: 21
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Send, { className: "size-4 shrink-0 text-gold" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 879,
									columnNumber: 23
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "whitespace-normal break-words text-center",
									children: t("openShopSubmitBtn")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 880,
									columnNumber: 23
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 878,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 863,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
								type: "button",
								variant: "outline",
								size: "lg",
								className: "min-h-12 h-auto rounded-full border-gold/45 px-6 py-2.5 font-bold whitespace-normal break-words",
								onClick: () => onOpenChange(false),
								children: t("cancel")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 886,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 862,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							dir: "ltr",
							className: "mt-2.5 text-center text-[11px] font-medium text-muted-foreground",
							children: ["WhatsApp Admin: ", ADMIN_WHATSAPP_DISPLAY]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 896,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 582,
					columnNumber: 13
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 364,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 240,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 239,
		columnNumber: 5
	}, this);
}
//#endregion
export { OpenShopDialog };
