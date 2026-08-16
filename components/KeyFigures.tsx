"use client";

import { UserRound } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import type { KeyFigure } from "@/lib/types";

/** Key figures grid for story pages. */
export function KeyFigures({ figures }: { figures: KeyFigure[] }) {
  const { lang } = useLang();

  return (
    <section>
      <h2 className="mb-6 flex items-center gap-2 text-xl font-extrabold text-slate-50">
        <UserRound className="size-5 text-gold-400" />
        <span className="text-gold-400">
          {lang === "ar" ? "الشخصيات المحورية" : "הדמויות המרכזיות"}
        </span>
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {figures.map((figure, i) => (
          <div
            key={i}
            className="flex items-start gap-4 rounded-2xl border border-slate-800/80 bg-night-900/50 p-5 transition-all duration-300 hover:border-gold-500/35"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-night-950">
              <UserRound className="size-5" />
            </span>
            <div>
              <h3 className="font-extrabold text-slate-100">{figure.name}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-400">{figure.role[lang]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}