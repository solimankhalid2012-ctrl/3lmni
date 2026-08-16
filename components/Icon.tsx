import type { LucideProps } from "lucide-react";
import {
  BookOpen,
  Compass,
  Crown,
  Flame,
  Landmark,
  ScrollText,
  Skull,
  Sword,
  TrendingDown,
  Users,
} from "lucide-react";
import type { CategorySlug } from "@/lib/types";

const CATEGORY_ICONS: Record<CategorySlug, typeof BookOpen> = {
  prophets: ScrollText,
  wars: Sword,
  assassinations: Skull,
  coups: Landmark,
  sahaba: Users,
  "economic-crises": TrendingDown,
  revolutions: Flame,
  "kings-nobles": Crown,
};

/** Static category icon component. */
export function CategoryIcon({
  slug,
  ...props
}: { slug: CategorySlug } & LucideProps) {
  const Icon = CATEGORY_ICONS[slug] ?? BookOpen;
  return <Icon {...props} />;
}

/** Brand icon used in the header. */
export function BrandIcon({ className }: { className?: string }) {
  return <Compass className={className} />;
}