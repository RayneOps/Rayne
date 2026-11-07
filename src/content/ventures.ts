import type { Venture } from "./types";

/**
 * Initiatives: companies, products and ventures, grouped by the owner's role.
 * Each record names the owner's role exactly. Cobalt and Winups were removed
 * from the site by owner instruction and are not kept in this file.
 */
export const VENTURES: Venture[] = [
  {
    slug: "rayneops",
    name: "RayneOps",
    tagline: "An umbrella technology company building AI-powered software, engineering systems and automation.",
    description:
      "RayneOps is the owner's technology company. It develops intelligent software, AI products, automation systems and engineering tools. Its products are listed on this page with their own development status.",
    category: "founder-owner",
    relationship: "Founder",
    highlights: [
      "Products: VenturePilot AI, OpenOrbit, ForgeMind (each with its own status).",
    ],
    href: "https://rayneops.dev",
    evidence: [{ label: "RayneOps website", href: "https://rayneops.dev" }],
    verification: "owner-confirmed",
    sourceNote: "Owner brief (role and website). RayneOps-Web repository for the product catalogue.",
    ownerReview: false,
  },
  {
    slug: "venturepilot",
    name: "VenturePilot AI",
    tagline: "An AI-native startup operating system with specialised agents.",
    description:
      "Intended to help founders coordinate strategy, research, product development, marketing, operations and business workflows through specialised AI agents. Founder-led product within RayneOps.",
    status: "private-alpha",
    category: "founder-owner",
    relationship: "Founder / product builder (RayneOps product)",
    highlights: ["Private alpha: alpha features are not generally available."],
    href: "/work/venturepilot",
    verification: "owner-confirmed",
    sourceNote: "Owner brief; RayneOps-Web product catalogue (private-alpha); VenturePilot/README.md.",
    ownerReview: false,
  },
  {
    slug: "openorbit",
    name: "OpenOrbit",
    tagline: "An opportunity intelligence and tracking platform.",
    description:
      "Discovers opportunities such as scholarships, grants, fellowships and competitions, extracts structured details with AI assistance, and supports search, filtering and application tracking.",
    status: "in-development",
    category: "founder-owner",
    relationship: "RayneOps product",
    highlights: ["Opportunity discovery and AI-assisted extraction in development", "Search, filtering and tracking workflows in development"],
    href: "/work/openorbit",
    verification: "owner-confirmed",
    sourceNote: "RayneOps-Web product catalogue (in-development); OpenOrbit/README.md. Features described as in development, not launched.",
    ownerReview: false,
  },
  {
    slug: "forgemind",
    name: "ForgeMind",
    tagline: "An AI-powered engineering workspace for CAD, electronics, robotics and embedded systems.",
    description:
      "Explores engineering assistance across CAD, electronics, robotics and embedded systems. Current implementation covers control systems, firmware and electronics analysis; other domains are planned.",
    status: "private-alpha",
    category: "founder-owner",
    relationship: "RayneOps product",
    highlights: ["Working: control systems, firmware compilation", "Partial: electronics", "Experimental: mechanical CAD", "Planned: robotics, simulation and others"],
    href: "/work/forgemind",
    verification: "owner-confirmed",
    sourceNote: "RayneOps-Web product catalogue (private-alpha); ForgeMind/README.md domain status table.",
    ownerReview: false,
  },
  {
    slug: "classence",
    name: "Classence",
    tagline: "An adaptive AI-powered exam-preparation platform for Nigerian learners, developed by Yabvil.",
    description:
      "Classence is a Yabvil product. Its publicly listed features include CBT practice, personalised learning, performance insights and a Rescue Game Quest, for exams including JAMB, WAEC, NECO, BECE, NCEE and Post-UTME. The owner is Technical Lead / Technical Advisor. The owner did not found Classence and did not build every feature.",
    status: "live",
    category: "technical-advisor",
    relationship: "Technical Lead / Technical Advisor (not founder; Yabvil develops the platform)",
    highlights: [
      "CBT practice",
      "Personalised learning and performance insights",
      "Rescue Game Quest",
      "Exam coverage: JAMB, WAEC, NECO, BECE, NCEE, Post-UTME",
      "Listed on the Yabvil product page: first place, Education Impact Challenge 2026, and the EAE Startup Accelerator",
    ],
    href: "https://classence.yabvil.com/",
    evidence: [
      { label: "Classence platform", href: "https://classence.yabvil.com/" },
      { label: "Yabvil product page", href: "https://www.yabvil.com/products/classence" },
    ],
    verification: "owner-confirmed",
    sourceNote:
      "Owner confirmed the role. Features and exam list from https://www.yabvil.com/products/classence. Features the owner listed but which were not on that page (topic mastery, AI tutoring, Squad Climb, diagnostic CBTs as named) are not published until confirmed.",
    ownerReview: false,
  },
  {
    slug: "cropvault",
    name: "CropVault",
    tagline: "An early-stage Nigerian AgriTech venture exploring AI and IoT grain-storage intelligence.",
    description:
      "Founded in April 2026 by a team led by Abdulwahab Abdulroqeeb (Founder & CEO) with students from FUT Minna. The platform is in development: sensors that monitor grain storage conditions and send early warnings, and AI analysis of crop photographs for disease. Access channels such as a progressive web app and USSD are planned, not deployed.",
    status: "in-development",
    category: "cto-engineering-lead",
    relationship: "CTO / Full Stack Developer (not founder)",
    highlights: [
      "Engineering contribution: technical leadership on the software side with the team",
      "Target: commercial and medium-scale grain farmers in six North-Central Nigerian states (stated plan)",
      "Planned: USSD access and multilingual support (not yet deployed)",
    ],
    evidence: [
      { label: "CropVault team post (LinkedIn)", href: "https://www.linkedin.com/posts/cropvault_cropvault-post-2-the-team-the-journey-activity-7477322001871785984-2IPN" },
      { label: "AgriTech Digest coverage", href: "https://agritechdigest.com/nigerian-agritech-startup-cropvault-develops-ai-and-iot-tool-to-cut-grain-losses/" },
    ],
    verification: "verified",
    sourceNote:
      "CTO / Full Stack Developer title from the CropVault team post; founding and product stage from AgriTech Digest (April 2026; in development). Not the founder.",
    ownerReview: false,
  },
];

export function getVenture(slug: string): Venture | undefined {
  return VENTURES.find((venture) => venture.slug === slug);
}

export function venturesByCategory(category: Venture["category"]): Venture[] {
  return VENTURES.filter((venture) => venture.category === category);
}
