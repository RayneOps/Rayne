import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata, breadcrumbSchema, articleSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { getPublishedPost, getPublishedPosts } from "@/content/writing";
import { Breadcrumbs, PageHeader, Section } from "@/components/ui";

export function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) return buildMetadata({ path: `/journal/${slug}`, title: "Article not found", description: "", noIndex: true });
  return buildMetadata({
    path: `/journal/${post.slug}`,
    title: post.title,
    description: post.description,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function WritingPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Journal", href: "/journal" },
    { name: post.title, href: `/journal/${post.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            path: `/journal/${post.slug}`,
            title: post.title,
            description: post.description,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
          }),
          breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href }))),
        ]}
      />
      <PageHeader eyebrow="Article" title={post.title} description={post.description}>
        <p className="mt-4 text-sm text-[var(--fg-muted)]">
          <time dateTime={post.publishedAt}>{post.publishedAt}</time>
          {post.updatedAt ? <> · Updated <time dateTime={post.updatedAt}>{post.updatedAt}</time></> : null}
        </p>
        <div className="mt-6"><Breadcrumbs items={crumbs} /></div>
      </PageHeader>
      <Section>
        <article className="mx-auto max-w-2xl space-y-5 text-[16px] leading-relaxed text-[var(--fg-muted)]">
          {post.body.map((block, index) => {
            if (block.type === "h2") return <h2 key={index} className="pt-4 text-2xl font-bold text-[var(--fg)]">{block.text}</h2>;
            if (block.type === "ul") return <ul key={index} className="list-disc space-y-2 pl-6">{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
            if (block.type === "code") return <pre key={index} className="overflow-x-auto rounded-[var(--radius-lg)] bg-[var(--surface)] p-4 text-sm"><code>{block.code}</code></pre>;
            return <p key={index}>{block.text}</p>;
          })}
        </article>
      </Section>
    </>
  );
}
