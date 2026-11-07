import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { PROJECTS } from "@/content/projects";
import { PageHeader, Section, Breadcrumbs } from "@/components/ui";
import { ProjectExplorer } from "@/components/project-explorer";

export const metadata: Metadata = buildMetadata({
  path: "/work",
  title: "Projects: Agentic AI, Robotics, Mechatronics and CAD",
  description:
    "Engineering and AI projects by Abubakar Usman Damilare: agentic AI systems, automation, robotics, mechatronics, CAD and cybersecurity, each with its real status.",
});

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Work", path: "/work" }])} />
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        description="Each project shows its real status. Planned features are labelled as planned, and team work is credited to the team."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Work", href: "/work" }]} /></div>
      </PageHeader>
      <Section>
        <ProjectExplorer projects={PROJECTS} />
      </Section>
    </>
  );
}
