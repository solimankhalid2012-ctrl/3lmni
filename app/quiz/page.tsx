"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Trophy } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { CategoryIcon } from "@/components/Icon";
import { categories, quizzes } from "@/lib/data";
import { cn } from "@/lib/utils";

/** Quiz hub: pick a category to start a quiz. */
export default function QuizHubPage() {
  const { t, lang } = useLang();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-7xl flex-1 px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-1.5 text-xs font-extrabold text-gold-300">
          <Trophy className="size-3.5" />
          {t("quiz.title")}
        </span>
        <h1 className="mt-4 text-3xl font-black text-slate-50 sm:text-4xl">{t("quiz.title")}</h1>
        <p className="mt-3 text-sm leading-7 text-slate-400">{t("quiz.subtitle")}</p>
        <p className="mt-2 text-xs font-bold text-slate-500">{t("quiz.pickMessage")}</p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((cat, i) => {
          const quiz = quizzes.find((q) => q.id === cat.slug);
          const count = quiz?.questions.length ?? 0;
          return (
            <Link
              key={cat.slug}
              href={`/quiz/${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-gold-500/10 bg-night-900/70 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-500/40 hover:shadow-glow"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <div
                className="pointer-events-none absolute -top-14 -end-14 size-36 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
                style={{ background: cat.glow }}
              />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br text-night-950",
                      cat.accent,
                    )}
                  >
                    <CategoryIcon slug={cat.slug} className="size-6" strokeWidth={2.2} />
                  </span>
                  <span className="rounded-full bg-gold-500/15 px-3 py-1 text-[11px] font-extrabold text-gold-300">
                    {count} {t("quiz.question")}
                  </span>
                </div>
                <h3 className="mt-4 text-base font-extrabold text-slate-50 transition-colors group-hover:text-gold-200">
                  {cat.name[lang]}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-6 text-slate-400">
                  {cat.tagline[lang]}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold text-gold-400 transition-all duration-300 group-hover:gap-3">
                  {t("quiz.start")}
                  <Arrow className="size-4" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}