"use client";

import { LayoutGrid } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { CategoryCard } from "@/components/CategoryCard";
import { categories } from "@/lib/data";

/** All encyclopedia categories. */
export default function CategoriesPage() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-7xl flex-1 px-4 py-14 sm:px-6">
      <div className="mb-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-1.5 text-xs font-extrabold text-gold-300">
          <LayoutGrid className="size-3.5" />
          {t("stats.categories")}
        </span>
        <h1 className="mt-4 text-3xl font-black text-slate-50 sm:text-4xl">
          {t("sections.categories")}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
          {t("sections.categoriesHint")}
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, i) => (
          <CategoryCard key={cat.slug} slug={cat.slug} index={i} />
        ))}
      </div>
    </div>
  );
}