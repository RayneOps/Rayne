import type { Metadata } from "next";
import Image from "next/image";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { TOOLS, TOOLS_STATUS_NOTE, type ToolStatus } from "@/content/tools";
import { Breadcrumbs, Eyebrow, PageHeader, Section, Tag } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/tools",
  title: "Tools and Experiments",
  description:
    "Tools, prototypes and experiments built by Abubakar Usman Damilare, with their honest release status. Nothing is labelled released until a public release exists.",
});

const STATUS_LABEL: Record<ToolStatus, string> = {
  released: "Released",
  "public-beta": "Public beta",
  "private-alpha": "Private alpha",
  prototype: "Prototype",
  experimental: "Experimental",
  archived: "Archived",
};

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }])} />
      <PageHeader eyebrow="Tools and experiments" title="Tools and experiments" description={TOOLS_STATUS_NOTE}>
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }]} /></div>
      </PageHeader>

      <Section>
        <ul className="space-y-14">
          {TOOLS.map((tool) => (
            <li key={tool.slug} id={tool.slug} className="scroll-mt-24 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
              {tool.screenshot ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)]">
                  <Image src={tool.screenshot.src} alt={tool.screenshot.alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
                </div>
              ) : null}
              <div>
                <div className="flex flex-wrap gap-2">
                  <Tag>{STATUS_LABEL[tool.status]}</Tag>
                  {tool.version ? <Tag>{tool.version}</Tag> : null}
                  {tool.date ? <Tag>{tool.date}</Tag> : null}
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-[var(--fg)]">{tool.name}</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-muted)]">{tool.purpose}</p>
                <dl className="mt-6 grid gap-4 text-sm">
                  <div><dt className="font-semibold text-[var(--fg)]">Problem solved</dt><dd className="text-[var(--fg-muted)]">{tool.problemSolved}</dd></div>
                  <div><dt className="font-semibold text-[var(--fg)]">My role</dt><dd className="text-[var(--fg-muted)]">{tool.role}</dd></div>
                  <div><dt className="font-semibold text-[var(--fg)]">Technology</dt><dd className="mt-1 flex flex-wrap gap-2">{tool.stack.map((item) => <Tag key={item}>{item}</Tag>)}</dd></div>
                  {tool.repositoryUrl ? <div><dt className="font-semibold text-[var(--fg)]">Repository</dt><dd><a className="text-[var(--accent)] underline-offset-4 hover:underline" href={tool.repositoryUrl} rel="noopener" target="_blank">Repository<span className="sr-only"> (opens in a new tab)</span></a></dd></div> : null}
                  {tool.license ? <div><dt className="font-semibold text-[var(--fg)]">Licence</dt><dd className="text-[var(--fg-muted)]">{tool.license}</dd></div> : null}
                </dl>
                <p className="mt-6 text-xs text-[var(--fg-subtle)]">{tool.sourceNote}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-16 rounded-[var(--radius-xl)] border border-dashed border-[var(--border-strong)] p-8">
          <Eyebrow>Adding a released tool</Eyebrow>
          <p className="mt-3 max-w-2xl text-sm text-[var(--fg-muted)]">
            Add one record to <code>src/content/tools.ts</code>. Use the status &quot;Released&quot; only when a public
            release, version and licence exist.
          </p>
        </div>
      </Section>
    </>
  );
}
