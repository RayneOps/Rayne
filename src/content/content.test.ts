import { describe, expect, it } from "vitest";
import { PROJECTS } from "./projects";
import { VENTURES } from "./ventures";
import { EXPERIENCE } from "./experience";
import { AWARDS, CERTIFICATIONS } from "./credentials";
import { TRAINING, LEADERSHIP, COMMUNITY_SERVICE } from "./timeline";
import { getPublishedPosts, WRITING } from "./writing";
import { REFLECTIONS } from "./reflections";
import { BOOKS, getPublishedBooks } from "./books";
import { TOOLS } from "./tools";
import { GALLERY } from "./gallery";
import { CONTRIBUTIONS } from "./contributions";
import { EARLY_LEADERSHIP } from "./education";
import { STACK } from "./stack";

describe("initiatives", () => {
  it("removes Cobalt and Winups entirely", () => {
    const slugs = VENTURES.map((v) => v.slug);
    expect(slugs).not.toContain("cobalt");
    expect(slugs).not.toContain("winups");
    const names = VENTURES.map((v) => v.name.toLowerCase()).join(" ");
    expect(names).not.toMatch(/cobalt|winups/);
  });

  it("uses only the four role categories", () => {
    const allowed = ["founder-owner", "cto-engineering-lead", "technical-advisor", "team-contributor"];
    for (const venture of VENTURES) expect(allowed).toContain(venture.category);
  });

  it("states that the owner did not found Classence and is technical advisor", () => {
    const classence = VENTURES.find((v) => v.slug === "classence");
    expect(classence?.category).toBe("technical-advisor");
    expect(classence?.description).toMatch(/did not found Classence/);
    expect(classence?.relationship).toMatch(/not founder/);
  });

  it("presents CropVault as CTO / Full Stack Developer, not founder", () => {
    const cropvault = VENTURES.find((v) => v.slug === "cropvault");
    expect(cropvault?.category).toBe("cto-engineering-lead");
    expect(cropvault?.relationship).toMatch(/CTO \/ Full Stack Developer/);
    expect(cropvault?.relationship).toMatch(/not founder/);
    expect(cropvault?.description).toMatch(/Abdulwahab Abdulroqeeb/);
    expect(cropvault?.description).toMatch(/planned, not deployed/);
  });

  it("keeps founder-owner ventures to RayneOps and its products", () => {
    const founded = VENTURES.filter((v) => v.category === "founder-owner").map((v) => v.slug);
    expect(founded).toEqual(["rayneops", "venturepilot", "openorbit", "forgemind"]);
  });

  it("gives every initiative a verification status and a source note", () => {
    for (const venture of VENTURES) {
      expect(["verified", "owner-confirmed", "needs-verification", "draft"]).toContain(venture.verification);
      expect(venture.sourceNote.length).toBeGreaterThan(10);
    }
  });
});

describe("projects and experience", () => {
  it("gives every project a source note and unique slug", () => {
    const slugs = PROJECTS.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const project of PROJECTS) expect(project.sourceNote.length).toBeGreaterThan(10);
  });

  it("no longer lists CLASSENCE as an employment role", () => {
    expect(EXPERIENCE.map((e) => e.organisation).join(" ")).not.toMatch(/CLASSENCE/);
  });

  it("uses the owner-confirmed Cybernovr title and dates", () => {
    const cybernovr = EXPERIENCE.find((e) => e.id === "cybernovr");
    expect(cybernovr?.title).toBe("Application Developer Intern");
    expect(cybernovr?.period).toBe("November 2025 to present");
    expect(cybernovr?.verification).toBe("owner-confirmed");
  });

  it("uses the owner-confirmed Jovid title and dates", () => {
    const jovid = EXPERIENCE.find((e) => e.id === "cad-intern-jovid");
    expect(jovid?.title).toBe("Design Engineering Intern");
    expect(jovid?.period).toBe("December 2025 to January 2026");
  });
});

describe("contributions and tools", () => {
  it("keeps contribution records separate from products by never using founder wording", () => {
    for (const item of CONTRIBUTIONS) expect(item.role).not.toMatch(/^Founder/);
  });

  it("keeps Claude Code out of the stack and lists the confirmed Anthropic API", () => {
    const names = STACK.flatMap((category) => category.items.map((item) => item.name));
    expect(names).not.toContain("Claude Code");
    expect(names).toContain("Anthropic API");
  });

  it("does not label any tool as released while none is verified as released", () => {
    expect(TOOLS.every((tool) => tool.status !== "released")).toBe(true);
  });
});

describe("recognition", () => {
  it("records the Queen's Commonwealth award as owner-confirmed with a certificate asset path", () => {
    const award = AWARDS.find((a) => a.id === "queens-commonwealth-2026");
    expect(award?.documentation).toBe("owner-provided");
    expect(award?.certificateAsset).toBe("/images/certificates/queens-commonwealth-2026-gold-award.webp");
  });

  it("presents Junior Achievement as participation, not an award", () => {
    const ja = AWARDS.find((a) => a.id === "junior-achievement-nigeria-financial-lead");
    expect(ja?.kind).toBe("participation");
    expect(ja?.description).toMatch(/No award or placement is claimed/);
  });

  it("keeps the Hackaholics result as a team result", () => {
    const hackaholics = AWARDS.find((a) => a.id === "hackaholics-6");
    expect(hackaholics?.description).toMatch(/team result/i);
  });

  it("has 22 certificates from the original portfolio", () => {
    expect(CERTIFICATIONS).toHaveLength(22);
  });
});

describe("training, leadership and community", () => {
  it("describes YELA and BeMINT as training, not degrees", () => {
    expect(TRAINING.find((t) => t.id === "yela")?.role).toMatch(/not an academic degree/);
    expect(TRAINING.find((t) => t.id === "bemint")?.partners).toContain(
      "Funded by the German Federal Ministry for Economic Cooperation and Development (BMZ)",
    );
  });

  it("describes the Fort Institute programme as in progress, not certified", () => {
    const fort = TRAINING.find((t) => t.id === "fort-institute-leadership");
    expect(fort?.role).toMatch(/in progress/i);
    expect(fort?.highlights.join(" ")).toMatch(/Not completed and not certified/);
  });

  it("describes the IET role as a camp responsibility", () => {
    expect(LEADERSHIP.find((l) => l.id === "iet-house-ameer")?.summary).toMatch(/not executive leadership/);
  });

  it("keeps Health Emergency Initiative separate from the Red Cross record", () => {
    const hei = COMMUNITY_SERVICE.find((c) => c.id === "health-emergency-initiative");
    const nrcs = COMMUNITY_SERVICE.find((c) => c.id === "nrcs");
    expect(hei).toBeDefined();
    expect(nrcs).toBeDefined();
    expect(hei?.summary).toMatch(/Kept separate from Red Cross/);
    expect(hei?.highlights.join(" ")).toMatch(/certificate of participation/i);
  });

  it("lists the Scout rank and the early-leadership timeline", () => {
    expect(COMMUNITY_SERVICE.find((c) => c.id === "scouts")?.role).toBe("Second Class Scout");
    expect(EARLY_LEADERSHIP.map((item) => item.id)).toContain("lafiaji-shs");
  });

  it("has unique ids across timeline records", () => {
    const ids = [...LEADERSHIP, ...COMMUNITY_SERVICE, ...TRAINING].map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("books, reflections and gallery", () => {
  it("keeps the unverified book as a draft and hides it from public use", () => {
    expect(BOOKS[0]?.verification).toBe("draft");
    expect(getPublishedBooks()).toHaveLength(0);
  });

  it("publishes no writing until it is marked published", () => {
    expect(getPublishedPosts()).toEqual(WRITING.filter((post) => post.published));
  });

  it("has exactly one featured reflection and attributes both to the owner", () => {
    expect(REFLECTIONS.filter((r) => r.featured)).toHaveLength(1);
    for (const reflection of REFLECTIONS) expect(reflection.attribution).toBe("Personal reflection");
  });

  it("gives every gallery image an alt text, caption and source archive", () => {
    for (const image of GALLERY) {
      expect(image.alt.length).toBeGreaterThan(10);
      expect(image.caption.length).toBeGreaterThan(5);
      expect(image.sourceArchive).toMatch(/^archive\/originals\//);
    }
  });

  it("marks group photographs as awaiting consent", () => {
    const groups = GALLERY.filter((image) => image.containsIdentifiablePeople);
    expect(groups.length).toBeGreaterThan(0);
    for (const image of groups) expect(image.consentNote).toBeTruthy();
  });
});
