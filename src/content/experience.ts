import type { ExperienceEntry } from "./types";

/**
 * Professional experience. Personal contributions are listed under
 * `responsibilities`; team achievements are kept under `teamAchievements`.
 * Approximate dates are written as approximate and must not be made exact
 * without evidence (employment letter, offer, or CV).
 */
export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "cybernovr",
    title: "Application Developer Intern",
    organisation: "Cybernovr",
    period: "November 2025 to present",
    current: true,
    summary:
      "Software work on Cybernovr's cybersecurity products and education platforms, following cybersecurity training. Covers web application development, AI-powered features, platform engineering and security-related application workflows.",
    responsibilities: [
      "Contributed to web application development across Cybernovr software initiatives.",
      "Worked on AI-powered software features.",
      "Contributed to platform engineering and security-related application workflows.",
    ],
    teamAchievements: [
      "Work on NovrSOC, a Nigerian-developed security operations platform (the owner's specific contributions are confidential and are not described here).",
      "Work on NovrAcademy and Cybernovr Elements (V1 and V2) (product names and scope to confirm).",
    ],
    verification: "owner-confirmed",
    sourceNote:
      "Owner confirmation: official role Application Developer Intern, November 2025 to present. The earlier portfolio listed Cybernovr roles below (Product Manager, CEAP; Social Media Manager). Do not describe NovrSOC as Nigeria's first homegrown SOC without independent evidence.",
    ownerReview: true,
  },
  {
    id: "pm-ceap-cybernovr",
    title: "Product Manager, Cybersecurity Education and Awareness Programme (CEAP)",
    organisation: "Cybernovr",
    period: "Dates to confirm (recorded as active in the original portfolio)",
    current: true,
    summary:
      "Managed the product lifecycle of a cybersecurity education programme for aspiring security analysts.",
    responsibilities: [
      "Designed curriculum pathways.",
      "Coordinated technical resources and training delivery.",
    ],
    verification: "owner-confirmed",
    sourceNote: "Original portfolio, Experience Logs (ID PM-CEAP-01, marked active).",
    ownerReview: false,
  },
  {
    id: "smm-cybernovr",
    title: "Social Media Manager",
    organisation: "Cybernovr",
    period: "Dates to confirm (recorded as archived in the original portfolio)",
    current: false,
    summary:
      "Led community engagement, content creation and digital brand strategy for a growing technology community.",
    responsibilities: ["Translated cybersecurity concepts into accessible digital content."],
    verification: "owner-confirmed",
    sourceNote: "Original portfolio, Experience Logs (ID SMM-CYB-02, marked archived).",
    ownerReview: false,
  },
  {
    id: "cad-intern-jovid",
    title: "Design Engineering Intern",
    organisation: "Jovid Engineering Solutions",
    period: "December 2025 to January 2026",
    current: false,
    summary:
      "Industrial design and CAD internship applying Solid Edge to real engineering design work.",
    responsibilities: [
      "Practical modelling in Siemens Solid Edge.",
      "CAD workflows from concept to drawing.",
      "Design documentation and mechanical drafting.",
      "Shadowed senior engineers and contributed to prototyping workflows.",
    ],
    verification: "owner-confirmed",
    sourceNote:
      "Owner confirmation: official role Design Engineering Intern, December 2025 to January 2026, focused on Siemens Solid Edge, CAD and engineering design.",
    ownerReview: true,
  },
];
