import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { STACK, HARDWARE_AND_AUTONOMY, type EvidenceLevel } from "@/content/stack";
import { Breadcrumbs, Eyebrow, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/stack",
  title: "Technology Stack and Hardware & Autonomous Systems",
  description:
    "Technologies used by Abubakar Usman Damilare across software, AI, data, CAD, embedded systems and robotics, each marked hands-on, owner-confirmed or owner-reported, with the project where it is used.",
});

const LABEL: Record<EvidenceLevel, string> = {
  "hands-on": "Hands-on",
  "owner-confirmed": "Owner-confirmed",
  "owner-reported": "Owner-reported",
};

export default function StackPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Stack", path: "/stack" }])} />
      <PageHeader
        eyebrow="Technology stack"
        title="What I work with"
        description="Each technology is marked hands-on (with the project or certificate that shows it), owner-confirmed (the owner has worked with it, with no repository evidence located yet), or owner-reported. No proficiency levels are claimed."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Stack", href: "/stack" }]} /></div>
      </PageHeader>

      {STACK.map((category, index) => (
        <Section key={category.id} labelledBy={`stack-${category.id}`} dark={index % 2 === 1}>
          <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:gap-16">
            <div>
              <Eyebrow>{String(index + 1).padStart(2, "0")}</Eyebrow>
              <h2 id={`stack-${category.id}`} className="mt-2 text-2xl font-bold">{category.heading}</h2>
            </div>
            <ul className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {category.items.map((item) => (
                <li key={item.name} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6">
                  <div>
                    <p className="font-semibold text-[var(--fg)]">{item.name}</p>
                    <p className="mt-0.5 text-sm text-[var(--fg-muted)]">{item.where}</p>
                  </div>
                  <p className={`text-xs font-semibold uppercase tracking-wider ${item.evidence === "owner-reported" ? "text-[var(--fg-subtle)]" : "text-[var(--accent)]"}`}>
                    {LABEL[item.evidence]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      ))}

      <Section labelledBy="hardware-heading">
        <Eyebrow>Hardware and autonomous systems</Eyebrow>
        <h2 id="hardware-heading" className="mt-2 max-w-2xl text-3xl font-bold text-[var(--fg)]">Mechatronics, CAD and autonomy</h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--fg-muted)]">{HARDWARE_AND_AUTONOMY.intro}</p>
        <div className="mt-10 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-7 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{HARDWARE_AND_AUTONOMY.aeryn.stage}</p>
          <h3 className="mt-2 text-xl font-semibold text-[var(--fg)]">{HARDWARE_AND_AUTONOMY.aeryn.name}</h3>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[var(--fg-muted)]">{HARDWARE_AND_AUTONOMY.aeryn.description}</p>
        </div>
        <p className="mt-10 text-sm text-[var(--fg-muted)]">
          The verified engineering work is the <Link href="/work/derby-car-cad-assembly" className="text-[var(--accent)] underline-offset-4 hover:underline">derby car CAD assembly</Link> and the{" "}
          <Link href="/work/perimeter-intruder-alarm" className="text-[var(--accent)] underline-offset-4 hover:underline">perimeter intruder alarm</Link>.
        </p>
      </Section>
    </>
  );
}
