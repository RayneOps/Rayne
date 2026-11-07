import { describe, expect, it } from "vitest";
import { breadcrumbSchema, buildMetadata, personSchema } from "./seo";
import { getIndexableRoutes } from "./routes";
import { PROJECTS } from "@/content/projects";
import { SOCIAL_LINKS, SITE } from "@/content/site";

describe("buildMetadata", () => {
  it("produces an absolute canonical and a noindex directive when requested", () => {
    const meta = buildMetadata({ path: "/about", title: "About", description: "d" });
    expect(meta.alternates?.canonical).toMatch(/^https:\/\/.+\/about$/);
    const hidden = buildMetadata({ path: "/x", title: "X", description: "d", noIndex: true });
    expect(hidden.robots).toEqual({ index: false, follow: false });
  });
});

describe("personSchema", () => {
  it("lists only verified social profiles, including the owner's LinkedIn", () => {
    const schema = personSchema();
    const verified = SOCIAL_LINKS.filter((link) => link.verified).map((link) => link.href);
    expect(schema.sameAs).toEqual(verified);
    expect(schema.sameAs).toContain("https://www.linkedin.com/in/rayneops");
    expect(schema.sameAs).toContain("https://github.com/rayneops");
    expect(schema.sameAs).toContain("https://x.com/RayneOps");
    expect(schema.sameAs).not.toContain("https://www.instagram.com/dbm_official1703/");
  });

  it("uses the full legal name and the owner-confirmed headline", () => {
    const schema = personSchema();
    expect(schema.name).toBe("Abubakar Usman Damilare");
    expect(schema.jobTitle).toContain("Agentic AI & Autonomous Systems Engineer");
    expect(SITE.headline).toContain("Founder, RayneOps");
    expect(schema.worksFor).toEqual({ "@id": expect.stringContaining("#rayneops") });
  });
});

describe("breadcrumbSchema", () => {
  it("numbers items from 1 in order", () => {
    const schema = breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Work", path: "/work" },
    ]);
    expect(schema.itemListElement.map((item) => item.position)).toEqual([1, 2]);
  });
});

describe("getIndexableRoutes", () => {
  const paths = getIndexableRoutes().map((route) => route.path);

  it("includes every public section and every case study", () => {
    for (const path of [
      "/",
      "/about",
      "/work",
      "/products",
      "/contributions",
      "/experience",
      "/education",
      "/leadership",
      "/recognition",
      "/community",
      "/journal",
      "/gallery",
      "/contact",
      "/resume",
    ]) {
      expect(paths).toContain(path);
    }
    for (const project of PROJECTS) expect(paths).toContain(`/work/${project.slug}`);
  });

  it("excludes superseded redirect routes", () => {
    for (const old of ["/projects", "/ventures", "/awards", "/certifications", "/writing", "/initiatives", "/tools"]) {
      expect(paths).not.toContain(old);
    }
  });

  it("excludes API, preview and admin routes", () => {
    for (const path of paths) {
      expect(path.startsWith("/api")).toBe(false);
      expect(path.startsWith("/preview")).toBe(false);
      expect(path.startsWith("/admin")).toBe(false);
    }
  });
});
