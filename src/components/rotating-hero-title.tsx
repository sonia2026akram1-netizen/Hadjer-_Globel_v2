import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const titles = [
  "أناقة منزلكِ وإطلالتكِ في مكان واحد",
  "تشكيلة متكاملة من الأزياء، التجميل، والأواني",
  "جودة مختارة وأسعار جملة تخدم تجارتكِ",
];

export function RotatingHeroTitle() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPlaying(!preference.matches);
    const stopForReducedMotion = () => {
      if (preference.matches) setPlaying(false);
    };
    preference.addEventListener("change", stopForReducedMotion);
    return () => preference.removeEventListener("change", stopForReducedMotion);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % titles.length), 3000);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <>
      <h1 className="grid text-[2.1rem] font-semibold leading-[1.4] tracking-tight text-ink sm:text-5xl lg:text-[3.1rem] lg:leading-[1.4]">
        {titles.map((title, index) => (
          <span
            key={title}
            aria-hidden={active !== index}
            className={cn(
              "col-start-1 row-start-1 transition-[opacity,transform] duration-700 ease-in-out motion-reduce:transition-none",
              active === index
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0",
            )}
          >
            {title}
          </span>
        ))}
      </h1>
      <div className="mt-4 flex items-center justify-center gap-3 lg:justify-start">
        <span className="gold-line h-px w-16" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-[10px] text-muted-foreground transition-colors hover:bg-champagne/30 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          {playing ? (
            <Pause className="size-3" aria-hidden="true" />
          ) : (
            <Play className="size-3" aria-hidden="true" />
          )}
          {playing ? "إيقاف تبديل العنوان" : "تشغيل تبديل العنوان"}
        </button>
      </div>
    </>
  );
}
