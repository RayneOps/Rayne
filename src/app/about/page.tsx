import Image from "next/image";
import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { SITE } from "@/content/site";
import { REFLECTIONS } from "@/content/reflections";
import { PageHeader, Section, Eyebrow, Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/about",
  title: "About Abubakar Usman Damilare",
  description:
    "Background, engineering interests, leadership philosophy and personal reflections of Abubakar Usman Damilare (RayneOps), an agentic AI and mechatronics engineering student at FUT Minna.",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHeader eyebrow="About" title={`About ${SITE.name}`}>
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} /></div>
      </PageHeader>

      <Section labelledBy="background-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-2xl)] shadow-md">
            <Image
              src="/images/profile/usman-portrait.webp"
              alt="Portrait of Abubakar Usman Damilare"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-[var(--fg-muted)]">
            <h2 id="background-heading" className="text-3xl font-bold text-[var(--fg)]">Background</h2>
            <p>
              I am a Mechatronics Engineering student at the Federal University of Technology, Minna. My work sits where
              hardware and software meet: embedded systems, CAD, robotics, and AI systems that take real actions in
              real workflows.
            </p>
            <p>
              My path did not start with code. It started with community: scouting, the Muslim Students&apos; Society,
              Interact and Rotary service, and volunteering with the Nigerian Red Cross and WARIF. Those experiences taught
              me that impact needs empathy, and that scaling it needs business and technology skills.
            </p>
            <p>
              That led to the Youth Entrepreneurship and Leadership Academy (YELA), where I studied real business cases and
              learned to reason about strategy, market entry and operations. Through BeMINT I moved into digital
              prototyping and CAD, including Siemens Solid Edge training, and later into an industrial design internship.
              I contribute to software at Cybernovr, including AI-powered features, and I am the founder of RayneOps, my
              technology company.
            </p>
          </div>
        </div>
      </Section>

      <Section dark labelledBy="interests-heading">
        <Eyebrow>Engineering interests</Eyebrow>
        <h2 id="interests-heading" className="mt-2 text-3xl font-bold">Where I focus</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Agentic AI and autonomous systems", "Agents that plan, act and stop for human approval when it matters."],
            ["Workflow automation", "Turning repetitive operations into reliable, auditable pipelines."],
            ["Robotics and mechatronics", "Embedded control, sensing and the hardware behind physical systems."],
            ["Engineering design and CAD", "Solid Edge modelling, assemblies and manufacturing drawings."],
            ["Cybersecurity applications", "Security-minded software, from education programmes to SOC tooling."],
            ["Technology entrepreneurship", "Building products and teams that solve problems people really have."],
          ].map(([title, text]) => (
            <li key={title} className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6">
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="philosophy-heading">
        <h2 id="philosophy-heading" className="text-3xl font-bold text-[var(--fg)]">Leadership philosophy</h2>
        <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-[var(--fg-muted)]">
          Written in the owner&apos;s own words after confirmation. Planned features on this site are labelled as planned,
          and team work is credited to the team.
        </p>
      </Section>

      <Section id="reflections" labelledBy="reflections-heading" dark>
        <Eyebrow>Principles &amp; Reflections</Eyebrow>
        <h2 id="reflections-heading" className="mt-2 text-3xl font-bold">In my own words</h2>
        <ul className="mt-10 space-y-8">
          {REFLECTIONS.map((reflection) => (
            <li key={reflection.id} className="border-l-2 border-[var(--accent)] pl-6">
              <p className="text-xl font-medium leading-snug sm:text-2xl">&ldquo;{reflection.text}&rdquo;</p>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">{reflection.attribution}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="gallery-link-heading">
        <Eyebrow>Gallery</Eyebrow>
        <h2 id="gallery-link-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Photographs from the work</h2>
        <p className="mt-4 max-w-2xl text-[var(--fg-muted)]">
          Engineering work and community service, each captioned and linked to its record.
        </p>
        <p className="mt-6"><a href="/gallery" className="text-[var(--accent)] underline-offset-4 hover:underline">Open the gallery</a></p>
        <p className="mt-4"><a href="/stack" className="text-[var(--accent)] underline-offset-4 hover:underline">Technology stack</a></p>
      </Section>
    </>
  );
}
