import { o as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_dev_runtime } from "../_libs/react.mjs";
import { s as formatPrice } from "./pricing-TrW4S6XA.mjs";
import { a as useLanguage, r as cn, t as Button } from "./button-CI5K_LGF.mjs";
import { n as useServerFn } from "./createSsrRpc-Wk1qECDc.mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { t as Camera } from "../_libs/lucide-react9.mjs";
import { i as CheckCheck, n as Languages } from "../_libs/lucide-react10.mjs";
import { t as LoaderCircle } from "../_libs/lucide-react29.mjs";
import { t as LogOut } from "../_libs/lucide-react31.mjs";
import { t as MessageCircle } from "../_libs/lucide-react34.mjs";
import { t as Send } from "../_libs/lucide-react41.mjs";
import { t as ShieldCheck } from "../_libs/lucide-react42.mjs";
import { t as Sparkles } from "../_libs/lucide-react44.mjs";
import { a as DialogTitle, i as DialogHeader, n as DialogContent, o as Input, r as DialogDescription, t as Dialog } from "./input-De4MNM-t.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { d as subscribeChatRealtime, i as loadCustomerChatThread, l as signInCustomer, n as isSafeChatImageSrc, o as requestPasswordReset, p as validateChatImageFile, s as sendCustomerSupabaseMessage, u as signUpCustomer } from "./supabase-chat-Ck2sBOhm.mjs";
import { n as useCustomerAuth } from "./customer-auth-provider-D357VGia.mjs";
import { c as formatChatTime, d as getStoredChatCustomerName, f as notifyChatUpdated, g as subscribeChatUpdated, m as saveStoredChatCustomerName, o as compressChatImageFile, p as parseInvoiceMessage, t as CUSTOMER_QUICK_REPLIES_I18N, u as getOrCreateChatCustomerId } from "./chat-mewYge3m.mjs";
import { a as getShopInitial, c as normalizeShopLogoKey, g as translateChatMessageWithGemini, i as getCustomerChatThread, n as askBuyerAssistantWithGemini, p as sendCustomerChatMessage, t as ChatInvoiceCard, u as readStoredShopLogo } from "./chat-invoice-card-D0cw3iom.mjs";
import { n as useQueryClient } from "../_libs/tanstack__react-query2.mjs";
import { t as useQuery } from "../_libs/tanstack__react-query3.mjs";
import { t as useMutation } from "../_libs/tanstack__react-query6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/seller-chat-dialog-ifmjfKRk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/app/applet/src/components/seller-chat-dialog.tsx";
var CHAT_UI_COPY = {
	ar: {
		guestName: "زبون المول",
		defaultCustomer: "زبون",
		sendError: "تعذر إرسال الرسالة، حاول مجدداً",
		imagePrepError: "تعذر تجهيز الصورة",
		confirmedOrderToast: "تم تأكيد الطلب وإبلاغ البائع ✓",
		translateError: "تعذر ترجمة الرسالة حالياً",
		defaultAssistantPrompt: "أعطني ملخصاً عن هذا المنتج والتوصيل والسعر",
		assistantError: "تعذر تشغيل المساعد الذكي حالياً",
		sentImageAlt: "صورة مرسلة في المحادثة",
		translatedLabel: "مترجمة",
		translateBtn: "ترجمة",
		readLabel: "تمت القراءة",
		sentLabel: "تم الإرسال",
		zoomAria: "معاينة الصورة",
		closeZoomAria: "إغلاق المعاينة",
		zoomAlt: "معاينة الصورة بالحجم الكامل",
		aiBoxTitle: "رد المساعد الذكي للمول",
		closeBtn: "إغلاق",
		aiLoading: "جارٍ تجهيز الإجابة الفورية من بيانات المنتج...",
		askAiBtn: "مساعد ذكي",
		attachedReadyAlt: "صورة جاهزة للإرسال",
		attachedHint: "صورة مرفقة — اضغط «إرسال» لإرسالها الآن",
		removeImageAria: "إزالة الصورة",
		pickImageAria: "اختيار صورة للإرسال",
		sendPhotoAria: "إرسال صورة",
		sendPhotoTitle: "إرسال صورة أو التقاط صورة"
	},
	fr: {
		guestName: "Client du Mall",
		defaultCustomer: "Client",
		sendError: "Impossible d'envoyer le message, réessayez",
		imagePrepError: "Impossible de préparer l'image",
		confirmedOrderToast: "Commande confirmée et vendeur informé ✓",
		translateError: "Impossible de traduire le message actuellement",
		defaultAssistantPrompt: "Donne-moi un résumé de ce produit, de la livraison et du prix",
		assistantError: "Assistant IA indisponible pour le moment",
		sentImageAlt: "Image envoyée dans la discussion",
		translatedLabel: "Traduite",
		translateBtn: "Traduire",
		readLabel: "Lu",
		sentLabel: "Envoyé",
		zoomAria: "Aperçu de l'image",
		closeZoomAria: "Fermer l'aperçu",
		zoomAlt: "Image en taille réelle",
		aiBoxTitle: "Réponse de l'assistant IA",
		closeBtn: "Fermer",
		aiLoading: "Préparation de la réponse à partir des détails du produit...",
		askAiBtn: "Assistant IA",
		attachedReadyAlt: "Image prête à envoyer",
		attachedHint: "Image jointe — appuyez sur « Envoyer » maintenant",
		removeImageAria: "Retirer l'image",
		pickImageAria: "Choisir une image à envoyer",
		sendPhotoAria: "Envoyer une photo",
		sendPhotoTitle: "Envoyer ou prendre une photo"
	},
	en: {
		guestName: "Mall Customer",
		defaultCustomer: "Customer",
		sendError: "Could not send message, please try again",
		imagePrepError: "Could not prepare image",
		confirmedOrderToast: "Order confirmed and seller notified ✓",
		translateError: "Could not translate message right now",
		defaultAssistantPrompt: "Give me a quick summary of this product, delivery, and price",
		assistantError: "AI assistant unavailable right now",
		sentImageAlt: "Image sent in chat",
		translatedLabel: "Translated",
		translateBtn: "Translate",
		readLabel: "Read",
		sentLabel: "Sent",
		zoomAria: "Image preview",
		closeZoomAria: "Close preview",
		zoomAlt: "Full size image preview",
		aiBoxTitle: "Mall AI Assistant Reply",
		closeBtn: "Close",
		aiLoading: "Preparing instant answer from product details...",
		askAiBtn: "AI Assistant",
		attachedReadyAlt: "Image ready to send",
		attachedHint: "Image attached — tap Send now",
		removeImageAria: "Remove image",
		pickImageAria: "Choose an image to send",
		sendPhotoAria: "Send photo",
		sendPhotoTitle: "Send or take a photo"
	},
	tr: {
		guestName: "AVM Müşterisi",
		defaultCustomer: "Müşteri",
		sendError: "Mesaj gönderilemedi, lütfen tekrar deneyin",
		imagePrepError: "Görsel hazırlanamadı",
		confirmedOrderToast: "Sipariş onaylandı ve satıcı bilgilendirildi ✓",
		translateError: "Mesaj şu anda çevrilemedi",
		defaultAssistantPrompt: "Bu ürün, teslimat ve fiyat hakkında özet bilgi ver",
		assistantError: "Yapay zekâ asistanı şu anda kullanılamıyor",
		sentImageAlt: "Sohbette gönderilen görsel",
		translatedLabel: "Çevrildi",
		translateBtn: "Çevir",
		readLabel: "Okundu",
		sentLabel: "Gönderildi",
		zoomAria: "Görsel önizleme",
		closeZoomAria: "Önizlemeyi kapat",
		zoomAlt: "Tam boyutlu görsel önizleme",
		aiBoxTitle: "Yapay Zekâ Asistanı Yanıtı",
		closeBtn: "Kapat",
		aiLoading: "Ürün bilgilerinden anında yanıt hazırlanıyor...",
		askAiBtn: "Akıllı Asistan",
		attachedReadyAlt: "Gönderilmeye hazır görsel",
		attachedHint: "Görsel eklendi — göndermek için «Gönder»e dokunun",
		removeImageAria: "Görseli kaldır",
		pickImageAria: "Göndermek için görsel seç",
		sendPhotoAria: "Fotoğraf gönder",
		sendPhotoTitle: "Fotoğraf gönder veya çek"
	},
	zh: {
		guestName: "商城顾客",
		defaultCustomer: "顾客",
		sendError: "消息发送失败，请重试",
		imagePrepError: "图片准备失败",
		confirmedOrderToast: "订单已确认并通知卖家 ✓",
		translateError: "暂时无法翻译此消息",
		defaultAssistantPrompt: "请简述这款商品、配送方式与价格信息",
		assistantError: "智能助手暂时无法使用",
		sentImageAlt: "聊天中发送的图片",
		translatedLabel: "已翻译",
		translateBtn: "翻译",
		readLabel: "已读",
		sentLabel: "已发送",
		zoomAria: "图片预览",
		closeZoomAria: "关闭预览",
		zoomAlt: "完整尺寸图片预览",
		aiBoxTitle: "商城智能助手回复",
		closeBtn: "关闭",
		aiLoading: "正在根据商品信息生成即时回复...",
		askAiBtn: "智能助手",
		attachedReadyAlt: "准备发送的图片",
		attachedHint: "已添加图片 — 点击“发送”立即发出",
		removeImageAria: "移除图片",
		pickImageAria: "选择要发送的图片",
		sendPhotoAria: "发送图片",
		sendPhotoTitle: "发送或拍摄照片"
	}
};
function SellerChatDialog({ open, onOpenChange, shopId, shopName, product = null }) {
	const { locale, dir, t } = useLanguage();
	const chatCopy = CHAT_UI_COPY[locale];
	const { user, customerName, loading: authLoading, configured, signOut } = useCustomerAuth();
	const queryClient = useQueryClient();
	const getThreadFn = useServerFn(getCustomerChatThread);
	const sendLocalMessageFn = useServerFn(sendCustomerChatMessage);
	const translateFn = useServerFn(translateChatMessageWithGemini);
	const buyerAssistantFn = useServerFn(askBuyerAssistantWithGemini);
	const [localCustomerId, setLocalCustomerId] = (0, import_react.useState)("server-guest");
	const [localCustomerName, setLocalCustomerName] = (0, import_react.useState)("");
	const effectiveCustomerId = configured ? user?.id ?? "guest" : localCustomerId;
	const customerDefaultName = configured ? customerName.trim() || chatCopy.defaultCustomer : localCustomerName.trim() || chatCopy.guestName;
	const [draft, setDraft] = (0, import_react.useState)("");
	const [pendingImage, setPendingImage] = (0, import_react.useState)(null);
	const [preparingImage, setPreparingImage] = (0, import_react.useState)(false);
	const [zoomImageUrl, setZoomImageUrl] = (0, import_react.useState)(null);
	const [shopLogoUrl, setShopLogoUrl] = (0, import_react.useState)(null);
	const [confirmedInvoiceRefs, setConfirmedInvoiceRefs] = (0, import_react.useState)([]);
	const [translatedByMsgId, setTranslatedByMsgId] = (0, import_react.useState)({});
	const [translatingMsgId, setTranslatingMsgId] = (0, import_react.useState)(null);
	const [assistantLoading, setAssistantLoading] = (0, import_react.useState)(false);
	const [assistantReply, setAssistantReply] = (0, import_react.useState)(null);
	const bottomRef = (0, import_react.useRef)(null);
	const fileInputRef = (0, import_react.useRef)(null);
	const [authMode, setAuthMode] = (0, import_react.useState)("signup");
	const [authName, setAuthName] = (0, import_react.useState)("");
	const [authEmail, setAuthEmail] = (0, import_react.useState)("");
	const [authPassword, setAuthPassword] = (0, import_react.useState)("");
	const [authSubmitting, setAuthSubmitting] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)(null);
	const [resetSent, setResetSent] = (0, import_react.useState)(false);
	const isChatUnlocked = configured ? Boolean(user?.id) : true;
	(0, import_react.useEffect)(() => {
		if (!open) {
			setZoomImageUrl(null);
			setAuthError(null);
			setResetSent(false);
			return;
		}
		setShopLogoUrl(readStoredShopLogo(normalizeShopLogoKey(shopId, shopName)));
		if (!configured) {
			setLocalCustomerId(getOrCreateChatCustomerId());
			const savedName = getStoredChatCustomerName();
			if (savedName) setLocalCustomerName(savedName);
		}
	}, [
		open,
		shopId,
		shopName,
		configured
	]);
	const queryKey = (0, import_react.useMemo)(() => [
		"seller-chat-thread",
		configured ? "sb" : "local",
		shopId,
		effectiveCustomerId,
		product?.code ?? "GENERAL"
	], [
		configured,
		shopId,
		effectiveCustomerId,
		product?.code
	]);
	const threadQuery = useQuery({
		queryKey,
		enabled: open && Boolean(shopId) && (configured ? Boolean(user?.id) : Boolean(localCustomerId && localCustomerId !== "server-guest")),
		queryFn: () => configured ? loadCustomerChatThread({
			shopId,
			customerUserId: user.id,
			productCode: product?.code
		}) : getThreadFn({ data: {
			shopId,
			customerId: localCustomerId,
			...product?.code ? { productCode: product.code } : {}
		} }),
		refetchInterval: open && isChatUnlocked ? 8e3 : false
	});
	const activeThreadId = threadQuery.data?.id;
	(0, import_react.useEffect)(() => {
		if (!open) return;
		if (configured) {
			if (!activeThreadId) return;
			return subscribeChatRealtime({
				channelKey: `cust-${activeThreadId}`,
				threadId: activeThreadId,
				onChange: () => {
					queryClient.invalidateQueries({ queryKey });
				}
			});
		}
		return subscribeChatUpdated(() => {
			queryClient.invalidateQueries({ queryKey });
		});
	}, [
		open,
		configured,
		activeThreadId,
		queryClient,
		queryKey
	]);
	const sendMutation = useMutation({
		mutationFn: async ({ text, imageDataUrl, clientMessageId }) => {
			if (configured) {
				if (!user) throw new Error(t("authChatGateTitle"));
				return sendCustomerSupabaseMessage({
					shopId,
					shopName,
					customerUserId: user.id,
					customerName: customerDefaultName,
					product: product ?? null,
					text,
					imageDataUrl,
					clientMessageId
				});
			}
			saveStoredChatCustomerName(customerDefaultName);
			const updated = await sendLocalMessageFn({ data: {
				shopId,
				shopName,
				customerId: localCustomerId,
				customerName: customerDefaultName,
				product: product ?? null,
				text,
				...imageDataUrl ? { imageUrl: imageDataUrl } : {},
				clientMessageId
			} });
			notifyChatUpdated(shopId);
			return updated;
		},
		onMutate: async ({ text, imageDataUrl, clientMessageId }) => {
			await queryClient.cancelQueries({ queryKey });
			const previous = queryClient.getQueryData(queryKey);
			const now = (/* @__PURE__ */ new Date()).toISOString();
			const optimisticMessage = {
				id: clientMessageId,
				clientMessageId,
				senderRole: "customer",
				senderName: customerDefaultName,
				text,
				...imageDataUrl ? { imageUrl: imageDataUrl } : {},
				createdAt: now
			};
			queryClient.setQueryData(queryKey, (current) => {
				if (current) return {
					...current,
					messages: [...current.messages, optimisticMessage],
					updatedAt: now
				};
				return {
					id: `temp-${shopId}-${effectiveCustomerId}`,
					shopId,
					shopName,
					customerId: effectiveCustomerId,
					customerName: customerDefaultName,
					product: product ?? null,
					messages: [optimisticMessage],
					unreadBySeller: 1,
					createdAt: now,
					updatedAt: now
				};
			});
			setDraft("");
			setPendingImage(null);
			return { previous };
		},
		onSuccess: (updatedThread) => {
			queryClient.setQueryData(queryKey, updatedThread);
		},
		onError: (err, variables, context) => {
			if (context && "previous" in context) queryClient.setQueryData(queryKey, context.previous);
			setDraft(variables.text);
			setPendingImage(variables.imageDataUrl ?? null);
			toast.error(err instanceof Error ? err.message : chatCopy.sendError);
		}
	});
	const messages = (0, import_react.useMemo)(() => threadQuery.data?.messages ?? [], [threadQuery.data?.messages]);
	const sellerUnreadCount = threadQuery.data?.unreadBySeller ?? 0;
	(0, import_react.useEffect)(() => {
		if (!open || !isChatUnlocked) return;
		bottomRef.current?.scrollIntoView?.({
			behavior: "smooth",
			block: "end"
		});
	}, [
		open,
		isChatUnlocked,
		messages.length
	]);
	const handleFileSelected = async (file) => {
		if (!file) return;
		const validationError = validateChatImageFile(file, locale);
		if (validationError) {
			toast.error(validationError);
			return;
		}
		setPreparingImage(true);
		try {
			const compressed = await compressChatImageFile(file, 960, locale);
			setPendingImage(compressed);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : chatCopy.imagePrepError);
		} finally {
			setPreparingImage(false);
		}
	};
	const handleSend = (overrideText) => {
		const cleanText = (overrideText ?? draft).trim();
		const img = overrideText ? void 0 : pendingImage ?? void 0;
		if (!cleanText && !img || sendMutation.isPending || preparingImage || !isChatUnlocked) return;
		const clientMessageId = `cmsg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
		sendMutation.mutate({
			text: cleanText,
			imageDataUrl: img,
			clientMessageId
		});
	};
	const handleConfirmInvoice = (invoice) => {
		setConfirmedInvoiceRefs((prev) => prev.includes(invoice.orderRef) ? prev : [...prev, invoice.orderRef]);
		const total = invoice.quantity * invoice.unitPrice + (invoice.shippingCost ?? 0);
		const confirmMsg = locale === "fr" ? `✓ Commande confirmée #${invoice.orderRef} — ${invoice.productName} (Qté : ${invoice.quantity}) Total : ${formatPrice(total)}. Merci d'expédier.` : locale === "en" ? `✓ Order confirmed #${invoice.orderRef} — ${invoice.productName} (Qty: ${invoice.quantity}) Total: ${formatPrice(total)}. Please ship.` : locale === "tr" ? `✓ Sipariş onaylandı #${invoice.orderRef} — ${invoice.productName} (Adet: ${invoice.quantity}) Toplam: ${formatPrice(total)}. Lütfen kargolayın.` : locale === "zh" ? `✓ 订单已确认 #${invoice.orderRef} — ${invoice.productName}（数量：${invoice.quantity}）总额：${formatPrice(total)}，请安排发货。` : `✓ تم تأكيد الطلب رقم #${invoice.orderRef} — ${invoice.productName} (الكمية: ${invoice.quantity}) بمبلغ إجمالي ${formatPrice(total)}. يرجى الشحن.`;
		handleSend(confirmMsg);
		toast.success(`${chatCopy.confirmedOrderToast} (#${invoice.orderRef})`);
	};
	const handleSubmitMessage = (event) => {
		event.preventDefault();
		handleSend();
	};
	const handleTranslateMessage = async (msgId, text) => {
		if (!text.trim() || translatingMsgId) return;
		setTranslatingMsgId(msgId);
		try {
			const res = await translateFn({ data: {
				text,
				targetLocale: locale
			} });
			setTranslatedByMsgId((prev) => ({
				...prev,
				[msgId]: res.translatedText
			}));
		} catch (err) {
			toast.error(err instanceof Error ? err.message : chatCopy.translateError);
		} finally {
			setTranslatingMsgId(null);
		}
	};
	const handleAskBuyerAssistant = async (overrideQuestion) => {
		const q = (overrideQuestion ?? draft).trim() || chatCopy.defaultAssistantPrompt;
		if (assistantLoading) return;
		setAssistantLoading(true);
		setAssistantReply(null);
		try {
			const res = await buyerAssistantFn({ data: {
				shopName,
				...product?.code ? { productCode: product.code } : {},
				...product?.name ? { productName: product.name } : {},
				...typeof product?.unitPrice === "number" ? { productPrice: product.unitPrice } : {},
				question: q,
				locale
			} });
			setAssistantReply(res);
		} catch (err) {
			toast.error(err instanceof Error ? err.message : chatCopy.assistantError);
		} finally {
			setAssistantLoading(false);
		}
	};
	const handleAuthSubmit = async (event) => {
		event.preventDefault();
		setAuthError(null);
		setResetSent(false);
		setAuthSubmitting(true);
		try {
			if (authMode === "signup") {
				await signUpCustomer({
					name: authName,
					email: authEmail,
					password: authPassword,
					locale
				});
				setAuthPassword("");
			} else if (authMode === "signin") {
				await signInCustomer({
					email: authEmail,
					password: authPassword,
					locale
				});
				setAuthPassword("");
			} else {
				await requestPasswordReset(authEmail, locale);
				setResetSent(true);
				toast.success(t("authResetLinkSent"));
			}
		} catch (err) {
			setAuthError(err instanceof Error ? err.message : t("authGenericError"));
		} finally {
			setAuthSubmitting(false);
		}
	};
	const handleSignOut = async () => {
		try {
			await signOut();
			queryClient.removeQueries({ queryKey: ["seller-chat-thread"] });
			toast.success(t("authSignedOutToast"));
		} catch (err) {
			toast.error(err instanceof Error ? err.message : t("authGenericError"));
		}
	};
	const canSend = Boolean(isChatUnlocked && (draft.trim() || pendingImage) && !sendMutation.isPending && !preparingImage);
	const confirmedRefsInStream = (0, import_react.useMemo)(() => {
		const set = new Set(confirmedInvoiceRefs);
		for (const msg of messages) if (msg.senderRole === "customer" && msg.text.startsWith("✓")) {
			const match = /#([A-Za-z0-9-]+)/.exec(msg.text);
			if (match?.[1]) set.add(match[1]);
		}
		return set;
	}, [confirmedInvoiceRefs, messages]);
	const lastSellerMessageIndex = (0, import_react.useMemo)(() => {
		for (let i = messages.length - 1; i >= 0; i -= 1) if (messages[i]?.senderRole === "seller") return i;
		return -1;
	}, [messages]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
			dir,
			className: "flex h-[min(86dvh,700px)] max-h-[86dvh] w-[95vw] max-w-md mx-auto flex-col gap-0 overflow-hidden rounded-3xl border-gold/45 bg-background p-0 shadow-2xl sm:h-[min(88dvh,720px)] sm:max-h-[90dvh]",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogHeader, {
					className: "shrink-0 border-b border-gold/30 bg-ink px-4 py-3.5 text-start text-champagne",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center gap-3 ps-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "relative shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "grid size-11 place-items-center overflow-hidden rounded-full border-2 border-gold bg-ink text-base font-extrabold text-champagne",
									children: shopLogoUrl ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
										src: shopLogoUrl,
										alt: shopName,
										className: "size-full object-cover"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 624,
										columnNumber: 19
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: getShopInitial(shopName) }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 626,
										columnNumber: 19
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 622,
									columnNumber: 15
								}, this), sellerUnreadCount > 0 && /* @__PURE__ */ (void 0)("span", {
									"data-testid": "chat-header-unread-badge",
									className: "absolute -end-1 -top-1 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-red-600 px-1 text-[9px] font-extrabold text-white ring-2 ring-ink tabular-nums",
									children: sellerUnreadCount
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 630,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 621,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
									className: "whitespace-normal break-words text-sm font-extrabold leading-snug text-champagne",
									children: shopName
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 639,
									columnNumber: 15
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
									className: "mt-0.5 flex items-center gap-1.5 text-[11px] text-champagne/80",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
										className: "size-2 rounded-full bg-emerald-400",
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 643,
										columnNumber: 17
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("directChatSeller") }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 644,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 642,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 638,
								columnNumber: 13
							}, this),
							configured && user && /* @__PURE__ */ (void 0)("button", {
								type: "button",
								onClick: () => void handleSignOut(),
								"aria-label": t("authSignOutBtn"),
								title: t("authSignOutBtn"),
								"data-testid": "chat-signout-btn",
								className: "inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-white/5 px-2.5 py-1.5 text-[10px] font-bold text-champagne transition hover:border-gold hover:bg-white/15",
								children: [/* @__PURE__ */ (void 0)(LogOut, { className: "size-3.5 text-gold" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 656,
									columnNumber: 17
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "hidden sm:inline",
									children: t("authSignOutBtn")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 657,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 648,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 620,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 619,
					columnNumber: 9
				}, this),
				product && /* @__PURE__ */ (void 0)("div", {
					"data-testid": "chat-product-context",
					className: "flex shrink-0 items-center gap-3 border-b border-gold/30 bg-gradient-to-l from-champagne/30 via-champagne/15 to-background px-4 py-2.5",
					children: [product.image ? /* @__PURE__ */ (void 0)("img", {
						src: product.image,
						alt: product.name,
						className: "size-13 shrink-0 rounded-xl border-2 border-gold/50 object-cover shadow-xs"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 670,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (void 0)("div", {
						className: "grid size-13 shrink-0 place-items-center rounded-xl border border-gold/40 bg-muted",
						children: /* @__PURE__ */ (void 0)(MessageCircle, { className: "size-5 text-gold" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 677,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 676,
						columnNumber: 15
					}, this), /* @__PURE__ */ (void 0)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (void 0)("p", {
								className: "text-[10px] font-extrabold text-gold",
								children: t("chatInquiringProduct")
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 681,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)("p", {
								className: "truncate text-xs font-extrabold text-ink",
								children: product.name
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 682,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (void 0)("div", {
								className: "mt-0.5 flex items-center gap-2 text-[10px] text-muted-foreground",
								children: [/* @__PURE__ */ (void 0)("span", {
									dir: "ltr",
									className: "shrink-0 font-mono text-[11px] font-semibold whitespace-nowrap",
									children: product.code
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 684,
									columnNumber: 17
								}, this), typeof product.unitPrice === "number" && product.unitPrice > 0 && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("span", { children: "·" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 692,
									columnNumber: 21
								}, this), /* @__PURE__ */ (void 0)("span", {
									className: "font-extrabold text-ink tabular-nums",
									children: formatPrice(product.unitPrice)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 693,
									columnNumber: 21
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 691,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 683,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 680,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 665,
					columnNumber: 11
				}, this),
				configured && authLoading ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex min-h-[260px] flex-1 items-center justify-center bg-muted/25",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-6 animate-spin text-gold" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 706,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 705,
					columnNumber: 11
				}, this) : configured && !user ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-testid": "chat-auth-gate",
					className: "flex min-h-[280px] flex-1 flex-col justify-center overflow-y-auto bg-muted/25 px-5 py-5",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "mx-auto w-full max-w-sm space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "text-center",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-sm font-extrabold text-ink",
									children: authMode === "forgot" ? t("authForgotPasswordTitle") : t("authChatGateTitle")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 715,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-1 text-[11px] leading-5 text-muted-foreground",
									children: authMode === "forgot" ? t("authForgotPasswordDesc") : t("authChatGateDesc")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 718,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 714,
								columnNumber: 15
							}, this),
							authMode !== "forgot" && /* @__PURE__ */ (void 0)("div", {
								className: "grid grid-cols-2 gap-1 rounded-full border border-gold/35 bg-background p-1",
								children: [/* @__PURE__ */ (void 0)("button", {
									type: "button",
									"data-testid": "chat-auth-tab-signup",
									onClick: () => {
										setAuthMode("signup");
										setAuthError(null);
									},
									className: cn("rounded-full py-2 text-xs font-bold transition", authMode === "signup" ? "bg-ink text-champagne shadow-xs" : "text-muted-foreground hover:text-ink"),
									children: t("authTabSignUp")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 725,
									columnNumber: 19
								}, this), /* @__PURE__ */ (void 0)("button", {
									type: "button",
									"data-testid": "chat-auth-tab-signin",
									onClick: () => {
										setAuthMode("signin");
										setAuthError(null);
									},
									className: cn("rounded-full py-2 text-xs font-bold transition", authMode === "signin" ? "bg-ink text-champagne shadow-xs" : "text-muted-foreground hover:text-ink"),
									children: t("authTabSignIn")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 741,
									columnNumber: 19
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 724,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
								onSubmit: (e) => void handleAuthSubmit(e),
								className: "space-y-3",
								children: [
									authMode === "signup" && /* @__PURE__ */ (void 0)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (void 0)("label", {
											htmlFor: "chat-auth-name",
											className: "text-[11px] font-bold text-ink",
											children: t("authNameLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 763,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)(Input, {
											id: "chat-auth-name",
											type: "text",
											required: true,
											minLength: 2,
											maxLength: 80,
											autoComplete: "name",
											value: authName,
											onChange: (e) => setAuthName(e.target.value),
											placeholder: t("authNamePlaceholder"),
											className: "h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 766,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 762,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", {
											htmlFor: "chat-auth-email",
											className: "text-[11px] font-bold text-ink",
											children: t("authEmailLabel")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 782,
											columnNumber: 19
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
											id: "chat-auth-email",
											type: "email",
											required: true,
											dir: "ltr",
											autoComplete: "email",
											value: authEmail,
											onChange: (e) => setAuthEmail(e.target.value),
											placeholder: t("authEmailPlaceholder"),
											className: "h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 785,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 781,
										columnNumber: 17
									}, this),
									authMode !== "forgot" && /* @__PURE__ */ (void 0)("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ (void 0)("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ (void 0)("label", {
												htmlFor: "chat-auth-password",
												className: "text-[11px] font-bold text-ink",
												children: t("authPasswordLabel")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 801,
												columnNumber: 23
											}, this), authMode === "signin" && /* @__PURE__ */ (void 0)("button", {
												type: "button",
												onClick: () => {
													setAuthMode("forgot");
													setAuthError(null);
													setResetSent(false);
												},
												className: "text-[11px] font-semibold text-gold hover:underline",
												children: t("authForgotPasswordLink")
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 808,
												columnNumber: 25
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 800,
											columnNumber: 21
										}, this), /* @__PURE__ */ (void 0)(Input, {
											id: "chat-auth-password",
											type: "password",
											required: true,
											minLength: authMode === "signup" ? 6 : 1,
											dir: "ltr",
											autoComplete: authMode === "signup" ? "new-password" : "current-password",
											value: authPassword,
											onChange: (e) => setAuthPassword(e.target.value),
											placeholder: t("authPasswordPlaceholder"),
											className: "h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 821,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 799,
										columnNumber: 19
									}, this),
									authError && /* @__PURE__ */ (void 0)("p", {
										role: "alert",
										className: "rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-700",
										children: authError
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 837,
										columnNumber: 19
									}, this),
									resetSent && /* @__PURE__ */ (void 0)("p", {
										role: "status",
										className: "rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-800",
										children: t("authResetLinkSent")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 846,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										type: "submit",
										disabled: authSubmitting,
										className: "h-11 w-full rounded-full border-2 border-gold bg-ink text-xs font-extrabold text-champagne shadow-md transition hover:bg-ink/90 disabled:opacity-60",
										children: [authSubmitting && /* @__PURE__ */ (void 0)(LoaderCircle, { className: "me-2 size-4 animate-spin text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 860,
											columnNumber: 21
										}, this), authMode === "signup" ? t("authSignUpSubmitBtn") : authMode === "signin" ? t("authSignInSubmitBtn") : t("authSendResetLinkBtn")]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 854,
										columnNumber: 17
									}, this),
									authMode === "forgot" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
										type: "button",
										onClick: () => {
											setAuthMode("signin");
											setAuthError(null);
											setResetSent(false);
										},
										className: "block w-full text-center text-[11px] font-semibold text-muted-foreground hover:text-ink",
										children: t("authBackToSignIn")
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 870,
										columnNumber: 19
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
										className: "flex items-center justify-center gap-1.5 text-center text-[10px] leading-4 text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShieldCheck, { className: "size-3.5 shrink-0 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 883,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("authPrivacyNote") }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 884,
											columnNumber: 21
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 882,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 760,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 713,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 709,
					columnNumber: 11
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto bg-muted/25 px-4 py-3",
						children: [threadQuery.isLoading ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex flex-1 items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-6 animate-spin text-gold" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 896,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 895,
							columnNumber: 17
						}, this) : messages.length === 0 ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex flex-1 flex-col items-center justify-center py-3 text-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "grid size-11 place-items-center rounded-full border border-gold/40 bg-champagne/25",
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(MessageCircle, { className: "size-5 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 901,
										columnNumber: 21
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 900,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-2.5 text-xs font-bold text-ink",
									children: [
										t("chatStartWith"),
										" «",
										shopName,
										"»"
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 903,
									columnNumber: 19
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "mt-1 max-w-xs text-[11px] leading-5 text-muted-foreground",
									children: t("chatPromptHint")
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 906,
									columnNumber: 19
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 899,
							columnNumber: 17
						}, this) : messages.map((msg, msgIndex) => {
							const isCustomer = msg.senderRole === "customer";
							const safeImg = isSafeChatImageSrc(msg.imageUrl) ? msg.imageUrl : void 0;
							const invoice = msg.text ? parseInvoiceMessage(msg.text) : null;
							const isReadBySeller = isCustomer && (msgIndex < lastSellerMessageIndex || sellerUnreadCount === 0);
							return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: cn("flex flex-col", isCustomer ? "items-start" : "items-end"),
								children: [invoice ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ChatInvoiceCard, {
									invoice,
									viewerRole: "customer",
									confirmed: confirmedRefsInStream.has(invoice.orderRef),
									confirming: sendMutation.isPending,
									onConfirmOrder: handleConfirmInvoice
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 924,
									columnNumber: 25
								}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: cn("max-w-[84%] rounded-2xl px-3 py-2 text-xs leading-6 shadow-xs", isCustomer ? "rounded-ts-sm bg-ink text-champagne" : "rounded-te-sm border border-gold/40 bg-card text-foreground"),
									children: [
										!isCustomer && /* @__PURE__ */ (void 0)("p", {
											className: "mb-0.5 text-[10px] font-bold text-gold",
											children: msg.senderName
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 941,
											columnNumber: 29
										}, this),
										safeImg && /* @__PURE__ */ (void 0)("button", {
											type: "button",
											onClick: () => setZoomImageUrl(safeImg),
											className: cn("block overflow-hidden rounded-xl", msg.text && "mb-1.5"),
											children: /* @__PURE__ */ (void 0)("img", {
												src: safeImg,
												alt: chatCopy.sentImageAlt,
												className: "max-h-52 w-full rounded-xl object-cover transition hover:opacity-95"
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 954,
												columnNumber: 31
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 946,
											columnNumber: 29
										}, this),
										msg.text && /* @__PURE__ */ (void 0)("p", {
											className: "whitespace-pre-wrap break-words px-0.5",
											children: msg.text
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 962,
											columnNumber: 29
										}, this),
										!isCustomer && msg.text && translatedByMsgId[msg.id] && /* @__PURE__ */ (void 0)("p", {
											className: "mt-1.5 border-t border-gold/25 pt-1.5 text-[11px] font-medium text-ink",
											children: translatedByMsgId[msg.id]
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 965,
											columnNumber: 29
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 932,
									columnNumber: 25
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "mt-1 flex items-center gap-1.5 px-1 text-[10px] text-muted-foreground tabular-nums",
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: formatChatTime(msg.createdAt, locale) }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 972,
											columnNumber: 25
										}, this),
										!isCustomer && msg.text && !invoice && /* @__PURE__ */ (void 0)("button", {
											type: "button",
											disabled: translatingMsgId === msg.id,
											onClick: () => void handleTranslateMessage(msg.id, msg.text),
											className: "inline-flex items-center gap-0.5 font-bold text-gold hover:underline disabled:opacity-50",
											children: [translatingMsgId === msg.id ? /* @__PURE__ */ (void 0)(LoaderCircle, { className: "size-3 animate-spin" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 981,
												columnNumber: 31
											}, this) : /* @__PURE__ */ (void 0)(Languages, { className: "size-3" }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 983,
												columnNumber: 31
											}, this), /* @__PURE__ */ (void 0)("span", { children: translatedByMsgId[msg.id] ? chatCopy.translatedLabel : chatCopy.translateBtn }, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 985,
												columnNumber: 29
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 974,
											columnNumber: 27
										}, this),
										isCustomer && /* @__PURE__ */ (void 0)(CheckCheck, {
											"data-testid": "message-read-receipt",
											"aria-label": isReadBySeller ? chatCopy.readLabel : chatCopy.sentLabel,
											className: cn("size-3.5", isReadBySeller ? "text-sky-500" : "text-muted-foreground/70")
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 993,
											columnNumber: 27
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 971,
									columnNumber: 23
								}, this)]
							}, msg.id, true, {
								fileName: _jsxFileName,
								lineNumber: 919,
								columnNumber: 21
							}, this);
						}), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { ref: bottomRef }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1007,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 893,
						columnNumber: 13
					}, this),
					zoomImageUrl && /* @__PURE__ */ (void 0)("div", {
						role: "dialog",
						"aria-label": chatCopy.zoomAria,
						onClick: () => setZoomImageUrl(null),
						className: "absolute inset-0 z-[110] flex items-center justify-center bg-black/85 p-4",
						children: [/* @__PURE__ */ (void 0)("button", {
							type: "button",
							"aria-label": chatCopy.closeZoomAria,
							onClick: () => setZoomImageUrl(null),
							className: "absolute start-3 top-3 grid size-9 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25",
							children: /* @__PURE__ */ (void 0)(X, { className: "size-5" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1024,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1018,
							columnNumber: 17
						}, this), /* @__PURE__ */ (void 0)("img", {
							src: zoomImageUrl,
							alt: chatCopy.zoomAlt,
							className: "max-h-[85%] max-w-full rounded-2xl object-contain",
							onClick: (e) => e.stopPropagation()
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1026,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1012,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "shrink-0 space-y-2 border-t border-gold/30 bg-card px-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_20px_rgba(0,0,0,0.06)] sm:p-4 sm:pb-4",
						children: [
							(assistantLoading || assistantReply) && /* @__PURE__ */ (void 0)("div", {
								"data-testid": "chat-ai-assistant-box",
								className: "max-h-36 overflow-y-auto rounded-2xl border border-gold/45 bg-champagne/20 p-2.5 text-xs",
								children: [/* @__PURE__ */ (void 0)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (void 0)("p", {
										className: "flex items-center gap-1.5 text-[11px] font-extrabold text-ink",
										children: [/* @__PURE__ */ (void 0)(Sparkles, { className: "size-3.5 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1044,
											columnNumber: 23
										}, this), /* @__PURE__ */ (void 0)("span", { children: chatCopy.aiBoxTitle }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1045,
											columnNumber: 23
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1043,
										columnNumber: 21
									}, this), /* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: () => setAssistantReply(null),
										"aria-label": chatCopy.closeBtn,
										className: "grid size-5 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20",
										children: /* @__PURE__ */ (void 0)(X, { className: "size-3" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1053,
											columnNumber: 23
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1047,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1042,
									columnNumber: 19
								}, this), assistantLoading ? /* @__PURE__ */ (void 0)("p", {
									className: "mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground",
									children: [/* @__PURE__ */ (void 0)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1058,
										columnNumber: 23
									}, this), /* @__PURE__ */ (void 0)("span", { children: chatCopy.aiLoading }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1059,
										columnNumber: 23
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1057,
									columnNumber: 21
								}, this) : assistantReply && /* @__PURE__ */ (void 0)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (void 0)("p", {
									className: "mt-1.5 whitespace-pre-wrap text-[11px] leading-5 text-foreground",
									children: assistantReply.answer
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1064,
									columnNumber: 25
								}, this), assistantReply.suggestedFollowUps.length > 0 && /* @__PURE__ */ (void 0)("div", {
									className: "mt-2 flex flex-wrap gap-1.5",
									children: assistantReply.suggestedFollowUps.map((followUp) => /* @__PURE__ */ (void 0)("button", {
										type: "button",
										onClick: () => void handleAskBuyerAssistant(followUp),
										className: "rounded-full border border-gold/40 bg-background px-2.5 py-0.5 text-[10px] font-bold text-ink hover:bg-gold/20",
										children: followUp
									}, followUp, false, {
										fileName: _jsxFileName,
										lineNumber: 1070,
										columnNumber: 31
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1068,
									columnNumber: 27
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1063,
									columnNumber: 23
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1038,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									disabled: assistantLoading,
									"data-testid": "chat-ask-ai-btn",
									onClick: () => void handleAskBuyerAssistant(),
									className: "flex w-full items-center justify-center gap-1.5 rounded-full border border-gold bg-ink px-4 py-1.5 text-[11px] font-extrabold text-champagne shadow-xs transition hover:bg-ink/90 active:scale-[0.99] disabled:opacity-50",
									children: [assistantLoading ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-3.5 animate-spin text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1096,
										columnNumber: 21
									}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sparkles, { className: "size-3.5 text-gold" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1098,
										columnNumber: 21
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: chatCopy.askAiBtn }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1100,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 1088,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
									className: "grid grid-cols-2 gap-1.5",
									children: CUSTOMER_QUICK_REPLIES_I18N[locale].map((replyText) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
										type: "button",
										onClick: () => setDraft(replyText),
										className: "flex items-center justify-center rounded-full border border-gold/40 bg-champagne/30 px-2.5 py-1 text-center text-[11px] font-bold leading-tight text-ink transition hover:bg-gold/25 active:scale-95",
										children: replyText
									}, replyText, false, {
										fileName: _jsxFileName,
										lineNumber: 1105,
										columnNumber: 21
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1103,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1087,
								columnNumber: 15
							}, this),
							pendingImage && /* @__PURE__ */ (void 0)("div", {
								className: "flex items-center gap-2.5 rounded-2xl border border-gold/40 bg-champagne/20 p-2",
								children: [
									/* @__PURE__ */ (void 0)("img", {
										src: pendingImage,
										alt: chatCopy.attachedReadyAlt,
										className: "size-14 shrink-0 rounded-xl border border-gold/35 object-cover"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1119,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)("p", {
										className: "min-w-0 flex-1 text-[11px] font-bold text-ink",
										children: chatCopy.attachedHint
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1124,
										columnNumber: 19
									}, this),
									/* @__PURE__ */ (void 0)("button", {
										type: "button",
										"aria-label": chatCopy.removeImageAria,
										onClick: () => setPendingImage(null),
										className: "grid size-7 shrink-0 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20",
										children: /* @__PURE__ */ (void 0)(X, { className: "size-4" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1133,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1127,
										columnNumber: 19
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1118,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
								ref: fileInputRef,
								type: "file",
								accept: "image/*",
								className: "sr-only",
								"aria-label": chatCopy.pickImageAria,
								onChange: (e) => {
									handleFileSelected(e.target.files?.[0]);
									e.target.value = "";
								}
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1138,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
								onSubmit: handleSubmitMessage,
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
										type: "button",
										disabled: preparingImage || sendMutation.isPending,
										onClick: () => fileInputRef.current?.click(),
										"aria-label": chatCopy.sendPhotoAria,
										title: chatCopy.sendPhotoTitle,
										className: "grid size-10 shrink-0 place-items-center rounded-full border-2 border-gold/55 bg-champagne/25 text-ink transition hover:bg-champagne/50 active:scale-95 disabled:opacity-50 sm:size-11",
										children: preparingImage ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4.5 animate-spin text-gold sm:size-5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1160,
											columnNumber: 21
										}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Camera, { className: "size-4.5 text-gold sm:size-5" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1162,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1151,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Input, {
										value: draft,
										onChange: (e) => setDraft(e.target.value),
										onKeyDown: (e) => {
											if (e.key === "Enter" && !e.shiftKey) {
												e.preventDefault();
												handleSend();
											}
										},
										enterKeyHint: "send",
										placeholder: t("chatPlaceholder"),
										"aria-label": t("chatPlaceholder"),
										disabled: sendMutation.isPending,
										className: "h-10 min-w-0 flex-1 rounded-full border-2 border-gold/50 bg-background px-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-gold focus-visible:ring-gold/30 sm:h-11 sm:px-4 sm:text-xs"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 1165,
										columnNumber: 17
									}, this),
									/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
										type: "submit",
										disabled: !canSend,
										"aria-label": t("chatSendBtn"),
										className: "h-10 shrink-0 gap-1.5 rounded-full border-2 border-gold bg-ink px-3.5 text-xs font-extrabold text-champagne shadow-md transition hover:bg-ink/90 active:scale-95 disabled:opacity-50 sm:h-11 sm:px-4",
										children: [sendMutation.isPending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(LoaderCircle, { className: "size-4 animate-spin text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1187,
											columnNumber: 21
										}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Send, { className: "size-4 text-gold" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1189,
											columnNumber: 21
										}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t("chatSendBtn") }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 1191,
											columnNumber: 19
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 1180,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 1150,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1036,
						columnNumber: 13
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 891,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 614,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 613,
		columnNumber: 5
	}, this);
}
//#endregion
export { SellerChatDialog };
