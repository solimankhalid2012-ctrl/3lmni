import type { CategorySlug, Story } from "@/lib/types";
import { prophetStories } from "./stories-prophets";
import { warStories } from "./stories-wars";
import { assassinationStories } from "./stories-assassinations";
import { coupStories } from "./stories-coups";
import { sahabaStories } from "./stories-sahaba";
import { crisisStories } from "./stories-crises";
import { revolutionStories } from "./stories-revolutions";
import { kingStories } from "./stories-kings";
import { buildStory, eventSets } from "./events";

export { categories, categoryBySlug } from "./categories";
export { quizzes, quizByCategory } from "./quizzes";
export { eventCountByCategory, EVENT_COUNT, buildStories } from "./events";

/** Hand-written stories, grouped by category. */
const manualStories: Story[] = [
  ...prophetStories,
  ...warStories,
  ...assassinationStories,
  ...coupStories,
  ...sahabaStories,
  ...crisisStories,
  ...revolutionStories,
  ...kingStories,
];

/**
 * Generated stories expanded from the compact events layer.
 * Ids already used by the manual catalog are skipped.
 */
const takenIds = new Set(manualStories.map((s) => s.id));

const generatedStories: Story[] = [];
for (const slug of Object.keys(eventSets) as CategorySlug[]) {
  const events = eventSets[slug];
  if (!events) continue;
  for (const ev of events) {
    if (takenIds.has(ev.id)) continue;
    takenIds.add(ev.id);
    generatedStories.push(buildStory(ev, slug));
  }
}

/** Every story of the encyclopedia, grouped by category. */
export const stories: Story[] = [...manualStories, ...generatedStories];

/** Featured stories for the homepage spotlight. */
export const featuredStories: Story[] = stories.filter((s) => s.featured);

/** Total count used for stats. */
export const STORY_COUNT = stories.length;
