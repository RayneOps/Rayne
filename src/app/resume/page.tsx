import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { EXPERIENCE } from "@/content/experience";
import { EDUCATION_SUMMARY } from "@/content/education";
import { Breadcrumbs, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/resume",
  title: "Resume Overview",
  description:
    "Resume overview of Abubakar Usman Damilare: education, professional experience, training and leadership, with links to the full sections of this site.",
});

/**
 * No CV file is in the repository, so no download is offered. When a verified
 * CV is supplied, add it under public/ and show a download link here.
 */
export default function ResumePage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Resume", path: "/resume" }])} />
      <PageHeader
        eyebrow="Resume"
        title="Resume overview"
        description="A summary of education, experience and training. Each section links to its full entry."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Resume", href: "/resume" }]} /></div>
      </PageHeader>
      <Section>
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold">Education</h2>
            <p className="mt-3 text-[15px] text-[var(--fg-muted)]">{EDUCATION_SUMMARY}</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold">Experience</h2>
            <ul className="mt-3 space-y-3 text-[15px] text-[var(--fg-muted)]">
              {EXPERIENCE.map((role) => (
                <li key={role.id}>
                  <Link href={`/experience#${role.id}`} className="font-medium text-[var(--fg)] underline-offset-4 hover:underline">{role.title}</Link>
                  <span className="block text-sm">{role.organisation}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 text-sm text-[var(--fg-muted)]">
          A downloadable CV is not published yet. To request the CV, <Link href="/contact" className="text-[var(--accent)] underline-offset-4 hover:underline">contact me</Link>.
        </p>
      </Section>
    </>
  );
}
