import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { EXPERIENCE } from "@/content/experience";
import { TRAINING } from "@/content/timeline";
import { Breadcrumbs, Eyebrow, PageHeader, ReviewNote, Section } from "@/components/ui";
import { TimelineCard, VerificationBadge } from "@/components/records";

export const metadata: Metadata = buildMetadata({
  path: "/experience",
  title: "Experience and Training: Cybernovr, Jovid Engineering, YELA and BeMINT",
  description:
    "Professional experience and business and technical training of Abubakar Usman Damilare, including software work at Cybernovr, CAD internship experience, YELA and the BeMINT programme.",
});

export default function ExperiencePage() {
  const featured = TRAINING.filter((entry) => entry.featured);
  const others = TRAINING.filter((entry) => !entry.featured);

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Experience", path: "/experience" }])} />
      <PageHeader
        eyebrow="Experience"
        title="Experience and training"
        description="Roles and training with dates where they are confirmed. Approximate dates are written as approximate. Personal contributions are separated from team achievements."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Experience", href: "/experience" }]} /></div>
      </PageHeader>

      <Section labelledBy="roles-heading">
        <Eyebrow>Roles</Eyebrow>
        <h2 id="roles-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Professional experience</h2>
        <ol className="mt-10 space-y-8">
          {EXPERIENCE.map((role) => (
            <li key={role.id} id={role.id} className="scroll-mt-24 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {role.period ? <p className="text-sm text-[var(--fg-muted)]">{role.period}</p> : null}
                <VerificationBadge status={role.verification} />
              </div>
              <h3 className="mt-2 text-xl font-semibold text-[var(--fg)]">{role.title}</h3>
              <p className="text-sm font-medium text-[var(--accent)]">{role.organisation}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--fg-muted)]">{role.summary}</p>
              {role.responsibilities.length > 0 ? (
                <>
                  <h4 className="mt-5 text-sm font-semibold text-[var(--fg)]">My contributions</h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--fg-muted)] marker:text-[var(--accent)]">
                    {role.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              {role.teamAchievements && role.teamAchievements.length > 0 ? (
                <>
                  <h4 className="mt-5 text-sm font-semibold text-[var(--fg)]">Team work</h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--fg-muted)] marker:text-[var(--accent)]">
                    {role.teamAchievements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              ) : null}
              <ReviewNote show={role.ownerReview}>Some details of this role are being confirmed by the owner.</ReviewNote>
            </li>
          ))}
        </ol>
      </Section>

      <Section dark labelledBy="featured-training-heading">
        <Eyebrow>Featured training</Eyebrow>
        <h2 id="featured-training-heading" className="mt-2 text-3xl font-bold">Business and engineering education</h2>
        <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">
          Non-degree programmes. They are listed as training, not as academic qualifications.
        </p>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featured.map((entry) => (
            <TimelineCard key={entry.id} entry={entry} />
          ))}
        </div>
      </Section>

      <Section labelledBy="other-training-heading">
        <Eyebrow>Training</Eyebrow>
        <h2 id="other-training-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Other training</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {others.map((entry) => (
            <TimelineCard key={entry.id} entry={entry} />
          ))}
        </div>
        <p className="mt-8 text-sm text-[var(--fg-muted)]">
          Certificates and verification links are on the <a className="text-[var(--accent)] underline-offset-4 hover:underline" href="/recognition">recognition page</a>.
        </p>
      </Section>
    </>
  );
}
