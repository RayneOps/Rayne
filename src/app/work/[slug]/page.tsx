import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { PROJECTS, getProject } from "@/content/projects";
import { Breadcrumbs, PageHeader, Section, StatusBadge, Tag, ReviewNote, MediaFrame } from "@/components/ui";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return buildMetadata({ path: `/work/${slug}`, title: "Project not found", description: "", noIndex: true });
  return buildMetadata({
    path: `/work/${project.slug}`,
    title: `${project.title}: case study`,
    description: project.summary,
    type: "article",
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Work", href: "/work" },
    { name: project.title, href: `/work/${project.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs.map((c) => ({ name: c.name, path: c.href }))),
        ]}
      />
      <PageHeader eyebrow="Case study" title={project.title} description={project.summary}>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <StatusBadge status={project.status} />
          {project.categories.map((category) => (
            <Tag key={category}>{category}</Tag>
          ))}
        </div>
        <div className="mt-6"><Breadcrumbs items={crumbs} /></div>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-12">
            <CaseBlock title="Problem">{project.problem}</CaseBlock>
            <CaseBlock title="Motivation">{project.motivation}</CaseBlock>
            <CaseBlock title="Team">{project.team}</CaseBlock>
            {project.role ? <CaseBlock title="My role">{project.role}</CaseBlock> : null}

            <div>
              <h2 className="text-2xl font-bold text-[var(--fg)]">Technical approach</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--fg-muted)] marker:text-[var(--accent)]">
                {project.technicalApproach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-[var(--fg)]">Verified implementation</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--fg-muted)] marker:text-[var(--accent)]">
                {project.verifiedImplementation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {project.results.length > 0 ? (
              <div>
                <h2 className="text-2xl font-bold text-[var(--fg)]">Results</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--fg-muted)] marker:text-[var(--accent)]">
                  {project.results.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            {project.lessons.length > 0 ? (
              <div>
                <h2 className="text-2xl font-bold text-[var(--fg)]">Lessons learned</h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-[var(--fg-muted)] marker:text-[var(--accent)]">
                  {project.lessons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <aside aria-label="Project details" className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">Technology stack</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item}><Tag>{item}</Tag></li>
                ))}
              </ul>
            </div>
            {project.media.map((media) => (
              <MediaFrame key={media.src} media={media} aspect="aspect-[4/3]" />
            ))}
            {project.links.length > 0 ? (
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">Links</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {project.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] underline-offset-4 hover:underline">
                        {link.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <p className="text-xs text-[var(--fg-subtle)]">Source: {project.sourceNote}</p>
            <ReviewNote show={project.ownerReview}>
              Some details on this page are being confirmed by the owner.
            </ReviewNote>
          </aside>
        </div>
      </Section>
    </>
  );
}

function CaseBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[var(--fg)]">{title}</h2>
      <p className="mt-4 text-[15px] leading-relaxed text-[var(--fg-muted)]">{children}</p>
    </div>
  );
}
