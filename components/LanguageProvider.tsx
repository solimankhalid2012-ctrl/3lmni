"use client";

import { createContext, useContext, useEffect, useMemo } from "react";
import type { ReactNode } from "react";
import type { Lang } from "@/lib/types";
import { translate } from "@/lib/i18n";
import { useStoredString, writeStoredString } from "@/lib/hooks";

const STORAGE_KEY = "opencod-history-lang";
const DEFAULT_LANG: Lang = "ar";

interface LanguageContextValue {
  lang: Lang;
  dir: "rtl";
  setLang: (lang: Lang) => void;
  toggle: () => void;
  /** Translate a dotted UI key into the active language. */
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

/**
 * Global language provider. Persists the choice in localStorage,
 * syncs <html lang / dir> attributes and re-renders all consumers.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const stored = useStoredString(STORAGE_KEY, null);
  const lang: Lang = stored === "ar" || stored === "he" ? stored : DEFAULT_LANG;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = "rtl";
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      dir: "rtl",
      setLang: (next) => writeStoredString(STORAGE_KEY, next),
      toggle: () => writeStoredString(STORAGE_KEY, lang === "ar" ? "he" : "ar"),
      t: (key) => translate(key, lang),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/** Access the active language, direction and translation helper. */
export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
