/**
 * Principles & Reflections. These are the owner's own personal statements,
 * not quotations from another author. To change the featured reflection,
 * set `featured: true` on exactly one entry.
 */
export interface Reflection {
  id: string;
  text: string;
  /** Attribution is always the owner's own. */
  attribution: "Personal reflection";
  featured: boolean;
}

export const REFLECTIONS: Reflection[] = [
  {
    id: "know-broadly-and-deeply",
    text: "Know a thing about everything, and know everything about a thing.",
    attribution: "Personal reflection",
    featured: true,
  },
  {
    id: "footsteps",
    text:
      "Our footsteps do not reveal our tribe, culture, religion or beliefs. They only show that we were here and left a mark. So leave a positive mark today.",
    attribution: "Personal reflection",
    featured: false,
  },
];

export function getFeaturedReflection(): Reflection | undefined {
  return REFLECTIONS.find((reflection) => reflection.featured) ?? REFLECTIONS[0];
}
