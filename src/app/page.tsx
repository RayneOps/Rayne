import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE, ORGANISATIONS } from "@/content/site";
import { PROJECTS } from "@/content/projects";
import { VENTURES } from "@/content/ventures";
import { EXPERIENCE } from "@/content/experience";
import { TRAINING } from "@/content/timeline";
import { AWARDS } from "@/content/credentials";
import { getFeaturedReflection, REFLECTIONS } from "@/content/reflections";
import { ButtonLink, Eyebrow, Section, StatusBadge } from "@/components/ui";
import { TimelineCard } from "@/components/records";

export const metadata: Metadata = buildMetadata({
  path: "/",
  title: "Abubakar Usman Damilare | Agentic AI & Autonomous Systems Engineer",
  description:
    "Abubakar Usman Damilare (RayneOps): agentic AI and autonomous systems engineer, founder of RayneOps and Mechatronics Engineering student at FUT Minna. Work, products, experience and achievements.",
});

const CAPABILITIES = [
  ["Agentic AI and autonomous systems", "Agents that plan, act and hand consequential decisions back to a person."],
  ["Workflow automation", "Repeatable operations turned into reliable, auditable pipelines."],
  ["Robotics and mechatronics", "Embedded control, sensing and the hardware behind physical systems."],
  ["CAD and engineering design", "Solid Edge modelling, assemblies and manufacturing drawings."],
  ["Cybersecurity-related software", "Security-minded web and platform work, from education to operations tooling."],
  ["Technology entrepreneurship", "Building products and teams around problems people actually have."],
];

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((project) => project.featured).slice(0, 3);
  const products = VENTURES.filter((venture) => venture.category !== "team-contributor");
  const featuredTraining = TRAINING.filter((entry) => entry.featured);
  const roles = EXPERIENCE.slice(0, 2);
  const achievements = AWARDS.filter((award) => award.kind === "award" || award.kind === "scholarship");
  const reflection = getFeaturedReflection();

  return (
    <>
      <section aria-labelledby="hero-title" className="border-b border-[var(--border)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
          <div className="rise-in">
            <p className="text-sm font-medium text-[var(--fg-muted)]">{SITE.location}</p>
            <h1 id="hero-title" className="mt-4 text-4xl font-bold leading-[1.02] text-[var(--fg)] sm:text-6xl">
              {SITE.name}
            </h1>
            <p className="mt-6 text-lg font-medium leading-relaxed text-[var(--accent)] sm:text-xl">{SITE.heroTitle}</p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--fg-muted)]">
              I build AI systems, automation, robots and engineering software, and I start ventures around them. The
              work runs from CAD and embedded hardware to AI products, guided by one idea: bridging hardware precision
              with software scalability through entrepreneurship.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/work">Explore My Work</ButtonLink>
              <ButtonLink href="/about" variant="secondary">About Me</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Get in Touch</ButtonLink>
            </div>
            <p className="mt-7 text-sm text-[var(--fg-muted)]">
              Founder of{" "}
              <a href={ORGANISATIONS.rayneops.url} className="font-semibold text-[var(--accent)] underline-offset-4 hover:underline" rel="noopener">
                RayneOps
              </a>
              , an umbrella technology company.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:max-w-none">
            <div className="app-window overflow-hidden">
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src="/images/profile/usman-portrait.webp"
                  alt="Portrait of Abubakar Usman Damilare, smiling, in a navy blazer and white shirt"
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 90vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section labelledBy="work-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 id="work-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Case studies</h2>
          </div>
          <ButtonLink href="/work" variant="ghost">All work</ButtonLink>
        </div>
        <ol className="mt-12 space-y-12">
          {featuredProjects.map((project, index) => (
            <li key={project.slug} className="grid gap-6 border-t border-[var(--border-strong)] pt-8 md:grid-cols-[auto_1fr] md:gap-10">
              <span className="font-display text-sm font-semibold text-[var(--fg-subtle)]">0{index + 1}</span>
              <div className="max-w-2xl">
                <div className="flex flex-wrap gap-2"><StatusBadge status={project.status} /></div>
                <h3 className="mt-3 text-2xl font-semibold text-[var(--fg)]">
                  <Link href={`/work/${project.slug}`} className="hover:text-[var(--accent)]">{project.title}</Link>
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-muted)]">{project.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section dark labelledBy="build-heading">
        <Eyebrow>What I build</Eyebrow>
        <h2 id="build-heading" className="mt-2 max-w-2xl text-3xl font-bold">Software, hardware and the systems between them</h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2">
          {CAPABILITIES.map(([title, text]) => (
            <li key={title} className="bg-[var(--bg)] p-7">
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm"><Link href="/stack" className="text-[var(--accent)] underline-offset-4 hover:underline">The full technology stack, marked hands-on or owner-reported</Link></p>
      </Section>

      <Section labelledBy="products-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Products and experiments</Eyebrow>
            <h2 id="products-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Ventures and products</h2>
          </div>
          <ButtonLink href="/products" variant="ghost">All products</ButtonLink>
        </div>
        <ul className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {products.map((product) => (
            <li key={product.slug} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-lg font-semibold text-[var(--fg)]">{product.name}</p>
                <p className="mt-1 text-sm text-[var(--fg-muted)]">{product.tagline}</p>
                <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[var(--accent)]">{product.relationship}</p>
              </div>
              {product.status ? <StatusBadge status={product.status} /> : null}
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="experience-heading">
        <Eyebrow>Professional experience</Eyebrow>
        <h2 id="experience-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Recent roles</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {roles.map((role) => (
            <li key={role.id} className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-7">
              <p className="text-sm text-[var(--fg-muted)]">{role.period}</p>
              <h3 className="mt-2 text-lg font-semibold">{role.title}</h3>
              <p className="text-sm font-medium text-[var(--accent)]">{role.organisation}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm">
          <Link href="/experience" className="text-[var(--accent)] underline-offset-4 hover:underline">Full experience, including the CAD internship and training</Link>
        </p>
      </Section>

      <Section dark labelledBy="beyond-heading">
        <Eyebrow>Beyond engineering</Eyebrow>
        <h2 id="beyond-heading" className="mt-2 text-3xl font-bold">Business education and service</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featuredTraining.map((entry) => (
            <TimelineCard key={entry.id} entry={entry} />
          ))}
        </div>
        <p className="mt-8 text-sm">
          <Link href="/community" className="text-[var(--accent)] underline-offset-4 hover:underline">Read the community and humanitarian service record</Link>
        </p>
      </Section>

      <Section labelledBy="achievements-heading">
        <Eyebrow>Featured achievements</Eyebrow>
        <h2 id="achievements-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Recognition</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {achievements.map((award) => (
            <li key={award.id} className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">{award.issuer}</p>
              <h3 className="mt-2 text-lg font-semibold">{award.title}</h3>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">{award.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm">
          <Link href="/recognition" className="text-[var(--accent)] underline-offset-4 hover:underline">All recognition, certificates and scholarships</Link>
        </p>
      </Section>

      <Section labelledBy="reflection-heading">
        <figure className="mx-auto max-w-3xl text-center">
          <h2 id="reflection-heading" className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">Principles &amp; Reflections</h2>
          <blockquote className="mt-6 text-2xl font-medium leading-snug text-[var(--fg)] sm:text-3xl">
            <p>&ldquo;{reflection?.text}&rdquo;</p>
          </blockquote>
          <figcaption className="mt-4 text-sm text-[var(--fg-muted)]">Personal reflection</figcaption>
          {REFLECTIONS.length > 1 ? (
            <p className="mt-6"><Link href="/about#reflections" className="text-sm text-[var(--accent)] underline-offset-4 hover:underline">More reflections</Link></p>
          ) : null}
        </figure>
      </Section>

      <Section dark labelledBy="contact-cta-heading">
        <div className="max-w-2xl">
          <h2 id="contact-cta-heading" className="text-3xl font-bold">Working on an AI, automation or engineering problem?</h2>
          <p className="mt-4 text-[var(--fg-muted)]">
            I am interested in agentic AI, robotics, mechatronics and the ventures that bring them to people who need
            them. Get in touch and I will reply personally.
          </p>
          <div className="mt-8"><ButtonLink href="/contact">Get in Touch</ButtonLink></div>
        </div>
      </Section>
    </>
  );
}
