import type { VerificationStatus } from "./types";

/**
 * Contributions: work done inside organisations, startup teams and
 * collaborative projects. Kept separate from Products (what the owner builds
 * or leads) and Experience (employment). Confidential implementation details
 * are never recorded here.
 */
export interface Contribution {
  id: string;
  organisation: string;
  /** The owner's role, stated exactly. */
  role: string;
  period?: string;
  /** The technical problem the work addressed, at a level that reveals no internals. */
  problem: string;
  /** The owner's scope of work. */
  scope: string[];
  technologies: string[];
  /** Verified outcome. Empty array means no outcome is claimed. */
  outcomes: string[];
  evidence?: { label: string; href: string }[];
  verification: VerificationStatus;
  sourceNote: string;
}

export const CONTRIBUTIONS: Contribution[] = [
  {
    id: "cybernovr-platforms",
    organisation: "Cybernovr",
    role: "Application Developer Intern",
    period: "November 2025 to present",
    problem:
      "Cybersecurity products and education platforms need reliable web applications, AI-assisted features and security-aware workflows.",
    scope: [
      "Web application development across Cybernovr software initiatives.",
      "Work on AI-powered software features.",
      "Platform engineering and security-related application workflows.",
    ],
    technologies: ["Web application development", "Platform engineering", "AI-assisted features"],
    outcomes: [],
    verification: "needs-verification",
    sourceNote: "Owner statement. Title and start date to verify against the offer or records. Specific internal details are not published.",
  },
  {
    id: "novrsoc",
    organisation: "Cybernovr: NovrSOC",
    role: "Software contributor (team project)",
    problem: "A Nigerian-developed security operations platform for security teams.",
    scope: ["Contributed to the platform's software development as part of the team. Individual implementation details are confidential."],
    technologies: [],
    outcomes: [],
    verification: "needs-verification",
    sourceNote: "Owner statement. Describe as work on a Nigerian-developed security operations platform. Do not describe it as Nigeria's first homegrown SOC without independent evidence.",
  },
  {
    id: "novracademy-elements",
    organisation: "Cybernovr: NovrAcademy and Cybernovr Elements (V1 and V2)",
    role: "Software contributor (team project)",
    problem: "Cybersecurity education and product tooling for learners and teams.",
    scope: ["Contributed to the software work on the education platform and product versions, as part of the team."],
    technologies: [],
    outcomes: [],
    verification: "needs-verification",
    sourceNote: "Owner statement. Product names and the owner's specific scope to confirm before publication.",
  },
  {
    id: "cropvault-engineering",
    organisation: "CropVault",
    role: "CTO / Full Stack Developer",
    period: "Since the venture was founded (April 2026)",
    problem: "Grain storage intelligence and farmer-support tools for North-Central Nigeria, at an early stage.",
    scope: [
      "CTO and software lead on the software side of the venture.",
      "Specific technical contributions to be listed by the owner; the platform is in development.",
    ],
    technologies: ["Full stack web development", "AI and IoT system design (in development)"],
    outcomes: [],
    evidence: [
      { label: "CropVault team post (LinkedIn)", href: "https://www.linkedin.com/posts/cropvault_cropvault-post-2-the-team-the-journey-activity-7477322001871785984-2IPN" },
      { label: "AgriTech Digest coverage", href: "https://agritechdigest.com/nigerian-agritech-startup-cropvault-develops-ai-and-iot-tool-to-cut-grain-losses/" },
    ],
    verification: "verified",
    sourceNote: "CTO / Full Stack Developer role from the public team post; the founder is Abdulwahab Abdulroqeeb.",
  },
  {
    id: "classence-technical-lead",
    organisation: "Classence (developed by Yabvil)",
    role: "Technical Lead / Technical Advisor",
    problem: "An adaptive exam-preparation platform for Nigerian learners.",
    scope: ["Technical guidance, software planning and engineering support. Yabvil develops the platform; the owner did not found it."],
    technologies: [],
    outcomes: ["Listed on the Yabvil product page: first place, Education Impact Challenge 2026 (the award is Yabvil's and Classence's, not the owner's personal award)."],
    evidence: [
      { label: "Classence platform", href: "https://classence.yabvil.com/" },
      { label: "Yabvil product page", href: "https://www.yabvil.com/products/classence" },
    ],
    verification: "owner-confirmed",
    sourceNote: "Owner confirmed the role. Platform facts from the Yabvil product page. Feature attribution is limited to what the page lists.",
  },
  {
    id: "hackaholics-team",
    organisation: "Team VOC AI (Wema Bank Hackaholics 6.0)",
    role: "Team member",
    problem: "An AI-driven social impact solution pitched under 72 hours of competition pressure.",
    scope: ["Built and pitched the solution as a member of the team. Team achievement."],
    technologies: [],
    outcomes: ["First place (team result, owner-provided; certificate and category to verify)."],
    verification: "owner-confirmed",
    sourceNote: "Original portfolio and owner statement. Team achievement, not an individual award.",
  },
];
