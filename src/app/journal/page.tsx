import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { getPublishedPosts } from "@/content/writing";
import { Breadcrumbs, PageHeader, Section, Tag } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/journal",
  title: "Writing: Engineering, AI Systems and Building Ventures",
  description:
    "Original articles and project notes by Abubakar Usman Damilare on agentic AI, engineering, robotics and building technology ventures.",
});

export default function WritingPage() {
  const posts = getPublishedPosts();
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Journal", path: "/journal" }])} />
      <PageHeader
        eyebrow="Writing"
        title="Writing and insights"
        description="Technical explanations, project notes and reflections, published after review."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Journal", href: "/journal" }]} /></div>
      </PageHeader>
      <Section>
        {posts.length === 0 ? (
          <p className="max-w-2xl text-[var(--fg-muted)]">
            No articles are published yet. New posts appear here once the owner has reviewed them.
          </p>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug} className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
                <p className="text-sm text-[var(--fg-muted)]"><time dateTime={post.publishedAt}>{post.publishedAt}</time></p>
                <h2 className="mt-2 text-xl font-semibold"><Link href={`/journal/${post.slug}`} className="hover:text-[var(--accent)]">{post.title}</Link></h2>
                <p className="mt-2 text-sm text-[var(--fg-muted)]">{post.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{post.tags.map((tag) => <li key={tag}><Tag>{tag}</Tag></li>)}</ul>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
