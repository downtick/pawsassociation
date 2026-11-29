import type { CategorySlug } from "@/lib/directory";
import { GUIDE_TYPES } from "@/content/articles/guides";
import { PLAYBOOK_TYPES } from "@/content/articles/playbooks";

// Which business types each guide, course lesson and download is written for,
// keyed by slug. Used by the "Browse by business type" filter on /learn.
// A slug that isn't listed here applies to EVERY animal business (pricing,
// marketing, contracts...) and shows under any selection.

// Attractions where guests touch or ride the animals: hand-washing and
// "ask before petting" style signs apply to all of them.
const HANDS_ON: CategorySlug[] = [
  "petting-zoos", "pony-rides", "mobile-farms", "goat-yoga", "reptile-exhibits",
  "reindeer-visits", "alpaca-llama-visits", "camel-rides", "exotic-animal-encounters",
  "wildlife-education", "live-nativity", "beer-burros",
];

export const CONTENT_BUSINESS_TYPES: Record<string, CategorySlug[]> = {
  // Guides
  "how-to-hire-a-petting-zoo": ["petting-zoos", "mobile-farms"],
  "what-is-a-beer-burro": ["beer-burros"],
  "pony-ride-safety-checklist": ["pony-rides"],
  "mobile-farm-school-visit-guide": ["mobile-farms", "petting-zoos"],
  "start-a-petting-zoo-business": ["petting-zoos", "mobile-farms"],
  // Downloads
  "hand-washing-sign": HANDS_ON,
  "ask-before-petting-sign": HANDS_ON,
  "dont-feed-the-animals-sign": HANDS_ON,
  "supervise-children-sign": HANDS_ON,
  "gentle-and-quiet-sign": HANDS_ON,
  "no-food-or-strollers-sign": ["petting-zoos", "mobile-farms", "live-nativity", "alpaca-llama-visits"],
  "rider-rules-sign": ["pony-rides", "camel-rides"],
  "goat-yoga-sign-in-sheet": ["goat-yoga"],
  "school-program-one-sheet": ["reptile-exhibits", "birds-of-prey", "wildlife-education", "exotic-animal-encounters", "mobile-farms"],
};

const ALL_TYPES: Record<string, CategorySlug[]> = { ...CONTENT_BUSINESS_TYPES, ...GUIDE_TYPES, ...PLAYBOOK_TYPES };

export function businessTypesFor(slug: string): CategorySlug[] | null {
  const t = ALL_TYPES[slug];
  return t && t.length ? t : null;
}
