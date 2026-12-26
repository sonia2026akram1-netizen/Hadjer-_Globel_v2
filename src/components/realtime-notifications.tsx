import { Bell, MessageCircle, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  playNotificationChime,
  requestBrowserNotificationPermission,
  showBrowserNotification,
} from "@/lib/notifications";
import { supabase } from "@/integrations/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase-chat";

export function RealtimeNotifications() {
  const [permissionBannerOpen, setPermissionBannerOpen] = useState(false);
  const [lastMessageId, setLastMessageId] = useState<string | null>(null);

  useEffect(() => {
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
    if (perm === "granted") {
      showBrowserNotification("هاجر مول العالمي", {
        body: "تم تفعيل الإشعارات الفورية بنجاح! ستصلك تنبيهات الرسائل والطلبات فوراً.",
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
            const sender = newMsg.sender_name || "مستخدم جديد";
            const text = newMsg.body || "لديك رسالة جديدة في المحادثة";
            showBrowserNotification(`رسالة جديدة من ${sender}`, { body: text });

            toast.custom(
              (t) => (
                <div className="flex items-start gap-3 rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl">
                  <div className="grid size-9 shrink-0 place-items-center rounded-full bg-gold text-ink">
                    <MessageCircle className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-gold">رسالة جديدة في هاجر مول</p>
                    <p className="mt-0.5 text-sm font-semibold">{sender}</p>
                    <p className="mt-1 text-xs text-champagne/85 line-clamp-2">{text}</p>
                  </div>
                  <button
                    type="button"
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
        const title = `طلب شراء جديد #${newOrder.order_number ?? "الطلب"}`;
        const body = `تم استلام طلب جديد لمتجر ${newOrder.shop_name ?? "المول"} بقيمة ${newOrder.total_amount ?? ""} دج`;
        showBrowserNotification(title, { body });

        toast.custom(
          (t) => (
            <div className="flex items-start gap-3 rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl">
              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <ShoppingBag className="size-5 text-gold" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-gold">طلب شراء جديد في المول 🌍</p>
                <p className="mt-0.5 text-sm font-semibold">الطلب #{newOrder.order_number}</p>
                <p className="mt-1 text-xs text-champagne/85">
                  {newOrder.shop_name} • {newOrder.total_amount} دج
                </p>
              </div>
              <button
                type="button"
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
  }, [lastMessageId]);

  if (!permissionBannerOpen) return null;

  return (
    <aside
      aria-label="طلب تفعيل الإشعارات الفورية"
      className="fixed bottom-4 start-4 z-50 max-w-sm rounded-2xl border border-gold/60 bg-ink p-4 text-champagne shadow-2xl animate-in slide-in-from-bottom-5"
    >
      <div className="flex items-start gap-3">
        <div className="grid size-10 shrink-0 place-items-center rounded-full bg-gold/20 text-gold">
          <Bell className="size-5 animate-bounce" />
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-bold text-gold">تفعيل الإشعارات الفورية</h4>
          <p className="mt-1 text-xs leading-relaxed text-champagne/90">
            احصل على تنبيهات صوتية ومنبثقة فور وصول أي رسالة من البائع أو طلب شراء جديد، حتى في
            الخلفية.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleAllowNotifications}
              className="rounded-full bg-gold px-4 py-1.5 text-xs font-bold text-ink hover:bg-gold/90 transition-colors"
            >
              السماح بالإشعارات
            </button>
            <button
              type="button"
              onClick={() => setPermissionBannerOpen(false)}
              className="rounded-full border border-gold/30 px-3 py-1.5 text-xs font-medium text-champagne/80 hover:text-champagne"
            >
              لاحقاً
            </button>
          </div>
        </div>
        <button
          type="button"
          aria-label="إغلاق التنبيه"
          onClick={() => setPermissionBannerOpen(false)}
          className="rounded-full p-1 text-champagne/60 hover:text-champagne"
        >
          <X className="size-4" />
        </button>
      </div>
    </aside>
  );
}
