"use client";

import Link from "next/link";
import { Compass, SearchX } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

/** Reusable 404 state (used by not-found page and invalid dynamic routes). */
export function NotFound({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();

  return (
    <div className={`mx-auto flex w-full max-w-xl flex-col items-center px-4 text-center ${compact ? "py-20" : "flex-1 py-32"}`}>
      <span className="flex size-20 items-center justify-center rounded-full border border-gold-500/25 bg-night-800/70 shadow-glow">
        <SearchX className="size-9 text-gold-400" />
      </span>
      <h1 className="mt-6 text-3xl font-black text-slate-50">{t("notFound.title")}</h1>
      <p className="mt-3 text-sm leading-7 text-slate-400">{t("notFound.hint")}</p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-gold-300 to-gold-600 px-8 py-3.5 text-sm font-extrabold text-night-950 shadow-glow transition-transform hover:scale-105"
      >
        <Compass className="size-4" />
        {t("notFound.home")}
      </Link>
    </div>
  );
}