"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ListFilter, RotateCcw } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { difficultyLabels, eraLabels } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { categories } from "@/lib/data";
import type { Difficulty, Era } from "@/lib/types";

const eras = Object.keys(eraLabels) as Era[];
const difficulties = Object.keys(difficultyLabels) as Difficulty[];

/** Multi-filter system: category × era × difficulty (syncs to URL). */
export function Filters({ className }: { className?: string }) {
  const { t, lang } = useLang();
  const router = useRouter();
  const searchParams = useSearchParams();

  const value = (key: string) => searchParams.get(key) ?? "all";

  const update = (key: string, next: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete(key);
    else params.set(key, next);
    const qs = params.toString();
    router.push(qs ? `/search?${qs}` : "/search", { scroll: false });
  };

  const reset = () => router.push("/search", { scroll: false });

  const selectCls =
    "w-full appearance-none rounded-xl border border-gold-500/20 bg-night-800/70 px-4 py-2.5 text-sm font-semibold text-slate-200 outline-none transition-colors focus:border-gold-400/60";

  return (
    <div className={cn("rounded-2xl border border-gold-500/10 bg-night-900/60 p-4 backdrop-blur", className)}>
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-extrabold text-gold-300">
          <ListFilter className="size-4" />
          {t("search.filters")}
        </span>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 transition-colors hover:text-gold-300"
        >
          <RotateCcw className="size-3.5" />
          {t("search.reset")}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-400">{t("meta.category")}</span>
          <select
            className={selectCls}
            value={value("category")}
            onChange={(e) => update("category", e.target.value)}
          >
            <option value="all">{t("search.all")}</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name[lang]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-400">{t("meta.era")}</span>
          <select
            className={selectCls}
            value={value("era")}
            onChange={(e) => update("era", e.target.value)}
          >
            <option value="all">{t("search.all")}</option>
            {eras.map((era) => (
              <option key={era} value={era}>
                {eraLabels[era][lang]}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-slate-400">{t("meta.level")}</span>
          <select
            className={selectCls}
            value={value("difficulty")}
            onChange={(e) => update("difficulty", e.target.value)}
          >
            <option value="all">{t("search.all")}</option>
            {difficulties.map((d) => (
              <option key={d} value={d}>
                {difficultyLabels[d][lang]}
              </option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
}