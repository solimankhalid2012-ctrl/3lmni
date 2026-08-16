"use client";

import { Calendar, Gauge } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { cn, difficultyLabel, eraLabel } from "@/lib/utils";
import type { Difficulty, Era } from "@/lib/types";

const eraColors: Record<Era, string> = {
  ancient: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  medieval: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  modern: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  contemporary: "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const difficultyColors: Record<Difficulty, string> = {
  easy: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  medium: "bg-gold-500/15 text-gold-300 border-gold-500/30",
  hard: "bg-red-500/15 text-red-300 border-red-500/30",
};

/** Pill showing the historical era of a story. */
export function EraBadge({ era, className }: { era: Era; className?: string }) {
  const { lang } = useLang();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold",
        eraColors[era],
        className,
      )}
    >
      <Calendar className="size-3" />
      {eraLabel(era, lang)}
    </span>
  );
}

/** Pill showing the difficulty / importance level. */
export function DifficultyBadge({ difficulty, className }: { difficulty: Difficulty; className?: string }) {
  const { lang } = useLang();
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold",
        difficultyColors[difficulty],
        className,
      )}
    >
      <Gauge className="size-3" />
      {difficultyLabel(difficulty, lang)}
    </span>
  );
}