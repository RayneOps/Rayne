import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { LEADERSHIP } from "@/content/timeline";
import { PROGRAMMES } from "@/content/credentials";
import { Breadcrumbs, Eyebrow, PageHeader, Section } from "@/components/ui";
import { TimelineCard } from "@/components/records";

export const metadata: Metadata = buildMetadata({
  path: "/leadership",
  title: "Leadership: Student Organisations, Clubs and Fellowships",
  description:
    "Leadership timeline of Abubakar Usman Damilare: school clubs, student organisations, the NSK AI Campus Chapter at FUT Minna, and fellowship and ambassador programmes.",
});

export default function LeadershipPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Leadership", path: "/leadership" }])} />
      <PageHeader
        eyebrow="Leadership"
        title="Leadership timeline"
        description="Student and community leadership, in order of the roles. Titles are shown exactly as held; where a title is a camp or team role, it is described as one."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Leadership", href: "/leadership" }]} /></div>
      </PageHeader>

      <Section labelledBy="timeline-heading">
        <Eyebrow>Timeline</Eyebrow>
        <h2 id="timeline-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Student organisations and clubs</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-2">
          {LEADERSHIP.map((entry) => (
            <li key={entry.id}>
              <TimelineCard entry={entry} />
            </li>
          ))}
        </ol>
      </Section>

      <Section dark labelledBy="programmes-heading">
        <Eyebrow>Fellowships and ambassador roles</Eyebrow>
        <h2 id="programmes-heading" className="mt-2 text-3xl font-bold">Programmes</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.map((programme) => (
            <li key={programme.id} className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{programme.category}</p>
              <h3 className="mt-2 text-base font-semibold text-[var(--fg)]">{programme.name}</h3>
              <p className="text-sm text-[var(--fg-muted)]">{programme.organisation}</p>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">{programme.summary}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
