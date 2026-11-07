/**
 * Content model for the portfolio. Every entry is plain typed data so that
 * new projects, roles, awards and articles can be added without editing JSX.
 *
 * Verification rules (see ../../CONTENT_INVENTORY.md):
 * - `sourceNote` records where a claim came from. Entries without a source
 *   must not be published.
 * - `ownerReview: true` marks details that still need the owner to confirm
 *   before launch. Such entries stay out of the sitemap-driven public
 *   listings only if the page explicitly filters them; they are otherwise
 *   shown and listed in PRELAUNCH_AUDIT.md.
 */

export type ProjectCategory =
  | "Agentic AI"
  | "Automation"
  | "Software Engineering"
  | "Robotics"
  | "Mechatronics"
  | "CAD"
  | "Cybersecurity"
  | "Entrepreneurship";

/** Status vocabulary copied from RayneOps-Web (src/lib/data/status.ts). */
export type ProductStatus =
  | "planned"
  | "provisional"
  | "in-development"
  | "private-alpha"
  | "early-access"
  | "beta"
  | "coming-soon"
  | "live"
  | "completed"
  | "owner-to-confirm";

/**
 * Verification status for every record.
 * - verified: backed by a document, official source or repository file.
 * - owner-confirmed: stated by the owner; documentation not yet filed.
 * - needs-verification: partially known; must not be presented as fact.
 * - draft: not for publication.
 */
export type VerificationStatus = "verified" | "owner-confirmed" | "needs-verification" | "draft";

/** Whether a venture is the owner's own company, a co-founded one, or a technical role. */
/**
 * The owner's role in an initiative. Categories are never mixed on a page.
 * - founder-owner: founded or owns (RayneOps and its products).
 * - cto-engineering-lead: leads the software engineering side, not the owner.
 * - technical-advisor: technical guidance and planning, not the owner's venture.
 * - team-contributor: worked on within a team.
 */
export type VentureCategory =
  | "founder-owner"
  | "cto-engineering-lead"
  | "technical-advisor"
  | "team-contributor";

/** Media always renders with `fill` inside an aspect-ratio frame. */
export interface MediaItem {
  src: string;
  alt: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  summary: string;
  categories: ProjectCategory[];
  status: ProductStatus;
  /** Who built it, in plain words. Never implies sole authorship unless verified. */
  team: string;
  /** The owner's personal contribution. Omitted section if not confirmed. */
  role?: string;
  problem: string;
  motivation: string;
  technicalApproach: string[];
  stack: string[];
  /** Only verified implementation facts. Each entry should be checkable. */
  verifiedImplementation: string[];
  /** Results with a source. Empty array hides the section. */
  results: string[];
  lessons: string[];
  media: MediaItem[];
  links: { label: string; href: string }[];
  sourceNote: string;
  ownerReview: boolean;
  featured: boolean;
  year?: string;
}

export interface ExperienceEntry {
  id: string;
  title: string;
  organisation: string;
  /** Free text period; approximate dates are written as approximate. */
  period?: string;
  current: boolean;
  summary: string;
  /** Owner's personal contributions. */
  responsibilities: string[];
  /** Team achievements, kept separate from personal contributions. */
  teamAchievements?: string[];
  verification: VerificationStatus;
  sourceNote: string;
  ownerReview: boolean;
}

export interface Venture {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  /** Omitted for companies; products carry their catalogue status. */
  status?: ProductStatus;
  category: VentureCategory;
  /** Relationship to the owner, verified against source. */
  relationship: string;
  highlights: string[];
  media?: MediaItem;
  href?: string;
  /** Public evidence links (official pages, press coverage, company posts). */
  evidence?: { label: string; href: string }[];
  verification: VerificationStatus;
  sourceNote: string;
  ownerReview: boolean;
}

export interface Award {
  id: string;
  /** Certificate image path the owner adds to the repository. Never fabricated. */
  certificateAsset?: string;
  /** Distinguishes competitive awards from scholarships, certificates and participation. */
  kind: "award" | "scholarship" | "certificate" | "participation";
  title: string;
  issuer: string;
  year?: string;
  description: string;
  /** Documentation status drives whether the award is shown publicly. */
  documentation: "documented" | "owner-provided" | "pending";
  sourceNote: string;
}

export interface Certification {
  id: string;
  title: string;
  provider: string;
  summary: string;
  media?: MediaItem;
  verifyUrl?: string;
  category: "Engineering" | "Digital skills" | "Entrepreneurship" | "Leadership" | "Humanitarian";
  sourceNote: string;
}

export interface ProgrammeEntry {
  id: string;
  name: string;
  organisation: string;
  summary: string;
  category: "Leadership" | "Community" | "Fellowship" | "Scholarship";
  sourceNote: string;
}

export interface WritingPost {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  /** Body as typed blocks, so no MDX toolchain is required. */
  body: WritingBlock[];
  published: boolean;
}

export type WritingBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "code"; code: string; language?: string };
