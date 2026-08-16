"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { CategoryIcon } from "@/components/Icon";
import { cn } from "@/lib/utils";
import { categories } from "@/lib/data";
import { CategorySlug } from "@/lib/types";

/** Cinematic category tile used on home / categories pages. */
export function CategoryCard({ slug, index = 0 }: { slug: CategorySlug; index?: number }) {
  const { t, lang } = useLang();
  const category = categories.find((c) => c.slug === slug)!;
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <Link
      href={`/categories/${slug}`}
      className="group relative overflow-hidden rounded-2xl border border-gold-500/10 bg-night-900/70 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:shadow-glow"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Animated accent glow */}
      <div
        className="pointer-events-none absolute -top-16 -end-16 size-40 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: category.glow }}
      />

      <div className="relative">
        <span
          className={cn(
            "flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br text-night-950 shadow-card",
            category.accent,
          )}
        >
          <CategoryIcon slug={slug} className="size-7" strokeWidth={2.2} />
        </span>

        <h3 className="mt-5 text-lg font-extrabold text-slate-50 transition-colors group-hover:text-gold-200">
          {category.name[lang]}
        </h3>
        <p className="mt-1 text-xs font-bold uppercase tracking-wide text-gold-400/80">
          {category.tagline[lang]}
        </p>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-400">
          {category.description[lang]}
        </p>

        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-gold-400 transition-all duration-300 group-hover:gap-3">
          {t("sections.viewCategory")}
          <Arrow className="size-4" />
        </span>
      </div>
    </Link>
  );
}