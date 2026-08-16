"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, Star } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { EraBadge, DifficultyBadge } from "@/components/Badges";
import { readingTime } from "@/lib/utils";
import type { Story } from "@/lib/types";

/** Sleek story card with hover lift + gradient hairline. */
export function StoryCard({ story, index = 0 }: { story: Story; index?: number }) {
  const { t, lang } = useLang();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <Link
      href={`/story/${story.id}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-night-900/60 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/35 hover:shadow-glow"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <EraBadge era={story.era} />
        <DifficultyBadge difficulty={story.difficulty} />
        {story.featured && (
          <span className="inline-flex items-center gap-1 rounded-full border border-gold-400/40 bg-gold-500/15 px-2.5 py-1 text-[11px] font-bold text-gold-300">
            <Star className="size-3 fill-gold-400 text-gold-400" />
            {t("common.featured")}
          </span>
        )}
      </div>

      <h3 className="mt-4 text-lg font-extrabold leading-8 text-slate-50 transition-colors group-hover:text-gold-200">
        {story.title[lang]}
      </h3>
      <p className="mt-2 line-clamp-3 flex-1 text-sm leading-7 text-slate-400">
        {story.summary[lang]}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-slate-800/70 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <Clock className="size-3.5" />
          {readingTime(story)} {t("story.minutes")}
        </span>
        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-gold-400 transition-all duration-300 group-hover:gap-3">
          {t("sections.viewStory")}
          <Arrow className="size-4" />
        </span>
      </div>
    </Link>
  );
}