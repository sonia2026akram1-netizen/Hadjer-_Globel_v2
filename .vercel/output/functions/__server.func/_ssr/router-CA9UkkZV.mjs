import { o as __toESM } from "../_runtime.mjs";
import { A as loadCustomShops, G as sortShopsVipFirst, T as getProductShop, W as saveCustomShops, a as INITIAL_MALL_SHOPS, j as normalizeProductImages, o as MALL_PAVILIONS, w as getProductPavilion } from "./ssr.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { n as MarketProvider, s as useMarket } from "./market-provider-CDeYiS1F.mjs";
import { c as getCategoryLabel, o as formatMarketPrice } from "./pricing-TrW4S6XA.mjs";
import { A as localizeFabric, E as localizeCategory, F as localizeProductName, N as localizePavilion, T as localizeAlgerianDelivery, U as localizeStatus, V as localizeShop, f as TRANSLATIONS } from "./shipping-core-Dttym1_c.mjs";
import { a as useLanguage, n as LanguageProvider, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~_code-Dag81-MN~about-CQqazFyW~admin-BpCWsUB4~help-CPiZirAM~mer~foc2o3zo+[...].mjs";
import { n as Outlet } from "../_libs/@tanstack/react-router~router-CA9UkkZV~server-CrRNVvma+[...].mjs";
import { n as HeadContent, r as createRouter, t as Scripts } from "../_libs/@tanstack/react-router~router-CA9UkkZV+[...].mjs";
import { i as useSearch, n as createFileRoute, r as createRootRouteWithContext, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~_code-Dag81-MN~router-CA9UkkZV+[...].mjs";
import { t as useRouter } from "../_libs/tanstack__react-router.mjs";
import { t as useNavigate } from "../_libs/tanstack__react-router2.mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { i as useShippingConfig, n as getPublicShopFlags, t as ShippingConfigProvider } from "./shipping-config-provider-Duwiwf2P.mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { n as ArrowLeft, t as ArrowRight } from "../_libs/lucide-react2.mjs";
import { i as ArrowUpLeft, n as Bell, r as ArrowUpRight, t as WifiOff } from "../_libs/lucide-react3.mjs";
import { n as Pause, t as Play } from "../_libs/lucide-react7.mjs";
import { t as Check } from "../_libs/lucide-react11.mjs";
import { n as Search } from "../_libs/lucide-react13.mjs";
import { t as Crown } from "../_libs/lucide-react20.mjs";
import { t as Earth } from "../_libs/lucide-react22.mjs";
import { t as Heart } from "../_libs/lucide-react25.mjs";
import { t as MapPin } from "../_libs/lucide-react33.mjs";
import { t as MessageCircle } from "../_libs/lucide-react34.mjs";
import { t as Plus } from "../_libs/lucide-react39.mjs";
import { t as ShoppingBag } from "../_libs/lucide-react43.mjs";
import { t as Store } from "../_libs/lucide-react45.mjs";
import { t as Truck } from "../_libs/lucide-react47.mjs";
import { t as Users } from "../_libs/lucide-react49.mjs";
import { t as VerifiedMerchantBadge } from "./verified-merchant-badge-DGPLfCbL.mjs";
import { t as AnalyticsPixels } from "./analytics-pixels-Bo0t4GFb.mjs";
import { n as toast, t as Toaster } from "../_libs/sonner.mjs";
import { n as supabase } from "./client-CoIP1Som.mjs";
import { t as isSupabaseConfigured } from "./supabase-env-DjFYdfjg.mjs";
import { t as CustomerAuthProvider } from "./customer-auth-provider-D357VGia.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query2.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core3.mjs";
import { t as useSuspenseQuery } from "../_libs/tanstack__react-query4.mjs";
import { a as saveCachedCatalog, c as subscribeMerchantVerification, i as loadCachedShopFlags, n as getMerchantVerification, o as saveCachedShopFlags, t as catalogQueryOptions } from "./merchant-verification-Cl9r_60y.mjs";
import { t as Route$9 } from "../_code-CHDYmDY5.mjs";
import { n as useStore, t as StoreProvider } from "./store-provider-DlXEnvPR.mjs";
import { a as SmartMallSearchBar, i as SiteHeader, n as HowItWorks, o as ValueStrip, r as SiteFooter, s as useOnlineStatus, t as CommercePanels } from "./commerce-panels-BFfzbWmT.mjs";
import { t as ProductGallery } from "./product-gallery-CPIAlXQd.mjs";
import { t as useEmblaCarousel } from "../_libs/embla-carousel-react~router-CA9UkkZV+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-CA9UkkZV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var styles_default = "/assets/styles-COGCdhbK.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var _jsxFileName$11 = "/app/applet/src/components/winter-snow-effect.tsx";
function WinterSnowEffect() {
	const [snowflakes, setSnowflakes] = (0, import_react.useState)([]);
	(0, import_react.useEffect)(() => {
		const flakes = Array.from({ length: 22 }, (_, i) => ({
			id: i,
			x: Math.random() * 100,
			size: Math.random() * 5 + 3,
			duration: Math.random() * 10 + 7,
			delay: Math.random() * 5,
			opacity: Math.random() * .5 + .2
		}));
		setSnowflakes(flakes);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"aria-hidden": "true",
		className: "pointer-events-none fixed inset-0 z-0 overflow-hidden",
		children: snowflakes.map((flake) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]",
			style: {
				left: `${flake.x}%`,
				top: `-20px`,
				width: `${flake.size}px`,
				height: `${flake.size}px`,
				opacity: flake.opacity,
				animation: `winter-snow-fall ${flake.duration}s linear infinite`,
				animationDelay: `${flake.delay}s`
			}
		}, flake.id, false, {
			fileName: _jsxFileName$11,
			lineNumber: 30,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName$11,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
var _jsxFileName$10 = "/app/applet/src/components/offline-indicator.tsx";
function OfflineIndicator() {
	const isOnline = useOnlineStatus();
	const { locale, dir, t } = useLanguage();
	if (isOnline) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "status",
		"aria-live": "polite",
		lang: locale,
		dir,
		"data-testid": "offline-indicator",
		className: "fixed bottom-4 start-4 z-40 flex items-center gap-2 rounded-full border border-gold/60 bg-ink px-3.5 py-2 text-xs font-semibold text-champagne shadow-lg",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(WifiOff, {
			className: "size-3.5 shrink-0 text-gold",
			"aria-hidden": "true"
		}, void 0, false, {
			fileName: _jsxFileName$10,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("offlineModeBanner") }, void 0, false, {
			fileName: _jsxFileName$10,
			lineNumber: 21,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$10,
		lineNumber: 12,
		columnNumber: 5
	}, this);
}
var _jsxFileName$9 = "/app/applet/src/components/ui/sonner.tsx";
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	}, void 0, false, {
		fileName: _jsxFileName$9,
		lineNumber: 7,
		columnNumber: 5
	}, void 0);
};
function playNotificationChime() {
	try {
		if (typeof window === "undefined") return;
		const AudioContextClass = window.AudioContext || window.webkitAudioContext;
		if (!AudioContextClass) return;
		const ctx = new AudioContextClass();
		const now = ctx.currentTime;
		const osc1 = ctx.createOscillator();
		const osc2 = ctx.createOscillator();
		const gain = ctx.createGain();
		osc1.type = "sine";
		osc1.frequency.setValueAtTime(587.33, now);
		osc1.frequency.exponentialRampToValueAtTime(880, now + .18);
		osc2.type = "triangle";
		osc2.frequency.setValueAtTime(440, now);
		osc2.frequency.exponentialRampToValueAtTime(587.33, now + .18);
		gain.gain.setValueAtTime(.001, now);
		gain.gain.linearRampToValueAtTime(.15, now + .03);
		gain.gain.exponentialRampToValueAtTime(1e-4, now + .38);
		osc1.connect(gain);
		osc2.connect(gain);
		gain.connect(ctx.destination);
		osc1.start(now);
		osc2.start(now);
		osc1.stop(now + .4);
		osc2.stop(now + .4);
	} catch {}
}
async function requestBrowserNotificationPermission() {
	if (typeof window === "undefined" || !("Notification" in window)) return "denied";
	if (Notification.permission === "granted" || Notification.permission === "denied") return Notification.permission;
	try {
		return await Notification.requestPermission();
	} catch {
		return "denied";
	}
}
function showBrowserNotification(title, options) {
	if (typeof window === "undefined" || !("Notification" in window)) return;
	if (Notification.permission !== "granted") return;
	try {
		if ("serviceWorker" in navigator && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then((reg) => {
			reg.showNotification(title, {
				icon: "/icon.svg",
				badge: "/icon.svg",
				dir: "rtl",
				...options
			});
		}).catch(() => {
			new Notification(title, {
				icon: "/icon.svg",
				dir: "rtl",
				...options
			});
		});
		else new Notification(title, {
			icon: "/icon.svg",
			dir: "rtl",
			...options
		});
	} catch {}
}
var _jsxFileName$8 = "/app/applet/src/components/realtime-notifications.tsx";
var NOTIF_COPY = {
	ar: {
		brand: "هاجر مول العالمي",
		enabledBody: "تم تفعيل الإشعارات الفورية بنجاح! ستصلك تنبيهات الرسائل والطلبات فوراً.",
		newUser: "مستخدم جديد",
		newMessageDefault: "لديك رسالة جديدة في المحادثة",
		newMsgFrom: "رسالة جديدة من",
		newMsgTitle: "رسالة جديدة في هاجر مول",
		orderFallback: "الطلب",
		mallFallback: "المول",
		newOrderPrefix: "طلب شراء جديد #",
		newOrderBody: (shop, amount) => `تم استلام طلب جديد لمتجر ${shop} بقيمة ${amount} دج`,
		newOrderBanner: "طلب شراء جديد في المول 🌍",
		orderLabel: "الطلب #",
		bannerAria: "طلب تفعيل الإشعارات الفورية",
		enableTitle: "تفعيل الإشعارات الفورية",
		enableDesc: "احصل على تنبيهات صوتية ومنبثقة فور وصول أي رسالة من البائع أو طلب شراء جديد، حتى في الخلفية.",
		allowBtn: "السماح بالإشعارات",
		laterBtn: "لاحقاً",
		closeAria: "إغلاق التنبيه"
	},
	fr: {
		brand: "Hadjer Global Mall",
		enabledBody: "Notifications instantanées activées ! Vous recevrez les alertes de messages et commandes.",
		newUser: "Nouvel utilisateur",
		newMessageDefault: "Vous avez un nouveau message",
		newMsgFrom: "Nouveau message de",
		newMsgTitle: "Nouveau message sur Hadjer Mall",
		orderFallback: "Commande",
		mallFallback: "le mall",
		newOrderPrefix: "Nouvelle commande #",
		newOrderBody: (shop, amount) => `Nouvelle commande reçue pour ${shop} de ${amount} DZD`,
		newOrderBanner: "Nouvelle commande sur le mall 🌍",
		orderLabel: "Commande #",
		bannerAria: "Activer les notifications",
		enableTitle: "Activer les notifications",
		enableDesc: "Recevez des alertes sonores et visuelles dès l'arrivée d'un message vendeur ou d'une nouvelle commande.",
		allowBtn: "Autoriser",
		laterBtn: "Plus tard",
		closeAria: "Fermer l'alerte"
	},
	en: {
		brand: "Hadjer Global Mall",
		enabledBody: "Instant notifications enabled! You'll get seller message and order alerts right away.",
		newUser: "New user",
		newMessageDefault: "You have a new chat message",
		newMsgFrom: "New message from",
		newMsgTitle: "New message on Hadjer Mall",
		orderFallback: "Order",
		mallFallback: "Mall",
		newOrderPrefix: "New purchase order #",
		newOrderBody: (shop, amount) => `New order received for ${shop} totaling ${amount} DZD`,
		newOrderBanner: "New purchase order in the mall 🌍",
		orderLabel: "Order #",
		bannerAria: "Enable instant notifications",
		enableTitle: "Enable Instant Notifications",
		enableDesc: "Get audio and popup alerts as soon as a seller replies or a new order arrives, even in the background.",
		allowBtn: "Allow notifications",
		laterBtn: "Later",
		closeAria: "Close notification"
	},
	tr: {
		brand: "Hadjer Global Mall",
		enabledBody: "Anlık bildirimler etkinleştirildi! Mesaj ve sipariş uyarılarını hemen alacaksınız.",
		newUser: "Yeni kullanıcı",
		newMessageDefault: "Yeni bir sohbet mesajınız var",
		newMsgFrom: "Yeni mesaj:",
		newMsgTitle: "Hadjer Mall'da yeni mesaj",
		orderFallback: "Sipariş",
		mallFallback: "Mağaza",
		newOrderPrefix: "Yeni satın alma siparişi #",
		newOrderBody: (shop, amount) => `${shop} mağazası için ${amount} DZD tutarında yeni sipariş alındı`,
		newOrderBanner: "Mağazada yeni sipariş 🌍",
		orderLabel: "Sipariş #",
		bannerAria: "Anlık bildirimleri etkinleştir",
		enableTitle: "Anlık Bildirimleri Etkinleştir",
		enableDesc: "Satıcıdan mesaj veya yeni sipariş geldiğinde arka planda bile sesli ve açılır bildirim alın.",
		allowBtn: "Bildirimlere izin ver",
		laterBtn: "Daha sonra",
		closeAria: "Bildirimi kapat"
	},
	zh: {
		brand: "哈杰尔全球商城",
		enabledBody: "即时通知已开启！您将第一时间收到卖家消息和订单提醒。",
		newUser: "新用户",
		newMessageDefault: "您有一条新聊天消息",
		newMsgFrom: "新消息来自",
		newMsgTitle: "哈杰尔商城新消息",
		orderFallback: "订单",
		mallFallback: "商城",
		newOrderPrefix: "新订单 #",
		newOrderBody: (shop, amount) => `店铺 ${shop} 收到新订单，金额 ${amount} DZD`,
		newOrderBanner: "商城有新订单 🌍",
		orderLabel: "订单 #",
		bannerAria: "开启即时通知",
		enableTitle: "开启即时通知",
		enableDesc: "当收到卖家回复或新订单时，即使在后台也能收到声音和弹窗提醒。",
		allowBtn: "允许通知",
		laterBtn: "稍后",
		closeAria: "关闭提醒"
	}
};
function RealtimeNotifications() {
	const { locale, dir } = useLanguage();
	const copy = NOTIF_COPY[locale];
	const [permissionBannerOpen, setPermissionBannerOpen] = (0, import_react.useState)(false);
	const [lastMessageId, setLastMessageId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !("Notification" in window)) return;
		if (Notification.permission === "default") {
			const timer = window.setTimeout(() => {
				setPermissionBannerOpen(true);
			}, 3500);
			return () => window.clearTimeout(timer);
		}
	}, []);
	const handleAllowNotifications = async () => {
		const perm = await requestBrowserNotificationPermission();
		setPermissionBannerOpen(false);
		if (perm === "granted") showBrowserNotification(copy.brand, { body: copy.enabledBody });
	};
	(0, import_react.useEffect)(() => {
		if (!isSupabaseConfigured() || typeof window === "undefined") return;
		const channel = supabase.channel("global-realtime-notifications").on("postgres_changes", {
			event: "INSERT",
			schema: "public",
			table: "chat_messages"
		}, (payload) => {
			const newMsg = payload.new;
			if (!newMsg || newMsg.id === lastMessageId) return;
			if (newMsg.sender_role === "customer" || newMsg.sender_role === "seller") {
				setLastMessageId(newMsg.id ?? null);
				playNotificationChime();
				const sender = newMsg.sender_name || copy.newUser;
				const text = newMsg.body || copy.newMessageDefault;
				showBrowserNotification(`${copy.newMsgFrom} ${sender}`, { body: text });
				toast.custom((t) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					dir,
					className: "flex items-start gap-3 rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "grid size-9 shrink-0 place-items-center rounded-full bg-gold text-ink",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-5" }, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 203,
								columnNumber: 21
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 202,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-xs font-bold text-gold",
									children: copy.newMsgTitle
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 206,
									columnNumber: 21
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-0.5 text-sm font-semibold",
									children: sender
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 207,
									columnNumber: 21
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-1 text-xs text-champagne/85 line-clamp-2",
									children: text
								}, void 0, false, {
									fileName: _jsxFileName$8,
									lineNumber: 208,
									columnNumber: 21
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$8,
							lineNumber: 205,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							"aria-label": copy.closeAria,
							onClick: () => toast.dismiss(t),
							className: "rounded-full p-1 text-champagne/70 hover:text-champagne",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X, { className: "size-4" }, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 216,
								columnNumber: 21
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 210,
							columnNumber: 19
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$8,
					lineNumber: 198,
					columnNumber: 17
				}, this), {
					duration: 5e3,
					position: "top-center"
				});
			}
		}).on("postgres_changes", {
			event: "INSERT",
			schema: "public",
			table: "orders"
		}, (payload) => {
			const newOrder = payload.new;
			if (!newOrder) return;
			playNotificationChime();
			showBrowserNotification(`${copy.newOrderPrefix}${newOrder.order_number ?? copy.orderFallback}`, { body: copy.newOrderBody(newOrder.shop_name ?? copy.mallFallback, newOrder.total_amount ?? "") });
			toast.custom((t) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				dir,
				className: "flex items-start gap-3 rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, { className: "size-5 text-gold" }, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 247,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$8,
						lineNumber: 246,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs font-bold text-gold",
								children: copy.newOrderBanner
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 250,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-0.5 text-sm font-semibold",
								children: [copy.orderLabel, newOrder.order_number]
							}, void 0, true, {
								fileName: _jsxFileName$8,
								lineNumber: 251,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-1 text-xs text-champagne/85",
								children: [
									newOrder.shop_name,
									" • ",
									newOrder.total_amount,
									" DZD"
								]
							}, void 0, true, {
								fileName: _jsxFileName$8,
								lineNumber: 255,
								columnNumber: 17
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$8,
						lineNumber: 249,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						type: "button",
						"aria-label": copy.closeAria,
						onClick: () => toast.dismiss(t),
						className: "rounded-full p-1 text-champagne/70 hover:text-champagne",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X, { className: "size-4" }, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 265,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$8,
						lineNumber: 259,
						columnNumber: 15
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$8,
				lineNumber: 242,
				columnNumber: 13
			}, this), {
				duration: 6e3,
				position: "top-center"
			});
		}).subscribe();
		return () => {
			supabase.removeChannel(channel);
		};
	}, [
		lastMessageId,
		copy,
		dir
	]);
	if (!permissionBannerOpen) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("aside", {
		dir,
		"aria-label": copy.bannerAria,
		className: "fixed bottom-4 start-4 z-40 max-w-[92vw] sm:max-w-sm rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl animate-in slide-in-from-bottom-5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-start gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid size-10 shrink-0 place-items-center rounded-full bg-gold/20 text-gold",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bell, { className: "size-5 animate-bounce" }, void 0, false, {
						fileName: _jsxFileName$8,
						lineNumber: 289,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$8,
					lineNumber: 288,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h4", {
							className: "text-sm font-bold text-gold",
							children: copy.enableTitle
						}, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 292,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-1 text-xs leading-relaxed text-champagne/90",
							children: copy.enableDesc
						}, void 0, false, {
							fileName: _jsxFileName$8,
							lineNumber: 293,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "mt-3 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: handleAllowNotifications,
								className: "rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-ink hover:bg-gold/90 transition-colors",
								children: copy.allowBtn
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 295,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								onClick: () => setPermissionBannerOpen(false),
								className: "rounded-full border border-gold/30 px-3 py-1.5 text-xs font-medium text-champagne/80 hover:text-champagne",
								children: copy.laterBtn
							}, void 0, false, {
								fileName: _jsxFileName$8,
								lineNumber: 302,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$8,
							lineNumber: 294,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$8,
					lineNumber: 291,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					"aria-label": copy.closeAria,
					onClick: () => setPermissionBannerOpen(false),
					className: "rounded-full p-1 text-champagne/60 hover:text-champagne",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(X, { className: "size-4" }, void 0, false, {
						fileName: _jsxFileName$8,
						lineNumber: 317,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$8,
					lineNumber: 311,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$8,
			lineNumber: 287,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$8,
		lineNumber: 282,
		columnNumber: 5
	}, this);
}
var _jsxFileName$7 = "/app/applet/src/routes/__root.tsx";
function readPreferredLocale() {
	if (typeof document !== "undefined") {
		const lang = document.documentElement.lang;
		if (lang === "ar" || lang === "fr" || lang === "en" || lang === "tr" || lang === "zh") return lang;
	}
	if (typeof window !== "undefined") try {
		const saved = window.localStorage.getItem("hadjer-mall-language");
		if (saved === "ar" || saved === "fr" || saved === "en" || saved === "tr" || saved === "zh") return saved;
	} catch {}
	return "ar";
}
function NotFoundComponent() {
	const loc = readPreferredLocale();
	const dict = TRANSLATIONS[loc];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		dir: loc === "ar" ? "rtl" : "ltr",
		lang: loc,
		className: "flex min-h-screen items-center justify-center bg-background px-4 text-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "font-display text-7xl text-gold",
				children: "404"
			}, void 0, false, {
				fileName: _jsxFileName$7,
				lineNumber: 56,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "mt-3 text-2xl font-semibold",
				children: dict.notFoundTitle
			}, void 0, false, {
				fileName: _jsxFileName$7,
				lineNumber: 57,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: dict.notFoundDesc
			}, void 0, false, {
				fileName: _jsxFileName$7,
				lineNumber: 58,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Link, {
				to: "/",
				className: "mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground",
				children: dict.backToStoreBtn
			}, void 0, false, {
				fileName: _jsxFileName$7,
				lineNumber: 59,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName$7,
			lineNumber: 55,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$7,
		lineNumber: 50,
		columnNumber: 5
	}, this);
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	const loc = readPreferredLocale();
	const dict = TRANSLATIONS[loc];
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		dir: loc === "ar" ? "rtl" : "ltr",
		lang: loc,
		className: "flex min-h-screen items-center justify-center bg-background px-4 text-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
					className: "text-2xl font-semibold",
					children: dict.errorPageTitle
				}, void 0, false, {
					fileName: _jsxFileName$7,
					lineNumber: 86,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: dict.errorPageDesc
				}, void 0, false, {
					fileName: _jsxFileName$7,
					lineNumber: 87,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-6 flex justify-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "rounded-full bg-primary px-5 py-2.5 text-sm text-primary-foreground",
						children: dict.retryBtn
					}, void 0, false, {
						fileName: _jsxFileName$7,
						lineNumber: 89,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
						href: "/",
						className: "rounded-full border px-5 py-2.5 text-sm",
						children: dict.backHomeBtn
					}, void 0, false, {
						fileName: _jsxFileName$7,
						lineNumber: 98,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$7,
					lineNumber: 88,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$7,
			lineNumber: 85,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$7,
		lineNumber: 80,
		columnNumber: 5
	}, this);
}
var Route$8 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "هاجر مول العالمي | تأجير المحلات وأجنحة التسوق الدولية" },
			{
				name: "description",
				content: "مول تجاري عالمي بنظام تأجير المحلات للتجار مع 5 أجنحة دولية: الجزائر، الصين، تركيا، فرنسا وتونس."
			},
			{
				name: "author",
				content: "هاجر مول العالمي"
			},
			{
				property: "og:title",
				content: "هاجر مول العالمي | تأجير المحلات وأجنحة التسوق الدولية"
			},
			{
				property: "og:description",
				content: "تسوّق من محلات الجزائر، الصين، تركيا، فرنسا وتونس أو افتح محلك في المول."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "theme-color",
				content: "#15100C"
			},
			{
				name: "mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "black-translucent"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "Hadjer Mall"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "icon",
				href: "/icon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Noto+Sans+SC:wght@400;500;700&family=Noto+Sans:wght@400;500;600;700;800&family=Tajawal:wght@400;500;600;700;800&display=swap"
			}
		],
		scripts: [{ children: `(function(){try{var h=location.hostname;var isDev=h.indexOf("ais-dev-")===0||h==="localhost"||h==="127.0.0.1";if(isDev&&"serviceWorker"in navigator){var hadCtrl=!!navigator.serviceWorker.controller;navigator.serviceWorker.getRegistrations().then(function(rs){if(rs&&rs.length){Promise.all(rs.map(function(r){return r.unregister();})).then(function(){if(hadCtrl&&!sessionStorage.getItem("hm_sw_cleared")){sessionStorage.setItem("hm_sw_cleared","1");location.reload();}});}}).catch(function(){});if("caches"in window){caches.keys().then(function(ks){ks.forEach(function(k){if(k.indexOf("hadjer-mall-")===0)caches.delete(k);});}).catch(function(){});}}function retryIfModuleError(msg,ev){if(!msg)return;var s=String(msg);if(s.indexOf("Failed to fetch dynamically imported module")!==-1||s.indexOf("Importing a module script failed")!==-1||s.indexOf("ChunkLoadError")!==-1){if(ev&&typeof ev.preventDefault==="function")ev.preventDefault();var now=Date.now();var raw=sessionStorage.getItem("hm_mod_retry_v2");var st=raw?JSON.parse(raw):{c:0,t:now};if(now-st.t>45000){st={c:0,t:now};}if(st.c<3){st.c+=1;sessionStorage.setItem("hm_mod_retry_v2",JSON.stringify(st));var delay=st.c===1?1000:st.c===2?2000:3500;setTimeout(function(){location.reload();},delay);}}}window.addEventListener("error",function(e){retryIfModuleError(e&&e.message,e);});window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;retryIfModuleError(r&&(r.message||r),e);});}catch(_){}})();` }]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("html", {
		lang: "ar",
		dir: "rtl",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("head", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HeadContent, {}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 161,
			columnNumber: 9
		}, this) }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 160,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Scripts, {}, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 165,
			columnNumber: 9
		}, this)] }, void 0, true, {
			fileName: _jsxFileName$7,
			lineNumber: 163,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$7,
		lineNumber: 159,
		columnNumber: 5
	}, this);
}
function RootComponent() {
	const { queryClient } = Route$8.useRouteContext();
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
		navigator.serviceWorker.getRegistrations().then((registrations) => Promise.all(registrations.map((reg) => reg.unregister()))).catch(() => {});
		if ("caches" in window) caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("hadjer-mall-")).map((key) => caches.delete(key)))).catch(() => {});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LanguageProvider, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MarketProvider, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShippingConfigProvider, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(AnalyticsPixels, {}, void 0, false, {
				fileName: _jsxFileName$7,
				lineNumber: 221,
				columnNumber: 13
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(WinterSnowEffect, {}, void 0, false, {
				fileName: _jsxFileName$7,
				lineNumber: 222,
				columnNumber: 13
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CustomerAuthProvider, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StoreProvider, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Outlet, {}, void 0, false, {
					fileName: _jsxFileName$7,
					lineNumber: 225,
					columnNumber: 17
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(OfflineIndicator, {}, void 0, false, {
					fileName: _jsxFileName$7,
					lineNumber: 226,
					columnNumber: 17
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RealtimeNotifications, {}, void 0, false, {
					fileName: _jsxFileName$7,
					lineNumber: 227,
					columnNumber: 17
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Toaster$1, {
					position: "top-center",
					richColors: true
				}, void 0, false, {
					fileName: _jsxFileName$7,
					lineNumber: 228,
					columnNumber: 17
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName$7,
				lineNumber: 224,
				columnNumber: 15
			}, this) }, void 0, false, {
				fileName: _jsxFileName$7,
				lineNumber: 223,
				columnNumber: 13
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName$7,
			lineNumber: 220,
			columnNumber: 11
		}, this) }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 219,
			columnNumber: 9
		}, this) }, void 0, false, {
			fileName: _jsxFileName$7,
			lineNumber: 218,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$7,
		lineNumber: 217,
		columnNumber: 5
	}, this);
}
var women_01_asset_default = {
	version: 1,
	asset_id: "e7ba59cb-c35d-466f-a163-b3e2cdb4d106",
	project_id: "f03ee430-8e75-4d59-bbd1-f46cb12ec90d",
	url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1400&q=80",
	r2_key: "a/v1/f03ee430-8e75-4d59-bbd1-f46cb12ec90d/e7ba59cb-c35d-466f-a163-b3e2cdb4d106/women-01.webp",
	original_filename: "women-01.webp",
	size: 14830,
	content_type: "image/webp",
	created_at: "2026-12-21T14:32:10Z"
};
var cosmetics_01_asset_default = {
	version: 1,
	asset_id: "2becece0-cc66-4164-bb3e-162b008672e9",
	project_id: "f03ee430-8e75-4d59-bbd1-f46cb12ec90d",
	url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1400&q=80",
	r2_key: "a/v1/f03ee430-8e75-4d59-bbd1-f46cb12ec90d/2becece0-cc66-4164-bb3e-162b008672e9/cosmetics-01.webp",
	original_filename: "cosmetics-01.webp",
	size: 53728,
	content_type: "image/webp",
	created_at: "2026-12-23T10:53:48Z"
};
var kitchenware_01_asset_default = {
	version: 1,
	asset_id: "54a07ee3-493f-4f5e-8022-8a7acb32a437",
	project_id: "f03ee430-8e75-4d59-bbd1-f46cb12ec90d",
	url: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1400&q=80",
	r2_key: "a/v1/f03ee430-8e75-4d59-bbd1-f46cb12ec90d/54a07ee3-493f-4f5e-8022-8a7acb32a437/kitchenware-01.webp",
	original_filename: "kitchenware-01.webp",
	size: 38964,
	content_type: "image/webp",
	created_at: "2026-12-23T10:53:48Z"
};
var home_decor_01_asset_default = {
	version: 1,
	asset_id: "1a36bb74-cce9-4767-973e-b49dfb4821ab",
	project_id: "f03ee430-8e75-4d59-bbd1-f46cb12ec90d",
	url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",
	r2_key: "a/v1/f03ee430-8e75-4d59-bbd1-f46cb12ec90d/1a36bb74-cce9-4767-973e-b49dfb4821ab/home-decor-01.webp",
	original_filename: "home-decor-01.webp",
	size: 93138,
	content_type: "image/webp",
	created_at: "2026-12-23T10:53:48Z"
};
var _jsxFileName$6 = "/app/applet/src/components/ui/carousel.tsx";
var CarouselContext = import_react.createContext(null);
function useCarousel() {
	const context = import_react.useContext(CarouselContext);
	if (!context) throw new Error("useCarousel must be used within a <Carousel />");
	return context;
}
var Carousel = import_react.forwardRef(({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }, ref) => {
	const [carouselRef, api] = useEmblaCarousel({
		...opts,
		axis: orientation === "horizontal" ? "x" : "y"
	}, plugins);
	const [canScrollPrev, setCanScrollPrev] = import_react.useState(false);
	const [canScrollNext, setCanScrollNext] = import_react.useState(false);
	const onSelect = import_react.useCallback((api) => {
		if (!api) return;
		setCanScrollPrev(api.canScrollPrev());
		setCanScrollNext(api.canScrollNext());
	}, []);
	const scrollPrev = import_react.useCallback(() => {
		api?.scrollPrev();
	}, [api]);
	const scrollNext = import_react.useCallback(() => {
		api?.scrollNext();
	}, [api]);
	const handleKeyDown = import_react.useCallback((event) => {
		if (event.key === "ArrowLeft") {
			event.preventDefault();
			scrollPrev();
		} else if (event.key === "ArrowRight") {
			event.preventDefault();
			scrollNext();
		}
	}, [scrollPrev, scrollNext]);
	import_react.useEffect(() => {
		if (!api || !setApi) return;
		setApi(api);
	}, [api, setApi]);
	import_react.useEffect(() => {
		if (!api) return;
		onSelect(api);
		api.on("reInit", onSelect);
		api.on("select", onSelect);
		return () => {
			api?.off("select", onSelect);
		};
	}, [api, onSelect]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselContext.Provider, {
		value: {
			carouselRef,
			api,
			opts,
			orientation: orientation || (opts?.axis === "y" ? "vertical" : "horizontal"),
			scrollPrev,
			scrollNext,
			canScrollPrev,
			canScrollNext
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref,
			onKeyDownCapture: handleKeyDown,
			className: cn("relative", className),
			role: "region",
			"aria-roledescription": "carousel",
			...props,
			children
		}, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 120,
			columnNumber: 7
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$6,
		lineNumber: 108,
		columnNumber: 5
	}, void 0);
});
Carousel.displayName = "Carousel";
var CarouselContent = import_react.forwardRef(({ className, ...props }, ref) => {
	const { carouselRef, orientation } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: carouselRef,
		className: "overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref,
			className: cn("flex", orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col", className),
			...props
		}, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 141,
			columnNumber: 9
		}, void 0)
	}, void 0, false, {
		fileName: _jsxFileName$6,
		lineNumber: 140,
		columnNumber: 7
	}, void 0);
});
CarouselContent.displayName = "CarouselContent";
var CarouselItem = import_react.forwardRef(({ className, ...props }, ref) => {
	const { orientation } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref,
		role: "group",
		"aria-roledescription": "slide",
		className: cn("min-w-0 shrink-0 grow-0 basis-full", orientation === "horizontal" ? "pl-4" : "pt-4", className),
		...props
	}, void 0, false, {
		fileName: _jsxFileName$6,
		lineNumber: 161,
		columnNumber: 7
	}, void 0);
});
CarouselItem.displayName = "CarouselItem";
var CarouselPrevious = import_react.forwardRef(({ className, variant = "outline", size = "icon", ...props }, ref) => {
	const { orientation, scrollPrev, canScrollPrev } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		ref,
		variant,
		size,
		className: cn("absolute  h-8 w-8 rounded-full", orientation === "horizontal" ? "-left-12 top-1/2 -translate-y-1/2" : "-top-12 left-1/2 -translate-x-1/2 rotate-90", className),
		disabled: !canScrollPrev,
		onClick: scrollPrev,
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowLeft, { className: "h-4 w-4" }, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 197,
			columnNumber: 9
		}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "sr-only",
			children: "Previous slide"
		}, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 198,
			columnNumber: 9
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName$6,
		lineNumber: 182,
		columnNumber: 7
	}, void 0);
});
CarouselPrevious.displayName = "CarouselPrevious";
var CarouselNext = import_react.forwardRef(({ className, variant = "outline", size = "icon", ...props }, ref) => {
	const { orientation, scrollNext, canScrollNext } = useCarousel();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		ref,
		variant,
		size,
		className: cn("absolute h-8 w-8 rounded-full", orientation === "horizontal" ? "-right-12 top-1/2 -translate-y-1/2" : "-bottom-12 left-1/2 -translate-x-1/2 rotate-90", className),
		disabled: !canScrollNext,
		onClick: scrollNext,
		...props,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ArrowRight, { className: "h-4 w-4" }, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 225,
			columnNumber: 9
		}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "sr-only",
			children: "Next slide"
		}, void 0, false, {
			fileName: _jsxFileName$6,
			lineNumber: 226,
			columnNumber: 9
		}, void 0)]
	}, void 0, true, {
		fileName: _jsxFileName$6,
		lineNumber: 210,
		columnNumber: 7
	}, void 0);
});
CarouselNext.displayName = "CarouselNext";
var _jsxFileName$5 = "/app/applet/src/components/store-hero.tsx";
var PAVILION_CARD_IMAGE_SETS = {
	dz: [
		"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85"
	],
	cn: [
		"https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=900&q=85"
	],
	tr: [
		"https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85"
	],
	fr: [
		"https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85"
	],
	tn: [
		"https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=85",
		"https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=900&q=85"
	]
};
var slides = [
	{
		id: "mall",
		key: "heroSlide1",
		image: women_01_asset_default.url,
		pavilion: "all"
	},
	{
		id: "beauty",
		key: "heroSlide2",
		image: cosmetics_01_asset_default.url,
		pavilion: "fr"
	},
	{
		id: "kitchen",
		key: "heroSlide3",
		image: kitchenware_01_asset_default.url,
		pavilion: "tr"
	},
	{
		id: "decor",
		key: "heroSlide4",
		image: home_decor_01_asset_default.url,
		pavilion: "dz"
	}
];
function StoreHero({ shops, products, activePavilion = "all", searchQuery = "", onQueryChange, onSelectPavilion, onSelectShop, onSelectProduct, onOpenRentShop }) {
	const { locale, dir, t } = useLanguage();
	const [api, setApi] = (0, import_react.useState)();
	const [active, setActive] = (0, import_react.useState)(0);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [hovered, setHovered] = (0, import_react.useState)(false);
	const [reduced, setReduced] = (0, import_react.useState)(false);
	const [seen, setSeen] = (0, import_react.useState)([0]);
	const [pavilionSlideTick, setPavilionSlideTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => {
			setReduced(preference.matches);
			setPlaying(!preference.matches);
		};
		sync();
		preference.addEventListener("change", sync);
		return () => preference.removeEventListener("change", sync);
	}, []);
	(0, import_react.useEffect)(() => {
		if (reduced) return;
		const timer = window.setInterval(() => {
			setPavilionSlideTick((prev) => prev + 1);
		}, 3e3);
		return () => window.clearInterval(timer);
	}, [reduced]);
	(0, import_react.useEffect)(() => {
		if (!api) return;
		const select = () => {
			const index = api.selectedScrollSnap();
			setActive(index);
			setSeen((current) => current.includes(index) ? current : [...current, index]);
		};
		const pause = () => setPlaying(false);
		api.on("select", select);
		api.on("pointerDown", pause);
		return () => {
			api.off("select", select);
			api.off("pointerDown", pause);
		};
	}, [api]);
	(0, import_react.useEffect)(() => {
		if (!api || !playing || hovered || reduced) return;
		const timer = window.setInterval(() => api.scrollNext(), 4e3);
		return () => window.clearInterval(timer);
	}, [
		api,
		playing,
		hovered,
		reduced
	]);
	const internationalPavilions = MALL_PAVILIONS.filter((p) => p.id !== "all");
	const DirectionArrow = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		className: "paper-texture border-b",
		"aria-label": t("heroSectionAria"),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-7xl px-4 pt-4 sm:px-8 sm:pt-6",
			children: [
				onOpenRentShop && /* @__PURE__ */ (void 0)("div", {
					"data-testid": "hero-mobile-open-shop",
					className: "mb-4 flex flex-wrap items-center justify-center gap-2.5 sm:hidden",
					children: [/* @__PURE__ */ (void 0)("button", {
						type: "button",
						onClick: onOpenRentShop,
						className: "open-shop-luxury-btn h-9 w-fit min-w-[200px] px-5 text-sm font-extrabold tracking-wide whitespace-nowrap",
						children: [/* @__PURE__ */ (void 0)(Store, {
							className: "relative z-10 size-4 shrink-0 text-gold",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 138,
							columnNumber: 15
						}, this), /* @__PURE__ */ (void 0)("span", {
							className: "relative z-10",
							children: t("openShopInMall")
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 139,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 133,
						columnNumber: 13
					}, this), /* @__PURE__ */ (void 0)("a", {
						href: "/merchant",
						"data-testid": "hero-merchant-login-btn",
						className: "inline-flex h-9 items-center justify-center gap-1.5 rounded-full border border-gold/55 bg-background px-4 text-xs font-extrabold text-ink shadow-xs transition-colors hover:border-gold hover:bg-champagne/25 whitespace-nowrap",
						children: /* @__PURE__ */ (void 0)("span", { children: t("merchantLoginBtn") }, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 146,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 141,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 129,
					columnNumber: 11
				}, this),
				onQueryChange && onSelectShop && onSelectProduct && /* @__PURE__ */ (void 0)("div", {
					"data-testid": "hero-desktop-search",
					className: "hidden sm:block",
					children: /* @__PURE__ */ (void 0)(SmartMallSearchBar, {
						shops,
						products,
						queryValue: searchQuery,
						onQueryChange,
						onSelectShop,
						onSelectProduct,
						className: "mb-6"
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 152,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$5,
					lineNumber: 151,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Carousel, {
					opts: {
						loop: true,
						direction: dir,
						duration: reduced ? 0 : 35
					},
					setApi,
					"aria-label": t("heroCarouselAria"),
					onMouseEnter: () => setHovered(true),
					onMouseLeave: () => setHovered(false),
					onFocusCapture: () => setPlaying(false),
					className: "overflow-hidden rounded-3xl bg-ink text-ink-foreground shadow-xl shadow-ink/15",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselContent, {
						className: "ml-0",
						children: slides.map(({ id, key, image, pavilion }, index) => {
							const label = t(`${key}Label`);
							const title = t(`${key}Title`);
							const subtitle = t(`${key}Sub`);
							return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselItem, {
								className: "relative pl-0",
								"aria-label": label,
								"aria-hidden": active !== index,
								inert: active !== index,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "relative isolate flex min-h-[250px] items-end overflow-hidden p-5 pb-14 sm:min-h-[300px] sm:items-center sm:p-10 sm:pb-14 lg:min-h-[330px]",
									children: [
										seen.includes(index) && /* @__PURE__ */ (void 0)("img", {
											src: image,
											alt: label,
											width: 1200,
											height: 700,
											loading: index === 0 ? "eager" : "lazy",
											fetchPriority: index === 0 ? "high" : "low",
											referrerPolicy: "no-referrer",
											className: cn("absolute inset-0 -z-20 size-full object-cover object-center transition-transform duration-[4000ms] motion-reduce:transition-none", active === index ? "scale-105" : "scale-100")
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 187,
											columnNumber: 23
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "hero-shade absolute inset-0 -z-10" }, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 201,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "max-w-2xl",
											children: [
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													className: "mb-2 flex items-center gap-2 text-xs font-semibold text-gold sm:text-sm",
													children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "h-px w-8 bg-gold" }, void 0, false, {
														fileName: _jsxFileName$5,
														lineNumber: 204,
														columnNumber: 25
													}, this), label]
												}, void 0, true, {
													fileName: _jsxFileName$5,
													lineNumber: 203,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
													className: cn("section-heading-light-animated text-balance text-2xl font-extrabold leading-[1.35] sm:text-3xl sm:leading-[1.3] lg:text-4xl", active === index && "hero-title-enter"),
													children: title
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 207,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
													className: "mt-2 max-w-xl text-sm leading-6 text-ink-foreground/90",
													children: subtitle
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 215,
													columnNumber: 23
												}, this),
												/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
													className: "mt-4 flex flex-wrap gap-2.5",
													children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
														size: "lg",
														onClick: () => {
															onSelectPavilion?.(pavilion);
															document.getElementById("mall-shops")?.scrollIntoView({ behavior: "smooth" });
														},
														className: "h-10 rounded-full bg-gold px-5 text-sm font-bold text-ink hover:bg-champagne",
														children: [
															t("browseShops"),
															" ",
															/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DirectionArrow, { "aria-hidden": "true" }, void 0, false, {
																fileName: _jsxFileName$5,
																lineNumber: 229,
																columnNumber: 46
															}, this)
														]
													}, void 0, true, {
														fileName: _jsxFileName$5,
														lineNumber: 219,
														columnNumber: 25
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName$5,
													lineNumber: 218,
													columnNumber: 23
												}, this)
											]
										}, void 0, true, {
											fileName: _jsxFileName$5,
											lineNumber: 202,
											columnNumber: 21
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$5,
									lineNumber: 185,
									columnNumber: 19
								}, this)
							}, id, false, {
								fileName: _jsxFileName$5,
								lineNumber: 178,
								columnNumber: 17
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 172,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute inset-x-0 bottom-4 flex flex-wrap items-center justify-center gap-3 px-3",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex gap-1",
							"aria-label": t("heroSlideNavAria"),
							children: slides.map(({ id, key }, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"aria-label": t(`${key}Label`),
								"aria-pressed": active === index,
								onClick: () => {
									setPlaying(false);
									api?.scrollTo(index);
								},
								className: "grid size-9 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-ring",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: cn("h-2 rounded-full transition-all", active === index ? "w-7 bg-gold" : "w-2 bg-ink-foreground/80") }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 252,
									columnNumber: 19
								}, this)
							}, id, false, {
								fileName: _jsxFileName$5,
								lineNumber: 241,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName$5,
							lineNumber: 239,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
							type: "button",
							onClick: () => setPlaying((current) => !current),
							disabled: reduced,
							className: "inline-flex h-9 items-center gap-1.5 rounded-full border border-ink-foreground/50 bg-ink/60 px-3.5 text-xs font-medium",
							children: [playing ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pause, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 267,
								columnNumber: 26
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Play, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 267,
								columnNumber: 59
							}, this), reduced ? t("motionPaused") : playing ? t("pause") : t("play")]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 261,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 238,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 163,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5 py-3 text-xs font-medium text-foreground sm:text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "inline-flex items-center gap-1.5 tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Earth, { className: "size-4 text-gold" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 275,
									columnNumber: 13
								}, this),
								" ",
								t("statsPavilions")
							]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 274,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "inline-flex items-center gap-1.5 tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, { className: "size-4 text-gold" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 278,
									columnNumber: 13
								}, this),
								" ",
								shops.length,
								" ",
								t("statsShopsSuffix")
							]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 277,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "inline-flex items-center gap-1.5 tabular-nums",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "size-4 text-gold" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 281,
									columnNumber: 13
								}, this),
								" ",
								products.length,
								" ",
								t("statsProductsSuffix")
							]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 280,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "inline-flex items-center gap-1.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, { className: "size-4 text-gold" }, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 284,
									columnNumber: 13
								}, this),
								" ",
								t("statsShipping")
							]
						}, void 0, true, {
							fileName: _jsxFileName$5,
							lineNumber: 283,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 273,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
					"aria-label": t("heroChoosePavilionAria"),
					className: "pb-2 sm:pb-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mb-3 flex items-center justify-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "section-divider-luxury w-12 sm:w-20",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 290,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-4 py-1 text-xs font-bold text-champagne",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "section-eyebrow-dot size-2 rounded-full",
									"aria-hidden": "true"
								}, void 0, false, {
									fileName: _jsxFileName$5,
									lineNumber: 292,
									columnNumber: 15
								}, this), t("heroPavilionsEyebrow")]
							}, void 0, true, {
								fileName: _jsxFileName$5,
								lineNumber: 291,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "section-divider-luxury w-12 sm:w-20",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$5,
								lineNumber: 295,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$5,
						lineNumber: 289,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5",
						children: internationalPavilions.map((pavilion, index) => {
							const count = shops.filter((s) => s.pavilion === pavilion.id).length;
							const selected = activePavilion === pavilion.id;
							const imageSet = PAVILION_CARD_IMAGE_SETS[pavilion.id] ?? PAVILION_CARD_IMAGE_SETS["dz"];
							const activeImageIndex = pavilionSlideTick % imageSet.length;
							const localized = localizePavilion(pavilion.id, locale, pavilion.flag);
							return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"data-testid": `pavilion-card-${pavilion.id}`,
								"aria-pressed": selected,
								onClick: () => {
									onSelectPavilion?.(pavilion.id);
									document.getElementById("mall-shops")?.scrollIntoView({ behavior: "smooth" });
								},
								className: cn("pavilion-card-luxury group flex min-h-[154px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-0 text-start text-white sm:min-h-[172px]", selected && "pavilion-card-selected card-sheen-active"),
								children: [
									imageSet.map((imgUrl, imgIndex) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
										src: imgUrl,
										alt: "",
										"aria-hidden": "true",
										loading: "eager",
										referrerPolicy: "no-referrer",
										className: cn("pavilion-card-img pointer-events-none absolute inset-0 size-full object-cover brightness-100 transition-opacity duration-700 ease-in-out", imgIndex === activeImageIndex ? "opacity-100 z-0" : "opacity-0 -z-10"),
										style: { animationDelay: `${index * -1.8}s` }
									}, imgUrl, false, {
										fileName: _jsxFileName$5,
										lineNumber: 321,
										columnNumber: 21
									}, this)),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/85 via-black/35 to-black/20" }, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 335,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "relative z-10 flex w-full items-center justify-between gap-2 px-3.5 pt-3.5",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "inline-flex items-center gap-1 rounded-full border border-gold/60 bg-black/60 px-2.5 py-0.5 text-[11px] font-bold text-champagne backdrop-blur-sm tabular-nums shadow-sm",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												"aria-hidden": "true",
												children: pavilion.flag
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 339,
												columnNumber: 23
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
												count,
												" ",
												t("shopsCountUnit")
											] }, void 0, true, {
												fileName: _jsxFileName$5,
												lineNumber: 340,
												columnNumber: 23
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$5,
											lineNumber: 338,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "grid size-7 shrink-0 place-items-center rounded-full border border-gold/70 bg-black/60 text-gold backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-gold group-hover:text-ink shadow-sm",
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DirectionArrow, { className: "size-3.5" }, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 345,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName$5,
											lineNumber: 344,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$5,
										lineNumber: 337,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "pavilion-glass-footer relative z-10 mt-auto w-full px-3.5 py-2.5",
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "pavilion-text-enter min-w-0",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "text-base font-extrabold tracking-wide text-[#ffd978] leading-tight break-words [text-shadow:0_2px_10px_rgba(0,0,0,0.88),0_1px_3px_rgba(0,0,0,0.95)] sm:text-lg",
												children: localized.label
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 354,
												columnNumber: 23
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
												className: "mt-0.5 text-[11px] font-semibold text-white leading-snug break-words [text-shadow:0_1px_8px_rgba(0,0,0,0.95)]",
												children: localized.accentLabel
											}, void 0, false, {
												fileName: _jsxFileName$5,
												lineNumber: 357,
												columnNumber: 23
											}, this)]
										}, `${pavilion.id}-${activeImageIndex}`, true, {
											fileName: _jsxFileName$5,
											lineNumber: 350,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName$5,
										lineNumber: 349,
										columnNumber: 19
									}, this)
								]
							}, pavilion.id, true, {
								fileName: _jsxFileName$5,
								lineNumber: 306,
								columnNumber: 17
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName$5,
						lineNumber: 297,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$5,
					lineNumber: 288,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$5,
			lineNumber: 127,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$5,
		lineNumber: 126,
		columnNumber: 5
	}, this);
}
var _jsxFileName$4 = "/app/applet/src/components/pavilion-shops-section.tsx";
var SellerChatDialog$1 = (0, import_react.lazy)(() => import("./seller-chat-dialog-ifmjfKRk.mjs").then((m) => ({ default: m.SellerChatDialog })));
function PavilionShopsSection({ pavilion, shops, products, activeShopId, searchQuery = "", onSelectShop, onOpenRentShop }) {
	const { locale, dir, t } = useLanguage();
	const [chatShop, setChatShop] = (0, import_react.useState)(null);
	const info = localizePavilion(pavilion, locale);
	const normalizedQuery = searchQuery.trim().toLocaleLowerCase(locale);
	const visibleShops = sortShopsVipFirst((pavilion === "all" ? shops : shops.filter((shop) => shop.pavilion === pavilion)).filter((rawShop) => {
		if (!normalizedQuery) return true;
		const localized = localizeShop(rawShop, locale);
		const hasMatchingProduct = products.some((product) => rawShop.productCodes.includes(product.code) && (product.name.toLocaleLowerCase("ar").includes(normalizedQuery) || localizeProductName(product, locale).toLocaleLowerCase(locale).includes(normalizedQuery) || product.code.toLocaleLowerCase().includes(normalizedQuery) || product.fabric.toLocaleLowerCase("ar").includes(normalizedQuery) || localizeFabric(product.fabric, locale).toLocaleLowerCase(locale).includes(normalizedQuery)));
		return rawShop.name.toLocaleLowerCase("ar").includes(normalizedQuery) || localized.name.toLocaleLowerCase(locale).includes(normalizedQuery) || rawShop.specialty.toLocaleLowerCase("ar").includes(normalizedQuery) || localized.specialty.toLocaleLowerCase(locale).includes(normalizedQuery) || rawShop.city.toLocaleLowerCase("ar").includes(normalizedQuery) || localized.city.toLocaleLowerCase(locale).includes(normalizedQuery) || rawShop.owner.toLocaleLowerCase("ar").includes(normalizedQuery) || localized.owner.toLocaleLowerCase(locale).includes(normalizedQuery) || hasMatchingProduct;
	}));
	const defaultRentPavilion = pavilion === "all" ? "dz" : pavilion;
	const DirectionArrow = dir === "rtl" ? ArrowUpLeft : ArrowUpRight;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "mall-shops",
		dir,
		className: "border-b bg-card/50",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mx-auto max-w-7xl px-4 pb-10 pt-2 sm:px-8 sm:pb-12 sm:pt-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col justify-between gap-4 sm:flex-row sm:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold text-ink-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "section-eyebrow-dot size-2 rounded-full",
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 99,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: info.flag }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 100,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
								info.country,
								" · ",
								info.accentLabel
							] }, void 0, true, {
								fileName: _jsxFileName$4,
								lineNumber: 101,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 98,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "section-heading-animated mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl",
						children: pavilion === "all" ? t("rentedShopsTitle") : `${t("pavilionShopsPrefix")} ${info.label}`
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 105,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "section-divider-luxury mt-2.5 w-28 sm:w-40",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 110,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-3 max-w-2xl text-sm leading-7 text-muted-foreground",
						children: info.description
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 111,
						columnNumber: 13
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 97,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [activeShopId && /* @__PURE__ */ (void 0)(Button, {
						variant: "outline",
						size: "sm",
						className: "rounded-full",
						onClick: () => onSelectShop(""),
						children: [
							t("showAllPavilionShops"),
							" ",
							/* @__PURE__ */ (void 0)(X, { className: "size-3.5" }, void 0, false, {
								fileName: _jsxFileName$4,
								lineNumber: 123,
								columnNumber: 45
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 117,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						size: "sm",
						className: "rounded-full bg-ink text-ink-foreground hover:bg-ink/90",
						onClick: () => onOpenRentShop(defaultRentPavilion),
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Plus, { className: "size-4" }, void 0, false, {
							fileName: _jsxFileName$4,
							lineNumber: 131,
							columnNumber: 15
						}, this), pavilion === "all" ? t("openShopInMall") : `${t("rentShopIn")} ${info.label}`]
					}, void 0, true, {
						fileName: _jsxFileName$4,
						lineNumber: 126,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 115,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 96,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: [visibleShops.length === 0 && /* @__PURE__ */ (void 0)("div", {
					className: "col-span-full rounded-2xl border border-dashed border-gold/40 bg-card/80 px-6 py-10 text-center",
					children: [/* @__PURE__ */ (void 0)(Store, { className: "mx-auto size-7 text-gold" }, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 140,
						columnNumber: 15
					}, this), /* @__PURE__ */ (void 0)("p", {
						className: "mt-3 text-sm font-bold text-ink",
						children: locale === "fr" ? "Aucune boutique trouvée pour cette recherche" : locale === "en" ? "No matching shops found for this search" : locale === "tr" ? "Bu arama için eşleşen mağaza bulunamadı" : locale === "zh" ? "未找到符合该搜索条件的店铺" : "لا توجد محلات مطابقة لبحثك حالياً"
					}, void 0, false, {
						fileName: _jsxFileName$4,
						lineNumber: 141,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$4,
					lineNumber: 139,
					columnNumber: 13
				}, this), visibleShops.map((rawShop) => {
					const shop = localizeShop(rawShop, locale);
					const shopPavilion = localizePavilion(shop.pavilion, locale);
					const productCount = products.filter((product) => shop.productCodes.includes(product.code)).length;
					const isSelected = activeShopId === shop.id;
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
						className: cn("group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg", isSelected ? "border-gold ring-2 ring-gold/40" : "border-border"),
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "relative aspect-[16/10] overflow-hidden bg-muted",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
									src: shop.image,
									alt: shop.name,
									width: 640,
									height: 400,
									loading: "lazy",
									referrerPolicy: "no-referrer",
									className: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 171,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent" }, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 180,
									columnNumber: 19
								}, this),
								shop.isDemo && /* @__PURE__ */ (void 0)("span", {
									className: "absolute start-3 top-3 inline-flex items-center gap-1 rounded-full border border-gold/50 bg-black/85 px-2.5 py-0.5 text-[10px] font-bold text-gold shadow-md",
									children: /* @__PURE__ */ (void 0)("span", { children: t("demoBadge") }, void 0, false, {
										fileName: _jsxFileName$4,
										lineNumber: 183,
										columnNumber: 23
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 182,
									columnNumber: 21
								}, this),
								shop.isVip && /* @__PURE__ */ (void 0)("span", {
									className: "absolute end-3 top-3 inline-flex items-center gap-1 rounded-full border border-champagne/70 bg-gold px-2.5 py-0.5 text-[10px] font-extrabold text-ink shadow-md",
									children: [
										/* @__PURE__ */ (void 0)(Crown, { className: "size-3" }, void 0, false, {
											fileName: _jsxFileName$4,
											lineNumber: 188,
											columnNumber: 23
										}, this),
										" ",
										t("vipShopBadge")
									]
								}, void 0, true, {
									fileName: _jsxFileName$4,
									lineNumber: 187,
									columnNumber: 21
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
											className: "flex items-center gap-1.5 text-xs font-medium text-white/90",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												"aria-hidden": "true",
												children: shopPavilion.flag
											}, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 194,
												columnNumber: 25
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: shopPavilion.label }, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 195,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 193,
											columnNumber: 23
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
											className: "mt-0.5 flex flex-wrap items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
												className: "text-lg font-bold leading-tight break-words",
												children: shop.name
											}, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 198,
												columnNumber: 25
											}, this), (shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime") && /* @__PURE__ */ (void 0)(VerifiedMerchantBadge, {
												compact: true,
												className: "border-gold/90 bg-ink/90 text-champagne backdrop-blur-sm"
											}, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 202,
												columnNumber: 27
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 197,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$4,
										lineNumber: 192,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 191,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 170,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex flex-1 flex-col p-4 sm:p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "inline-flex items-center gap-1",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MapPin, { className: "size-3.5 text-gold" }, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 215,
												columnNumber: 23
											}, this), shop.city]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 214,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											"aria-hidden": "true",
											children: "·"
										}, void 0, false, {
											fileName: _jsxFileName$4,
											lineNumber: 218,
											columnNumber: 21
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "tabular-nums",
											children: productCount > 0 ? `${productCount} ${t("modelsCountSuffix")}` : t("addingProductsSoon")
										}, void 0, false, {
											fileName: _jsxFileName$4,
											lineNumber: 219,
											columnNumber: 21
										}, this),
										shop.isUserCreated && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("span", {
											"aria-hidden": "true",
											children: "·"
										}, void 0, false, {
											fileName: _jsxFileName$4,
											lineNumber: 226,
											columnNumber: 25
										}, this), /* @__PURE__ */ (void 0)("span", {
											className: "font-semibold text-success",
											children: t("newShopTag")
										}, void 0, false, {
											fileName: _jsxFileName$4,
											lineNumber: 227,
											columnNumber: 25
										}, this)] }, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 225,
											columnNumber: 23
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName$4,
									lineNumber: 213,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-2.5 text-sm font-semibold text-foreground",
									children: shop.specialty
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 232,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-1.5 line-clamp-3 text-xs leading-5 text-muted-foreground break-words",
									children: shop.description
								}, void 0, false, {
									fileName: _jsxFileName$4,
									lineNumber: 233,
									columnNumber: 19
								}, this),
								shop.pavilion === "dz" && (() => {
									const deliveryType = shop.deliveryType ?? "standard";
									const delivery = localizeAlgerianDelivery(deliveryType, locale);
									return /* @__PURE__ */ (void 0)("div", {
										className: "mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-gold/55 bg-ink px-3.5 py-1 text-xs font-bold tracking-wide text-champagne shadow-sm",
										children: [/* @__PURE__ */ (void 0)(deliveryType === "shared" ? Users : Truck, {
											className: "size-3.5 shrink-0 text-gold",
											"aria-hidden": "true"
										}, void 0, false, {
											fileName: _jsxFileName$4,
											lineNumber: 243,
											columnNumber: 27
										}, this), /* @__PURE__ */ (void 0)("span", {
											className: "break-words",
											children: [
												delivery.label,
												" /",
												" ",
												deliveryType === "shared" ? t("ordinaryDeliveryAlt") : t("sharedDeliveryAlt")
											]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 244,
											columnNumber: 27
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$4,
										lineNumber: 242,
										columnNumber: 25
									}, this);
								})(),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "mt-auto space-y-2 border-t pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "truncate text-xs text-muted-foreground",
											children: [
												t("merchantLabel"),
												" ",
												shop.owner
											]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 256,
											columnNumber: 23
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
											type: "button",
											"data-testid": `shop-chat-btn-${shop.id}`,
											onClick: () => setChatShop(rawShop),
											className: "inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/55 bg-champagne/25 px-3 py-1 text-[11px] font-bold text-ink transition hover:bg-champagne/55",
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-3.5 text-gold" }, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 265,
												columnNumber: 25
											}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("contactSeller") }, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 266,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName$4,
											lineNumber: 259,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName$4,
										lineNumber: 255,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
										type: "button",
										"data-testid": `enter-shop-btn-${shop.id}`,
										onClick: () => {
											onSelectShop(isSelected ? "" : shop.id);
											document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
										},
										className: cn("inline-flex w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gold bg-ink px-4 py-1.5 text-sm font-bold whitespace-nowrap text-gold shadow-[0_6px_16px_-6px_rgba(0,0,0,0.65)] transition-all duration-200 hover:scale-105 hover:border-champagne hover:text-champagne active:scale-95", isSelected && "border-champagne text-champagne ring-2 ring-gold/45"),
										children: [
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Store, {
												className: "size-4 shrink-0",
												strokeWidth: 2.2
											}, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 281,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: isSelected ? t("showAll") : t("enterShop") }, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 282,
												columnNumber: 23
											}, this),
											/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DirectionArrow, {
												className: "size-3.5 shrink-0 opacity-90",
												strokeWidth: 2.2
											}, void 0, false, {
												fileName: _jsxFileName$4,
												lineNumber: 283,
												columnNumber: 23
											}, this)
										]
									}, void 0, true, {
										fileName: _jsxFileName$4,
										lineNumber: 269,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName$4,
									lineNumber: 254,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$4,
							lineNumber: 212,
							columnNumber: 17
						}, this)]
					}, shop.id, true, {
						fileName: _jsxFileName$4,
						lineNumber: 163,
						columnNumber: 15
					}, this);
				})]
			}, void 0, true, {
				fileName: _jsxFileName$4,
				lineNumber: 137,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$4,
			lineNumber: 95,
			columnNumber: 7
		}, this), chatShop && /* @__PURE__ */ (void 0)(import_react.Suspense, {
			fallback: null,
			children: /* @__PURE__ */ (void 0)(SellerChatDialog$1, {
				open: Boolean(chatShop),
				onOpenChange: (open) => !open && setChatShop(null),
				shopId: chatShop.id,
				shopName: localizeShop(chatShop, locale).name
			}, void 0, false, {
				fileName: _jsxFileName$4,
				lineNumber: 294,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName$4,
			lineNumber: 293,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$4,
		lineNumber: 94,
		columnNumber: 5
	}, this);
}
var _jsxFileName$3 = "/app/applet/src/components/product-card.tsx";
function ProductCard({ product, shop, onOpen, onChat }) {
	const { locale, t } = useLanguage();
	const { isFavorite, toggleFavorite } = useStore();
	const { marketCurrency } = useMarket();
	const { getProductCurrencyPrice, getProductMeta, getProductStock } = useShippingConfig();
	const normalizedProduct = normalizeProductImages(product);
	const favorite = isFavorite(product.id);
	const stockQty = getProductStock(product.code, product.status);
	const unavailable = product.status === "out_of_stock" || stockQty <= 0;
	const pavilionKey = shop?.pavilion ?? getProductPavilion(product.code);
	const pavilion = localizePavilion(pavilionKey, locale);
	const localizedShop = shop ? localizeShop(shop, locale) : void 0;
	const dzDelivery = pavilionKey === "dz" ? localizeAlgerianDelivery(shop?.deliveryType ?? "standard", locale) : null;
	const dzDeliveryType = shop?.deliveryType ?? "standard";
	const displayPrice = getProductCurrencyPrice(product, product.unit_price, marketCurrency);
	const productWeightKg = getProductMeta(product).weightKg;
	const rawLocalePrice = formatMarketPrice(displayPrice, marketCurrency, locale);
	const mobilePriceLabel = marketCurrency === "DZD" && locale !== "ar" ? rawLocalePrice.replace(/\bDZD\b/, "DA") : rawLocalePrice;
	const desktopPriceLabel = formatMarketPrice(displayPrice, marketCurrency, locale);
	const mobileMetaLabel = unavailable ? t("currentlyUnavailable") : stockQty <= 6 ? `${t("remainingPiecesPrefix")} ${stockQty} ${t("pieceUnit")} • ${productWeightKg} ${t("kgUnit")}` : `${productWeightKg} ${t("kgUnit")}`;
	const desktopMetaLabel = unavailable ? t("currentlyUnavailable") : stockQty <= 6 ? `${t("remainingPiecesPrefix")} ${stockQty} ${t("pieceUnit")} • ${productWeightKg} ${t("kgUnit")}` : `${productWeightKg} ${t("kgUnit")} • ${marketCurrency}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
		className: "group min-w-0",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative overflow-hidden rounded-2xl border bg-card shadow-xs transition-shadow duration-300 hover:shadow-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductGallery, {
					images: normalizedProduct.images,
					name: product.name,
					onImageClick: onOpen
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 71,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: cn("pointer-events-none absolute right-2.5 top-2.5 z-10 rounded-full px-2.5 py-1 text-[9px] font-semibold shadow-sm backdrop-blur sm:right-3 sm:top-3 sm:text-[10px]", unavailable && "border border-gold/40 bg-ink/90 text-champagne", !unavailable && product.status === "new" && "bg-gold text-gold-foreground", !unavailable && product.status !== "new" && "bg-white/90 text-foreground"),
					children: unavailable ? t("outOfStock") : localizeStatus(product.status, locale)
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 77,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
					variant: "ghost",
					size: "icon-sm",
					"aria-label": favorite ? `${t("favRemoveAria")}: ${product.name}` : `${t("favAddAria")}: ${product.name}`,
					"aria-pressed": favorite,
					onClick: () => toggleFavorite(product),
					className: "absolute left-2.5 top-2.5 z-10 size-8 rounded-full bg-white/95 text-ink shadow-sm hover:bg-white sm:left-3 sm:top-3",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: cn("size-4", favorite && "fill-ink text-gold") }, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 100,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 88,
					columnNumber: 9
				}, this),
				unavailable && /* @__PURE__ */ (void 0)("div", { className: "pointer-events-none absolute inset-0 bg-white/20" }, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 102,
					columnNumber: 25
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 70,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "px-1 pb-2 pt-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center justify-between gap-2 text-[11px] text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						dir: "ltr",
						className: "font-mono text-xs font-semibold tracking-wider whitespace-nowrap shrink-0",
						children: product.code
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 106,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "flex max-w-[70%] flex-wrap items-center justify-end gap-1 text-end font-medium leading-tight break-words",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								"aria-hidden": "true",
								children: pavilion.flag
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 114,
								columnNumber: 15
							}, this),
							" ",
							localizedShop ? localizedShop.name : pavilion.country
						] }, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 113,
							columnNumber: 13
						}, this), shop && (shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime") && /* @__PURE__ */ (void 0)(VerifiedMerchantBadge, {
							compact: true,
							className: "px-1.5 py-0 text-[8.5px]"
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 118,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 112,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 105,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
					className: "mt-1.5 text-[13px] font-semibold leading-snug line-clamp-2 sm:text-sm",
					children: localizeProductName(product, locale)
				}, void 0, false, {
					fileName: _jsxFileName$3,
					lineNumber: 122,
					columnNumber: 9
				}, this),
				dzDelivery && /* @__PURE__ */ (void 0)("div", {
					className: "mt-1.5 flex items-center gap-1.5 rounded-md border border-gold/55 bg-ink px-2 py-1 text-[10px] font-bold tracking-wide text-champagne shadow-sm sm:mt-2 sm:gap-2 sm:rounded-lg sm:px-3 sm:py-1.5 sm:text-xs",
					children: [dzDeliveryType === "shared" ? /* @__PURE__ */ (void 0)(Users, {
						className: "size-3 shrink-0 text-gold sm:size-3.5",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 128,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (void 0)(Truck, {
						className: "size-3 shrink-0 text-gold sm:size-3.5",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$3,
						lineNumber: 130,
						columnNumber: 15
					}, this), /* @__PURE__ */ (void 0)("span", {
						className: "text-[9.5px] leading-tight break-words sm:text-[11px] sm:leading-snug",
						children: [
							t("deliveryLabel"),
							" ",
							dzDelivery.label
						]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 132,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 126,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "mt-2.5 flex flex-col items-stretch gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							"data-testid": "product-card-price",
							className: "inline-flex max-w-full items-baseline gap-1 whitespace-nowrap text-sm font-bold tabular-nums text-ink sm:text-base",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "sm:hidden",
								children: mobilePriceLabel
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 143,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "hidden sm:inline",
								children: desktopPriceLabel
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 144,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 139,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "mt-0.5 break-words text-[10px] leading-snug text-muted-foreground tabular-nums",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "sm:hidden",
								children: mobileMetaLabel
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 147,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "hidden sm:inline",
								children: desktopMetaLabel
							}, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 148,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 146,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 138,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
							variant: "outline",
							size: "sm",
							onClick: onOpen,
							disabled: unavailable,
							"aria-label": `${t("addToCartAriaPrefix")} ${product.name} ${t("addToCartAriaSuffix")}`,
							className: "h-9 min-w-0 flex-1 rounded-full border-gold/45 bg-ink px-3 text-xs font-bold text-champagne hover:bg-ink/90",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, { className: "size-3.5 shrink-0 text-gold" }, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 160,
									columnNumber: 15
								}, this),
								" ",
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "truncate",
									children: unavailable ? t("soldOutShort") : t("addShort")
								}, void 0, false, {
									fileName: _jsxFileName$3,
									lineNumber: 161,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$3,
							lineNumber: 152,
							columnNumber: 13
						}, this), onChat && /* @__PURE__ */ (void 0)(Button, {
							type: "button",
							variant: "outline",
							size: "icon-sm",
							"data-testid": `product-chat-btn-${product.code}`,
							onClick: (event) => {
								event.stopPropagation();
								onChat();
							},
							title: t("contactSeller"),
							"aria-label": `${t("contactSeller")}: ${localizeProductName(product, locale)}`,
							className: "size-9 shrink-0 rounded-full border-gold/60 bg-champagne/30 text-ink shadow-xs transition hover:border-gold hover:bg-champagne/60",
							children: /* @__PURE__ */ (void 0)(MessageCircle, { className: "size-4 text-gold" }, void 0, false, {
								fileName: _jsxFileName$3,
								lineNumber: 177,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName$3,
							lineNumber: 164,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$3,
						lineNumber: 151,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$3,
					lineNumber: 137,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName$3,
			lineNumber: 104,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$3,
		lineNumber: 69,
		columnNumber: 5
	}, this);
}
var _jsxFileName$2 = "/app/applet/src/components/catalog-section.tsx";
var QuickView$1 = (0, import_react.lazy)(() => import("./quick-view-DJF6fAYk.mjs").then((m) => ({ default: m.QuickView })));
var SellerChatDialog = (0, import_react.lazy)(() => import("./seller-chat-dialog-ifmjfKRk.mjs").then((m) => ({ default: m.SellerChatDialog })));
function CatalogSection({ products, shops, activePavilion = "all", activeShopId = "", onSelectProduct }) {
	const { locale, dir, t } = useLanguage();
	const rawSearch = useSearch({ from: "/" });
	const search = {
		q: rawSearch.q ?? "",
		category: rawSearch.category ?? "all",
		highlight: rawSearch.highlight ?? "",
		sort: rawSearch.sort ?? "featured",
		pavilion: rawSearch.pavilion ?? "all",
		shop: rawSearch.shop ?? ""
	};
	const navigate = useNavigate({ from: "/" });
	const [selected, setSelected] = (0, import_react.useState)(null);
	const [visibleCount, setVisibleCount] = (0, import_react.useState)(12);
	const query = search.q.trim().toLocaleLowerCase(locale);
	const activeShopRaw = activeShopId ? shops.find((s) => s.id === activeShopId) : void 0;
	const activeShop = activeShopRaw ? localizeShop(activeShopRaw, locale) : void 0;
	const pavilionInfo = localizePavilion(activePavilion, locale);
	const updateSearch = (values) => {
		navigate({
			to: ".",
			search: (previous) => ({
				...previous,
				...values
			}),
			replace: true,
			resetScroll: false
		});
	};
	const openProduct = (product) => {
		if (onSelectProduct) onSelectProduct(product);
		else setSelected(product);
	};
	const filtered = (0, import_react.useMemo)(() => {
		return [...products.filter((product) => {
			const rawShop = getProductShop(product.code, shops);
			const localizedShop = rawShop ? localizeShop(rawShop, locale) : void 0;
			const matchesPavilion = activePavilion === "all" || rawShop?.pavilion === activePavilion;
			const matchesShop = !activeShopId || rawShop?.id === activeShopId;
			const matchesCategory = search.category === "all" || product.category === search.category;
			const matchesHighlight = !search.highlight || product.tags.includes(search.highlight) || search.highlight === "new" && product.status === "new";
			const matchesQuery = !query || product.name.toLocaleLowerCase("ar").includes(query) || localizeProductName(product, locale).toLocaleLowerCase(locale).includes(query) || product.code.toLocaleLowerCase().includes(query) || product.fabric.toLocaleLowerCase("ar").includes(query) || localizeFabric(product.fabric, locale).toLocaleLowerCase(locale).includes(query) || getCategoryLabel(product.category).toLocaleLowerCase("ar").includes(query) || localizeCategory(product.category, locale).toLocaleLowerCase(locale).includes(query) || (rawShop?.name.toLocaleLowerCase("ar").includes(query) ?? false) || (localizedShop?.name.toLocaleLowerCase(locale).includes(query) ?? false);
			return matchesPavilion && matchesShop && matchesCategory && matchesHighlight && matchesQuery;
		})].sort((a, b) => {
			const aShop = getProductShop(a.code, shops);
			const bShop = getProductShop(b.code, shops);
			const vipDiff = Number(Boolean(bShop?.isVip)) - Number(Boolean(aShop?.isVip));
			return vipDiff !== 0 ? vipDiff : a.sort_order - b.sort_order;
		});
	}, [
		products,
		shops,
		activePavilion,
		activeShopId,
		query,
		search.category,
		search.highlight,
		locale
	]);
	(0, import_react.useEffect)(() => setVisibleCount(12), [
		query,
		activePavilion,
		activeShopId,
		search.category,
		search.highlight
	]);
	const visible = filtered.slice(0, visibleCount);
	const activeShopPavilion = activeShop ? localizePavilion(activeShop.pavilion, locale) : null;
	const [chatShopOpen, setChatShopOpen] = (0, import_react.useState)(false);
	const [chatProduct, setChatProduct] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		id: "catalog",
		dir,
		className: "mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SmartMallSearchBar, {
				shops,
				products,
				queryValue: search.q,
				onQueryChange: (q) => updateSearch({ q }),
				onSelectShop: (shopId) => updateSearch({
					shop: shopId,
					q: ""
				}),
				onSelectProduct: (product) => {
					openProduct(product);
					updateSearch({ q: "" });
				},
				className: "mb-6"
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 126,
				columnNumber: 7
			}, this),
			search.q && /* @__PURE__ */ (void 0)("div", {
				"data-testid": "search-results-banner",
				className: "mb-8 flex items-center justify-between rounded-2xl border border-gold/40 bg-champagne/25 px-4 py-3 text-xs font-bold text-ink shadow-sm",
				children: [/* @__PURE__ */ (void 0)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (void 0)(Search, { className: "size-4 text-gold" }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 145,
						columnNumber: 13
					}, this), /* @__PURE__ */ (void 0)("span", { children: [
						locale === "ar" ? `نتائج البحث عن: "${search.q}"` : locale === "fr" ? `Résultats de recherche pour: "${search.q}"` : locale === "tr" ? `Arama sonuçları: "${search.q}"` : locale === "zh" ? `“${search.q}”的搜索结果` : `Search results for: "${search.q}"`,
						" ",
						"(",
						filtered.length,
						")"
					] }, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 146,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 144,
					columnNumber: 11
				}, this), /* @__PURE__ */ (void 0)("button", {
					type: "button",
					onClick: () => updateSearch({ q: "" }),
					className: "rounded-full bg-ink px-3 py-1 text-[11px] text-champagne hover:bg-ink/90",
					children: locale === "ar" ? "إلغاء البحث" : locale === "fr" ? "Effacer" : locale === "tr" ? "Temizle" : locale === "zh" ? "清除" : "Clear"
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 159,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 140,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col justify-between gap-3 sm:flex-row sm:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "section-eyebrow-luxury inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold text-ink-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "section-eyebrow-dot size-2 rounded-full",
							"aria-hidden": "true"
						}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 180,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: activeShopPavilion ? `${activeShopPavilion.flag} ${activeShopPavilion.label}` : activePavilion === "all" ? t("allPavilionProducts") : `${pavilionInfo.flag} ${pavilionInfo.label}` }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 181,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 179,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "section-heading-animated mt-3 flex flex-wrap items-center gap-2.5 text-3xl font-extrabold tracking-tight sm:text-4xl",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: activeShop ? `${t("productsOfShop")} ${activeShop.name}` : t("productCollectionTitle") }, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 190,
							columnNumber: 13
						}, this), activeShop && (activeShop.isVerified || activeShop.isLifetimeLicense || activeShop.planId === "lifetime") && /* @__PURE__ */ (void 0)(VerifiedMerchantBadge, {}, void 0, false, {
							fileName: _jsxFileName$2,
							lineNumber: 198,
							columnNumber: 54
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 189,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "section-divider-luxury mt-2.5 w-24 sm:w-36",
						"aria-hidden": "true"
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 200,
						columnNumber: 11
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 178,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						activeShop && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("button", {
							type: "button",
							"data-testid": "catalog-chat-seller-btn",
							onClick: () => setChatShopOpen(true),
							className: "inline-flex items-center gap-1.5 rounded-full border border-gold bg-ink px-3.5 py-1.5 text-xs font-bold text-champagne transition hover:bg-ink/90",
							children: [/* @__PURE__ */ (void 0)(MessageCircle, { className: "size-3.5 text-gold" }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 211,
								columnNumber: 17
							}, this), /* @__PURE__ */ (void 0)("span", { children: t("contactSeller") }, void 0, false, {
								fileName: _jsxFileName$2,
								lineNumber: 212,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 205,
							columnNumber: 15
						}, this), /* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: () => updateSearch({ shop: "" }),
							className: "inline-flex items-center gap-1.5 rounded-full bg-champagne/50 px-3.5 py-1.5 text-xs font-medium text-ink",
							children: [
								t("clearShopFilter"),
								" ",
								/* @__PURE__ */ (void 0)(X, { className: "size-3.5" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 219,
									columnNumber: 40
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 214,
							columnNumber: 15
						}, this)] }, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 204,
							columnNumber: 13
						}, this),
						search.highlight && /* @__PURE__ */ (void 0)("button", {
							type: "button",
							onClick: () => updateSearch({ highlight: "" }),
							className: "inline-flex items-center gap-1.5 rounded-full bg-champagne/50 px-3.5 py-1.5 text-xs font-medium text-ink",
							children: [
								t("clearStoryFilter"),
								" ",
								/* @__PURE__ */ (void 0)(X, { className: "size-3.5" }, void 0, false, {
									fileName: _jsxFileName$2,
									lineNumber: 229,
									columnNumber: 39
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 224,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
							className: "text-xs text-muted-foreground tabular-nums",
							children: [
								filtered.length,
								" ",
								t("availableModelsSuffix")
							]
						}, void 0, true, {
							fileName: _jsxFileName$2,
							lineNumber: 232,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 202,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 177,
				columnNumber: 7
			}, this),
			visible.length > 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-7 grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 lg:grid-cols-4 lg:gap-y-10",
				children: visible.map((product) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProductCard, {
					product,
					shop: getProductShop(product.code, shops),
					onOpen: () => setSelected(product),
					onChat: () => setChatProduct(product)
				}, product.id, false, {
					fileName: _jsxFileName$2,
					lineNumber: 241,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 239,
				columnNumber: 9
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "my-14 rounded-3xl border border-dashed bg-card px-6 py-14 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Search, { className: "mx-auto size-7 text-gold" }, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 252,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "mt-4 text-lg font-semibold",
						children: activeShop?.isUserCreated ? t("emptyNewShopTitle") : search.category !== "all" && !products.some((product) => product.category === search.category) ? t("emptyComingSoon") : t("emptyNotFoundTitle")
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 253,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: t("emptyNotFoundSub")
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 261,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
						variant: "outline",
						className: "mt-5 rounded-full",
						onClick: () => void navigate({
							to: ".",
							search: {}
						}),
						children: t("showAllProductsAndPavilions")
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 262,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName$2,
				lineNumber: 251,
				columnNumber: 9
			}, this),
			visibleCount < filtered.length && /* @__PURE__ */ (void 0)("div", {
				className: "mt-10 text-center",
				children: /* @__PURE__ */ (void 0)(Button, {
					variant: "outline",
					size: "lg",
					className: "rounded-full border-gold/40 px-8 hover:bg-champagne/25",
					onClick: () => setVisibleCount((count) => count + 12),
					children: [t("loadMoreModels"), /* @__PURE__ */ (void 0)("span", {
						className: "text-[10px] text-muted-foreground tabular-nums",
						children: [
							"(",
							filtered.length - visibleCount,
							" ",
							t("remainingSuffix"),
							")"
						]
					}, void 0, true, {
						fileName: _jsxFileName$2,
						lineNumber: 286,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName$2,
					lineNumber: 279,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 278,
				columnNumber: 9
			}, this),
			selected && /* @__PURE__ */ (void 0)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (void 0)(QuickView$1, {
					product: selected,
					onClose: () => setSelected(null)
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 294,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 293,
				columnNumber: 9
			}, this),
			activeShop && chatShopOpen && /* @__PURE__ */ (void 0)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (void 0)(SellerChatDialog, {
					open: chatShopOpen,
					onOpenChange: setChatShopOpen,
					shopId: activeShop.id,
					shopName: activeShop.name
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 299,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName$2,
				lineNumber: 298,
				columnNumber: 9
			}, this),
			chatProduct && (() => {
				const productShopRaw = getProductShop(chatProduct.code, shops);
				const productShop = productShopRaw ? localizeShop(productShopRaw, locale) : null;
				return /* @__PURE__ */ (void 0)(import_react.Suspense, {
					fallback: null,
					children: /* @__PURE__ */ (void 0)(SellerChatDialog, {
						open: Boolean(chatProduct),
						onOpenChange: (open) => !open && setChatProduct(null),
						shopId: productShop?.id ?? activeShop?.id ?? "dar-hadjer-dz",
						shopName: productShop?.name ?? activeShop?.name ?? t("mallBrandName"),
						product: {
							code: chatProduct.code,
							name: localizeProductName(chatProduct, locale),
							image: chatProduct.images[0] ?? "",
							unitPrice: chatProduct.unit_price
						}
					}, void 0, false, {
						fileName: _jsxFileName$2,
						lineNumber: 313,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName$2,
					lineNumber: 312,
					columnNumber: 13
				}, this);
			})()
		]
	}, void 0, true, {
		fileName: _jsxFileName$2,
		lineNumber: 125,
		columnNumber: 5
	}, this);
}
var _jsxFileName$1 = "/app/applet/src/components/floating-actions.tsx";
function FloatingActions() {
	const { t } = useLanguage();
	const { favorites, totals, setCartOpen, setFavoritesOpen } = useStore();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "fixed bottom-5 start-4 z-30 hidden items-center gap-2 md:flex md:start-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
			size: "icon-lg",
			variant: "outline",
			className: "relative size-11 rounded-full border-gold/40 bg-background/95 shadow-lg backdrop-blur",
			"aria-label": t("openFavoritesAria"),
			onClick: () => setFavoritesOpen(true),
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Heart, { className: "size-5" }, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 18,
				columnNumber: 9
			}, this), favorites.length > 0 && /* @__PURE__ */ (void 0)("span", {
				className: "absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-gold text-[10px] font-bold text-gold-foreground",
				children: favorites.length
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 20,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 11,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
			size: "icon-lg",
			className: "relative size-13 rounded-full bg-ink text-ink-foreground shadow-xl hover:bg-ink/90",
			"aria-label": t("openCartAria"),
			onClick: () => setCartOpen(true),
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShoppingBag, { className: "size-5" }, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 31,
				columnNumber: 9
			}, this), totals.total_series > 0 && /* @__PURE__ */ (void 0)("span", {
				className: "absolute -end-1 -top-1 grid size-5 place-items-center rounded-full bg-gold text-[10px] font-bold text-gold-foreground",
				children: totals.total_series
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 33,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName$1,
			lineNumber: 25,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 10,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "/app/applet/src/routes/index.tsx";
var OpenShopDialog = (0, import_react.lazy)(() => import("./open-shop-dialog-CCGv_Bin.mjs").then((m) => ({ default: m.OpenShopDialog })));
var QuickView = (0, import_react.lazy)(() => import("./quick-view-DJF6fAYk.mjs").then((m) => ({ default: m.QuickView })));
var VALID_PAVILIONS = /* @__PURE__ */ new Set([
	"all",
	"dz",
	"cn",
	"tr",
	"fr",
	"tn"
]);
function optStr(val) {
	return typeof val === "string" ? val : void 0;
}
function validateStoreSearch(raw) {
	const pav = raw["pavilion"];
	return {
		q: optStr(raw["q"]),
		category: optStr(raw["category"]),
		highlight: optStr(raw["highlight"]),
		sort: optStr(raw["sort"]),
		pavilion: typeof pav === "string" && VALID_PAVILIONS.has(pav) ? pav : void 0,
		shop: optStr(raw["shop"])
	};
}
var Route$7 = createFileRoute("/")({
	validateSearch: validateStoreSearch,
	head: () => ({ meta: [
		{ title: "هاجر مول العالمي | تأجير المحلات وأجنحة التسوق الدولية" },
		{
			name: "description",
			content: "مول تجاري عالمي بنظام تأجير المحلات للتجار مع 5 أجنحة دولية: الجزائر، الصين، تركيا، فرنسا وتونس."
		},
		{
			property: "og:title",
			content: "هاجر مول العالمي | تأجير المحلات وأجنحة التسوق الدولية"
		},
		{
			property: "og:description",
			content: "تسوّق من محلات الجزائر، الصين، تركيا، فرنسا وتونس أو افتح محلك في المول."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(catalogQueryOptions),
	component: StorefrontPage,
	pendingComponent: StorefrontPending,
	errorComponent: StorefrontError,
	notFoundComponent: StorefrontNotFound
});
function StorefrontNotFound() {
	const { dir, t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		dir,
		className: "p-12 text-center",
		children: t("notFoundTitle")
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 96,
		columnNumber: 5
	}, this);
}
function StorefrontPage() {
	const { locale, dir } = useLanguage();
	const { data: products } = useSuspenseQuery(catalogQueryOptions);
	const navigate = useNavigate({ from: "/" });
	const rawSearch = Route$7.useSearch();
	const search = {
		q: rawSearch.q ?? "",
		category: rawSearch.category ?? "all",
		highlight: rawSearch.highlight ?? "",
		sort: rawSearch.sort ?? "featured",
		pavilion: rawSearch.pavilion ?? "all",
		shop: rawSearch.shop ?? ""
	};
	const fetchFlagsFn = useServerFn(getPublicShopFlags);
	const [customShops, setCustomShops] = (0, import_react.useState)([]);
	const [shopFlags, setShopFlags] = (0, import_react.useState)([]);
	const [verificationTick, setVerificationTick] = (0, import_react.useState)(0);
	const [quickViewProduct, setQuickViewProduct] = (0, import_react.useState)(null);
	const [rentDialogOpen, setRentDialogOpen] = (0, import_react.useState)(false);
	const [rentDefaultPavilion, setRentDefaultPavilion] = (0, import_react.useState)("dz");
	(0, import_react.useEffect)(() => {
		return subscribeMerchantVerification(() => setVerificationTick((n) => n + 1));
	}, []);
	(0, import_react.useEffect)(() => {
		saveCachedCatalog(products);
	}, [products]);
	(0, import_react.useEffect)(() => {
		let active = true;
		setCustomShops(loadCustomShops());
		const syncFlags = () => {
			if (typeof navigator !== "undefined" && navigator.onLine === false) {
				const cachedFlags = loadCachedShopFlags();
				if (active && cachedFlags.length > 0) setShopFlags(cachedFlags);
				return;
			}
			fetchFlagsFn().then((flags) => {
				saveCachedShopFlags(flags);
				if (active) setShopFlags(flags);
			}).catch(() => {
				const cachedFlags = loadCachedShopFlags();
				if (active && cachedFlags.length > 0) setShopFlags(cachedFlags);
			});
		};
		syncFlags();
		window.addEventListener("online", syncFlags);
		return () => {
			active = false;
			window.removeEventListener("online", syncFlags);
		};
	}, []);
	const allShops = (0, import_react.useMemo)(() => {
		const flagMap = new Map(shopFlags.map((f) => [f.id, f]));
		return [...customShops, ...INITIAL_MALL_SHOPS].filter((shop) => flagMap.get(shop.id)?.isActive !== false).map((shop) => {
			const flag = flagMap.get(shop.id);
			const verification = getMerchantVerification(shop.id);
			const isVerified = verification ? verification.isVerified : Boolean(shop.isVerified || shop.isLifetimeLicense || shop.planId === "lifetime");
			return {
				...shop,
				...flag ? { isVip: flag.isVip } : {},
				isVerified
			};
		});
	}, [
		customShops,
		shopFlags,
		verificationTick
	]);
	const selectPavilion = (pavilion) => {
		navigate({
			to: ".",
			search: (previous) => ({
				...previous,
				pavilion,
				shop: ""
			}),
			replace: true,
			resetScroll: false
		});
		window.setTimeout(() => {
			document.getElementById("mall-shops")?.scrollIntoView({ behavior: "smooth" });
		}, 40);
	};
	const selectShop = (shopId) => {
		navigate({
			to: ".",
			search: (previous) => ({
				...previous,
				shop: shopId
			}),
			replace: true,
			resetScroll: false
		});
	};
	const updateQuery = (q) => {
		navigate({
			to: ".",
			search: (previous) => ({
				...previous,
				q
			}),
			replace: true,
			resetScroll: false
		});
	};
	const selectShopFromSearch = (shopId) => {
		navigate({
			to: ".",
			search: (previous) => ({
				...previous,
				shop: shopId,
				q: ""
			}),
			replace: true,
			resetScroll: false
		});
		window.setTimeout(() => {
			document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
		}, 40);
	};
	const openRentShop = (pavilion) => {
		setRentDefaultPavilion(pavilion ?? (search.pavilion === "all" ? "dz" : search.pavilion));
		setRentDialogOpen(true);
	};
	const handleShopCreated = (shop) => {
		setCustomShops((current) => {
			const next = [shop, ...current];
			saveCustomShops(next);
			return next;
		});
		navigate({
			to: ".",
			search: (previous) => ({
				...previous,
				pavilion: shop.pavilion,
				shop: ""
			}),
			replace: true,
			resetScroll: false
		});
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		dir,
		lang: locale,
		className: "storefront min-h-screen overflow-x-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SiteHeader, {
				activePavilion: search.pavilion,
				onSelectPavilion: selectPavilion,
				onOpenRentShop: () => openRentShop(),
				searchProps: {
					shops: allShops,
					products,
					queryValue: search.q,
					onQueryChange: updateQuery,
					onSelectShop: selectShopFromSearch,
					onSelectProduct: (product) => setQuickViewProduct(product)
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 249,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(StoreHero, {
					shops: allShops,
					products,
					activePavilion: search.pavilion,
					searchQuery: search.q,
					onQueryChange: updateQuery,
					onSelectPavilion: selectPavilion,
					onSelectShop: selectShopFromSearch,
					onSelectProduct: (product) => setQuickViewProduct(product),
					onOpenRentShop: () => openRentShop()
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 263,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PavilionShopsSection, {
					pavilion: search.pavilion,
					shops: allShops,
					products,
					activeShopId: search.shop,
					searchQuery: search.q,
					onSelectShop: selectShop,
					onOpenRentShop: openRentShop
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 274,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CatalogSection, {
					products,
					shops: allShops,
					activePavilion: search.pavilion,
					activeShopId: search.shop,
					onSelectProduct: (product) => setQuickViewProduct(product)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 283,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ValueStrip, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 290,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HowItWorks, { onOpenRentShop: () => openRentShop() }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 291,
					columnNumber: 9
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 262,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SiteFooter, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 293,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FloatingActions, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 294,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommercePanels, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 295,
				columnNumber: 7
			}, this),
			quickViewProduct && /* @__PURE__ */ (void 0)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (void 0)(QuickView, {
					product: quickViewProduct,
					onClose: () => setQuickViewProduct(null)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 298,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 297,
				columnNumber: 9
			}, this),
			rentDialogOpen && /* @__PURE__ */ (void 0)(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ (void 0)(OpenShopDialog, {
					open: rentDialogOpen,
					defaultPavilion: rentDefaultPavilion,
					onOpenChange: setRentDialogOpen,
					onShopCreated: handleShopCreated
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 303,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 302,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 248,
		columnNumber: 5
	}, this);
}
function StorefrontPending() {
	const { dir, t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		dir,
		className: "min-h-screen animate-pulse bg-background",
		"aria-label": t("mallBrandName"),
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-9 bg-ink" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 323,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mx-auto h-16 max-w-7xl border-b" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 324,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mx-auto grid max-w-7xl gap-10 px-8 py-16 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "space-y-5 py-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-5 w-40 rounded bg-muted" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 327,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-14 w-full rounded bg-muted" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 328,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-14 w-4/5 rounded bg-muted" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 329,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "h-12 w-44 rounded-full bg-muted" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 330,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 326,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: "mx-auto aspect-[4/3] w-full rounded-3xl bg-champagne/50" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 332,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 325,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 318,
		columnNumber: 5
	}, this);
}
function StorefrontError({ error, reset }) {
	const { dir, t } = useLanguage();
	console.error(error);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		dir,
		className: "flex min-h-screen items-center justify-center px-5 text-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h1", {
				className: "text-xl font-semibold",
				children: t("errorPageTitle")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 344,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: t("errorPageDesc")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 345,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
				className: "mt-5 rounded-full",
				onClick: reset,
				children: t("retryBtn")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 346,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 343,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 342,
		columnNumber: 5
	}, this);
}
var $$splitComponentImporter$5 = () => import("./about-CQqazFyW.mjs");
var Route$6 = createFileRoute("/about")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./admin-BpCWsUB4.mjs");
var Route$5 = createFileRoute("/admin")({
	component: lazyRouteComponent($$splitComponentImporter$4, "component"),
	head: () => ({ meta: [{ title: "إدارة المول والمحلات | هاجر مول العالمي" }, {
		name: "robots",
		content: "noindex,nofollow"
	}] })
});
var $$splitComponentImporter$3 = () => import("./help-CPiZirAM.mjs");
var Route$4 = createFileRoute("/help")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./merchant-Bp5x8v_g.mjs");
var Route$3 = createFileRoute("/merchant")({
	component: lazyRouteComponent($$splitComponentImporter$2, "component"),
	head: () => ({ meta: [{ title: "دخول التجار | هاجر مول العالمي" }, {
		name: "robots",
		content: "noindex,nofollow"
	}] })
});
var $$splitComponentImporter$1 = () => import("./services-gEb4MKiQ.mjs");
var Route$2 = createFileRoute("/services")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./support-cl64RDGE.mjs");
var Route$1 = createFileRoute("/support")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var Route = createFileRoute("/api/images/$")({ server: { handlers: { GET: async ({ params }) => {
	const path = params._splat ?? "";
	if (!/^products\/[a-f0-9-]+\.(webp|png|jpe?g)$/.test(path)) return new Response("Not found", { status: 404 });
	const { hasSupabaseAdminEnv, mockImages } = await import("./mock-store.server-CktrpiC0.mjs").then((n) => n.o).then((n) => n.o);
	if (!hasSupabaseAdminEnv()) {
		const entry = mockImages.get(path);
		if (!entry) return new Response("Not found", { status: 404 });
		return new Response(new Uint8Array(entry.data), { headers: {
			"Content-Type": entry.type,
			"Cache-Control": "public, max-age=86400",
			"X-Content-Type-Options": "nosniff"
		} });
	}
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data, error } = await supabaseAdmin.storage.from("product-images").download(path);
	if (error || !data) return new Response("Not found", { status: 404 });
	return new Response(data, { headers: {
		"Content-Type": data.type || "image/webp",
		"Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
		"X-Content-Type-Options": "nosniff"
	} });
} } } });
var rootRouteChildren = {
	IndexRoute: Route$7.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$8
	}),
	AboutRoute: Route$6.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$8
	}),
	AdminRoute: Route$5.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => Route$8
	}),
	HelpRoute: Route$4.update({
		id: "/help",
		path: "/help",
		getParentRoute: () => Route$8
	}),
	MerchantRoute: Route$3.update({
		id: "/merchant",
		path: "/merchant",
		getParentRoute: () => Route$8
	}),
	ServicesRoute: Route$2.update({
		id: "/services",
		path: "/services",
		getParentRoute: () => Route$8
	}),
	SupportRoute: Route$1.update({
		id: "/support",
		path: "/support",
		getParentRoute: () => Route$8
	}),
	PCodeRoute: Route$9.update({
		id: "/p/$code",
		path: "/p/$code",
		getParentRoute: () => Route$8
	}),
	ApiImagesSplatRoute: Route.update({
		id: "/api/images/$",
		path: "/api/images/$",
		getParentRoute: () => Route$8
	})
};
var routeTree = Route$8._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
