"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { ProjectCaseStudy, ProjectCategory } from "@/content/types";
import { StatusBadge, Tag, MediaFrame } from "@/components/ui";

const CATEGORIES: ProjectCategory[] = [
  "Agentic AI",
  "Automation",
  "Software Engineering",
  "Robotics",
  "Mechatronics",
  "CAD",
  "Cybersecurity",
  "Entrepreneurship",
];

export function ProjectExplorer({ projects }: { projects: ProjectCaseStudy[] }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<ProjectCategory | "All">("All");

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = active === "All" || project.categories.includes(active);
      const haystack = [project.title, project.summary, project.stack.join(" "), project.categories.join(" ")]
        .join(" ")
        .toLowerCase();
      return matchesCategory && (needle === "" || haystack.includes(needle));
    });
  }, [projects, query, active]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-sm">
          <label htmlFor="project-search" className="block text-sm font-semibold text-[var(--fg)]">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="e.g. robotics, CAD, Solid Edge"
            className="mt-2 w-full rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus-visible:outline-2"
          />
        </div>
        <p className="text-sm text-[var(--fg-muted)]" aria-live="polite">
          {results.length} of {projects.length} projects shown
        </p>
      </div>

      <div role="group" aria-label="Filter by category" className="mt-6 flex flex-wrap gap-2">
        {(["All", ...CATEGORIES] as const).map((category) => {
          const pressed = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(category)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                pressed
                  ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                  : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--accent)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {results.length === 0 ? (
        <p className="mt-10 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-strong)] p-8 text-center text-[var(--fg-muted)]">
          No projects match this search. Try a different word or clear the filter.
        </p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {results.map((project) => (
            <li key={project.slug}>
              <article className="flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-shadow hover:shadow-md">
                {project.media[0] ? (
                  <MediaFrame media={project.media[0]} aspect="aspect-[16/10]" />
                ) : null}
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge status={project.status} />
                    {project.year ? <Tag>{project.year}</Tag> : null}
                  </div>
                  <h2 className="text-xl font-semibold text-[var(--fg)]">
                    <Link href={`/work/${project.slug}`} className="hover:text-[var(--accent)]">
                      {project.title}
                    </Link>
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{project.summary}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5 pt-3" aria-label="Categories">
                    {project.categories.map((category) => (
                      <li key={category}>
                        <Tag>{category}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
