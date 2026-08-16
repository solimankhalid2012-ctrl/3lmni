"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Globe2,
  MapPin,
  Quote,
  Tag,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { NotFound } from "@/components/NotFound";
import { EraBadge, DifficultyBadge } from "@/components/Badges";
import { VideoPlayer } from "@/components/VideoPlayer";
import { Timeline } from "@/components/Timeline";
import { KeyFigures } from "@/components/KeyFigures";
import { QuizBanner } from "@/components/QuizModule";
import { CategoryIcon } from "@/components/Icon";
import { categories, quizByCategory, stories } from "@/lib/data";
import { findStory, readingTime } from "@/lib/utils";

/** Full story view: narrative, video, timeline, figures, impact, related. */
export default function StoryPage() {
  const { t, lang } = useLang();
  const params = useParams<{ id: string }>();
  const story = findStory(stories, params.id);
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  if (!story) return <NotFound />;

  const category = categories.find((c) => c.slug === story.category)!;
  const quiz = quizByCategory.get(story.category);
  const index = stories.indexOf(story);
  const prev = stories[(index - 1 + stories.length) % stories.length];
  const next = stories[(index + 1) % stories.length];
  const related = stories
    .filter((s) => s.category === story.category && s.id !== story.id)
    .slice(0, 3);

  const meta = [
    { icon: Globe2, label: t("meta.year"), value: story.year },
    { icon: MapPin, label: t("meta.location"), value: story.location[lang] },
    { icon: Clock, label: t("story.minutes"), value: `${readingTime(story)}` },
  ];

  return (
    <div className="mx-auto max-w-5xl flex-1 px-4 py-10 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500">
        <Link href="/" className="transition-colors hover:text-gold-300">
          {t("nav.home")}
        </Link>
        <span>/</span>
        <Link href="/categories" className="transition-colors hover:text-gold-300">
          {t("nav.categories")}
        </Link>
        <span>/</span>
        <Link
          href={`/categories/${story.category}`}
          className="transition-colors hover:text-gold-300"
        >
          {category.name[lang]}
        </Link>
        <span>/</span>
        <span className="line-clamp-1 text-gold-300">{story.title[lang]}</span>
      </nav>

      {/* Header */}
      <header className="relative overflow-hidden rounded-3xl border border-gold-500/15 bg-night-900/60 p-8 shadow-card backdrop-blur sm:p-12">
        <div
          className="pointer-events-none absolute -top-28 -end-28 size-96 rounded-full opacity-20 blur-[110px]"
          style={{ background: category.glow }}
        />
        <div className="relative">
          <Link
            href={`/categories/${story.category}`}
            className="inline-flex items-center gap-2 rounded-full border border-gold-500/25 bg-gold-500/10 px-4 py-1.5 text-xs font-extrabold text-gold-300 transition-colors hover:bg-gold-500/20"
          >
            <CategoryIcon slug={story.category} className="size-3.5" />
            {category.name[lang]}
          </Link>

          <h1 className="mt-5 text-3xl font-black leading-[1.3] text-slate-50 sm:text-5xl sm:leading-[1.25]">
            {story.title[lang]}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-9 text-slate-400">
            {story.summary[lang]}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <EraBadge era={story.era} />
            <DifficultyBadge difficulty={story.difficulty} />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-2.5 py-1 text-[11px] font-bold text-slate-400">
              <Clock className="size-3" />
              {readingTime(story)} {t("story.minutes")}
            </span>
          </div>

          {/* Meta chips */}
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {meta.map((m) => (
              <div
                key={m.label}
                className="flex items-center gap-3 rounded-2xl border border-slate-800/80 bg-night-800/40 px-4 py-3"
              >
                <m.icon className="size-4 shrink-0 text-gold-400" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {m.label}
                  </p>
                  <p className="truncate text-sm font-extrabold text-slate-200">{m.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="min-w-0 space-y-10">
          {/* Video */}
          <VideoPlayer videoId={story.videoId} title={story.videoTitle[lang]} />

          {/* Narrative */}
          <section>
            <h2 className="mb-6 text-xl font-extrabold text-gold-400">
              {t("story.narrative")}
            </h2>
            <div className="prose-story text-[15px] text-slate-300">
              {story.content.map((p, i) => (
                <p key={i}>{p[lang]}</p>
              ))}
            </div>
          </section>

          {/* Background */}
          <section className="rounded-3xl border border-slate-800/80 bg-night-900/40 p-7">
            <h2 className="mb-5 text-xl font-extrabold text-gold-400">
              {t("story.background")}
            </h2>
            <div className="prose-story text-sm text-slate-400">
              {story.background.map((p, i) => (
                <p key={i}>{p[lang]}</p>
              ))}
            </div>
          </section>

          {/* Timeline */}
          <Timeline events={story.timeline} />

          {/* Key figures */}
          <KeyFigures figures={story.figures} />

          {/* Impact */}
          <section className="relative overflow-hidden rounded-3xl border border-gold-500/25 bg-gradient-to-l from-gold-500/10 via-night-850 to-night-900 p-8">
            <Quote className="absolute -top-3 start-6 size-20 text-gold-500/10" />
            <h2 className="mb-4 text-xl font-extrabold text-gold-300">{t("story.impact")}</h2>
            <p className="text-[15px] font-medium leading-9 text-slate-200">{story.impact[lang]}</p>
          </section>

          {/* Tags */}
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-slate-400">
              <Tag className="size-4 text-gold-400" />
              {t("story.tags")}
            </h2>
            <div className="flex flex-wrap gap-2">
              {story.tags.slice(0, 8).map((tag) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-slate-800 bg-night-800/60 px-4 py-1.5 text-xs font-bold text-slate-400 transition-colors hover:border-gold-500/40 hover:text-gold-300"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          {quiz && (
            <QuizBanner quizTitle={quiz.title} category={quiz.id} />
          )}

          {related.length > 0 && (
            <div className="rounded-3xl border border-slate-800/80 bg-night-900/50 p-6">
              <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-gold-400">
                {t("sections.related")}
              </h3>
              <ul className="space-y-3">
                {related.map((r) => (
                  <li key={r.id}>
                    <Link
                      href={`/story/${r.id}`}
                      className="group block rounded-2xl border border-transparent p-3 transition-all duration-300 hover:border-gold-500/30 hover:bg-night-800/60"
                    >
                      <span className="line-clamp-2 text-sm font-extrabold text-slate-200 transition-colors group-hover:text-gold-200">
                        {r.title[lang]}
                      </span>
                      <span className="mt-1 block text-xs text-slate-500">
                        {r.year} · {r.location[lang]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Prev / Next navigation */}
      <nav className="mt-14 grid gap-4 border-t border-slate-800/70 pt-8 sm:grid-cols-2">
        <Link
          href={`/story/${prev.id}`}
          className="group flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-night-900/50 p-5 transition-all duration-300 hover:border-gold-500/35"
        >
          <Arrow className="size-5 shrink-0 text-gold-400 transition-transform group-hover:-translate-x-1" />
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-slate-500">{t("story.previous")}</p>
            <p className="line-clamp-1 text-sm font-extrabold text-slate-200">{prev.title[lang]}</p>
          </div>
        </Link>
        <Link
          href={`/story/${next.id}`}
          className="group flex items-center gap-4 rounded-2xl border border-slate-800/80 bg-night-900/50 p-5 text-end transition-all duration-300 hover:border-gold-500/35"
        >
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold text-slate-500">{t("story.next")}</p>
            <p className="line-clamp-1 text-sm font-extrabold text-slate-200">{next.title[lang]}</p>
          </div>
          <Arrow className="size-5 shrink-0 rotate-180 text-gold-400 transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>
    </div>
  );
}