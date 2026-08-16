/**
 * Core domain types for the OpenCod History Encyclopedia.
 * All content is fully localized in Arabic (ar) and Hebrew (he).
 */

export type Lang = "ar" | "he";

/** A string localized in both supported languages. */
export interface Localized {
  ar: string;
  he: string;
}

export type CategorySlug =
  | "prophets"
  | "wars"
  | "assassinations"
  | "coups"
  | "sahaba"
  | "economic-crises"
  | "revolutions"
  | "kings-nobles";

export type Era = "ancient" | "medieval" | "modern" | "contemporary";

export type Difficulty = "easy" | "medium" | "hard";

/** A category (section) of the encyclopedia. */
export interface Category {
  slug: CategorySlug;
  /** Lucide icon name — resolved in components/Icon.tsx */
  icon: string;
  /** Tailwind gradient classes used for the category accent. */
  accent: string;
  /** Glow color used for hover states (hex). */
  glow: string;
  name: Localized;
  tagline: Localized;
  description: Localized;
}

/** A single event on a story's timeline. */
export interface TimelineEvent {
  date: string;
  title: Localized;
  description: Localized;
}

/** A key historical figure related to a story. */
export interface KeyFigure {
  name: string;
  role: Localized;
}

/** A complete encyclopedia story (article). */
export interface Story {
  id: string;
  category: CategorySlug;
  title: Localized;
  summary: Localized;
  /** Narrative body — array of paragraphs. */
  content: Localized[];
  /** Historical background — array of paragraphs. */
  background: Localized[];
  /** Long-term historical impact. */
  impact: Localized;
  location: Localized;
  /** Display year, e.g. "624 CE". */
  year: string;
  era: Era;
  /** Difficulty / importance level used by the filter system. */
  difficulty: Difficulty;
  /** YouTube video id used by the embedded player (empty = placeholder). */
  videoId: string;
  videoTitle: Localized;
  timeline: TimelineEvent[];
  figures: KeyFigure[];
  /** Flat search keywords in both languages. */
  tags: string[];
  readingMinutes: number;
  featured?: boolean;
}

/** A single multiple-choice quiz question. */
export interface QuizQuestion {
  question: Localized;
  /** Always 4 options; answerIndex points to the correct one. */
  options: Localized[];
  answerIndex: number;
  explanation: Localized;
}

/** A quiz bound to a category. */
export interface Quiz {
  /** Category slug — one quiz per category. */
  id: CategorySlug;
  title: Localized;
  questions: QuizQuestion[];
}
