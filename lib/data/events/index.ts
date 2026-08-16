import type { EventSet } from "./types";
import { assassinationEvents } from "./assassinations";
import { coupEvents } from "./coups";
import { crisisEvents } from "./economic-crises";
import { kingEvents } from "./kings-nobles";
import { prophetEvents } from "./prophets";
import { revolutionEvents } from "./revolutions";
import { sahabaEvents } from "./sahabi";
import { warEvents } from "./wars";

export type { EventFigure, EventSet, EventTimeline, StoryEvent } from "./types";
export { buildStory, buildStories } from "./buildStory";

/**
 * Registry: category slug → compact fact entries.
 * The app merges these into the manual stories via buildStory.
 */
export const eventSets: EventSet = {
  prophets: prophetEvents,
  wars: warEvents,
  assassinations: assassinationEvents,
  coups: coupEvents,
  sahaba: sahabaEvents,
  "economic-crises": crisisEvents,
  revolutions: revolutionEvents,
  "kings-nobles": kingEvents,
};

/** Event counts per category, used for stats on the homepage. */
export const eventCountByCategory: Record<string, number> = Object.fromEntries(
  Object.entries(eventSets).map(([slug, events]) => [slug, (events ?? []).length]),
);

/** Total number of compact fact entries in the events layer. */
export const EVENT_COUNT = Object.values(eventSets).reduce((n, e) => n + (e?.length ?? 0), 0);
