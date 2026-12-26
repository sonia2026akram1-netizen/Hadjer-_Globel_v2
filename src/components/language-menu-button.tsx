import { Check, Globe } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { languageOptions, useLanguage } from "./language-provider";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function LanguageMenuButton({ className }: { className?: string }) {
  const { locale, dir, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const currentLanguage = languageOptions.find((opt) => opt.value === locale) ?? languageOptions[0];

  return (
    <DropdownMenu open={open} onOpenChange={setOpen} dir={dir}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={`${t("language")}: ${currentLanguage.label} (${currentLanguage.short})`}
          title={t("chooseLanguage")}
          data-testid="language-menu-trigger"
          className={cn(
            "flex size-9 shrink-0 flex-col items-center justify-center gap-0.5 rounded-full border border-gold/55 bg-background text-foreground shadow-xs transition-colors hover:border-gold hover:bg-ink hover:text-champagne focus-visible:ring-gold",
            className,
          )}
        >
          <Globe className="size-3.5 text-gold" aria-hidden="true" />
          <span dir="ltr" className="text-[9px] font-extrabold leading-none tracking-tight">
            {currentLanguage.short}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="min-w-[180px] rounded-2xl border border-gold/60 bg-ink p-1.5 text-champagne shadow-2xl"
      >
        <div className="flex flex-col gap-1">
          {languageOptions.map((option) => {
            const active = option.value === locale;
            return (
              <DropdownMenuItem
                key={option.value}
                onSelect={() => {
                  setLocale(option.value);
                  setOpen(false);
                }}
                className={cn(
                  "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-gold font-extrabold text-ink focus:bg-gold focus:text-ink"
                    : "text-champagne/95 hover:bg-white/10 hover:text-gold focus:bg-white/10 focus:text-gold",
                )}
              >
                <span className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="text-base leading-none">
                    {option.flag}
                  </span>
                  <span>
                    {option.label}{" "}
                    <span dir="ltr" className="text-xs opacity-85">
                      ({option.short})
                    </span>
                  </span>
                </span>
                {active && <Check className="size-4 shrink-0" aria-hidden="true" />}
              </DropdownMenuItem>
            );
          })}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
