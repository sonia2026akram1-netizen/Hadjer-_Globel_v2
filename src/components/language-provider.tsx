import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { TRANSLATIONS } from "@/lib/translations";

export const languageOptions = [
  { value: "ar", label: "العربية", short: "AR", flag: "🇩🇿" },
  { value: "fr", label: "Français", short: "FR", flag: "🇫🇷" },
  { value: "en", label: "English", short: "EN", flag: "🇬🇧" },
  { value: "tr", label: "Türkçe", short: "TR", flag: "🇹🇷" },
  { value: "zh", label: "简体中文", short: "ZH", flag: "🇨🇳" },
] as const;

export type Locale = (typeof languageOptions)[number]["value"];

type LanguageContextValue = {
  locale: Locale;
  dir: "rtl" | "ltr";
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
  price: (value: number) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("ar");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("hadjer-mall-language");
      if (saved === "ar" || saved === "fr" || saved === "en" || saved === "tr" || saved === "zh") {
        setLocale(saved);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    const nextDir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = nextDir;
    if (document.body) {
      document.body.dir = nextDir;
    }
    try {
      window.localStorage.setItem("hadjer-mall-language", locale);
    } catch {
      // ignore storage restrictions
    }
  }, [locale]);

  const value = useMemo<LanguageContextValue>(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    return {
      locale,
      dir,
      setLocale,
      t: (key) => TRANSLATIONS[locale]?.[key] ?? TRANSLATIONS.ar[key] ?? key,
      price: (amount) => {
        const numLocale =
          locale === "ar"
            ? "ar-DZ"
            : locale === "fr"
              ? "fr-DZ"
              : locale === "tr"
                ? "tr-TR"
                : locale === "zh"
                  ? "zh-CN"
                  : "en-DZ";
        const formatted = new Intl.NumberFormat(numLocale).format(amount);
        return locale === "ar" ? `${formatted} دج` : `${formatted} DZD`;
      },
    };
  }, [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    return {
      locale: "ar" as const,
      dir: "rtl" as const,
      setLocale: () => {},
      t: (key: string) => TRANSLATIONS.ar[key] ?? key,
      price: (amount: number) => `${amount} دج`,
    };
  }
  return context;
}
