"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Languages, Sparkles, Trophy } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { SearchBar } from "@/components/SearchBar";
import { CategoryCard } from "@/components/CategoryCard";
import { StoryCard } from "@/components/StoryCard";
import { categories, featuredStories, STORY_COUNT } from "@/lib/data";

/** Homepage: cinematic hero + category grid + featured stories + quiz CTA. */
export default function HomePage() {
  const { t, lang } = useLang();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  const stats = [
    { icon: BookOpen, value: STORY_COUNT, label: t("stats.stories") },
    { icon: Sparkles, value: categories.length, label: t("stats.categories") },
    { icon: Languages, value: 2, label: t("stats.languages") },
    { icon: Trophy, value: categories.length, label: t("stats.quizzes") },
  ];

  return (
    <div className="flex-1">
      {/* ============================= HERO ============================= */}
      <section className="relative overflow-hidden">
        {/* decorative glows */}
        <div className="pointer-events-none absolute -top-32 start-1/4 size-[500px] rounded-full bg-gold-500/10 blur-[120px]" />
        <div className="pointer-events-none absolute top-40 -end-32 size-[420px] rounded-full bg-night-500/30 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-1.5 text-xs font-extrabold text-gold-300">
              <Sparkles className="size-3.5" />
              {t("hero.badge")}
            </span>

            <h1
              className="mt-6 animate-fade-up text-4xl font-black leading-[1.25] text-slate-50 sm:text-6xl sm:leading-[1.2]"
              style={{ animationDelay: "80ms" }}
            >
              {t("hero.title1")}{" "}
              <span className="text-gold-gradient">{t("hero.titleGold")}</span>{" "}
              {t("hero.title2")}
            </h1>

            <p
              className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-9 text-slate-400 sm:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              {t("hero.subtitle")}
            </p>

            <div className="mx-auto mt-10 max-w-xl animate-fade-up" style={{ animationDelay: "240ms" }}>
              <SearchBar big />
            </div>

            <div
              className="mt-8 flex animate-fade-up flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="/categories"
                className="rounded-full bg-gradient-to-l from-gold-300 to-gold-600 px-8 py-3.5 text-sm font-extrabold text-night-950 shadow-glow transition-transform duration-300 hover:scale-105"
              >
                {t("hero.ctaBrowse")}
              </Link>
              <Link
                href="/quiz"
                className="rounded-full border border-gold-500/35 px-8 py-3.5 text-sm font-extrabold text-gold-300 transition-all duration-300 hover:bg-gold-500/10"
              >
                {t("hero.ctaQuiz")}
              </Link>
            </div>
          </div>

          {/* Stats strip */}
          <div
            className="mx-auto mt-14 grid max-w-3xl animate-fade-up grid-cols-2 gap-4 sm:grid-cols-4"
            style={{ animationDelay: "400ms" }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="glass flex flex-col items-center gap-1.5 rounded-2xl px-4 py-5 transition-all duration-300 hover:border-gold-500/35"
              >
                <s.icon className="size-5 text-gold-400" />
                <span className="text-2xl font-black text-slate-50">{s.value}</span>
                <span className="text-center text-[11px] font-bold text-slate-400">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= CATEGORIES ========================= */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-50 sm:text-3xl">
              {t("sections.categories")}
            </h2>
            <p className="mt-2 text-sm text-slate-400">{t("sections.categoriesHint")}</p>
          </div>
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-gold-400 transition-all hover:gap-3"
          >
            {t("sections.viewCategory")}
            <Arrow className="size-4" />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.slug} slug={cat.slug} index={i} />
          ))}
        </div>
      </section>

      {/* ========================= FEATURED ========================= */}
      <section className="relative">
        <div className="gold-hairline" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-50 sm:text-3xl">
                {t("sections.featured")}
              </h2>
              <p className="mt-2 text-sm text-slate-400">{t("sections.featuredHint")}</p>
            </div>
            <Link
              href="/search"
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-gold-400 transition-all hover:gap-3"
            >
              {t("sections.continueReading")}
              <Arrow className="size-4" />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredStories.slice(0, 6).map((story, i) => (
              <StoryCard key={story.id} story={story} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================= QUIZ CTA ========================= */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-gold-500/25 bg-gradient-to-l from-night-800 via-night-850 to-night-900 px-8 py-12 text-center shadow-card sm:py-16">
          <div className="pointer-events-none absolute -top-24 start-1/2 size-72 -translate-x-1/2 rounded-full bg-gold-500/15 blur-[90px]" />
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-night-950 shadow-glow animate-glow-pulse">
            <Trophy className="size-7" />
          </span>
          <h2 className="mt-6 text-2xl font-black text-slate-50 sm:text-3xl">
            {t("quiz.title")}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-8 text-slate-400">
            {t("quiz.subtitle")}
          </p>
          <Link
            href="/quiz"
            className="mt-8 inline-block rounded-full bg-gold-500 px-10 py-4 text-base font-extrabold text-night-950 shadow-glow transition-transform duration-300 hover:scale-105"
          >
            {t("quiz.start")}
          </Link>
        </div>
      </section>
    </div>
  );
}