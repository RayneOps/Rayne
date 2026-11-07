import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { AWARDS, CERTIFICATIONS } from "@/content/credentials";
import type { Award } from "@/content/types";
import { Breadcrumbs, Eyebrow, PageHeader, Section, Tag } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/recognition",
  title: "Recognition: Awards, Scholarships and Certificates",
  description:
    "Awards, scholarships, participation and certificates of Abubakar Usman Damilare, with documentation status. Team participation is shown separately from awards won.",
});

const DOCUMENTATION_LABEL: Record<Award["documentation"], string> = {
  documented: "Documented",
  "owner-provided": "Owner-provided; documentation to be filed",
  pending: "Documentation pending",
};

const KIND_SECTIONS: { kind: Award["kind"]; heading: string; intro: string }[] = [
  { kind: "award", heading: "Awards", intro: "Competitive results." },
  { kind: "scholarship", heading: "Scholarships", intro: "Scholarships and scholar recognition." },
  { kind: "participation", heading: "Participation", intro: "Team participation. These are not awards." },
];

export default function RecognitionPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Recognition", path: "/recognition" }])} />
      <PageHeader
        eyebrow="Recognition"
        title="Awards, scholarships and certificates"
        description="Each entry shows its kind and what documentation exists. Participation is never presented as a competitive award."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Recognition", href: "/recognition" }]} /></div>
      </PageHeader>

      {KIND_SECTIONS.map((section) => {
        const items = AWARDS.filter((award) => award.kind === section.kind);
        if (items.length === 0) return null;
        return (
          <Section key={section.kind} labelledBy={`kind-${section.kind}`}>
            <Eyebrow>{section.heading}</Eyebrow>
            <h2 id={`kind-${section.kind}`} className="mt-2 text-3xl font-bold text-[var(--fg)]">{section.heading}</h2>
            <p className="mt-3 text-[var(--fg-muted)]">{section.intro}</p>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {items.map((award) => (
                <li key={award.id} id={award.id} className="scroll-mt-24 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    {award.year ? <Tag>{award.year}</Tag> : null}
                    <span className="text-xs font-medium text-[var(--fg-subtle)]">{DOCUMENTATION_LABEL[award.documentation]}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-[var(--fg)]">{award.title}</h3>
                  {award.certificateAsset ? (
                    <figure className="mt-4 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)]">
                      <Image src={award.certificateAsset} alt={`Certificate: ${award.title}, issued by ${award.issuer}`} width={497} height={707} sizes="(min-width: 768px) 40vw, 90vw" className="h-auto w-full" />
                    </figure>
                  ) : null}
                  <p className="mt-1 text-sm text-[var(--accent)]">{award.issuer}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-muted)]">{award.description}</p>
                </li>
              ))}
            </ul>
          </Section>
        );
      })}

      <Section dark labelledBy="certificates-heading">
        <Eyebrow>Certificates</Eyebrow>
        <h2 id="certificates-heading" className="mt-2 text-3xl font-bold">Certificates and training programmes</h2>
        <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">
          Shown with their issuer. Where a verification link exists, it points to the issuer&apos;s record.
        </p>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((certification) => (
            <li key={certification.id} id={certification.id} className="scroll-mt-24 flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] shadow-sm">
              {certification.media ? (
                <div className="relative aspect-[4/3] bg-[var(--bg)]">
                  <Image src={certification.media.src} alt={certification.media.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
                </div>
              ) : null}
              <div className="flex flex-1 flex-col gap-2 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{certification.provider}</p>
                <h3 className="text-base font-semibold text-[var(--fg)]">{certification.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{certification.summary}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
                  <Tag>{certification.category}</Tag>
                  {certification.verifyUrl ? (
                    <a href={certification.verifyUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[var(--accent)] underline-offset-4 hover:underline">
                      Verify certificate<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
