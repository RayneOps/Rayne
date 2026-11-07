import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { TRAINING } from "@/content/timeline";
import { AFFILIATIONS, EARLY_LEADERSHIP, EDUCATION_SUMMARY } from "@/content/education";
import { Breadcrumbs, Eyebrow, PageHeader, Section, ReviewNote } from "@/components/ui";
import { TimelineCard, VerificationBadge } from "@/components/records";

export const metadata: Metadata = buildMetadata({
  path: "/education",
  title: "Education, Training and Affiliations",
  description:
    "Education and training of Abubakar Usman Damilare: Mechatronics Engineering at FUT Minna, YELA and BeMINT training, Solid Edge CAD training, leadership programmes and professional affiliations.",
});

export default function EducationPage() {
  const featured = TRAINING.filter((entry) => entry.featured);
  const otherTraining = TRAINING.filter((entry) => !entry.featured);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Education", path: "/education" }])} />
      <PageHeader eyebrow="Education" title="Education, training and affiliations" description={EDUCATION_SUMMARY}>
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Education", href: "/education" }]} /></div>
      </PageHeader>

      <Section labelledBy="featured-heading">
        <Eyebrow>Featured</Eyebrow>
        <h2 id="featured-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Business and engineering training</h2>
        <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">
          Non-degree programmes, listed as training rather than academic qualifications.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featured.map((entry) => (
            <TimelineCard key={entry.id} entry={entry} />
          ))}
        </div>
      </Section>

      <Section dark labelledBy="training-heading">
        <Eyebrow>Other training</Eyebrow>
        <h2 id="training-heading" className="mt-2 text-3xl font-bold">Technical and professional development</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {otherTraining.map((entry) => (
            <TimelineCard key={entry.id} entry={entry} />
          ))}
        </div>
      </Section>

      <Section id="early-leadership" labelledBy="early-heading">
        <Eyebrow>Education and early leadership</Eyebrow>
        <h2 id="early-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">From secondary school onward</h2>
        <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">
          A short timeline. Each role links to its full record on the{" "}
          <Link href="/leadership" className="text-[var(--accent)] underline-offset-4 hover:underline">leadership page</Link>.
        </p>
        <ol className="mt-10 border-l-2 border-[var(--border-strong)] pl-8">
          {EARLY_LEADERSHIP.map((item) => (
            <li key={item.id} className="relative pb-10 last:pb-0">
              <span aria-hidden="true" className="absolute -left-[41px] top-1.5 h-3 w-3 rounded-full bg-[var(--accent)]" />
              <p className="text-sm text-[var(--fg-muted)]">{item.period}</p>
              <p className="mt-1 text-lg font-semibold text-[var(--fg)]">
                <Link href={item.href} className="hover:text-[var(--accent)]">{item.title}</Link>
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-3 text-sm text-[var(--fg-muted)]">
                {item.role} <VerificationBadge status={item.verification} />
              </p>
            </li>
          ))}
        </ol>
        <ReviewNote show>Exact school name spelling and years are being confirmed.</ReviewNote>
      </Section>

      <Section labelledBy="affiliations-heading">
        <Eyebrow>Professional and engineering affiliations</Eyebrow>
        <h2 id="affiliations-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Affiliations</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {AFFILIATIONS.map((item) => (
            <li key={item.id} className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-7">
              <div className="flex flex-wrap items-center gap-3"><VerificationBadge status={item.verification} /></div>
              <h3 className="mt-3 text-lg font-semibold">{item.organisation}</h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent)]">{item.membership}</p>
              <p className="mt-3 text-sm text-[var(--fg-muted)]">{item.summary}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
