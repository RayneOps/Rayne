import type { VerificationStatus } from "./types";

/**
 * Education and affiliations. The degree is described as an undergraduate
 * programme in progress, never as a completed qualification. Training
 * programmes live in timeline.ts (TRAINING).
 */
export const EDUCATION_SUMMARY =
  "Mechatronics Engineering undergraduate, Federal University of Technology, Minna (FUT Minna). Degree in progress; expected completion date to be confirmed by the owner.";

export interface Affiliation {
  id: string;
  organisation: string;
  membership: string;
  period?: string;
  summary: string;
  verification: VerificationStatus;
  sourceNote: string;
}

export const AFFILIATIONS: Affiliation[] = [
  {
    id: "ieee-futminna",
    organisation: "IEEE FUTMINNA Student Branch",
    membership: "Current member",
    summary:
      "Student membership of the IEEE branch at FUT Minna. Membership is not an IEEE professional certification.",
    verification: "needs-verification",
    sourceNote:
      "Owner statement (current member). A public chapter page could not be found in search, so the official chapter identity is not yet verified. Confirm the chapter name and membership record before publishing further details.",
  },
  {
    id: "nsk-ai-campus",
    organisation: "NSK AI Campus Chapter, FUT Minna",
    membership: "Founding executive (recent appointment)",
    summary: "Appointed as a founding executive involved in launching the AI community at FUT Minna.",
    verification: "needs-verification",
    sourceNote: "Owner statement. Use the confirmed chapter title and appointment letter before publishing.",
  },
];

/**
 * Education & Early Leadership timeline. Each role links to its full record on
 * the Leadership page instead of repeating it.
 */
export interface EarlyLeadershipItem {
  id: string;
  title: string;
  role: string;
  period: string;
  href: string;
  verification: VerificationStatus;
}

export const EARLY_LEADERSHIP: EarlyLeadershipItem[] = [
  {
    id: "lafiaji-shs",
    title: "Lafiaji Senior High School",
    role: "Secondary education",
    period: "Secondary school (exact years to confirm; school spelling to verify)",
    href: "/education#early-leadership",
    verification: "needs-verification",
  },
  {
    id: "interact-lafiaji",
    title: "Interact Club, Lafiaji Senior High School",
    role: "Former President",
    period: "Final year of secondary school (year to confirm)",
    href: "/leadership#interact-lafiaji",
    verification: "owner-confirmed",
  },
  {
    id: "mssn-lafiaji",
    title: "MSSN, Lafiaji Senior High School",
    role: "Former Ameer (President)",
    period: "Secondary school (dates to confirm)",
    href: "/leadership#mssn-lafiaji",
    verification: "owner-confirmed",
  },
  {
    id: "jets-club",
    title: "JETS Club",
    role: "Former General Secretary",
    period: "Secondary school (exact dates to confirm)",
    href: "/leadership#jets-club",
    verification: "owner-confirmed",
  },
  {
    id: "scouts",
    title: "Scout Association",
    role: "Second Class Scout",
    period: "Dates to confirm",
    href: "/community#scouts",
    verification: "owner-confirmed",
  },
  {
    id: "iet-camp",
    title: "Islamic Education Trust camp",
    role: "House Ameer (camp leadership role)",
    period: "Camp date to confirm",
    href: "/leadership#iet-house-ameer",
    verification: "owner-confirmed",
  },
];
