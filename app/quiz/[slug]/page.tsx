"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight, Trophy } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { QuizModule } from "@/components/QuizModule";
import { NotFound } from "@/components/NotFound";
import { CategoryIcon } from "@/components/Icon";
import { categories, quizByCategory } from "@/lib/data";
import type { CategorySlug } from "@/lib/types";

/** Quiz session page for one category. */
export default function QuizPage() {
  const { t, lang } = useLang();
  const params = useParams<{ slug: string }>();
  const slug = params.slug as CategorySlug;
  const quiz = quizByCategory.get(slug);
  const category = categories.find((c) => c.slug === slug);
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  if (!quiz || !category) return <NotFound />;

  return (
    <div className="mx-auto max-w-5xl flex-1 px-4 py-12 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
        <Link href="/" className="transition-colors hover:text-gold-300">
          {t("nav.home")}
        </Link>
        <span>/</span>
        <Link href="/quiz" className="transition-colors hover:text-gold-300">
          {t("nav.quiz")}
        </Link>
        <span>/</span>
        <span className="text-gold-300">{category.name[lang]}</span>
      </nav>

      {/* Category mini-header */}
      <div className="mb-10 flex flex-wrap items-center gap-5 rounded-3xl border border-gold-500/15 bg-night-900/60 p-6 shadow-card backdrop-blur sm:p-8">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-night-950 shadow-glow">
          <CategoryIcon slug={category.slug} className="size-7" />
        </span>
        <div className="flex-1">
          <h1 className="text-2xl font-black text-slate-50 sm:text-3xl">
            {quiz.title[lang]}
          </h1>
          <p className="mt-1 text-sm text-slate-400">{category.tagline[lang]}</p>
        </div>
        <Link
          href="/quiz"
          className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/30 px-5 py-2.5 text-sm font-extrabold text-gold-300 transition-colors hover:bg-gold-500/10"
        >
          <Trophy className="size-4" />
          {t("quiz.back")}
        </Link>
      </div>

      <QuizModule quiz={quiz} />

      <p className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-500">
        <ChevronRight className="size-3.5" />
        {t("quiz.subtitle")}
        <Arrow className="size-3.5" />
      </p>
    </div>
  );
}