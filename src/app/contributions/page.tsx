import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CONTRIBUTIONS } from "@/content/contributions";
import { Breadcrumbs, PageHeader, Section, Tag, ReviewNote } from "@/components/ui";
import { VerificationBadge } from "@/components/records";

export const metadata: Metadata = buildMetadata({
  path: "/contributions",
  title: "Contributions: Team Work, Platforms and Technical Leadership",
  description:
    "Contributions of Abubakar Usman Damilare inside organisations and teams: Cybernovr platforms, CropVault engineering leadership, Classence technical advisory and team competition work.",
});

export default function ContributionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contributions", path: "/contributions" }])} />
      <PageHeader
        eyebrow="Contributions"
        title="Contributions"
        description="Work done inside organisations, startup teams and collaborative projects. These are the owner's contributions to work that belongs to others or to a team. Confidential implementation details are not published."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contributions", href: "/contributions" }]} /></div>
      </PageHeader>

      <Section>
        <ol className="space-y-12">
          {CONTRIBUTIONS.map((item) => (
            <li key={item.id} id={item.id} className="scroll-mt-24 border-t border-[var(--border-strong)] pt-10">
              <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:gap-12">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <VerificationBadge status={item.verification} />
                    {item.period ? <span className="text-sm text-[var(--fg-muted)]">{item.period}</span> : null}
                  </div>
                  <h2 className="mt-3 text-2xl font-semibold text-[var(--fg)]">{item.organisation}</h2>
                  <p className="mt-2 text-sm font-medium text-[var(--accent)]">{item.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]"><span className="font-semibold text-[var(--fg)]">Problem: </span>{item.problem}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">My scope</h3>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[var(--fg-muted)] marker:text-[var(--accent)]">
                    {item.scope.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                  {item.technologies.length > 0 ? (
                    <ul className="mt-5 flex flex-wrap gap-2">{item.technologies.map((tech) => <li key={tech}><Tag>{tech}</Tag></li>)}</ul>
                  ) : null}
                  {item.outcomes.length > 0 ? (
                    <div className="mt-5">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">Outcome</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-[var(--fg-muted)]">{item.outcomes.map((o) => <li key={o}>{o}</li>)}</ul>
                    </div>
                  ) : null}
                  {item.evidence && item.evidence.length > 0 ? (
                    <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                      {item.evidence.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] underline-offset-4 hover:underline">{link.label}<span className="sr-only"> (opens in a new tab)</span></a>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <ReviewNote show={item.verification === "needs-verification"}>Some details of this contribution are being confirmed.</ReviewNote>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-16 text-sm text-[var(--fg-muted)]">
          Products the owner founds or leads are on the <Link href="/products" className="text-[var(--accent)] underline-offset-4 hover:underline">products page</Link>.
          Employment is on the <Link href="/experience" className="text-[var(--accent)] underline-offset-4 hover:underline">experience page</Link>.
        </p>
      </Section>
    </>
  );
}
