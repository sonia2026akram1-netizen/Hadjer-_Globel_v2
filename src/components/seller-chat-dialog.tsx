import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Camera,
  CheckCheck,
  Languages,
  LoaderCircle,
  LogOut,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  askBuyerAssistantWithGemini,
  translateChatMessageWithGemini,
  type BuyerAssistantResult,
} from "@/lib/ai-chat.functions";
import { formatPrice } from "@/lib/catalog";
import {
  CUSTOMER_QUICK_REPLIES_I18N,
  compressChatImageFile,
  formatChatTime,
  getOrCreateChatCustomerId,
  getStoredChatCustomerName,
  notifyChatUpdated,
  parseInvoiceMessage,
  saveStoredChatCustomerName,
  subscribeChatUpdated,
  type ChatInvoicePayload,
  type ChatProductContext,
  type ChatThread,
} from "@/lib/chat";
import type { AppLocale } from "@/lib/translations";
import { getCustomerChatThread, sendCustomerChatMessage } from "@/lib/chat.functions";
import {
  isSafeChatImageSrc,
  loadCustomerChatThread,
  requestPasswordReset,
  sendCustomerSupabaseMessage,
  signInCustomer,
  signUpCustomer,
  subscribeChatRealtime,
  validateChatImageFile,
} from "@/lib/supabase-chat";
import { getShopInitial, normalizeShopLogoKey, readStoredShopLogo } from "@/lib/shop-logo";
import { cn } from "@/lib/utils";
import { ChatInvoiceCard } from "./chat-invoice-card";
import { useCustomerAuth } from "./customer-auth-provider";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Input } from "./ui/input";

type AuthViewMode = "signup" | "signin" | "forgot";

const CHAT_UI_COPY: Record<
  AppLocale,
  {
    guestName: string;
    defaultCustomer: string;
    sendError: string;
    imagePrepError: string;
    confirmedOrderToast: string;
    translateError: string;
    defaultAssistantPrompt: string;
    assistantError: string;
    sentImageAlt: string;
    translatedLabel: string;
    translateBtn: string;
    readLabel: string;
    sentLabel: string;
    zoomAria: string;
    closeZoomAria: string;
    zoomAlt: string;
    aiBoxTitle: string;
    closeBtn: string;
    aiLoading: string;
    askAiBtn: string;
    attachedReadyAlt: string;
    attachedHint: string;
    removeImageAria: string;
    pickImageAria: string;
    sendPhotoAria: string;
    sendPhotoTitle: string;
  }
> = {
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
    sendPhotoTitle: "إرسال صورة أو التقاط صورة",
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
    sendPhotoTitle: "Envoyer ou prendre une photo",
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
    sendPhotoTitle: "Send or take a photo",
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
    sendPhotoTitle: "Fotoğraf gönder veya çek",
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
    sendPhotoTitle: "发送或拍摄照片",
  },
};

export function SellerChatDialog({
  open,
  onOpenChange,
  shopId,
  shopName,
  product = null,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  shopId: string;
  shopName: string;
  product?: ChatProductContext | null;
}) {
  const { locale, dir, t } = useLanguage();
  const chatCopy = CHAT_UI_COPY[locale];
  const { user, customerName, loading: authLoading, configured, signOut } = useCustomerAuth();
  const queryClient = useQueryClient();
  const getThreadFn = useServerFn(getCustomerChatThread);
  const sendLocalMessageFn = useServerFn(sendCustomerChatMessage);
  const translateFn = useServerFn(translateChatMessageWithGemini);
  const buyerAssistantFn = useServerFn(askBuyerAssistantWithGemini);

  const [localCustomerId, setLocalCustomerId] = useState("server-guest");
  const [localCustomerName, setLocalCustomerName] = useState("");
  const effectiveCustomerId = configured ? (user?.id ?? "guest") : localCustomerId;
  const customerDefaultName = configured
    ? customerName.trim() || chatCopy.defaultCustomer
    : localCustomerName.trim() || chatCopy.guestName;

  // Chat state
  const [draft, setDraft] = useState("");
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [preparingImage, setPreparingImage] = useState(false);
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);
  const [shopLogoUrl, setShopLogoUrl] = useState<string | null>(null);
  const [confirmedInvoiceRefs, setConfirmedInvoiceRefs] = useState<string[]>([]);
  const [translatedByMsgId, setTranslatedByMsgId] = useState<Record<string, string>>({});
  const [translatingMsgId, setTranslatingMsgId] = useState<string | null>(null);
  const [assistantLoading, setAssistantLoading] = useState(false);
  const [assistantReply, setAssistantReply] = useState<BuyerAssistantResult | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Auth gate state (shown inside the dialog only when Supabase is configured and visitor is signed out)
  const [authMode, setAuthMode] = useState<AuthViewMode>("signup");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const isChatUnlocked = configured ? Boolean(user?.id) : true;

  useEffect(() => {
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
  }, [open, shopId, shopName, configured]);

  const queryKey = useMemo(
    () =>
      [
        "seller-chat-thread",
        configured ? "sb" : "local",
        shopId,
        effectiveCustomerId,
        product?.code ?? "GENERAL",
      ] as const,
    [configured, shopId, effectiveCustomerId, product?.code],
  );

  const threadQuery = useQuery({
    queryKey,
    enabled:
      open &&
      Boolean(shopId) &&
      (configured
        ? Boolean(user?.id)
        : Boolean(localCustomerId && localCustomerId !== "server-guest")),
    queryFn: () =>
      configured
        ? loadCustomerChatThread({
            shopId,
            customerUserId: user!.id,
            productCode: product?.code,
          })
        : getThreadFn({
            data: {
              shopId,
              customerId: localCustomerId,
              ...(product?.code ? { productCode: product.code } : {}),
            },
          }),
    refetchInterval: open && isChatUnlocked ? 8000 : false,
  });

  const activeThreadId = threadQuery.data?.id;

  useEffect(() => {
    if (!open) return;
    if (configured) {
      if (!activeThreadId) return;
      return subscribeChatRealtime({
        channelKey: `cust-${activeThreadId}`,
        threadId: activeThreadId,
        onChange: () => {
          void queryClient.invalidateQueries({ queryKey });
        },
      });
    }
    return subscribeChatUpdated(() => {
      void queryClient.invalidateQueries({ queryKey });
    });
  }, [open, configured, activeThreadId, queryClient, queryKey]);

  const sendMutation = useMutation({
    mutationFn: async ({
      text,
      imageDataUrl,
      clientMessageId,
    }: {
      text: string;
      imageDataUrl?: string | undefined;
      clientMessageId: string;
    }) => {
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
          clientMessageId,
        });
      }
      saveStoredChatCustomerName(customerDefaultName);
      const updated = await sendLocalMessageFn({
        data: {
          shopId,
          shopName,
          customerId: localCustomerId,
          customerName: customerDefaultName,
          product: product ?? null,
          text,
          ...(imageDataUrl ? { imageUrl: imageDataUrl } : {}),
          clientMessageId,
        },
      });
      notifyChatUpdated(shopId);
      return updated;
    },
    onMutate: async ({ text, imageDataUrl, clientMessageId }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<ChatThread | null>(queryKey);
      const now = new Date().toISOString();
      const optimisticMessage = {
        id: clientMessageId,
        clientMessageId,
        senderRole: "customer" as const,
        senderName: customerDefaultName,
        text,
        ...(imageDataUrl ? { imageUrl: imageDataUrl } : {}),
        createdAt: now,
      };
      queryClient.setQueryData<ChatThread>(queryKey, (current) => {
        if (current) {
          return {
            ...current,
            messages: [...current.messages, optimisticMessage],
            updatedAt: now,
          };
        }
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
          updatedAt: now,
        };
      });
      setDraft("");
      setPendingImage(null);
      return { previous };
    },
    onSuccess: (updatedThread: ChatThread) => {
      queryClient.setQueryData(queryKey, updatedThread);
    },
    onError: (err, variables, context) => {
      if (context && "previous" in context) {
        queryClient.setQueryData(queryKey, context.previous);
      }
      setDraft(variables.text);
      setPendingImage(variables.imageDataUrl ?? null);
      toast.error(err instanceof Error ? err.message : chatCopy.sendError);
    },
  });

  const messages = useMemo(() => threadQuery.data?.messages ?? [], [threadQuery.data?.messages]);
  const sellerUnreadCount = threadQuery.data?.unreadBySeller ?? 0;

  useEffect(() => {
    if (!open || !isChatUnlocked) return;
    bottomRef.current?.scrollIntoView?.({ behavior: "smooth", block: "end" });
  }, [open, isChatUnlocked, messages.length]);

  const handleFileSelected = async (file: File | undefined) => {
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

  const handleSend = (overrideText?: string) => {
    const cleanText = (overrideText ?? draft).trim();
    const img = overrideText ? undefined : (pendingImage ?? undefined);
    if ((!cleanText && !img) || sendMutation.isPending || preparingImage || !isChatUnlocked) {
      return;
    }
    const clientMessageId = `cmsg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    sendMutation.mutate({ text: cleanText, imageDataUrl: img, clientMessageId });
  };

  const handleConfirmInvoice = (invoice: ChatInvoicePayload) => {
    setConfirmedInvoiceRefs((prev) =>
      prev.includes(invoice.orderRef) ? prev : [...prev, invoice.orderRef],
    );
    const total = invoice.quantity * invoice.unitPrice + (invoice.shippingCost ?? 0);
    const confirmMsg =
      locale === "fr"
        ? `✓ Commande confirmée #${invoice.orderRef} — ${invoice.productName} (Qté : ${invoice.quantity}) Total : ${formatPrice(total)}. Merci d'expédier.`
        : locale === "en"
          ? `✓ Order confirmed #${invoice.orderRef} — ${invoice.productName} (Qty: ${invoice.quantity}) Total: ${formatPrice(total)}. Please ship.`
          : locale === "tr"
            ? `✓ Sipariş onaylandı #${invoice.orderRef} — ${invoice.productName} (Adet: ${invoice.quantity}) Toplam: ${formatPrice(total)}. Lütfen kargolayın.`
            : locale === "zh"
              ? `✓ 订单已确认 #${invoice.orderRef} — ${invoice.productName}（数量：${invoice.quantity}）总额：${formatPrice(total)}，请安排发货。`
              : `✓ تم تأكيد الطلب رقم #${invoice.orderRef} — ${invoice.productName} (الكمية: ${invoice.quantity}) بمبلغ إجمالي ${formatPrice(total)}. يرجى الشحن.`;
    handleSend(confirmMsg);
    toast.success(`${chatCopy.confirmedOrderToast} (#${invoice.orderRef})`);
  };

  const handleSubmitMessage = (event: FormEvent) => {
    event.preventDefault();
    handleSend();
  };

  const handleTranslateMessage = async (msgId: string, text: string) => {
    if (!text.trim() || translatingMsgId) return;
    setTranslatingMsgId(msgId);
    try {
      const res = await translateFn({ data: { text, targetLocale: locale } });
      setTranslatedByMsgId((prev) => ({ ...prev, [msgId]: res.translatedText }));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : chatCopy.translateError);
    } finally {
      setTranslatingMsgId(null);
    }
  };

  const handleAskBuyerAssistant = async (overrideQuestion?: string) => {
    const q = (overrideQuestion ?? draft).trim() || chatCopy.defaultAssistantPrompt;
    if (assistantLoading) return;
    setAssistantLoading(true);
    setAssistantReply(null);
    try {
      const res = await buyerAssistantFn({
        data: {
          shopName,
          ...(product?.code ? { productCode: product.code } : {}),
          ...(product?.name ? { productName: product.name } : {}),
          ...(typeof product?.unitPrice === "number" ? { productPrice: product.unitPrice } : {}),
          question: q,
          locale,
        },
      });
      setAssistantReply(res);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : chatCopy.assistantError);
    } finally {
      setAssistantLoading(false);
    }
  };

  const handleAuthSubmit = async (event: FormEvent) => {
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
          locale,
        });
        setAuthPassword("");
      } else if (authMode === "signin") {
        await signInCustomer({
          email: authEmail,
          password: authPassword,
          locale,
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

  const canSend = Boolean(
    isChatUnlocked && (draft.trim() || pendingImage) && !sendMutation.isPending && !preparingImage,
  );

  // Detect any invoices already confirmed in subsequent customer messages
  const confirmedRefsInStream = useMemo(() => {
    const set = new Set<string>(confirmedInvoiceRefs);
    for (const msg of messages) {
      if (msg.senderRole === "customer" && msg.text.startsWith("✓")) {
        const match = /#([A-Za-z0-9-]+)/.exec(msg.text);
        if (match?.[1]) set.add(match[1]);
      }
    }
    return set;
  }, [confirmedInvoiceRefs, messages]);

  // Last seller message index helps determine if prior customer messages were read
  const lastSellerMessageIndex = useMemo(() => {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      if (messages[i]?.senderRole === "seller") return i;
    }
    return -1;
  }, [messages]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir={dir}
        className="flex h-[min(86dvh,700px)] max-h-[86dvh] w-[95vw] max-w-md mx-auto flex-col gap-0 overflow-hidden rounded-3xl border-gold/45 bg-background p-0 shadow-2xl sm:h-[min(88dvh,720px)] sm:max-h-[90dvh]"
      >
        {/* Header */}
        <DialogHeader className="shrink-0 border-b border-gold/30 bg-ink px-4 py-3.5 text-start text-champagne">
          <div className="flex items-center gap-3 ps-6">
            <div className="relative shrink-0">
              <div className="grid size-11 place-items-center overflow-hidden rounded-full border-2 border-gold bg-ink text-base font-extrabold text-champagne">
                {shopLogoUrl ? (
                  <img src={shopLogoUrl} alt={shopName} className="size-full object-cover" />
                ) : (
                  <span>{getShopInitial(shopName)}</span>
                )}
              </div>
              {sellerUnreadCount > 0 && (
                <span
                  data-testid="chat-header-unread-badge"
                  className="absolute -end-1 -top-1 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-red-600 px-1 text-[9px] font-extrabold text-white ring-2 ring-ink tabular-nums"
                >
                  {sellerUnreadCount}
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <DialogTitle className="whitespace-normal break-words text-sm font-extrabold leading-snug text-champagne">
                {shopName}
              </DialogTitle>
              <DialogDescription className="mt-0.5 flex items-center gap-1.5 text-[11px] text-champagne/80">
                <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>{t("directChatSeller")}</span>
              </DialogDescription>
            </div>
            {configured && user && (
              <button
                type="button"
                onClick={() => void handleSignOut()}
                aria-label={t("authSignOutBtn")}
                title={t("authSignOutBtn")}
                data-testid="chat-signout-btn"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/40 bg-white/5 px-2.5 py-1.5 text-[10px] font-bold text-champagne transition hover:border-gold hover:bg-white/15"
              >
                <LogOut className="size-3.5 text-gold" />
                <span className="hidden sm:inline">{t("authSignOutBtn")}</span>
              </button>
            )}
          </div>
        </DialogHeader>

        {/* Automatic Product Context Card */}
        {product && (
          <div
            data-testid="chat-product-context"
            className="flex shrink-0 items-center gap-3 border-b border-gold/30 bg-gradient-to-l from-champagne/30 via-champagne/15 to-background px-4 py-2.5"
          >
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="size-13 shrink-0 rounded-xl border-2 border-gold/50 object-cover shadow-xs"
              />
            ) : (
              <div className="grid size-13 shrink-0 place-items-center rounded-xl border border-gold/40 bg-muted">
                <MessageCircle className="size-5 text-gold" />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-extrabold text-gold">{t("chatInquiringProduct")}</p>
              <p className="truncate text-xs font-extrabold text-ink">{product.name}</p>
              <div className="mt-0.5 flex items-center gap-2 text-[10px] text-muted-foreground">
                <span
                  dir="ltr"
                  className="shrink-0 font-mono text-[11px] font-semibold whitespace-nowrap"
                >
                  {product.code}
                </span>
                {typeof product.unitPrice === "number" && product.unitPrice > 0 && (
                  <>
                    <span>·</span>
                    <span className="font-extrabold text-ink tabular-nums">
                      {formatPrice(product.unitPrice)}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Auth Gate only when Supabase is configured AND visitor is signed out */}
        {configured && authLoading ? (
          <div className="flex min-h-[260px] flex-1 items-center justify-center bg-muted/25">
            <LoaderCircle className="size-6 animate-spin text-gold" />
          </div>
        ) : configured && !user ? (
          <div
            data-testid="chat-auth-gate"
            className="flex min-h-[280px] flex-1 flex-col justify-center overflow-y-auto bg-muted/25 px-5 py-5"
          >
            <div className="mx-auto w-full max-w-sm space-y-4">
              <div className="text-center">
                <p className="text-sm font-extrabold text-ink">
                  {authMode === "forgot" ? t("authForgotPasswordTitle") : t("authChatGateTitle")}
                </p>
                <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                  {authMode === "forgot" ? t("authForgotPasswordDesc") : t("authChatGateDesc")}
                </p>
              </div>

              {authMode !== "forgot" && (
                <div className="grid grid-cols-2 gap-1 rounded-full border border-gold/35 bg-background p-1">
                  <button
                    type="button"
                    data-testid="chat-auth-tab-signup"
                    onClick={() => {
                      setAuthMode("signup");
                      setAuthError(null);
                    }}
                    className={cn(
                      "rounded-full py-2 text-xs font-bold transition",
                      authMode === "signup"
                        ? "bg-ink text-champagne shadow-xs"
                        : "text-muted-foreground hover:text-ink",
                    )}
                  >
                    {t("authTabSignUp")}
                  </button>
                  <button
                    type="button"
                    data-testid="chat-auth-tab-signin"
                    onClick={() => {
                      setAuthMode("signin");
                      setAuthError(null);
                    }}
                    className={cn(
                      "rounded-full py-2 text-xs font-bold transition",
                      authMode === "signin"
                        ? "bg-ink text-champagne shadow-xs"
                        : "text-muted-foreground hover:text-ink",
                    )}
                  >
                    {t("authTabSignIn")}
                  </button>
                </div>
              )}

              <form onSubmit={(e) => void handleAuthSubmit(e)} className="space-y-3">
                {authMode === "signup" && (
                  <div className="space-y-1">
                    <label htmlFor="chat-auth-name" className="text-[11px] font-bold text-ink">
                      {t("authNameLabel")}
                    </label>
                    <Input
                      id="chat-auth-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      autoComplete="name"
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder={t("authNamePlaceholder")}
                      className="h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
                    />
                  </div>
                )}

                <div className="space-y-1">
                  <label htmlFor="chat-auth-email" className="text-[11px] font-bold text-ink">
                    {t("authEmailLabel")}
                  </label>
                  <Input
                    id="chat-auth-email"
                    type="email"
                    required
                    dir="ltr"
                    autoComplete="email"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder={t("authEmailPlaceholder")}
                    className="h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
                  />
                </div>

                {authMode !== "forgot" && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="chat-auth-password"
                        className="text-[11px] font-bold text-ink"
                      >
                        {t("authPasswordLabel")}
                      </label>
                      {authMode === "signin" && (
                        <button
                          type="button"
                          onClick={() => {
                            setAuthMode("forgot");
                            setAuthError(null);
                            setResetSent(false);
                          }}
                          className="text-[11px] font-semibold text-gold hover:underline"
                        >
                          {t("authForgotPasswordLink")}
                        </button>
                      )}
                    </div>
                    <Input
                      id="chat-auth-password"
                      type="password"
                      required
                      minLength={authMode === "signup" ? 6 : 1}
                      dir="ltr"
                      autoComplete={authMode === "signup" ? "new-password" : "current-password"}
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder={t("authPasswordPlaceholder")}
                      className="h-10 rounded-xl border-gold/45 bg-background text-base sm:text-xs"
                    />
                  </div>
                )}

                {authError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-700"
                  >
                    {authError}
                  </p>
                )}

                {resetSent && (
                  <p
                    role="status"
                    className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] font-medium text-emerald-800"
                  >
                    {t("authResetLinkSent")}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={authSubmitting}
                  className="h-11 w-full rounded-full border-2 border-gold bg-ink text-xs font-extrabold text-champagne shadow-md transition hover:bg-ink/90 disabled:opacity-60"
                >
                  {authSubmitting && (
                    <LoaderCircle className="me-2 size-4 animate-spin text-gold" />
                  )}
                  {authMode === "signup"
                    ? t("authSignUpSubmitBtn")
                    : authMode === "signin"
                      ? t("authSignInSubmitBtn")
                      : t("authSendResetLinkBtn")}
                </Button>

                {authMode === "forgot" ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode("signin");
                      setAuthError(null);
                      setResetSent(false);
                    }}
                    className="block w-full text-center text-[11px] font-semibold text-muted-foreground hover:text-ink"
                  >
                    {t("authBackToSignIn")}
                  </button>
                ) : (
                  <p className="flex items-center justify-center gap-1.5 text-center text-[10px] leading-4 text-muted-foreground">
                    <ShieldCheck className="size-3.5 shrink-0 text-gold" />
                    <span>{t("authPrivacyNote")}</span>
                  </p>
                )}
              </form>
            </div>
          </div>
        ) : (
          <>
            {/* Messages Area */}
            <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto bg-muted/25 px-4 py-3">
              {threadQuery.isLoading ? (
                <div className="flex flex-1 items-center justify-center">
                  <LoaderCircle className="size-6 animate-spin text-gold" />
                </div>
              ) : messages.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center py-3 text-center">
                  <span className="grid size-11 place-items-center rounded-full border border-gold/40 bg-champagne/25">
                    <MessageCircle className="size-5 text-gold" />
                  </span>
                  <p className="mt-2.5 text-xs font-bold text-ink">
                    {t("chatStartWith")} «{shopName}»
                  </p>
                  <p className="mt-1 max-w-xs text-[11px] leading-5 text-muted-foreground">
                    {t("chatPromptHint")}
                  </p>
                </div>
              ) : (
                messages.map((msg, msgIndex) => {
                  const isCustomer = msg.senderRole === "customer";
                  const safeImg = isSafeChatImageSrc(msg.imageUrl) ? msg.imageUrl : undefined;
                  const invoice = msg.text ? parseInvoiceMessage(msg.text) : null;
                  const isReadBySeller =
                    isCustomer && (msgIndex < lastSellerMessageIndex || sellerUnreadCount === 0);

                  return (
                    <div
                      key={msg.id}
                      className={cn("flex flex-col", isCustomer ? "items-start" : "items-end")}
                    >
                      {invoice ? (
                        <ChatInvoiceCard
                          invoice={invoice}
                          viewerRole="customer"
                          confirmed={confirmedRefsInStream.has(invoice.orderRef)}
                          confirming={sendMutation.isPending}
                          onConfirmOrder={handleConfirmInvoice}
                        />
                      ) : (
                        <div
                          className={cn(
                            "max-w-[84%] rounded-2xl px-3 py-2 text-xs leading-6 shadow-xs",
                            isCustomer
                              ? "rounded-ts-sm bg-ink text-champagne"
                              : "rounded-te-sm border border-gold/40 bg-card text-foreground",
                          )}
                        >
                          {!isCustomer && (
                            <p className="mb-0.5 text-[10px] font-bold text-gold">
                              {msg.senderName}
                            </p>
                          )}
                          {safeImg && (
                            <button
                              type="button"
                              onClick={() => setZoomImageUrl(safeImg)}
                              className={cn(
                                "block overflow-hidden rounded-xl",
                                msg.text && "mb-1.5",
                              )}
                            >
                              <img
                                src={safeImg}
                                alt={chatCopy.sentImageAlt}
                                className="max-h-52 w-full rounded-xl object-cover transition hover:opacity-95"
                              />
                            </button>
                          )}
                          {msg.text && (
                            <p className="whitespace-pre-wrap break-words px-0.5">{msg.text}</p>
                          )}
                          {!isCustomer && msg.text && translatedByMsgId[msg.id] && (
                            <p className="mt-1.5 border-t border-gold/25 pt-1.5 text-[11px] font-medium text-ink">
                              {translatedByMsgId[msg.id]}
                            </p>
                          )}
                        </div>
                      )}
                      <span className="mt-1 flex items-center gap-1.5 px-1 text-[10px] text-muted-foreground tabular-nums">
                        <span>{formatChatTime(msg.createdAt, locale)}</span>
                        {!isCustomer && msg.text && !invoice && (
                          <button
                            type="button"
                            disabled={translatingMsgId === msg.id}
                            onClick={() => void handleTranslateMessage(msg.id, msg.text)}
                            className="inline-flex items-center gap-0.5 font-bold text-gold hover:underline disabled:opacity-50"
                          >
                            {translatingMsgId === msg.id ? (
                              <LoaderCircle className="size-3 animate-spin" />
                            ) : (
                              <Languages className="size-3" />
                            )}
                            <span>
                              {translatedByMsgId[msg.id]
                                ? chatCopy.translatedLabel
                                : chatCopy.translateBtn}
                            </span>
                          </button>
                        )}
                        {isCustomer && (
                          <CheckCheck
                            data-testid="message-read-receipt"
                            aria-label={isReadBySeller ? chatCopy.readLabel : chatCopy.sentLabel}
                            className={cn(
                              "size-3.5",
                              isReadBySeller ? "text-sky-500" : "text-muted-foreground/70",
                            )}
                          />
                        )}
                      </span>
                    </div>
                  );
                })
              )}
              <div ref={bottomRef} />
            </div>

            {/* Inline Zoom Image Preview */}
            {zoomImageUrl && (
              <div
                role="dialog"
                aria-label={chatCopy.zoomAria}
                onClick={() => setZoomImageUrl(null)}
                className="absolute inset-0 z-[110] flex items-center justify-center bg-black/85 p-4"
              >
                <button
                  type="button"
                  aria-label={chatCopy.closeZoomAria}
                  onClick={() => setZoomImageUrl(null)}
                  className="absolute start-3 top-3 grid size-9 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <X className="size-5" />
                </button>
                <img
                  src={zoomImageUrl}
                  alt={chatCopy.zoomAlt}
                  className="max-h-[85%] max-w-full rounded-2xl object-contain"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}

            {/* Composer with Quick Replies & Photo Attachment */}
            <div className="shrink-0 space-y-2 border-t border-gold/30 bg-card px-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_20px_rgba(0,0,0,0.06)] sm:p-4 sm:pb-4">
              {(assistantLoading || assistantReply) && (
                <div
                  data-testid="chat-ai-assistant-box"
                  className="max-h-36 overflow-y-auto rounded-2xl border border-gold/45 bg-champagne/20 p-2.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-ink">
                      <Sparkles className="size-3.5 text-gold" />
                      <span>{chatCopy.aiBoxTitle}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setAssistantReply(null)}
                      aria-label={chatCopy.closeBtn}
                      className="grid size-5 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                  {assistantLoading ? (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                      <LoaderCircle className="size-3.5 animate-spin text-gold" />
                      <span>{chatCopy.aiLoading}</span>
                    </p>
                  ) : (
                    assistantReply && (
                      <>
                        <p className="mt-1.5 whitespace-pre-wrap text-[11px] leading-5 text-foreground">
                          {assistantReply.answer}
                        </p>
                        {assistantReply.suggestedFollowUps.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1.5">
                            {assistantReply.suggestedFollowUps.map((followUp) => (
                              <button
                                key={followUp}
                                type="button"
                                onClick={() => void handleAskBuyerAssistant(followUp)}
                                className="rounded-full border border-gold/40 bg-background px-2.5 py-0.5 text-[10px] font-bold text-ink hover:bg-gold/20"
                              >
                                {followUp}
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )
                  )}
                </div>
              )}

              <div className="space-y-1.5">
                <button
                  type="button"
                  disabled={assistantLoading}
                  data-testid="chat-ask-ai-btn"
                  onClick={() => void handleAskBuyerAssistant()}
                  className="flex w-full items-center justify-center gap-1.5 rounded-full border border-gold bg-ink px-4 py-1.5 text-[11px] font-extrabold text-champagne shadow-xs transition hover:bg-ink/90 active:scale-[0.99] disabled:opacity-50"
                >
                  {assistantLoading ? (
                    <LoaderCircle className="size-3.5 animate-spin text-gold" />
                  ) : (
                    <Sparkles className="size-3.5 text-gold" />
                  )}
                  <span>{chatCopy.askAiBtn}</span>
                </button>

                <div className="grid grid-cols-2 gap-1.5">
                  {CUSTOMER_QUICK_REPLIES_I18N[locale].map((replyText) => (
                    <button
                      key={replyText}
                      type="button"
                      onClick={() => setDraft(replyText)}
                      className="flex items-center justify-center rounded-full border border-gold/40 bg-champagne/30 px-2.5 py-1 text-center text-[11px] font-bold leading-tight text-ink transition hover:bg-gold/25 active:scale-95"
                    >
                      {replyText}
                    </button>
                  ))}
                </div>
              </div>

              {pendingImage && (
                <div className="flex items-center gap-2.5 rounded-2xl border border-gold/40 bg-champagne/20 p-2">
                  <img
                    src={pendingImage}
                    alt={chatCopy.attachedReadyAlt}
                    className="size-14 shrink-0 rounded-xl border border-gold/35 object-cover"
                  />
                  <p className="min-w-0 flex-1 text-[11px] font-bold text-ink">
                    {chatCopy.attachedHint}
                  </p>
                  <button
                    type="button"
                    aria-label={chatCopy.removeImageAria}
                    onClick={() => setPendingImage(null)}
                    className="grid size-7 shrink-0 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                aria-label={chatCopy.pickImageAria}
                onChange={(e) => {
                  void handleFileSelected(e.target.files?.[0]);
                  e.target.value = "";
                }}
              />

              <form onSubmit={handleSubmitMessage} className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={preparingImage || sendMutation.isPending}
                  onClick={() => fileInputRef.current?.click()}
                  aria-label={chatCopy.sendPhotoAria}
                  title={chatCopy.sendPhotoTitle}
                  className="grid size-10 shrink-0 place-items-center rounded-full border-2 border-gold/55 bg-champagne/25 text-ink transition hover:bg-champagne/50 active:scale-95 disabled:opacity-50 sm:size-11"
                >
                  {preparingImage ? (
                    <LoaderCircle className="size-4.5 animate-spin text-gold sm:size-5" />
                  ) : (
                    <Camera className="size-4.5 text-gold sm:size-5" />
                  )}
                </button>
                <Input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  enterKeyHint="send"
                  placeholder={t("chatPlaceholder")}
                  aria-label={t("chatPlaceholder")}
                  disabled={sendMutation.isPending}
                  className="h-10 min-w-0 flex-1 rounded-full border-2 border-gold/50 bg-background px-3.5 text-base text-foreground placeholder:text-muted-foreground focus-visible:border-gold focus-visible:ring-gold/30 sm:h-11 sm:px-4 sm:text-xs"
                />
                <Button
                  type="submit"
                  disabled={!canSend}
                  aria-label={t("chatSendBtn")}
                  className="h-10 shrink-0 gap-1.5 rounded-full border-2 border-gold bg-ink px-3.5 text-xs font-extrabold text-champagne shadow-md transition hover:bg-ink/90 active:scale-95 disabled:opacity-50 sm:h-11 sm:px-4"
                >
                  {sendMutation.isPending ? (
                    <LoaderCircle className="size-4 animate-spin text-gold" />
                  ) : (
                    <Send className="size-4 text-gold" />
                  )}
                  <span>{t("chatSendBtn")}</span>
                </Button>
              </form>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
