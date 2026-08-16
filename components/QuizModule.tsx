"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  Brain,
  Check,
  Circle,
  CircleCheck,
  CircleX,
  RefreshCw,
  RotateCcw,
  Target,
  Trophy,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { useStoredString, writeStoredString } from "@/lib/hooks";
import { difficultyLabels } from "@/lib/i18n";
import { cn, difficultyLabel } from "@/lib/utils";
import type { Difficulty, Quiz, QuizQuestion } from "@/lib/types";

const QUESTION_COUNT: Record<Difficulty, number> = { easy: 2, medium: 3, hard: 4 };
const POINTS: Record<Difficulty, number> = { easy: 10, medium: 20, hard: 30 };

const BEST_KEY = "opencod-history-best";

interface AnswerState {
  selected: number;
  isCorrect: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Interactive quiz: difficulty selector, instant feedback, scoring, progress. */
export function QuizModule({ quiz }: { quiz: Quiz }) {
  const { t, lang } = useLang();
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState<AnswerState | null>(null);
  const [score, setScore] = useState(0);
  const bestRaw = useStoredString(`${BEST_KEY}-${quiz.id}`, null);
  const best = bestRaw === null ? 0 : Number(bestRaw) || 0;

  const start = useCallback(() => {
    const pool = shuffle(quiz.questions);
    setQuestions(pool.slice(0, QUESTION_COUNT[difficulty]));
    setCurrent(0);
    setAnswer(null);
    setScore(0);
    setFinished(false);
    setStarted(true);
  }, [difficulty, quiz.questions]);

  const pick = (index: number) => {
    if (answer) return;
    const isCorrect = index === questions[current].answerIndex;
    const gained = isCorrect ? POINTS[difficulty] : 0;
    setAnswer({ selected: index, isCorrect });
    setScore((s) => s + gained);
  };

  const next = () => {
    if (current + 1 >= questions.length) {
      setFinished(true);
      writeStoredString(`${BEST_KEY}-${quiz.id}`, String(Math.max(best, score)));
    } else {
      setCurrent((c) => c + 1);
      setAnswer(null);
    }
  };

  const restart = () => {
    setStarted(false);
    setFinished(false);
    setAnswer(null);
    setQuestions([]);
  };

  const progress = started && !finished ? ((current + (answer ? 1 : 0)) / questions.length) * 100 : 0;
  const verdict = useMemo(() => {
    if (questions.length === 0) return "weak";
    const pct = score / (questions.length * POINTS[difficulty]);
    if (pct >= 0.9) return "perfect";
    if (pct >= 0.6) return "great";
    if (pct >= 0.35) return "good";
    return "weak";
  }, [score, questions.length, difficulty]);

  // ---------- Setup screen ----------
  if (!started) {
    return (
      <div className="mx-auto w-full max-w-2xl rounded-3xl border border-gold-500/15 bg-night-900/60 p-8 shadow-card backdrop-blur sm:p-10">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-night-950 shadow-glow">
            <Brain className="size-6" />
          </span>
          <div>
            <h2 className="text-xl font-extrabold text-slate-50">{quiz.title[lang]}</h2>
            <p className="text-xs font-bold text-slate-400">{t("quiz.chooseDifficulty")}</p>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {(Object.keys(difficultyLabels) as Difficulty[]).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDifficulty(d)}
              className={cn(
                "rounded-2xl border p-5 text-center transition-all duration-300",
                difficulty === d
                  ? "border-gold-400 bg-gold-500/15 shadow-glow"
                  : "border-slate-800 hover:border-gold-500/40 hover:bg-night-800/60",
              )}
            >
              <span
                className={cn(
                  "mx-auto flex size-9 items-center justify-center rounded-full",
                  difficulty === d ? "bg-gold-500 text-night-950" : "bg-night-700 text-gold-300",
                )}
              >
                <Target className="size-4" />
              </span>
              <span className="mt-2 block text-sm font-extrabold text-slate-100">
                {difficultyLabel(d, lang)}
              </span>
              <span className="mt-1 block text-[11px] text-slate-500">
                {QUESTION_COUNT[d]} {t("quiz.question")} · {POINTS[d]} {t("quiz.score")}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={start}
          className="mt-8 w-full rounded-2xl bg-gradient-to-l from-gold-300 to-gold-600 py-4 text-base font-extrabold text-night-950 shadow-glow transition-transform duration-300 hover:scale-[1.02]"
        >
          {t("quiz.start")}
        </button>
      </div>
    );
  }

  // ---------- Results screen ----------
  if (finished) {
    const total = questions.length * POINTS[difficulty];
    const pct = Math.round((score / total) * 100);
    return (
      <div className="mx-auto w-full max-w-2xl animate-fade-up rounded-3xl border border-gold-500/15 bg-night-900/60 p-8 text-center shadow-card backdrop-blur sm:p-10">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-gold-300 to-gold-600 text-night-950 shadow-glow">
          <Trophy className="size-8" />
        </span>
        <h2 className="mt-5 text-2xl font-extrabold text-slate-50">{t("quiz.results")}</h2>

        <p className="mt-2 text-5xl font-black text-gold-gradient">
          {score} / {total}
        </p>
        <p className="mt-1 text-sm font-bold text-slate-400">{pct}%</p>

        <p className="mt-6 rounded-2xl border border-gold-500/20 bg-gold-500/10 px-6 py-4 text-sm font-bold leading-7 text-gold-200">
          {t(`quiz.${verdict}`)}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={start}
            className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-6 py-3 text-sm font-extrabold text-night-950 shadow-glow transition-transform hover:scale-105"
          >
            <RefreshCw className="size-4" />
            {t("quiz.restart")}
          </button>
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/30 px-6 py-3 text-sm font-extrabold text-gold-300 transition-colors hover:bg-gold-500/10"
          >
            <RotateCcw className="size-4" />
            {t("quiz.back")}
          </button>
        </div>

        {best > 0 && (
          <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-slate-400">
            <Award className="size-4 text-gold-400" />
            {t("quiz.best")}: {best}
          </p>
        )}
      </div>
    );
  }

  // ---------- Question screen ----------
  const q = questions[current];
  return (
    <div className="mx-auto w-full max-w-2xl animate-fade-up rounded-3xl border border-gold-500/15 bg-night-900/60 p-6 shadow-card backdrop-blur sm:p-8">
      {/* Progress */}
      <div className="flex items-center justify-between text-xs font-bold text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="text-gold-300">{t("quiz.question")} {current + 1}</span>
          {t("quiz.of")} {questions.length}
        </span>
        <span className="inline-flex items-center gap-1.5 text-gold-300">
          <CircleCheck className="size-4" />
          {score} {t("quiz.score")}
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-night-800">
        <div
          className="h-full rounded-full bg-gradient-to-l from-gold-300 to-gold-600 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h3 className="mt-6 text-lg font-extrabold leading-9 text-slate-50">{q.question[lang]}</h3>

      <div className="mt-5 grid gap-3">
        {q.options.map((opt, i) => {
          const isAnswer = answer?.selected === i;
          const isCorrectOpt = i === q.answerIndex;
          const showState = answer !== null;
          return (
            <button
              key={i}
              type="button"
              onClick={() => pick(i)}
              disabled={showState}
              className={cn(
                "flex items-center gap-3 rounded-2xl border px-5 py-3.5 text-start text-sm font-bold transition-all duration-300",
                !showState && "border-slate-800 bg-night-800/50 text-slate-200 hover:border-gold-500/50 hover:bg-night-800",
                showState && isCorrectOpt && "border-emerald-400/60 bg-emerald-500/15 text-emerald-200",
                showState && isAnswer && !isCorrectOpt && "border-red-400/60 bg-red-500/15 text-red-200",
                showState && !isAnswer && !isCorrectOpt && "border-slate-800 text-slate-500",
              )}
            >
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-black",
                  !showState && "bg-night-700 text-gold-300",
                  showState && isCorrectOpt && "bg-emerald-500 text-night-950",
                  showState && isAnswer && !isCorrectOpt && "bg-red-500 text-night-950",
                  showState && !isAnswer && !isCorrectOpt && "bg-night-700 text-slate-500",
                )}
              >
                {showState && isCorrectOpt ? (
                  <Check className="size-4" />
                ) : showState && isAnswer ? (
                  <CircleX className="size-4" />
                ) : (
                  <Circle className="size-3" />
                )}
              </span>
              {opt[lang]}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {answer && (
        <div
          className={cn(
            "mt-5 animate-fade-up rounded-2xl border p-5",
            answer.isCorrect
              ? "border-emerald-400/40 bg-emerald-500/10"
              : "border-red-400/40 bg-red-500/10",
          )}
        >
          <p
            className={cn(
              "font-extrabold",
              answer.isCorrect ? "text-emerald-300" : "text-red-300",
            )}
          >
            {answer.isCorrect ? t("quiz.correct") : t("quiz.incorrect")}
          </p>
          <p className="mt-1.5 text-sm leading-7 text-slate-300">
            <span className="font-bold text-gold-300">{t("quiz.explanation")}: </span>
            {q.explanation[lang]}
          </p>
        </div>
      )}

      {answer && (
        <button
          type="button"
          onClick={next}
          className="mt-6 w-full rounded-2xl bg-gradient-to-l from-gold-300 to-gold-600 py-4 text-base font-extrabold text-night-950 shadow-glow transition-transform duration-300 hover:scale-[1.02]"
        >
          {current + 1 >= questions.length ? t("quiz.finish") : t("quiz.next")}
        </button>
      )}
    </div>
  );
}

/** Inline "start quiz" banner reused on story / category pages. */
export function QuizBanner({
  quizTitle,
  category,
  className,
}: {
  quizTitle: { ar: string; he: string };
  category: string;
  className?: string;
}) {
  const { t, lang } = useLang();
  return (
    <Link
      href={`/quiz/${category}`}
      className={cn(
        "group flex items-center justify-between gap-4 rounded-3xl border border-gold-500/25 bg-gradient-to-l from-night-800 via-night-850 to-night-900 p-6 shadow-card backdrop-blur transition-all duration-300 hover:border-gold-400/60 hover:shadow-glow",
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-600 text-night-950 shadow-glow">
          <Trophy className="size-6" />
        </span>
        <div>
          <p className="font-extrabold text-slate-100">{t("quiz.cta")}</p>
          <p className="text-sm text-slate-400">{quizTitle[lang]}</p>
        </div>
      </div>
      <span className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-extrabold text-night-950 transition-transform duration-300 group-hover:scale-105">
        {t("quiz.start")}
      </span>
    </Link>
  );
}