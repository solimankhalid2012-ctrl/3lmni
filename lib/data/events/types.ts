import type { CategorySlug, Difficulty, Era, Localized } from "@/lib/types";

/**
 * Compact fact entry for one historical event.
 * The story builder (buildStory.ts) expands these facts into a full Story
 * with generated bilingual narrative, background and impact paragraphs.
 */
export interface EventFigure {
  name: string;
  role: Localized;
}

export interface EventTimeline {
  date: string;
  title: Localized;
  description: Localized;
}

export interface StoryEvent {
  /** Unique slug used in the URL: /story/<id> */
  id: string;
  title: Localized;
  /** Display date, e.g. "624م" / "624 לספירה" is not feasible one-string; keep unified "624م" */
  year: string;
  era: Era;
  difficulty: Difficulty;
  location: Localized;
  figures: EventFigure[];
  timeline: EventTimeline[];
  tags: string[];
  /** Verified real YouTube video id (when available). */
  videoId?: string;
  /** Exact Arabic title used for the smart YouTube search fallback. */
  videoSearch?: string;
  /** Custom reading minutes (auto-computed when omitted). */
  minutes?: number;
  featured?: boolean;
}

/** Index signature: category slug → story events. */
export type EventSet = Partial<Record<CategorySlug, StoryEvent[]>>;