import { useState } from "react";
import { Download } from "lucide-react";
import { usePWAInstall } from "@/hooks/use-pwa";
import { useLanguage } from "./language-provider";
import { Button } from "./ui/button";

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t } = useLanguage();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => void install()}
        data-testid="pwa-install-btn"
        className="mt-4 h-9 gap-1.5 rounded-full border-gold/60 bg-ink px-4 text-xs font-semibold text-champagne hover:bg-ink/90"
      >
        <Download className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
        <span>{t("installAppBtn")}</span>
      </Button>
    );
  }

  if (isIOS) {
    return (
      <>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() => setShowIOSGuide(true)}
          data-testid="pwa-install-ios-btn"
          className="mt-4 h-9 gap-1.5 rounded-full border-gold/60 bg-ink px-4 text-xs font-semibold text-champagne hover:bg-ink/90"
        >
          <Download className="size-3.5 shrink-0 text-gold" aria-hidden="true" />
          <span>{t("installIosBtn")}</span>
        </Button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-gold/40 bg-background p-6 text-start shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <h3 id="ios-install-title" className="text-base font-bold text-foreground">
                {t("installIosTitle")}
              </h3>
              <ol className="mt-3 list-decimal space-y-2 ps-5 text-sm leading-6 text-muted-foreground">
                <li>{t("installIosStep1")}</li>
                <li>{t("installIosStep2")}</li>
              </ol>
              <Button
                type="button"
                className="mt-5 w-full rounded-full bg-ink text-champagne hover:bg-ink/90"
                onClick={() => setShowIOSGuide(false)}
              >
                {t("closeBtn")}
              </Button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
