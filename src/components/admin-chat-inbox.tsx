import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCheck,
  Copy,
  Languages,
  LoaderCircle,
  LockKeyhole,
  LogOut,
  MessageCircle,
  Package,
  Receipt,
  Send,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { toast } from "sonner";
import {
  suggestSellerReplyWithGemini,
  translateChatMessageWithGemini,
  type SellerReplySuggestion,
} from "@/lib/ai-chat.functions";
import {
  SELLER_QUICK_REPLIES_I18N,
  compressChatImageFile,
  encodeInvoiceMessage,
  formatChatTime,
  notifyChatUpdated,
  parseInvoiceMessage,
  subscribeChatUpdated,
  type ChatThread,
} from "@/lib/chat";
import {
  listAdminChatThreads,
  markAdminChatThreadRead,
  replyAdminChatThread,
} from "@/lib/chat.functions";
import { formatMarketPrice } from "@/lib/pricing";
import {
  getOwnedShopRecord,
  isSafeChatImageSrc,
  listMerchantChatThreads,
  markMerchantThreadRead,
  requestPasswordReset,
  sendMerchantSupabaseReply,
  signInCustomer,
  subscribeChatRealtime,
  validateChatImageFile,
} from "@/lib/supabase-chat";
import type { AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { ChatInvoiceCard } from "./chat-invoice-card";
import { useCustomerAuth } from "./customer-auth-provider";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

const INBOX_COPY: Record<
  AppLocale,
  {
    sellerDefaultName: string;
    sendReplyFailed: string;
    translateFailed: string;
    noMessagesToAnalyze: string;
    aiSuggestFailed: string;
    prepareImageFailed: string;
    customOrderFallback: string;
    invoiceSentSuccess: string;
    headerTitle: string;
    chatsCountSuffix: string;
    emptyTitle: string;
    emptyDesc: string;
    invoicePreview: string;
    photoPreview: string;
    selectThreadHint: string;
    backToListAria: string;
    onlineInMall: string;
    closeInvoiceBtn: string;
    createInvoiceBtn: string;
    topicProductLabel: string;
    youSeller: string;
    customerPhotoAlt: string;
    translatedLabel: string;
    translateBtn: string;
    readReceiptAria: string;
    invoiceBuilderTitle: string;
    closeAria: string;
    invProductLabel: string;
    invProductPlaceholder: string;
    invQtyLabel: string;
    invUnitPriceLabel: string;
    invShippingLabel: string;
    invNoteLabel: string;
    invNotePlaceholder: string;
    invTotalPrefix: string;
    invSendBtn: string;
    aiSuggestionTitle: string;
    aiPrepareInvoiceBtn: string;
    aiSuggestBtn: string;
    readyPhotoAlt: string;
    attachedPhotoHint: string;
    removePhotoAria: string;
    invoiceTriggerAria: string;
    replyPlaceholder: string;
    sendBtn: string;
    previewDialogAria: string;
    closePreviewAria: string;
    fullPhotoAlt: string;
  }
> = {
  ar: {
    sellerDefaultName: "صاحب المحل",
    sendReplyFailed: "تعذر إرسال الرد",
    translateFailed: "تعذر ترجمة الرسالة حالياً",
    noMessagesToAnalyze: "لا توجد رسائل نصية لتحليلها بعد.",
    aiSuggestFailed: "تعذر اقتراح رد ذكي حالياً",
    prepareImageFailed: "تعذر تجهيز الصورة",
    customOrderFallback: "طلب خاص",
    invoiceSentSuccess: "تم إرسال بطاقة تأكيد الطلب / الفاتورة للزبون",
    headerTitle: "💬 رسائل الزبائن",
    chatsCountSuffix: "محادثة",
    emptyTitle: "لا توجد رسائل جديدة بعد",
    emptyDesc:
      "عندما يضغط أي زبون على زر «تواصل مع البائع» من صفحة المحل أو تفاصيل المنتج، ستظهر محادثته هنا فوراً لترد عليه وترسل له بطاقة تأكيد الطلب.",
    invoicePreview: "🧾 بطاقة تأكيد طلب / فاتورة",
    photoPreview: "📷 صورة",
    selectThreadHint: "اختر محادثة من القائمة لعرضها والرد",
    backToListAria: "العودة للقائمة",
    onlineInMall: "متصل في محادثة المول",
    closeInvoiceBtn: "إغلاق الفاتورة",
    createInvoiceBtn: "إنشاء فاتورة / طلب",
    topicProductLabel: "المنتج موضوع المحادثة:",
    youSeller: "أنت (البائع)",
    customerPhotoAlt: "صورة من الزبون",
    translatedLabel: "مترجمة",
    translateBtn: "ترجمة",
    readReceiptAria: "تمت القراءة",
    invoiceBuilderTitle: "إنشاء بطاقة تأكيد طلب / فاتورة تفاعلية",
    closeAria: "إغلاق",
    invProductLabel: "اسم المنتج / البيان",
    invProductPlaceholder: "مثال: فستان سهرة ساتان فاخر",
    invQtyLabel: "الكمية",
    invUnitPriceLabel: "سعر الوحدة (دج)",
    invShippingLabel: "رسوم التوصيل (دج)",
    invNoteLabel: "ملاحظة (المقاس / اللون)",
    invNotePlaceholder: "اختياري...",
    invTotalPrefix: "الإجمالي:",
    invSendBtn: "إرسال الفاتورة داخل المحادثة",
    aiSuggestionTitle: "اقتراح الرد الذكي بـ Gemini (تم وضعه في خانة الكتابة)",
    aiPrepareInvoiceBtn: "تجهيز الفاتورة المقترحة تلقائياً",
    aiSuggestBtn: "اقتراح رد ذكي",
    readyPhotoAlt: "صورة جاهزة للإرسال",
    attachedPhotoHint: "صورة مرفقة — اضغط «إرسال» لإرسالها الآن",
    removePhotoAria: "إزالة الصورة",
    invoiceTriggerAria: "إنشاء بطاقة تأكيد طلب أو فاتورة",
    replyPlaceholder: "اكتب ردك للزبون...",
    sendBtn: "إرسال",
    previewDialogAria: "معاينة الصورة",
    closePreviewAria: "إغلاق المعاينة",
    fullPhotoAlt: "صورة الزبون بالحجم الكامل",
  },
  fr: {
    sellerDefaultName: "Vendeur",
    sendReplyFailed: "Impossible d'envoyer la réponse",
    translateFailed: "Traduction indisponible pour le moment",
    noMessagesToAnalyze: "Aucun message texte à analyser pour le moment.",
    aiSuggestFailed: "Impossible de suggérer une réponse IA pour le moment",
    prepareImageFailed: "Impossible de préparer l'image",
    customOrderFallback: "Commande personnalisée",
    invoiceSentSuccess: "Bon de confirmation / facture envoyé au client",
    headerTitle: "💬 Messages clients",
    chatsCountSuffix: "conversation(s)",
    emptyTitle: "Aucun nouveau message pour le moment",
    emptyDesc:
      "Lorsqu'un client clique sur « Contacter le vendeur », sa discussion s'affiche ici instantanément.",
    invoicePreview: "🧾 Bon de confirmation / Facture",
    photoPreview: "📷 Photo",
    selectThreadHint: "Sélectionnez une discussion dans la liste pour répondre",
    backToListAria: "Retour à la liste",
    onlineInMall: "En ligne dans la messagerie",
    closeInvoiceBtn: "Fermer la facture",
    createInvoiceBtn: "Créer facture / bon",
    topicProductLabel: "Produit concerné :",
    youSeller: "Vous (Vendeur)",
    customerPhotoAlt: "Photo du client",
    translatedLabel: "Traduit",
    translateBtn: "Traduire",
    readReceiptAria: "Lu",
    invoiceBuilderTitle: "Créer un bon de confirmation / facture",
    closeAria: "Fermer",
    invProductLabel: "Produit / Désignation",
    invProductPlaceholder: "Ex : Robe de soirée satin",
    invQtyLabel: "Quantité",
    invUnitPriceLabel: "Prix unitaire (DZD)",
    invShippingLabel: "Frais de livraison (DZD)",
    invNoteLabel: "Note (taille / couleur)",
    invNotePlaceholder: "Optionnel...",
    invTotalPrefix: "Total :",
    invSendBtn: "Envoyer la facture dans le chat",
    aiSuggestionTitle: "Suggestion Gemini (ajoutée au champ de saisie)",
    aiPrepareInvoiceBtn: "Préparer la facture suggérée",
    aiSuggestBtn: "Suggérer une réponse IA",
    readyPhotoAlt: "Image prête à envoyer",
    attachedPhotoHint: "Image jointe — cliquez sur « Envoyer »",
    removePhotoAria: "Retirer l'image",
    invoiceTriggerAria: "Créer une facture ou bon de commande",
    replyPlaceholder: "Écrivez votre réponse au client...",
    sendBtn: "Envoyer",
    previewDialogAria: "Aperçu de l'image",
    closePreviewAria: "Fermer l'aperçu",
    fullPhotoAlt: "Image client en taille réelle",
  },
  en: {
    sellerDefaultName: "Shop Owner",
    sendReplyFailed: "Could not send reply",
    translateFailed: "Could not translate message right now",
    noMessagesToAnalyze: "No text messages to analyze yet.",
    aiSuggestFailed: "Could not suggest a smart reply right now",
    prepareImageFailed: "Could not prepare image",
    customOrderFallback: "Custom Order",
    invoiceSentSuccess: "Order confirmation card / invoice sent to customer",
    headerTitle: "💬 Customer Messages",
    chatsCountSuffix: "chat(s)",
    emptyTitle: "No new messages yet",
    emptyDesc:
      'When a buyer clicks "Contact Seller" from your shop or product page, their chat appears here instantly.',
    invoicePreview: "🧾 Order Confirmation / Invoice",
    photoPreview: "📷 Photo",
    selectThreadHint: "Select a conversation from the list to reply",
    backToListAria: "Back to list",
    onlineInMall: "Online in Mall Chat",
    closeInvoiceBtn: "Close Invoice",
    createInvoiceBtn: "Create Invoice / Order",
    topicProductLabel: "Discussed product:",
    youSeller: "You (Seller)",
    customerPhotoAlt: "Customer photo",
    translatedLabel: "Translated",
    translateBtn: "Translate",
    readReceiptAria: "Read",
    invoiceBuilderTitle: "Create Interactive Order Confirmation / Invoice",
    closeAria: "Close",
    invProductLabel: "Product Name / Item",
    invProductPlaceholder: "e.g. Luxury Satin Evening Dress",
    invQtyLabel: "Quantity",
    invUnitPriceLabel: "Unit Price (DZD)",
    invShippingLabel: "Delivery Fee (DZD)",
    invNoteLabel: "Note (Size / Color)",
    invNotePlaceholder: "Optional...",
    invTotalPrefix: "Total:",
    invSendBtn: "Send Invoice in Chat",
    aiSuggestionTitle: "Gemini Smart Reply Suggestion (placed in composer)",
    aiPrepareInvoiceBtn: "Auto-fill Suggested Invoice",
    aiSuggestBtn: "Smart Reply",
    readyPhotoAlt: "Photo ready to send",
    attachedPhotoHint: 'Image attached — press "Send" to deliver',
    removePhotoAria: "Remove image",
    invoiceTriggerAria: "Create order confirmation or invoice",
    replyPlaceholder: "Write your reply to customer...",
    sendBtn: "Send",
    previewDialogAria: "Image preview",
    closePreviewAria: "Close preview",
    fullPhotoAlt: "Full-size customer photo",
  },
  tr: {
    sellerDefaultName: "Mağaza Sahibi",
    sendReplyFailed: "Yanıt gönderilemedi",
    translateFailed: "Mesaj şu anda çevrilemedi",
    noMessagesToAnalyze: "Henüz analiz edilecek metin mesajı yok.",
    aiSuggestFailed: "Şu anda akıllı yanıt önerilemedi",
    prepareImageFailed: "Görsel hazırlanamadı",
    customOrderFallback: "Özel Sipariş",
    invoiceSentSuccess: "Sipariş onay kartı / fatura müşteriye gönderildi",
    headerTitle: "💬 Müşteri Mesajları",
    chatsCountSuffix: "sohbet",
    emptyTitle: "Henüz yeni mesaj yok",
    emptyDesc:
      "Bir müşteri mağaza veya ürün sayfasından «Satıcıyla İletişime Geç» düğmesine tıkladığında sohbeti anında burada görünür.",
    invoicePreview: "🧾 Sipariş Onayı / Fatura",
    photoPreview: "📷 Fotoğraf",
    selectThreadHint: "Görüntülemek ve yanıtlamak için listeden bir sohbet seçin",
    backToListAria: "Listeye dön",
    onlineInMall: "Mağaza sohbetinde çevrimiçi",
    closeInvoiceBtn: "Faturayı Kapat",
    createInvoiceBtn: "Fatura / Sipariş Oluştur",
    topicProductLabel: "Sohbet konusu ürün:",
    youSeller: "Siz (Satıcı)",
    customerPhotoAlt: "Müşteri fotoğrafı",
    translatedLabel: "Çevrildi",
    translateBtn: "Çevir",
    readReceiptAria: "Okundu",
    invoiceBuilderTitle: "Etkileşimli Sipariş Onayı / Fatura Oluştur",
    closeAria: "Kapat",
    invProductLabel: "Ürün Adı / Açıklama",
    invProductPlaceholder: "Örn: Lüks Saten Gece Elbisesi",
    invQtyLabel: "Adet",
    invUnitPriceLabel: "Birim Fiyat (DZD)",
    invShippingLabel: "Teslimat Ücreti (DZD)",
    invNoteLabel: "Not (Beden / Renk)",
    invNotePlaceholder: "İsteğe bağlı...",
    invTotalPrefix: "Toplam:",
    invSendBtn: "Sohbette Faturayı Gönder",
    aiSuggestionTitle: "Gemini Akıllı Yanıt Önerisi (metin kutusuna eklendi)",
    aiPrepareInvoiceBtn: "Önerilen Faturayı Otomatik Doldur",
    aiSuggestBtn: "Akıllı Yanıt Öner",
    readyPhotoAlt: "Gönderilmeye hazır fotoğraf",
    attachedPhotoHint: "Fotoğraf eklendi — göndermek için «Gönder»e basın",
    removePhotoAria: "Fotoğrafı kaldır",
    invoiceTriggerAria: "Sipariş onayı veya fatura oluştur",
    replyPlaceholder: "Müşteriye yanıtınızı yazın...",
    sendBtn: "Gönder",
    previewDialogAria: "Görsel önizleme",
    closePreviewAria: "Önizlemeyi kapat",
    fullPhotoAlt: "Tam boyutlu müşteri fotoğrafı",
  },
  zh: {
    sellerDefaultName: "店主",
    sendReplyFailed: "无法发送回复",
    translateFailed: "暂时无法翻译此消息",
    noMessagesToAnalyze: "暂无可分析的文本消息。",
    aiSuggestFailed: "暂时无法生成智能回复建议",
    prepareImageFailed: "无法处理图片",
    customOrderFallback: "定制订单",
    invoiceSentSuccess: "已向顾客发送订单确认卡 / 发票",
    headerTitle: "💬 顾客消息",
    chatsCountSuffix: "段对话",
    emptyTitle: "暂无新消息",
    emptyDesc: "当顾客在店铺或商品详情页点击「联系卖家」时，对话将立即显示在这里。",
    invoicePreview: "🧾 订单确认卡 / 发票",
    photoPreview: "📷 图片",
    selectThreadHint: "请从左侧列表选择一段对话进行回复",
    backToListAria: "返回列表",
    onlineInMall: "商城在线聊天",
    closeInvoiceBtn: "关闭发票",
    createInvoiceBtn: "创建发票 / 订单",
    topicProductLabel: "咨询商品：",
    youSeller: "您（卖家）",
    customerPhotoAlt: "顾客发送的图片",
    translatedLabel: "已翻译",
    translateBtn: "翻译",
    readReceiptAria: "已读",
    invoiceBuilderTitle: "创建交互式订单确认卡 / 发票",
    closeAria: "关闭",
    invProductLabel: "商品名称 / 明细",
    invProductPlaceholder: "例如：高定缎面晚礼服",
    invQtyLabel: "数量",
    invUnitPriceLabel: "单价 (DZD)",
    invShippingLabel: "配送费 (DZD)",
    invNoteLabel: "备注（尺码 / 颜色）",
    invNotePlaceholder: "可选...",
    invTotalPrefix: "总计：",
    invSendBtn: "在聊天中发送发票",
    aiSuggestionTitle: "Gemini 智能回复建议（已填入输入框）",
    aiPrepareInvoiceBtn: "自动填入建议发票",
    aiSuggestBtn: "智能回复建议",
    readyPhotoAlt: "待发送图片",
    attachedPhotoHint: "已附带图片 — 点击「发送」即可发出",
    removePhotoAria: "移除图片",
    invoiceTriggerAria: "创建订单确认卡或发票",
    replyPlaceholder: "输入给顾客的回复...",
    sendBtn: "发送",
    previewDialogAria: "图片预览",
    closePreviewAria: "关闭预览",
    fullPhotoAlt: "顾客图片原图",
  },
};

export function AdminChatInbox({
  token,
  shopId,
  onUnreadChange,
}: {
  token: string;
  shopId: string | null;
  onUnreadChange?: (count: number) => void;
}) {
  const { locale, dir, t } = useLanguage();
  const ui = INBOX_COPY[locale];
  const BackIcon = dir === "rtl" ? ArrowRight : ArrowLeft;
  const quickReplies = SELLER_QUICK_REPLIES_I18N[locale];
  const { user, loading: authLoading, configured, signOut } = useCustomerAuth();
  const queryClient = useQueryClient();
  const effectiveShopId = shopId?.trim() || "dar-hadjer-dz";

  const listLocalThreadsFn = useServerFn(listAdminChatThreads);
  const replyLocalThreadFn = useServerFn(replyAdminChatThread);
  const markLocalReadFn = useServerFn(markAdminChatThreadRead);
  const translateFn = useServerFn(translateChatMessageWithGemini);
  const suggestReplyFn = useServerFn(suggestSellerReplyWithGemini);

  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState("");
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [preparingImage, setPreparingImage] = useState(false);
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);
  const [translatedByMsgId, setTranslatedByMsgId] = useState<Record<string, string>>({});
  const [translatingMsgId, setTranslatingMsgId] = useState<string | null>(null);
  const [aiSuggestLoading, setAiSuggestLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<SellerReplySuggestion | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Interactive Invoice Builder state
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  const [invProductName, setInvProductName] = useState("");
  const [invQuantity, setInvQuantity] = useState("1");
  const [invUnitPrice, setInvUnitPrice] = useState("0");
  const [invShipping, setInvShipping] = useState("600");
  const [invNote, setInvNote] = useState("");

  // Merchant Supabase login state (used only when Supabase is configured)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [forgotMode, setForgotMode] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const ownerCheckQuery = useQuery({
    queryKey: ["shop-owner-record", effectiveShopId, user?.id ?? "guest"] as const,
    enabled: configured && Boolean(user?.id),
    queryFn: () => getOwnedShopRecord(user!.id, effectiveShopId),
    staleTime: 60_000,
  });

  const isAuthorizedOwner = configured ? Boolean(ownerCheckQuery.data) : true;
  const sellerDisplayName = configured
    ? ownerCheckQuery.data?.shop_name?.trim() || ui.sellerDefaultName
    : ui.sellerDefaultName;

  const queryKey = useMemo(
    () =>
      [
        "admin-chat-threads",
        configured ? "sb" : "local",
        effectiveShopId,
        user?.id ?? "local",
      ] as const,
    [configured, effectiveShopId, user?.id],
  );

  const inboxQuery = useQuery({
    queryKey,
    enabled: configured ? Boolean(user?.id) && isAuthorizedOwner : true,
    queryFn: () =>
      configured
        ? listMerchantChatThreads(effectiveShopId)
        : listLocalThreadsFn({ data: { token } }),
    refetchInterval: isAuthorizedOwner ? 8000 : false,
  });

  useEffect(() => {
    if (!isAuthorizedOwner) return;
    if (configured) {
      return subscribeChatRealtime({
        channelKey: `shop-${effectiveShopId}`,
        shopId: effectiveShopId,
        onChange: () => {
          void queryClient.invalidateQueries({ queryKey });
        },
      });
    }
    return subscribeChatUpdated(() => {
      void queryClient.invalidateQueries({ queryKey });
    });
  }, [configured, isAuthorizedOwner, effectiveShopId, queryClient, queryKey]);

  const threads = useMemo(() => inboxQuery.data?.threads ?? [], [inboxQuery.data?.threads]);
  const totalUnread = inboxQuery.data?.totalUnread ?? 0;

  useEffect(() => {
    onUnreadChange?.(totalUnread);
  }, [totalUnread, onUnreadChange]);

  const activeThread = useMemo<ChatThread | null>(() => {
    if (!selectedThreadId) return null;
    return threads.find((thread) => thread.id === selectedThreadId) ?? null;
  }, [threads, selectedThreadId]);

  const markReadMutation = useMutation({
    mutationFn: (threadId: string) =>
      configured
        ? markMerchantThreadRead(threadId)
        : markLocalReadFn({ data: { token, threadId } }),
    onSuccess: (_res, threadId) => {
      queryClient.setQueryData(queryKey, (current: typeof inboxQuery.data) => {
        if (!current) return current;
        const nextThreads = current.threads.map((item) =>
          item.id === threadId ? { ...item, unreadBySeller: 0 } : item,
        );
        return {
          threads: nextThreads,
          totalUnread: nextThreads.reduce((sum, item) => sum + item.unreadBySeller, 0),
        };
      });
      if (!configured) notifyChatUpdated(effectiveShopId);
    },
  });

  const replyMutation = useMutation({
    mutationFn: async ({
      threadId,
      text,
      imageDataUrl,
    }: {
      threadId: string;
      text: string;
      imageDataUrl?: string | undefined;
    }) => {
      const clientMessageId = `smsg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      if (configured) {
        if (!user) throw new Error(t("inboxMerchantSignInTitle"));
        return sendMerchantSupabaseReply({
          threadId,
          sellerUserId: user.id,
          sellerName: sellerDisplayName,
          text,
          imageDataUrl,
          clientMessageId,
        });
      }
      const updated = await replyLocalThreadFn({
        data: {
          token,
          threadId,
          text,
          ...(imageDataUrl ? { imageUrl: imageDataUrl } : {}),
          clientMessageId,
        },
      });
      notifyChatUpdated(effectiveShopId);
      const latestMsg = updated.messages[updated.messages.length - 1];
      if (!latestMsg) throw new Error(ui.sendReplyFailed);
      return latestMsg;
    },
    onSuccess: (createdMsg, variables) => {
      setReplyDraft("");
      setPendingImage(null);
      setInvoiceOpen(false);
      queryClient.setQueryData(queryKey, (current: typeof inboxQuery.data) => {
        if (!current) return current;
        const nextThreads = current.threads
          .map((item) =>
            item.id === variables.threadId
              ? {
                  ...item,
                  messages: [...item.messages, createdMsg],
                  unreadBySeller: 0,
                  updatedAt: createdMsg.createdAt,
                }
              : item,
          )
          .sort((a, b) => (b.updatedAt > a.updatedAt ? 1 : -1));
        return {
          threads: nextThreads,
          totalUnread: nextThreads.reduce((sum, item) => sum + item.unreadBySeller, 0),
        };
      });
    },
    onError: (err) => {
      toast.error(err instanceof Error ? err.message : ui.sendReplyFailed);
    },
  });

  const handleOpenThread = (thread: ChatThread) => {
    setSelectedThreadId(thread.id);
    setInvoiceOpen(false);
    setAiSuggestion(null);
    setInvProductName(thread.product?.name ?? "");
    setInvUnitPrice(String(thread.product?.unitPrice ?? 0));
    setInvQuantity("1");
    setInvShipping("600");
    setInvNote("");
    if (thread.unreadBySeller > 0) {
      markReadMutation.mutate(thread.id);
    }
  };

  const handleTranslateCustomerMsg = async (msgId: string, text: string) => {
    if (!text.trim() || translatingMsgId) return;
    setTranslatingMsgId(msgId);
    try {
      const res = await translateFn({ data: { text, targetLocale: locale } });
      setTranslatedByMsgId((prev) => ({ ...prev, [msgId]: res.translatedText }));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : ui.translateFailed);
    } finally {
      setTranslatingMsgId(null);
    }
  };

  const handleSuggestSellerReply = async () => {
    if (!activeThread || aiSuggestLoading) return;
    const recentMsgs = activeThread.messages
      .filter((m) => m.text.trim().length > 0 && !parseInvoiceMessage(m.text))
      .slice(-15)
      .map((m) => ({
        role: m.senderRole,
        text: m.text.slice(0, 1000),
      }));
    if (recentMsgs.length === 0) {
      toast.info(ui.noMessagesToAnalyze);
      return;
    }
    setAiSuggestLoading(true);
    setAiSuggestion(null);
    try {
      const res = await suggestReplyFn({
        data: {
          token,
          shopName: sellerDisplayName,
          ...(activeThread.product?.code ? { productCode: activeThread.product.code } : {}),
          ...(activeThread.product?.name ? { productName: activeThread.product.name } : {}),
          ...(typeof activeThread.product?.unitPrice === "number"
            ? { productPrice: activeThread.product.unitPrice }
            : {}),
          messages: recentMsgs,
          locale,
        },
      });
      setAiSuggestion(res);
      if (res.suggestedReply) {
        setReplyDraft(res.suggestedReply);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : ui.aiSuggestFailed);
    } finally {
      setAiSuggestLoading(false);
    }
  };

  useEffect(() => {
    if (!activeThread) return;
    bottomRef.current?.scrollIntoView?.({ behavior: "smooth", block: "end" });
  }, [activeThread, activeThread?.messages.length]);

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
      toast.error(err instanceof Error ? err.message : ui.prepareImageFailed);
    } finally {
      setPreparingImage(false);
    }
  };

  const handleSendReply = (text: string) => {
    if (!activeThread) return;
    const clean = text.trim();
    const img = pendingImage ?? undefined;
    if ((!clean && !img) || replyMutation.isPending || preparingImage) return;
    replyMutation.mutate({ threadId: activeThread.id, text: clean, imageDataUrl: img });
  };

  const handleSubmitReply = (event: FormEvent) => {
    event.preventDefault();
    handleSendReply(replyDraft);
  };

  const handleSendInvoice = (event: FormEvent) => {
    event.preventDefault();
    if (!activeThread) return;
    const qty = Math.max(1, Math.floor(Number(invQuantity) || 1));
    const unit = Math.max(0, Number(invUnitPrice) || 0);
    const shipping = Math.max(0, Number(invShipping) || 0);
    const cleanProductName =
      invProductName.trim() || activeThread.product?.name || ui.customOrderFallback;

    const encoded = encodeInvoiceMessage({
      orderRef: `HM-${String(Date.now()).slice(-5)}`,
      productName: cleanProductName,
      ...(activeThread.product?.code ? { productCode: activeThread.product.code } : {}),
      quantity: qty,
      unitPrice: unit,
      shippingCost: shipping,
      ...(invNote.trim() ? { note: invNote.trim() } : {}),
      status: "pending",
      createdAt: new Date().toISOString(),
    });
    replyMutation.mutate({ threadId: activeThread.id, text: encoded });
    toast.success(ui.invoiceSentSuccess);
  };

  const handleMerchantAuth = async (event: FormEvent) => {
    event.preventDefault();
    setAuthError(null);
    setResetSent(false);
    setAuthSubmitting(true);
    try {
      if (forgotMode) {
        await requestPasswordReset(email, locale);
        setResetSent(true);
        toast.success(t("authResetLinkSent"));
      } else {
        await signInCustomer({ email, password, locale });
        setPassword("");
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : t("authGenericError"));
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleCopyUserId = async () => {
    if (!user?.id) return;
    try {
      await navigator.clipboard.writeText(user.id);
      toast.success(t("inboxUserIdCopied"));
    } catch {
      toast.error(t("authGenericError"));
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      queryClient.removeQueries({ queryKey: ["admin-chat-threads"] });
      queryClient.removeQueries({ queryKey: ["shop-owner-record"] });
      setSelectedThreadId(null);
      toast.success(t("authSignedOutToast"));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : t("authGenericError"));
    }
  };

  const invoiceSubtotal =
    Math.max(1, Number(invQuantity) || 1) * Math.max(0, Number(invUnitPrice) || 0);
  const invoiceGrandTotal = invoiceSubtotal + Math.max(0, Number(invShipping) || 0);

  const confirmedRefs = useMemo(() => {
    const set = new Set<string>();
    for (const msg of activeThread?.messages ?? []) {
      if (
        msg.senderRole === "customer" &&
        (msg.text.includes("تم تأكيد الطلب رقم #") ||
          (msg.text.startsWith("✓") && /#[A-Za-z0-9-]+/.test(msg.text)))
      ) {
        const match = /#([A-Za-z0-9-]+)/.exec(msg.text);
        if (match?.[1]) set.add(match[1]);
      }
    }
    return set;
  }, [activeThread?.messages]);

  return (
    <section className="mt-6 overflow-hidden rounded-3xl border border-gold/40 bg-card shadow-sm">
      <div className="flex items-center justify-between border-b border-gold/25 bg-ink px-4 py-3 text-champagne sm:px-5">
        <div className="flex items-center gap-2.5">
          <MessageCircle className="size-5 text-gold" />
          <h2 className="text-sm font-extrabold sm:text-base">{ui.headerTitle}</h2>
          {totalUnread > 0 && (
            <span
              data-testid="inbox-unread-counter"
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-extrabold text-white shadow-sm tabular-nums"
            >
              {totalUnread}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {isAuthorizedOwner && (
            <span className="text-[11px] text-champagne/75 tabular-nums">
              {threads.length} {ui.chatsCountSuffix}
            </span>
          )}
          {configured && user && (
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-1 rounded-full border border-gold/40 bg-white/5 px-2.5 py-1 text-[10px] font-bold text-champagne transition hover:border-gold hover:bg-white/15"
            >
              <LogOut className="size-3.5 text-gold" />
              <span>{t("authSignOutBtn")}</span>
            </button>
          )}
        </div>
      </div>

      {configured && (authLoading || (user && ownerCheckQuery.isLoading)) ? (
        <div className="grid min-h-[360px] place-items-center">
          <LoaderCircle className="size-7 animate-spin text-gold" />
        </div>
      ) : configured && !user ? (
        <div className="flex min-h-[360px] flex-col items-center justify-center px-4 py-8">
          <form
            onSubmit={(e) => void handleMerchantAuth(e)}
            className="w-full max-w-sm space-y-3 rounded-2xl border border-gold/30 bg-muted/20 p-5"
          >
            <div className="text-center">
              <h3 className="text-sm font-extrabold text-ink">
                {forgotMode ? t("authForgotPasswordTitle") : t("inboxMerchantSignInTitle")}
              </h3>
              <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                {forgotMode ? t("authForgotPasswordDesc") : t("inboxMerchantSignInDesc")}
              </p>
            </div>
            <Input
              type="email"
              required
              dir="ltr"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("authEmailPlaceholder")}
              className="h-10 rounded-xl border-gold/40 bg-background text-base sm:text-xs"
            />
            {!forgotMode && (
              <Input
                type="password"
                required
                dir="ltr"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("authPasswordLabel")}
                className="h-10 rounded-xl border-gold/40 bg-background text-base sm:text-xs"
              />
            )}
            {authError && (
              <p
                role="alert"
                className="rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-[11px] text-red-700"
              >
                {authError}
              </p>
            )}
            {resetSent && (
              <p
                role="status"
                className="rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-800"
              >
                {t("authResetLinkSent")}
              </p>
            )}
            <Button
              type="submit"
              disabled={authSubmitting}
              className="h-10 w-full rounded-full border border-gold bg-ink text-xs font-bold text-champagne hover:bg-ink/90"
            >
              {authSubmitting && <LoaderCircle className="me-2 size-4 animate-spin text-gold" />}
              {forgotMode ? t("authSendResetLinkBtn") : t("authTabSignIn")}
            </Button>
            <button
              type="button"
              onClick={() => {
                setForgotMode((prev) => !prev);
                setAuthError(null);
                setResetSent(false);
              }}
              className="block w-full text-center text-[11px] font-semibold text-gold hover:underline"
            >
              {forgotMode ? t("authBackToSignIn") : t("authForgotPasswordLink")}
            </button>
          </form>
        </div>
      ) : configured && !isAuthorizedOwner ? (
        <div className="flex min-h-[340px] flex-col items-center justify-center px-6 py-8 text-center">
          <span className="grid size-14 place-items-center rounded-full border border-gold/35 bg-champagne/20">
            <LockKeyhole className="size-6 text-gold" />
          </span>
          <h3 className="mt-4 text-sm font-bold text-ink">{t("inboxNotShopOwnerTitle")}</h3>
          <p className="mt-1 max-w-md text-xs leading-6 text-muted-foreground">
            {t("inboxNotShopOwnerDesc")}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 rounded-xl border border-gold/35 bg-muted/30 px-3 py-2">
            <code dir="ltr" className="font-mono text-xs text-ink">
              {user?.id}
            </code>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => void handleCopyUserId()}
              className="h-7 gap-1 rounded-full text-[11px]"
            >
              <Copy className="size-3" />
              {t("inboxCopyUserId")}
            </Button>
          </div>
          <p className="mt-2 text-[11px] text-muted-foreground">
            shop_id: <code dir="ltr">{effectiveShopId}</code>
          </p>
        </div>
      ) : inboxQuery.isLoading ? (
        <div className="grid min-h-[360px] place-items-center">
          <LoaderCircle className="size-7 animate-spin text-gold" />
        </div>
      ) : threads.length === 0 ? (
        <div className="flex min-h-[340px] flex-col items-center justify-center px-4 text-center">
          <span className="grid size-14 place-items-center rounded-full border border-gold/35 bg-champagne/20">
            <MessageCircle className="size-7 text-gold" />
          </span>
          <h3 className="mt-4 text-sm font-bold text-ink">{ui.emptyTitle}</h3>
          <p className="mt-1 max-w-sm text-xs leading-6 text-muted-foreground">{ui.emptyDesc}</p>
        </div>
      ) : (
        <div className="grid min-h-[500px] md:grid-cols-[320px_1fr]">
          {/* Conversations List */}
          <div
            className={cn(
              "divide-y divide-border overflow-y-auto border-e border-border md:block",
              activeThread ? "hidden" : "block",
            )}
          >
            {threads.map((thread) => {
              const lastMsg = thread.messages[thread.messages.length - 1];
              const lastIsInvoice = Boolean(lastMsg?.text && parseInvoiceMessage(lastMsg.text));
              const isActive = activeThread?.id === thread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => handleOpenThread(thread)}
                  className={cn(
                    "flex w-full items-start gap-3 p-3.5 text-start transition hover:bg-champagne/15",
                    isActive && "border-s-2 border-s-gold bg-champagne/25",
                  )}
                >
                  {thread.product?.image ? (
                    <img
                      src={thread.product.image}
                      alt={thread.product.name}
                      className="size-12 shrink-0 rounded-xl border border-gold/35 object-cover"
                    />
                  ) : (
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-gold/35 bg-ink text-champagne">
                      <UserRound className="size-5 text-gold" />
                    </span>
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-extrabold text-ink">
                        {thread.customerName}
                      </p>
                      <span className="shrink-0 text-[10px] text-muted-foreground tabular-nums">
                        {lastMsg ? formatChatTime(lastMsg.createdAt, locale) : ""}
                      </span>
                    </div>
                    {thread.product && (
                      <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] font-bold text-gold">
                        <Package className="size-3 shrink-0" />
                        <span className="truncate">{thread.product.name}</span>
                        <span dir="ltr" className="shrink-0 opacity-80">
                          ({thread.product.code})
                        </span>
                      </p>
                    )}
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <p className="truncate text-[11px] text-muted-foreground">
                        {lastIsInvoice
                          ? ui.invoicePreview
                          : lastMsg
                            ? lastMsg.text || (lastMsg.imageUrl ? ui.photoPreview : "")
                            : ""}
                      </p>
                      {thread.unreadBySeller > 0 && (
                        <span className="inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full bg-red-600 px-1.5 text-[10px] font-extrabold text-white tabular-nums">
                          {thread.unreadBySeller}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Conversation Pane */}
          <div
            className={cn("flex min-h-[500px] flex-col", activeThread ? "flex" : "hidden md:flex")}
          >
            {!activeThread ? (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center text-muted-foreground">
                <MessageCircle className="size-8 text-gold/70" />
                <p className="mt-2 text-xs font-semibold">{ui.selectThreadHint}</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 border-b bg-muted/40 px-4 py-3">
                  <button
                    type="button"
                    aria-label={ui.backToListAria}
                    onClick={() => setSelectedThreadId(null)}
                    className="grid size-8 shrink-0 place-items-center rounded-full border bg-background md:hidden"
                  >
                    <BackIcon className="size-4" />
                  </button>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/45 bg-ink text-champagne">
                    <UserRound className="size-5 text-gold" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold text-ink">
                      {activeThread.customerName}
                    </p>
                    <p className="flex items-center gap-1.5 text-[10.5px] text-emerald-600 font-semibold">
                      <span className="size-1.5 rounded-full bg-emerald-500" />
                      <span>{ui.onlineInMall}</span>
                    </p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    data-testid="toggle-invoice-builder-btn"
                    onClick={() => setInvoiceOpen((prev) => !prev)}
                    className="h-8 shrink-0 gap-1.5 rounded-full border border-gold bg-ink px-3 text-[11px] font-bold text-champagne hover:bg-ink/90"
                  >
                    <Receipt className="size-3.5 text-gold" />
                    <span>{invoiceOpen ? ui.closeInvoiceBtn : ui.createInvoiceBtn}</span>
                  </Button>
                </div>

                {/* Automatic Pinned Product Card in Seller Chat */}
                {activeThread.product && (
                  <div className="flex shrink-0 items-center gap-3 border-b border-gold/30 bg-gradient-to-l from-champagne/30 via-champagne/15 to-background px-4 py-2.5">
                    {activeThread.product.image ? (
                      <img
                        src={activeThread.product.image}
                        alt={activeThread.product.name}
                        className="size-12 shrink-0 rounded-xl border-2 border-gold/50 object-cover"
                      />
                    ) : (
                      <div className="grid size-12 shrink-0 place-items-center rounded-xl border border-gold/40 bg-muted">
                        <Package className="size-5 text-gold" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-extrabold text-gold">{ui.topicProductLabel}</p>
                      <p className="truncate text-xs font-extrabold text-ink">
                        {activeThread.product.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground">
                        <span dir="ltr" className="font-mono font-semibold">
                          {activeThread.product.code}
                        </span>
                        {typeof activeThread.product.unitPrice === "number" &&
                        activeThread.product.unitPrice > 0
                          ? ` • ${formatMarketPrice(activeThread.product.unitPrice, "DZD", locale)}`
                          : ""}
                      </p>
                    </div>
                  </div>
                )}

                {/* Messages Stream */}
                <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto bg-muted/20 p-4">
                  {activeThread.messages.map((msg) => {
                    const isSeller = msg.senderRole === "seller";
                    const safeImg = isSafeChatImageSrc(msg.imageUrl) ? msg.imageUrl : undefined;
                    const invoice = msg.text ? parseInvoiceMessage(msg.text) : null;

                    return (
                      <div
                        key={msg.id}
                        className={cn("flex flex-col", isSeller ? "items-start" : "items-end")}
                      >
                        {invoice ? (
                          <ChatInvoiceCard
                            invoice={invoice}
                            viewerRole="seller"
                            confirmed={confirmedRefs.has(invoice.orderRef)}
                          />
                        ) : (
                          <div
                            className={cn(
                              "max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-6 shadow-xs",
                              isSeller
                                ? "rounded-ts-sm bg-ink text-champagne"
                                : "rounded-te-sm border border-gold/35 bg-card text-foreground",
                            )}
                          >
                            <p className="mb-0.5 text-[10px] font-bold text-gold">
                              {isSeller ? ui.youSeller : msg.senderName}
                            </p>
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
                                  alt={ui.customerPhotoAlt}
                                  className="max-h-56 w-full rounded-xl object-cover transition hover:opacity-95"
                                />
                              </button>
                            )}
                            {msg.text && (
                              <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                            )}
                            {!isSeller && msg.text && translatedByMsgId[msg.id] && (
                              <p className="mt-1.5 border-t border-gold/25 pt-1.5 text-[11px] font-medium text-ink">
                                {translatedByMsgId[msg.id]}
                              </p>
                            )}
                          </div>
                        )}
                        <span className="mt-1 flex items-center gap-1.5 px-1 text-[10px] text-muted-foreground tabular-nums">
                          <span>{formatChatTime(msg.createdAt, locale)}</span>
                          {!isSeller && msg.text && !invoice && (
                            <button
                              type="button"
                              disabled={translatingMsgId === msg.id}
                              onClick={() => void handleTranslateCustomerMsg(msg.id, msg.text)}
                              className="inline-flex items-center gap-0.5 font-bold text-gold hover:underline disabled:opacity-50"
                            >
                              {translatingMsgId === msg.id ? (
                                <LoaderCircle className="size-3 animate-spin" />
                              ) : (
                                <Languages className="size-3" />
                              )}
                              <span>
                                {translatedByMsgId[msg.id] ? ui.translatedLabel : ui.translateBtn}
                              </span>
                            </button>
                          )}
                          {isSeller && (
                            <CheckCheck
                              data-testid="seller-read-receipt"
                              aria-label={ui.readReceiptAria}
                              className="size-3.5 text-sky-500"
                            />
                          )}
                        </span>
                      </div>
                    );
                  })}
                  <div ref={bottomRef} />
                </div>

                {/* Inline Interactive Invoice Builder */}
                {invoiceOpen && (
                  <form
                    onSubmit={handleSendInvoice}
                    data-testid="chat-invoice-builder"
                    className="space-y-3 border-t-2 border-gold/55 bg-champagne/20 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="flex items-center gap-1.5 text-xs font-extrabold text-ink">
                        <Receipt className="size-4 text-gold" />
                        <span>{ui.invoiceBuilderTitle}</span>
                      </p>
                      <button
                        type="button"
                        onClick={() => setInvoiceOpen(false)}
                        className="grid size-6 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20"
                        aria-label={ui.closeAria}
                      >
                        <X className="size-3.5" />
                      </button>
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      <div className="space-y-1 sm:col-span-2">
                        <Label htmlFor="inv-name" className="text-[11px] font-bold">
                          {ui.invProductLabel}
                        </Label>
                        <Input
                          id="inv-name"
                          required
                          value={invProductName}
                          onChange={(e) => setInvProductName(e.target.value)}
                          placeholder={ui.invProductPlaceholder}
                          className="h-9 bg-background text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="inv-qty" className="text-[11px] font-bold">
                          {ui.invQtyLabel}
                        </Label>
                        <Input
                          id="inv-qty"
                          type="number"
                          min={1}
                          required
                          dir="ltr"
                          value={invQuantity}
                          onChange={(e) => setInvQuantity(e.target.value)}
                          className="h-9 bg-background text-xs tabular-nums"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="inv-price" className="text-[11px] font-bold">
                          {ui.invUnitPriceLabel}
                        </Label>
                        <Input
                          id="inv-price"
                          type="number"
                          min={0}
                          required
                          dir="ltr"
                          value={invUnitPrice}
                          onChange={(e) => setInvUnitPrice(e.target.value)}
                          className="h-9 bg-background text-xs tabular-nums"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="inv-ship" className="text-[11px] font-bold">
                          {ui.invShippingLabel}
                        </Label>
                        <Input
                          id="inv-ship"
                          type="number"
                          min={0}
                          dir="ltr"
                          value={invShipping}
                          onChange={(e) => setInvShipping(e.target.value)}
                          className="h-9 bg-background text-xs tabular-nums"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="inv-note" className="text-[11px] font-bold">
                          {ui.invNoteLabel}
                        </Label>
                        <Input
                          id="inv-note"
                          value={invNote}
                          onChange={(e) => setInvNote(e.target.value)}
                          placeholder={ui.invNotePlaceholder}
                          className="h-9 bg-background text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gold/30 pt-2.5">
                      <p className="text-xs font-extrabold text-ink">
                        {ui.invTotalPrefix}{" "}
                        <span className="text-gold tabular-nums">
                          {formatMarketPrice(invoiceGrandTotal, "DZD", locale)}
                        </span>
                      </p>
                      <Button
                        type="submit"
                        disabled={replyMutation.isPending}
                        className="h-9 rounded-full border border-gold bg-ink px-4 text-xs font-extrabold text-champagne hover:bg-ink/90"
                      >
                        <Send className="size-3.5 text-gold" />
                        <span>{ui.invSendBtn}</span>
                      </Button>
                    </div>
                  </form>
                )}

                {/* Quick Replies + Composer */}
                <div className="space-y-2 border-t bg-card p-3">
                  {aiSuggestion && (
                    <div
                      data-testid="inbox-ai-suggestion-box"
                      className="space-y-2 rounded-2xl border border-gold/45 bg-champagne/20 p-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-ink">
                          <Sparkles className="size-3.5 text-gold" />
                          <span>{ui.aiSuggestionTitle}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => setAiSuggestion(null)}
                          className="grid size-5 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20"
                          aria-label={ui.closeAria}
                        >
                          <X className="size-3" />
                        </button>
                      </div>
                      {aiSuggestion.quickReplies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {aiSuggestion.quickReplies.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setReplyDraft(opt)}
                              className="rounded-full border border-gold/40 bg-background px-2.5 py-0.5 text-[10px] font-bold text-ink hover:bg-gold/20"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}
                      {aiSuggestion.invoiceSuggestion && (
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => {
                            const s = aiSuggestion.invoiceSuggestion!;
                            setInvProductName(s.productName);
                            setInvQuantity(String(s.quantity));
                            setInvUnitPrice(String(s.unitPrice));
                            setInvShipping(String(s.shippingCost));
                            setInvNote(s.note);
                            setInvoiceOpen(true);
                          }}
                          className="h-7 rounded-full border border-gold bg-ink px-3 text-[10px] font-extrabold text-champagne hover:bg-ink/90"
                        >
                          <Receipt className="size-3 text-gold" />
                          <span>{ui.aiPrepareInvoiceBtn}</span>
                        </Button>
                      )}
                    </div>
                  )}

                  <div className="scrollbar-none flex items-center gap-1.5 overflow-x-auto pb-1">
                    <button
                      type="button"
                      disabled={aiSuggestLoading || replyMutation.isPending}
                      data-testid="inbox-ai-suggest-btn"
                      onClick={() => void handleSuggestSellerReply()}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold bg-ink px-3 py-1 text-[10px] font-extrabold text-champagne transition hover:bg-ink/90 disabled:opacity-50"
                    >
                      {aiSuggestLoading ? (
                        <LoaderCircle className="size-3 animate-spin text-gold" />
                      ) : (
                        <Sparkles className="size-3 text-gold" />
                      )}
                      <span>{ui.aiSuggestBtn}</span>
                    </button>
                    {quickReplies.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        disabled={replyMutation.isPending}
                        onClick={() => handleSendReply(prompt)}
                        className="shrink-0 rounded-full border border-gold/45 bg-champagne/20 px-2.5 py-1 text-[10px] font-bold text-ink transition hover:bg-champagne/45 disabled:opacity-50"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                  {pendingImage && (
                    <div className="flex items-center gap-2 rounded-2xl border border-gold/40 bg-champagne/20 p-2">
                      <img
                        src={pendingImage}
                        alt={ui.readyPhotoAlt}
                        className="size-12 shrink-0 rounded-xl border border-gold/35 object-cover"
                      />
                      <p className="min-w-0 flex-1 text-[11px] font-bold text-ink">
                        {ui.attachedPhotoHint}
                      </p>
                      <button
                        type="button"
                        aria-label={ui.removePhotoAria}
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
                    aria-label={t("inboxAttachPhoto")}
                    onChange={(e) => {
                      void handleFileSelected(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                  />
                  <form onSubmit={handleSubmitReply} className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={preparingImage || replyMutation.isPending}
                      onClick={() => fileInputRef.current?.click()}
                      aria-label={t("inboxAttachPhoto")}
                      title={t("inboxAttachPhoto")}
                      className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/50 bg-champagne/20 text-ink transition hover:bg-champagne/45 disabled:opacity-50"
                    >
                      {preparingImage ? (
                        <LoaderCircle className="size-4 animate-spin text-gold" />
                      ) : (
                        <Camera className="size-4 text-gold" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInvoiceOpen((prev) => !prev)}
                      aria-label={ui.invoiceTriggerAria}
                      title={ui.invoiceTriggerAria}
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full border transition",
                        invoiceOpen
                          ? "border-gold bg-ink text-gold"
                          : "border-gold/50 bg-champagne/20 text-ink hover:bg-champagne/45",
                      )}
                    >
                      <Receipt className="size-4 text-gold" />
                    </button>
                    <Input
                      value={replyDraft}
                      onChange={(e) => setReplyDraft(e.target.value)}
                      placeholder={ui.replyPlaceholder}
                      aria-label={ui.replyPlaceholder}
                      disabled={replyMutation.isPending}
                      className="h-10 flex-1 rounded-full border-gold/40 bg-background px-4 text-base sm:text-xs"
                    />
                    <Button
                      type="submit"
                      disabled={
                        (!replyDraft.trim() && !pendingImage) ||
                        replyMutation.isPending ||
                        preparingImage
                      }
                      className="h-10 rounded-full border border-gold/60 bg-ink px-4 text-xs font-bold text-champagne hover:bg-ink/90"
                    >
                      {replyMutation.isPending ? (
                        <LoaderCircle className="size-4 animate-spin text-gold" />
                      ) : (
                        <Send className="size-4 text-gold" />
                      )}
                      {ui.sendBtn}
                    </Button>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      {zoomImageUrl && (
        <div
          role="dialog"
          aria-label={ui.previewDialogAria}
          onClick={() => setZoomImageUrl(null)}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4"
        >
          <button
            type="button"
            aria-label={ui.closePreviewAria}
            onClick={() => setZoomImageUrl(null)}
            className="absolute start-4 top-4 grid size-10 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="size-5" />
          </button>
          <img
            src={zoomImageUrl}
            alt={ui.fullPhotoAlt}
            className="max-h-[90vh] max-w-[92vw] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
