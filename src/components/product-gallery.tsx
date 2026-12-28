import { useRef, useState } from "react";
import type { AppLocale } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { useLanguage } from "./language-provider";

const GALLERY_COPY: Record<
  AppLocale,
  { viewDetails: string; photo: string; fabricDetails: string }
> = {
  ar: { viewDetails: "عرض تفاصيل", photo: "صورة", fabricDetails: "تفاصيل القماش" },
  fr: { viewDetails: "Voir les détails", photo: "Photo", fabricDetails: "Détails du tissu" },
  en: { viewDetails: "View details", photo: "Photo", fabricDetails: "Fabric details" },
  tr: { viewDetails: "Detayları gör", photo: "Fotoğraf", fabricDetails: "Kumaş detayları" },
  zh: { viewDetails: "查看详情", photo: "图片", fabricDetails: "面料细节" },
};

export function ProductGallery({
  images,
  name,
  detailed = false,
  onImageClick,
}: {
  images: string[];
  name: string;
  detailed?: boolean;
  onImageClick?: () => void;
}) {
  const { locale } = useLanguage();
  const copy = GALLERY_COPY[locale];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const safeImages = images.length > 0 ? images : [""];
  const slides =
    safeImages.length > 1
      ? safeImages.map((src) => ({ src, zoom: false }))
      : [
          { src: safeImages[0]!, zoom: false },
          { src: safeImages[0]!, zoom: true },
        ];

  return (
    <div className="group/gallery relative overflow-hidden bg-muted">
      <div
        ref={scrollRef}
        className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        onScroll={(event) => {
          const element = event.currentTarget;
          if (!element.clientWidth) return;
          const index = Math.min(
            slides.length - 1,
            Math.round(Math.abs(element.scrollLeft) / element.clientWidth),
          );
          setActive(index);
        }}
      >
        {slides.map((slide, index) => {
          const showFallback = !slide.src || failed[slide.src];
          return (
            <button
              key={`${slide.src}-${index}`}
              type="button"
              aria-label={
                onImageClick
                  ? `${copy.viewDetails} ${name}`
                  : `${name} — ${copy.photo} ${index + 1}`
              }
              onClick={onImageClick}
              tabIndex={onImageClick ? 0 : -1}
              className="relative block w-full shrink-0 snap-center overflow-hidden text-start"
            >
              {!showFallback ? (
                <img
                  src={slide.src}
                  alt={`${name}${slide.zoom ? ` — ${copy.fabricDetails}` : ""}`}
                  width={576}
                  height={720}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setFailed((current) => ({ ...current, [slide.src]: true }))}
                  className={cn(
                    "aspect-[4/5] w-full object-cover transition-transform duration-500",
                    slide.zoom
                      ? "scale-[1.7] object-[50%_35%]"
                      : detailed
                        ? "hover:scale-[1.025]"
                        : "group-hover:scale-[1.025]",
                  )}
                />
              ) : (
                <span className="grid aspect-[4/5] w-full place-items-center bg-gradient-to-br from-champagne/40 to-muted px-4 text-center text-xs font-medium text-muted-foreground">
                  {name}
                </span>
              )}
              {slide.zoom && !showFallback && (
                <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-[9px] text-white backdrop-blur-sm">
                  {copy.fabricDetails}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="pointer-events-none absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/15 px-2 py-1.5 backdrop-blur-sm">
        {slides.map((_, index) => (
          <span
            key={index}
            className={cn(
              "h-1 rounded-full transition-all",
              active === index ? "w-4 bg-white" : "w-1 bg-white/60",
            )}
          />
        ))}
      </div>
    </div>
  );
}
