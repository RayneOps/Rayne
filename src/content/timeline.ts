import type { VerificationStatus } from "./types";

/**
 * Timeline records: leadership, student organisations, community service,
 * fellowships and training. One shared shape keeps the content editable.
 * Dates are free text because several are approximate. Do not convert an
 * approximate date into an exact one without evidence.
 */
export interface TimelineEntry {
  id: string;
  kind: "leadership" | "community" | "training" | "fellowship" | "education";
  title: string;
  /** The role held, or the role label to display. */
  role?: string;
  organisation: string;
  period?: string;
  summary: string;
  highlights: string[];
  /** Named partners or funders, kept separate from employers. */
  partners?: string[];
  verification: VerificationStatus;
  /** Featured entries get a visible placement on the relevant page. */
  featured?: boolean;
  /** Cross-links to other records, for example a related project or award id. */
  related?: { label: string; href: string }[];
  /** Plain-language note of the evidence and any open question. */
  sourceNote: string;
}

export const LEADERSHIP: TimelineEntry[] = [
  {
    id: "rotaract-fut-minna",
    kind: "leadership",
    title: "Rotaract Club of FUT Minna",
    role: "Member of the founding / chartering team",
    organisation: "Rotaract Club of FUT Minna",
    summary:
      "Contributed to establishing the club and developing its first community activities. Not founder or president.",
    highlights: [
      "Helped set up the club's initial community activities.",
    ],
    verification: "needs-verification",
    sourceNote: "Owner statement. Charter date and specific contributions to be confirmed.",
  },
  {
    id: "interact-lafiaji",
    kind: "leadership",
    title: "Interact Club, Lafiaji Senior High School",
    role: "Former President",
    organisation: "Interact Club of Lafiaji Senior High School",
    period: "Final year of secondary school (exact year to confirm)",
    summary:
      "Led a student service club: community projects, volunteer mobilisation and team coordination.",
    highlights: ["Student leadership", "Community service projects", "Volunteer mobilisation", "Team coordination"],
    verification: "owner-confirmed",
    sourceNote: "Owner statement. Exact school spelling and year to confirm.",
  },
  {
    id: "mssn-lafiaji",
    kind: "leadership",
    title: "MSSN chapter, Lafiaji Senior High School",
    role: "Former Ameer (President)",
    organisation: "Muslim Students' Society of Nigeria (MSSN), Lafiaji Senior High School chapter",
    period: "Dates to confirm",
    summary: "Led the school's MSSN chapter as Ameer.",
    highlights: ["Chapter leadership", "Student welfare and community activities"],
    verification: "owner-confirmed",
    sourceNote: "Owner statement. Chapter name and dates to verify. The original portfolio also lists MSSN under community activities.",
  },
  {
    id: "jets-club",
    kind: "leadership",
    title: "JETS Club",
    role: "Former General Secretary",
    organisation: "JETS Club (secondary school)",
    period: "Secondary school (exact dates to confirm)",
    summary: "Served as General Secretary during secondary school.",
    highlights: ["Executive administration of a student club"],
    verification: "owner-confirmed",
    sourceNote: "Owner statement. Exact club name and dates to verify.",
  },
  {
    id: "iet-house-ameer",
    kind: "leadership",
    title: "Islamic Education Trust (IET) camp",
    role: "House Ameer during an IET camp",
    organisation: "Islamic Education Trust (IET)",
    period: "Camp date to confirm",
    summary:
      "Camp leadership responsibility for one house. This was not executive leadership of the Islamic Education Trust.",
    highlights: ["Supervising and coordinating a house during a camp"],
    verification: "owner-confirmed",
    sourceNote: "Owner statement. The original portfolio lists I.E.T. Lagos seminar certificate separately.",
  },
  {
    id: "nsk-ai-campus",
    kind: "leadership",
    title: "NSK AI Campus Chapter, FUT Minna",
    role: "Founding executive (recently appointed)",
    organisation: "NSK AI Campus Chapter",
    period: "Recent appointment (date to confirm)",
    summary: "Appointed as a founding executive involved in launching the AI community at FUT Minna.",
    highlights: ["Launching a campus AI community"],
    verification: "needs-verification",
    sourceNote: "Owner statement. Use the confirmed chapter title and appointment letter before publishing; NSK organisation details not yet verified.",
  },
  {
    id: "esrid-prodigy",
    kind: "leadership",
    title: "ESRID / ESRIG Prodigy leadership-development group",
    role: "Participant",
    organisation: "ESRID / ESRIG (spelling to verify)",
    summary: "Member of the Prodigy leadership-development group.",
    highlights: [],
    verification: "needs-verification",
    sourceNote: "Owner statement. Correct organisation spelling, programme name and membership status to verify.",
  },
];

export const COMMUNITY_SERVICE: TimelineEntry[] = [
  {
    id: "nrcs",
    kind: "community",
    title: "Nigerian Red Cross Society",
    role: "Leader First Aider / Green Leader (2025, designation to confirm)",
    organisation: "Nigerian Red Cross Society",
    period: "2025",
    summary:
      "First aid, humanitarian activities and volunteer leadership. Earlier portfolio material also records frontline response and community blood donation drives.",
    highlights: ["First aid training and practice", "Volunteer leadership", "Community blood donation drives", "Disaster relief coordination (original portfolio)"],
    verification: "needs-verification",
    featured: true,
    sourceNote: "Owner statement and original portfolio. Official designation to confirm before publication.",
  },
  {
    id: "rotary-interact",
    kind: "community",
    title: "Rotary and Interact",
    role: "Member and service volunteer",
    organisation: "Rotary International / Interact Club",
    summary: "Community service, humanitarian outreach, youth leadership and service projects through Interact (Rotary).",
    highlights: ["Youth skill acquisition", "Entrepreneurship support", "Grassroots community development"],
    verification: "owner-confirmed",
    sourceNote: "Original portfolio, Humanitarian Corps. Specific projects and dates to confirm.",
    related: [{ label: "Interact Club, Lafiaji Senior High School (leadership)", href: "/leadership#interact-lafiaji" }],
  },
  {
    id: "scouts",
    kind: "community",
    title: "Scout Association",
    role: "Second Class Scout",
    organisation: "Scout Association (Nigeria)",
    summary: "Scouting membership shaped the owner's early habits of discipline and service.",
    highlights: ["Scouting activities (specific activities and dates to confirm)"],
    verification: "owner-confirmed",
    sourceNote: "Owner statement and original portfolio (journey section). Branch and dates to confirm.",
  },
  {
    id: "health-emergency-initiative",
    kind: "community",
    title: "Health Emergency Initiative: First Responder Training",
    role: "Participant, First Responder Training",
    organisation: "Health Emergency Initiative (HEI)",
    summary:
      "Volunteer first-responder training covering scene safety, the first aider's role, arranging medical help, CPR and the treatment of common emergencies. Kept separate from Red Cross experience.",
    highlights: [
      "Basic First Responder course (one day): scene assessment, CPR, first aid for poisoning and burns",
      "Course certificate: certificate of participation (filed copy to confirm)",
    ],
    verification: "owner-confirmed",
    sourceNote: "Owner statement. Course content and certificate type from https://hei.org.ng/programs/first-responders-scheme/. No advanced or international certification is claimed.",
    related: [{ label: "Nigerian Red Cross Society (separate record)", href: "/community#nrcs" }],
  },
  {
    id: "warif-men-as-allies",
    kind: "community",
    title: "WARIF: Men as Allies",
    role: "Volunteer",
    organisation: "WARIF",
    summary: "Advocacy against gender-based violence: sessions on positive masculinity and the 'No Tolerance' campaign.",
    highlights: ["Community sessions", "Campaign participation"],
    verification: "owner-confirmed",
    sourceNote: "Original portfolio, Humanitarian Corps.",
  },
];

export const TRAINING: TimelineEntry[] = [
  {
    id: "yela",
    kind: "training",
    title: "Youth Entrepreneurship and Leadership Academy (YELA)",
    role: "Participant (business education, not an academic degree)",
    organisation: "Youth Entrepreneurship and Leadership Academy (YELA), Learning 4 Living",
    period: "From August 2024 (end date to confirm)",
    summary:
      "An intensive business-education programme built around case studies, where participants analysed how real companies made decisions and then practised those decisions themselves.",
    highlights: [
      "Entrepreneurship and business strategy",
      "Market entry and business decision-making",
      "Leadership, financial and operational reasoning",
      "Case studies including Zappos, Airbnb and Uber",
      "Mike's Bikes business simulation: operations, shareholder value and competitive decisions",
    ],
    partners: ["Learning 4 Living"],
    verification: "owner-confirmed",
    featured: true,
    sourceNote: "Original portfolio (YELA certificate, August 2024) and owner statement on curriculum. Certificate and simulation transcript to be filed.",
  },
  {
    id: "bemint",
    kind: "training",
    title: "BeMINT: vocational orientation in STEM and digital skills",
    role: "Participant (BeMINT programme)",
    organisation: "Siemens Stiftung (implementer), with AHK Nigeria and Empowering Africans Through Education Initiative (EAE)",
    summary:
      "BeMINT is a vocational orientation project that gives young people in Nigeria digital and practical skills for technical and IT careers. It moved the owner from learning to active prototyping and CAD work.",
    highlights: [
      "Intensive training in IT basics, digital platforms and artificial intelligence",
      "Makerspace work and digital prototyping",
      "Technical and engineering learning, including Solid Edge CAD where supported by records",
    ],
    partners: [
      "Siemens Stiftung (implementer)",
      "Delegation of German Industry and Commerce in Nigeria (AHK Nigeria)",
      "Empowering Africans Through Education Initiative (EAE), NGO partner",
      "Lagos State Universal Basic Education Board (LASUBEB)",
      "Funded by the German Federal Ministry for Economic Cooperation and Development (BMZ)",
    ],
    verification: "owner-confirmed",
    featured: true,
    related: [{ label: "Solid Edge CAD training", href: "/experience#solid-edge-training" }],
    sourceNote:
      "Programme facts from the official Siemens Stiftung BeMINT page (siemens-stiftung.org/en/projects/bemint/, accessed for this build). The page describes BeMINT 2.0 (Sept 2024 to Aug 2027) and 12-week training with an AHK certificate. Owner participation dates, phase and certificate to be filed. Siemens Stiftung is the programme implementer; it did not personally employ or certify the owner.",
  },
  {
    id: "solid-edge-training",
    kind: "training",
    title: "Siemens Solid Edge CAD training",
    role: "Trainee",
    organisation: "Siemens Solid Edge training (training provider and certificate to confirm)",
    period: "Before the Jovid internship (dates to confirm)",
    summary:
      "Practical training in Solid Edge, covering part and assembly modelling and engineering drawings, which the owner then applied during an industrial design internship.",
    highlights: ["Part and assembly modelling", "Mechanical drafting", "Design documentation"],
    verification: "owner-confirmed",
    sourceNote: "Owner statement. Siemens refers to the software vendor. This entry does not imply Siemens employed, sponsored or certified the owner's internship.",
  },
  {
    id: "fort-institute-leadership",
    kind: "training",
    title: "Leadership training programme",
    role: "Participant (in progress)",
    organisation: "The Fort Institute (TFI), Nigeria",
    period: "Currently in progress (about week 9 to 10 as of November 2026)",
    summary:
      "The Fort Institute is a youth-led leadership nonprofit running a Foundational Leadership Development Course, the BOLT holiday programme and CIRCLES leadership circles. The specific programme is to be confirmed.",
    highlights: ["In progress. Not completed and not certified."],
    verification: "owner-confirmed",
    sourceNote:
      "Owner statement (in progress). Institution description from TFI public pages reported by search. The specific programme name is owner-to-confirm; do not mark completed or certified until confirmed.",
  },
  {
    id: "cybersecurity-intermediate",
    kind: "training",
    title: "Intermediate cybersecurity training",
    role: "Participant",
    organisation: "Provider to confirm",
    period: "September to October 2025 (approximate)",
    summary: "Intermediate-level cybersecurity training, completed before the Cybernovr role.",
    highlights: [],
    verification: "needs-verification",
    sourceNote: "Owner statement. Provider, course title and certificate to confirm.",
  },
];
