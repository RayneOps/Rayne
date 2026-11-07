import { PROJECTS } from "@/content/projects";
import { getPublishedPosts } from "@/content/writing";

/**
 * Indexable public routes. Redirect sources (/projects, /ventures, /awards,
 * /certifications, /writing, /initiatives) are not listed. Private, preview,
 * API and utility routes never appear.
 */
export interface IndexableRoute {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
  /** ISO date for lastModified, when known. */
  lastModified?: string;
}

export const STATIC_ROUTES: IndexableRoute[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/work", priority: 0.9, changeFrequency: "weekly" },
  { path: "/products", priority: 0.9, changeFrequency: "monthly" },
  { path: "/stack", priority: 0.7, changeFrequency: "monthly" },
  { path: "/experience", priority: 0.8, changeFrequency: "monthly" },
  { path: "/education", priority: 0.8, changeFrequency: "monthly" },
  { path: "/leadership", priority: 0.7, changeFrequency: "monthly" },
  { path: "/recognition", priority: 0.8, changeFrequency: "monthly" },
  { path: "/leadership", priority: 0.8, changeFrequency: "monthly" },
  { path: "/community", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contributions", priority: 0.6, changeFrequency: "monthly" },
  { path: "/journal", priority: 0.7, changeFrequency: "weekly" },
  { path: "/gallery", priority: 0.5, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
  { path: "/resume", priority: 0.6, changeFrequency: "monthly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
];

export function getIndexableRoutes(): IndexableRoute[] {
  const caseStudyRoutes: IndexableRoute[] = PROJECTS.map((project) => ({
    path: `/work/${project.slug}`,
    priority: project.featured ? 0.8 : 0.6,
    changeFrequency: "monthly",
  }));

  // Products are listed on /products; there are no separate product pages.
  const journalRoutes: IndexableRoute[] = getPublishedPosts().map((post) => ({
    path: `/journal/${post.slug}`,
    priority: 0.7,
    changeFrequency: "yearly",
    lastModified: post.updatedAt ?? post.publishedAt,
  }));

  return [...STATIC_ROUTES, ...caseStudyRoutes, ...journalRoutes];
}
