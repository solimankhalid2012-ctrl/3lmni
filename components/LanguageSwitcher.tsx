"use client";

import { Languages } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";
import type { Lang } from "@/lib/types";

const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: "ar", label: "العربية", native: "AR" },
  { code: "he", label: "עברית", native: "HE" },
];

/** Seamless AR/HE switcher — updates layout, fonts and all text instantly. */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-full border border-gold-500/20 bg-night-800/60 p-1",
        compact ? "" : "px-1",
      )}
      role="group"
      aria-label="Language"
    >
      <Languages className="ms-1 size-4 text-gold-400" />
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => setLang(l.code)}
          className={cn(
            "rounded-full px-3 py-1 text-sm font-bold transition-all duration-200",
            lang === l.code
              ? "bg-gold-500 text-night-950 shadow-glow"
              : "text-slate-300 hover:text-gold-300",
          )}
          aria-pressed={lang === l.code}
        >
          {l.native}
        </button>
      ))}
    </div>
  );
}