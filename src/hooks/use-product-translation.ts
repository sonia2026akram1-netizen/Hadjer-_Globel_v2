import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { translateProductFieldsWithGemini } from "@/lib/ai-listing.functions";
import type { Product } from "@/lib/catalog";
import {
  localizeProductDescription,
  localizeProductName,
  type AppLocale,
} from "@/lib/translations";

const CLIENT_CACHE_PREFIX = "hm_prod_tr_v1:";

function readClientCache(key: string): { name: string; description: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`${CLIENT_CACHE_PREFIX}${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { name?: unknown; description?: unknown };
    if (typeof parsed.name === "string" && parsed.name.trim()) {
      return {
        name: parsed.name,
        description: typeof parsed.description === "string" ? parsed.description : "",
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function writeClientCache(key: string, value: { name: string; description: string }): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(`${CLIENT_CACHE_PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export function useTranslatedProduct(
  product: Product | null | undefined,
  locale: AppLocale,
): { name: string; description: string; translating: boolean } {
  const translateFn = useServerFn(translateProductFieldsWithGemini);
  const [cached, setCached] = useState<{ name: string; description: string } | null>(null);
  const [translating, setTranslating] = useState(false);

  const staticName = product ? localizeProductName(product, locale) : "";
  const staticDescription = product ? localizeProductDescription(product, locale) : "";

  const hasStoredTranslation = Boolean(
    product &&
    (locale === "ar" ||
      (locale === "fr" &&
        Boolean(product.name_fr?.trim()) &&
        (!product.description?.trim() || Boolean(product.description_fr?.trim()))) ||
      (locale === "en" &&
        Boolean(product.name_en?.trim()) &&
        (!product.description?.trim() || Boolean(product.description_en?.trim())))),
  );

  useEffect(() => {
    setCached(null);
    if (!product || locale === "ar" || hasStoredTranslation) {
      setTranslating(false);
      return;
    }

    const targetLocale = locale === "fr" ? "fr" : "en";
    const key = `${product.code.toUpperCase()}:${targetLocale}:${product.name}`;
    const existing = readClientCache(key);
    if (existing) {
      setCached(existing);
      setTranslating(false);
      return;
    }

    let cancelled = false;
    setTranslating(true);
    translateFn({
      data: {
        productCode: product.code,
        name: product.name,
        ...(product.description?.trim() ? { description: product.description.trim() } : {}),
        targetLocale,
      },
    })
      .then((res) => {
        if (cancelled) return;
        writeClientCache(key, res);
        setCached(res);
      })
      .catch(() => {
        // Silently fall back to original product name & description if Gemini is unavailable
      })
      .finally(() => {
        if (!cancelled) setTranslating(false);
      });

    return () => {
      cancelled = true;
    };
  }, [product, locale, hasStoredTranslation, translateFn]);

  return {
    name: cached?.name || staticName,
    description: cached?.description || staticDescription,
    translating,
  };
}
