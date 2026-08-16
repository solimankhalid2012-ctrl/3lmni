import type { CategorySlug, Difficulty, Era, Lang, Story } from "./types";
import { difficultyLabels, eraLabels } from "./i18n";

/** Tiny classnames joiner (no external dependency needed). */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** Extract the localized string for a given language. */
export function loc(l: { ar: string; he: string } | undefined, lang: Lang): string {
  return l ? l[lang] : "";
}

/** Normalize text for robust search (lowercase, unify letters). */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u0652]/g, "") // strip Arabic diacritics
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[\u0591-\u05C7]/g, "") // strip Hebrew cantillation marks
    .replace(/[\u05F0-\u05F2]/g, "") // ligatures
    .replace(/\s+/g, " ")
    .trim();
}

export interface SearchFilters {
  query?: string;
  category?: CategorySlug | "all";
  era?: Era | "all";
  difficulty?: Difficulty | "all";
}

/**
 * Instant multi-criteria search:
 * scans titles, summaries, tags and full story content.
 */
export function filterStories(stories: Story[], filters: SearchFilters): Story[] {
  const q = normalize(filters.query ?? "");
  return stories.filter((story) => {
    if (filters.category && filters.category !== "all" && story.category !== filters.category) return false;
    if (filters.era && filters.era !== "all" && story.era !== filters.era) return false;
    if (filters.difficulty && filters.difficulty !== "all" && story.difficulty !== filters.difficulty) return false;
    if (!q) return true;

    const haystack = normalize(
      [
        story.title.ar,
        story.title.he,
        story.summary.ar,
        story.summary.he,
        ...story.tags,
        story.content.map((p) => p.ar).join(" "),
        story.content.map((p) => p.he).join(" "),
        story.location.ar,
        story.location.he,
      ].join(" "),
    );
    return haystack.includes(q);
  });
}

/** Stories of a given category (stable order). */
export function storiesByCategory(stories: Story[], category: CategorySlug): Story[] {
  return stories.filter((s) => s.category === category);
}

/** Read a story by its unique id. */
export function findStory(stories: Story[], id: string): Story | undefined {
  return stories.find((s) => s.id === id);
}

/** Build the shareable query string for the search page. */
export function buildSearchQuery(filters: SearchFilters): string {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.category && filters.category !== "all") params.set("category", filters.category);
  if (filters.era && filters.era !== "all") params.set("era", filters.era);
  if (filters.difficulty && filters.difficulty !== "all") params.set("difficulty", filters.difficulty);
  const s = params.toString();
  return s ? `?${s}` : "";
}

/** Parse raw search params (from URLSearchParams) into filters. */
export function parseSearchFilters(
  params: URLSearchParams,
): SearchFilters {
  const category = params.get("category") as CategorySlug | null;
  const era = params.get("era") as Era | null;
  const difficulty = params.get("difficulty") as Difficulty | null;
  return {
    query: params.get("q") ?? "",
    category: category && category in categoriesSet ? category : "all",
    era: era && era in erasSet ? era : "all",
    difficulty: difficulty && difficulty in difficultiesSet ? difficulty : "all",
  };
}

const categoriesSet: Record<string, boolean> = {
  prophets: true,
  wars: true,
  assassinations: true,
  coups: true,
  sahaba: true,
  "economic-crises": true,
  revolutions: true,
  "kings-nobles": true,
};
const erasSet: Record<string, boolean> = { ancient: true, medieval: true, modern: true, contemporary: true };
const difficultiesSet: Record<string, boolean> = { easy: true, medium: true, hard: true };

/** Localized label for an era. */
export function eraLabel(era: Era, lang: Lang): string {
  return eraLabels[era][lang];
}

/** Localized label for a difficulty. */
export function difficultyLabel(difficulty: Difficulty, lang: Lang): string {
  return difficultyLabels[difficulty][lang];
}

/** Relative reading time estimation. */
export function readingTime(story: Story): number {
  return story.readingMinutes || Math.max(2, Math.round(story.content.length * 1.6));
}
