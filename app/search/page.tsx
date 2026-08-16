"use client";

import { Suspense } from "react";
import { SearchX } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import { SearchBar } from "@/components/SearchBar";
import { Filters } from "@/components/Filters";
import { StoryCard } from "@/components/StoryCard";
import { stories } from "@/lib/data";
import { filterStories, parseSearchFilters } from "@/lib/utils";

/** Instant search + multi-filter results page. */
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl flex-1 animate-pulse px-4 py-12 sm:px-6">
          <div className="mx-auto h-10 w-64 rounded-2xl bg-night-800" />
          <div className="mx-auto mt-3 h-4 w-80 rounded-full bg-night-800" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-52 rounded-2xl bg-night-800/60" />
            ))}
          </div>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}

function SearchResults() {
  const { t } = useLang();
  const searchParams = useSearchParams();
  const filters = parseSearchFilters(new URLSearchParams(searchParams.toString()));
  const results = filterStories(stories, filters);
  const hasQuery = (filters.query ?? "").trim().length > 0;

  return (
    <div className="mx-auto max-w-7xl flex-1 px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-3xl font-black text-slate-50 sm:text-4xl">{t("search.title")}</h1>
        <p className="mt-3 text-sm leading-7 text-slate-400">{t("search.instant")}</p>
        <div className="mt-7">
          <SearchBar big initial={filters.query ?? ""} autoFocus={false} />
        </div>
      </div>

      <div className="mt-8">
        <Filters />
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="text-sm font-extrabold text-slate-400">
          {results.length} {t("search.results")}
          {hasQuery && <span className="text-gold-300"> “{filters.query}”</span>}
        </h2>
      </div>

      {results.length > 0 ? (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((story, i) => (
            <StoryCard key={story.id} story={story} index={i} />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center text-center">
          <span className="flex size-16 items-center justify-center rounded-full border border-gold-500/25 bg-night-800/70">
            <SearchX className="size-7 text-gold-400" />
          </span>
          <p className="mt-5 font-extrabold text-slate-200">{t("sections.empty")}</p>
          <p className="mt-1.5 text-sm text-slate-500">{t("sections.emptyHint")}</p>
        </div>
      )}
    </div>
  );
}