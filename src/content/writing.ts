import type { WritingPost } from "./types";

/**
 * Original articles. No articles were found in the existing portfolio, so
 * none are published. Add a post here with `published: true` once the owner
 * has reviewed the text. Drafts (published: false) never reach the sitemap,
 * the listing or the static routes.
 */
export const WRITING: WritingPost[] = [];

export function getPublishedPosts(): WritingPost[] {
  return WRITING.filter((post) => post.published).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  );
}

export function getPublishedPost(slug: string): WritingPost | undefined {
  return getPublishedPosts().find((post) => post.slug === slug);
}
