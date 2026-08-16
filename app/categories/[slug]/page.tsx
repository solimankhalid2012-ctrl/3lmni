"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Layers, Trophy } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { CategoryIcon } from "@/components/Icon";
import { StoryCard } from "@/components/StoryCard";
import { categories, quizByCategory, stories } from "@/lib/data";
import { storiesByCategory } from "@/lib/utils";
import { NotFound } from "@/components/NotFound";
import type { CategorySlug } from "@/lib/types";

/** Category page: hero banner + all its stories + quiz CTA. */
export default function CategoryPage() {
  const { t, lang } = useLang();
  const params = useParams<{ slug: string }>();
  const slug = params.slug as CategorySlug;
  const category = categories.find((c) => c.slug === slug);
  const quiz = quizByCategory.get(slug);
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  if (!category) return <NotFound />;

  const list = storiesByCategory(stories, category.slug);

  return (
    <div className="mx-auto max-w-7xl flex-1 px-4 py-10 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-xs font-bold text-slate-500">
        <Link href="/" className="transition-colors hover:text-gold-300">
          {t("nav.home")}
        </Link>
        <span>/</span>
        <Link href="/categories" className="transition-colors hover:text-gold-300">
          {t("nav.categories")}
        </Link>
        <span>/</span>
        <span className="text-gold-300">{category.name[lang]}</span>
      </nav>

      {/* Category hero */}
      <div className="relative overflow-hidden rounded-3xl border border-gold-500/15 bg-night-900/60 p-8 shadow-card backdrop-blur sm:p-12">
        <div
          className="pointer-events-none absolute -top-24 -end-24 size-80 rounded-full opacity-20 blur-[100px]"
          style={{ background: category.glow }}
        />
        <div className="relative flex flex-wrap items-center gap-6">
          <span
            className={`flex size-20 items-center justify-center rounded-3xl bg-gradient-to-br text-night-950 shadow-glow`}
          >
            <CategoryIcon slug={category.slug} className="size-10" strokeWidth={2.2} />
          </span>
          <div className="flex-1">
            <h1 className="text-3xl font-black text-slate-50 sm:text-4xl">
              {category.name[lang]}
            </h1>
            <p className="mt-1 text-sm font-extrabold text-gold-400">{category.tagline[lang]}</p>
            <p className="mt-3 max-w-2xl text-sm leading-8 text-slate-400">
              {category.description[lang]}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-gold-500/20 bg-gold-500/10 px-5 py-4">
            <Layers className="size-5 text-gold-400" />
            <span className="text-2xl font-black text-slate-50">{list.length}</span>
            <span className="text-xs font-bold text-slate-400">{t("sections.allStories")}</span>
          </div>
        </div>
      </div>

      {/* Stories */}
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((story, i) => (
          <StoryCard key={story.id} story={story} index={i} />
        ))}
      </div>

      {/* Quiz CTA */}
      {quiz && (
        <Link
          href={`/quiz/${category.slug}`}
          className="group mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-gold-500/25 bg-gradient-to-l from-night-800 via-night-850 to-night-900 p-7 shadow-card transition-all duration-300 hover:border-gold-400/60 hover:shadow-glow"
        >
          <div className="flex items-center gap-4">
            <span className="flex size-13 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-night-950 shadow-glow">
              <Trophy className="size-6" />
            </span>
            <div>
              <p className="font-extrabold text-slate-100">{t("quiz.cta")}</p>
              <p className="text-sm text-slate-400">{quiz.title[lang]}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-extrabold text-night-950 transition-transform duration-300 group-hover:scale-105">
            {t("quiz.start")}
            <Arrow className="size-4" />
          </span>
        </Link>
      )}
    </div>
  );
}