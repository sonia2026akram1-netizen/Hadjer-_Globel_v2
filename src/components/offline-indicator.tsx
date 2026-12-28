import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "@/hooks/use-pwa";
import { useLanguage } from "./language-provider";

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { locale, dir, t } = useLanguage();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      lang={locale}
      dir={dir}
      data-testid="offline-indicator"
      className="fixed bottom-4 start-4 z-40 flex items-center gap-2 rounded-full border border-gold/60 bg-ink px-3.5 py-2 text-xs font-semibold text-champagne shadow-lg"
    >
      <WifiOff className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
      <span>{t("offlineModeBanner")}</span>
    </div>
  );
}
