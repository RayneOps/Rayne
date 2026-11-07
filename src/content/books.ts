import type { VerificationStatus } from "./types";

/**
 * Books & Ideas. An entry is published only when its title, author and
 * publication details are verified. Until then status is "draft" and the
 * entry is not rendered on any public page.
 */
export interface BookEntry {
  id: string;
  /** Exact title as it appears on the published book. */
  title: string;
  author: string;
  /** Owner's note on why the book mattered. */
  whyItMatters?: string;
  publication?: { publisher?: string; year?: number; source?: string };
  verification: VerificationStatus;
  sourceNote: string;
}

export const BOOKS: BookEntry[] = [
  {
    id: "tunde-ekpekurede-story",
    title: "However You Tell It, It Is Still a Story You Made Up",
    author: "Tunde Ekpekurede",
    whyItMatters: "A book the owner credits with shaping how they think about the stories people accept about themselves.",
    publication: {
      publisher: "HRPS Limited (per BusinessDay review)",
      year: 2023,
      source: "https://businessday.ng/?p=808283",
    },
    verification: "draft",
    sourceNote:
      "Owner supplied the title without the word \"That\"; the BusinessDay review prints \"However You Tell It, It Is Still a Story That You Made Up\". Exact title, author, and the owner's association with YELA / Learning for Living Business School are not confirmed. Kept as a draft; not displayed.",
  },
];

export function getPublishedBooks(): BookEntry[] {
  return BOOKS.filter((book) => book.verification === "verified" || book.verification === "owner-confirmed");
}
