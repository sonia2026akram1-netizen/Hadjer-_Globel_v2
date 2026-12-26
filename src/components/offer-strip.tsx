import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useLanguage } from "./language-provider";

export function OfferStrip() {
  const { t } = useLanguage();
  const offer = t("offerBanner");
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(preference.matches);
      setPlaying(!preference.matches);
    };
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  return (
    <div
      className="flex h-9 items-center gap-2 overflow-hidden bg-ink px-3 text-ink-foreground"
      aria-label={offer}
    >
      <div className="min-w-0 flex-1 overflow-hidden">
        <div
          className="offer-track flex w-max items-center whitespace-nowrap text-xs font-medium sm:text-sm"
          style={{ animationPlayState: playing && !reduced ? "running" : "paused" }}
        >
          <span className="shrink-0 pe-10">{offer}</span>
          <span className="shrink-0 pe-10" aria-hidden="true">
            {offer}
          </span>
        </div>
      </div>
      <button
        type="button"
        disabled={reduced}
        aria-label={reduced ? "animation paused" : playing ? "pause" : "play"}
        onClick={() => setPlaying((current) => !current)}
        className="grid size-7 shrink-0 place-items-center rounded-full border border-ink-foreground/40 hover:bg-ink-foreground/10"
      >
        {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
      </button>
    </div>
  );
}
