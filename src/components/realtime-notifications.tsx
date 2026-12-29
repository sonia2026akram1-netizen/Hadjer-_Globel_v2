import { Bell, MessageCircle, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  playNotificationChime,
  requestBrowserNotificationPermission,
  showBrowserNotification,
} from "@/lib/notifications";
import { SEARCH_ACTIVITY_EVENT, SEARCH_SUBMITTED_EVENT } from "@/lib/smart-search-match";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-chat";
import type { AppLocale } from "@/lib/translations";
import { useLanguage } from "./language-provider";

const NOTIF_COPY: Record<
  AppLocale,
  {
    brand: string;
    enabledBody: string;
    newUser: string;
    newMessageDefault: string;
    newMsgFrom: string;
    newMsgTitle: string;
    orderFallback: string;
    mallFallback: string;
    newOrderPrefix: string;
    newOrderBody: (shop: string, amount: string | number) => string;
    newOrderBanner: string;
    orderLabel: string;
    bannerAria: string;
    enableTitle: string;
    enableDesc: string;
    allowBtn: string;
    laterBtn: string;
    closeAria: string;
  }
> = {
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
    enableDesc:
      "احصل على تنبيهات صوتية ومنبثقة فور وصول أي رسالة من البائع أو طلب شراء جديد، حتى في الخلفية.",
    allowBtn: "السماح بالإشعارات",
    laterBtn: "لاحقاً",
    closeAria: "إغلاق التنبيه",
  },
  fr: {
    brand: "Hadjer Global Mall",
    enabledBody:
      "Notifications instantanées activées ! Vous recevrez les alertes de messages et commandes.",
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
    enableDesc:
      "Recevez des alertes sonores et visuelles dès l'arrivée d'un message vendeur ou d'une nouvelle commande.",
    allowBtn: "Autoriser",
    laterBtn: "Plus tard",
    closeAria: "Fermer l'alerte",
  },
  en: {
    brand: "Hadjer Global Mall",
    enabledBody:
      "Instant notifications enabled! You'll get seller message and order alerts right away.",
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
    enableDesc:
      "Get audio and popup alerts as soon as a seller replies or a new order arrives, even in the background.",
    allowBtn: "Allow notifications",
    laterBtn: "Later",
    closeAria: "Close notification",
  },
  tr: {
    brand: "Hadjer Global Mall",
    enabledBody:
      "Anlık bildirimler etkinleştirildi! Mesaj ve sipariş uyarılarını hemen alacaksınız.",
    newUser: "Yeni kullanıcı",
    newMessageDefault: "Yeni bir sohbet mesajınız var",
    newMsgFrom: "Yeni mesaj:",
    newMsgTitle: "Hadjer Mall'da yeni mesaj",
    orderFallback: "Sipariş",
    mallFallback: "Mağaza",
    newOrderPrefix: "Yeni satın alma siparişi #",
    newOrderBody: (shop, amount) =>
      `${shop} mağazası için ${amount} DZD tutarında yeni sipariş alındı`,
    newOrderBanner: "Mağazada yeni sipariş 🌍",
    orderLabel: "Sipariş #",
    bannerAria: "Anlık bildirimleri etkinleştir",
    enableTitle: "Anlık Bildirimleri Etkinleştir",
    enableDesc:
      "Satıcıdan mesaj veya yeni sipariş geldiğinde arka planda bile sesli ve açılır bildirim alın.",
    allowBtn: "Bildirimlere izin ver",
    laterBtn: "Daha sonra",
    closeAria: "Bildirimi kapat",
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
    closeAria: "关闭提醒",
  },
};

export function RealtimeNotifications() {
  const { locale, dir } = useLanguage();
  const copy = NOTIF_COPY[locale];
  const [permissionBannerOpen, setPermissionBannerOpen] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [lastMessageId, setLastMessageId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const checkQueryInUrl = () => {
      try {
        const params = new URLSearchParams(window.location.search);
        return Boolean(params.get("q")?.trim());
      } catch {
        return false;
      }
    };
    if (checkQueryInUrl()) {
      setSearchActive(true);
    }

    const handleActivity = (event: Event) => {
      const custom = event as CustomEvent<{ active?: boolean }>;
      setSearchActive(Boolean(custom.detail?.active) || checkQueryInUrl());
    };
    const handleSubmitted = () => {
      setSearchActive(true);
      setPermissionBannerOpen(false);
    };

    window.addEventListener(SEARCH_ACTIVITY_EVENT, handleActivity);
    window.addEventListener(SEARCH_SUBMITTED_EVENT, handleSubmitted);
    return () => {
      window.removeEventListener(SEARCH_ACTIVITY_EVENT, handleActivity);
      window.removeEventListener(SEARCH_SUBMITTED_EVENT, handleSubmitted);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("Notification" in window)) return;
    if (Notification.permission === "default") {
      const timer = window.setTimeout(() => {
        const hasQuery = (() => {
          try {
            return Boolean(new URLSearchParams(window.location.search).get("q")?.trim());
          } catch {
            return false;
          }
        })();
        if (!hasQuery) {
          setPermissionBannerOpen(true);
        }
      }, 3500);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const handleAllowNotifications = async () => {
    const perm = await requestBrowserNotificationPermission();
    setPermissionBannerOpen(false);
    if (perm === "granted") {
      showBrowserNotification(copy.brand, {
        body: copy.enabledBody,
      });
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured() || typeof window === "undefined") return;

    const channel = supabase
      .channel("global-realtime-notifications")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_messages" },
        (payload) => {
          const newMsg = payload.new as {
            id?: string;
            sender_name?: string;
            body?: string;
            sender_role?: string;
          };
          if (!newMsg || newMsg.id === lastMessageId) return;
          if (newMsg.sender_role === "customer" || newMsg.sender_role === "seller") {
            setLastMessageId(newMsg.id ?? null);
            playNotificationChime();
            const sender = newMsg.sender_name || copy.newUser;
            const text = newMsg.body || copy.newMessageDefault;
            showBrowserNotification(`${copy.newMsgFrom} ${sender}`, { body: text });

            toast.custom(
              (t) => (
                <div
                  dir={dir}
                  className="flex items-start gap-3 rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl"
                >
                  <div className="grid size-9 shrink-0 place-items-center rounded-full bg-gold text-ink">
                    <MessageCircle className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-gold">{copy.newMsgTitle}</p>
                    <p className="mt-0.5 text-sm font-semibold">{sender}</p>
                    <p className="mt-1 text-xs text-champagne/85 line-clamp-2">{text}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={copy.closeAria}
                    onClick={() => toast.dismiss(t)}
                    className="rounded-full p-1 text-champagne/70 hover:text-champagne"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ),
              { duration: 5000, position: "top-center" },
            );
          }
        },
      )
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "orders" }, (payload) => {
        const newOrder = payload.new as {
          order_number?: string;
          shop_name?: string;
          total_amount?: number;
        };
        if (!newOrder) return;
        playNotificationChime();
        const title = `${copy.newOrderPrefix}${newOrder.order_number ?? copy.orderFallback}`;
        const body = copy.newOrderBody(
          newOrder.shop_name ?? copy.mallFallback,
          newOrder.total_amount ?? "",
        );
        showBrowserNotification(title, { body });

        toast.custom(
          (t) => (
            <div
              dir={dir}
              className="flex items-start gap-3 rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl"
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <ShoppingBag className="size-5 text-gold" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-gold">{copy.newOrderBanner}</p>
                <p className="mt-0.5 text-sm font-semibold">
                  {copy.orderLabel}
                  {newOrder.order_number}
                </p>
                <p className="mt-1 text-xs text-champagne/85">
                  {newOrder.shop_name} • {newOrder.total_amount} DZD
                </p>
              </div>
              <button
                type="button"
                aria-label={copy.closeAria}
                onClick={() => toast.dismiss(t)}
                className="rounded-full p-1 text-champagne/70 hover:text-champagne"
              >
                <X className="size-4" />
              </button>
            </div>
          ),
          { duration: 6000, position: "top-center" },
        );
      })
      .subscribe();

    return () => {
      void supabase.removeChannel(channel);
    };
  }, [lastMessageId, copy, dir]);

  if (!permissionBannerOpen || searchActive) return null;

  return (
    <aside
      dir={dir}
      data-testid="notification-permission-banner"
      aria-label={copy.bannerAria}
      className="fixed bottom-4 start-4 z-30 max-w-[92vw] sm:max-w-sm rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl animate-in slide-in-from-bottom-5"
    >
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
          <Bell className="size-5 animate-bounce" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-bold text-gold">{copy.enableTitle}</h4>
          <p className="mt-1 text-xs leading-relaxed text-champagne/90">{copy.enableDesc}</p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleAllowNotifications}
              className="rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-ink hover:bg-gold/90 transition-colors"
            >
              {copy.allowBtn}
            </button>
            <button
              type="button"
              onClick={() => setPermissionBannerOpen(false)}
              className="rounded-full border border-gold/30 px-3 py-1.5 text-xs font-medium text-champagne/80 hover:text-champagne"
            >
              {copy.laterBtn}
            </button>
          </div>
        </div>
        <button
          type="button"
          aria-label={copy.closeAria}
          onClick={() => setPermissionBannerOpen(false)}
          className="rounded-full p-1 text-champagne/60 hover:text-champagne"
        >
          <X className="size-4" />
        </button>
      </div>
    </aside>
  );
}
