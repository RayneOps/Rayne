import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { VENTURES } from "@/content/ventures";
import type { Venture, VentureCategory } from "@/content/types";
import { Breadcrumbs, ButtonLink, Eyebrow, PageHeader, Section, StatusBadge } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/products",
  title: "Products and Initiatives: Founder, CTO and Technical Advisor Roles",
  description:
    "Products and initiatives of Abubakar Usman Damilare: RayneOps and its products (founder), CropVault (CTO / Full Stack Developer) and Classence (technical lead and advisor, developed by Yabvil).",
});

/** Each role is its own section so ownership is never implied across roles. */
const SECTIONS: { category: VentureCategory; heading: string; intro: string }[] = [
  { category: "founder-owner", heading: "Founder", intro: "Companies and products the owner founded." },
  {
    category: "cto-engineering-lead",
    heading: "CTO and engineering lead",
    intro: "Ventures where the owner leads the software engineering side. The owner did not found these.",
  },
  {
    category: "technical-advisor",
    heading: "Technical advisor",
    intro: "Products developed by others, where the owner provides technical leadership and advice. The owner did not found these.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])} />
      <PageHeader
        eyebrow="Products and initiatives"
        title="Products and initiatives"
        description="Each product lists the owner's role and its real development status. Where the owner is not the founder, that is stated first."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Products", href: "/products" }]} /></div>
      </PageHeader>

      {SECTIONS.map((section) => {
        const items = VENTURES.filter((venture) => venture.category === section.category);
        if (items.length === 0) return null;
        return (
          <Section key={section.category} labelledBy={`group-${section.category}`}>
            <Eyebrow>{section.heading}</Eyebrow>
            <h2 id={`group-${section.category}`} className="mt-2 text-3xl font-bold text-[var(--fg)]">{section.heading}</h2>
            <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">{section.intro}</p>
            <ul className="mt-12 space-y-10">
              {items.map((venture) => (
                <ProductEntry key={venture.slug} venture={venture} />
              ))}
            </ul>
          </Section>
        );
      })}

      <Section dark labelledBy="company-cta">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 id="company-cta" className="text-2xl font-bold">RayneOps</h2>
            <p className="mt-2 text-[var(--fg-muted)]">
              The umbrella company behind VenturePilot AI, OpenOrbit and ForgeMind. Its corporate site lists products with their status.
            </p>
          </div>
          <ButtonLink href="https://rayneops.dev" external variant="secondary">Visit rayneops.dev</ButtonLink>
        </div>
      </Section>
    </>
  );
}

function ProductEntry({ venture }: { venture: Venture }) {
  const internal = venture.href?.startsWith("/");
  return (
    <li id={venture.slug} className="scroll-mt-24 grid gap-6 border-t border-[var(--border-strong)] pt-8 md:grid-cols-[1fr_1.3fr] md:gap-12">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {venture.status ? <StatusBadge status={venture.status} /> : null}
        </div>
        <h3 className="mt-3 text-2xl font-semibold text-[var(--fg)]">{venture.name}</h3>
        <p className="mt-2 text-sm font-medium text-[var(--accent)]">{venture.relationship}</p>
        <p className="mt-4 text-sm italic text-[var(--fg-subtle)]">{venture.tagline}</p>
      </div>
      <div>
        <p className="text-[15px] leading-relaxed text-[var(--fg-muted)]">{venture.description}</p>
        {venture.highlights.length > 0 ? (
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--fg-muted)] marker:text-[var(--accent)]">
            {venture.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : null}
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {internal && venture.href ? (
            <li><a href={venture.href} className="text-[var(--accent)] underline-offset-4 hover:underline">Case study</a></li>
          ) : null}
          {(venture.evidence ?? []).map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] underline-offset-4 hover:underline">
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
