/**
 * Site-wide identity and verified contact/social links.
 * The headline and LinkedIn profile were supplied by the owner and are
 * treated as owner-confirmed. Links not present in owner or public sources
 * are intentionally absent.
 */

export const SITE = {
  name: "Abubakar Usman Damilare",
  shortName: "Usman Damilare",
  nickname: "RayneOps",
  title: "Abubakar Usman Damilare | Agentic AI & Autonomous Systems Engineer",
  /** Exact headline supplied by the owner from LinkedIn. */
  headline:
    "Agentic AI & Autonomous Systems Engineer | Founder, RayneOps | CTO | GTM Engineer | Mechatronics Engineering Student | Robotics | Aerial Autonomy for Defence & Disaster Response",
  /** Short hero presentation. The full headline appears where the complete version fits. */
  heroTitle: "Agentic AI & Autonomous Systems Engineer. Founder of RayneOps.",
  shortDescription:
    "Abubakar Usman Damilare (RayneOps) is an agentic AI and autonomous systems engineer and Mechatronics Engineering student at FUT Minna, building AI products, automation, robotics and engineering software.",
  locale: "en_NG",
  location: "Lagos Island and Minna, Nigeria",
  education: {
    institution: "Federal University of Technology, Minna",
    shortName: "FUT Minna",
    programme: "Mechatronics Engineering",
  },
  /** Primary deployment domain. The future canonical domain is not used until authorised. */
  defaultUrl: "https://usman.rayneops.dev",
  ogImageAlt: "Abubakar Usman Damilare, Agentic AI & Autonomous Systems Engineer",
  mission: "Bridging hardware precision with software scalability through entrepreneurship.",
} as const;

export const CONTACT = {
  email: "usman.me1703@gmail.com",
  phoneDisplay: "+234 704 358 4812",
  phoneTel: "+2347043584812",
  whatsappHref: "https://wa.me/2347043584812",
} as const;

export interface SocialLink {
  label: string;
  href: string;
  /** Only verified profiles are included in Person.sameAs. */
  verified: boolean;
}

/**
 * LinkedIn profile supplied by the owner (replaces the earlier profile URL).
 * GitHub and X come from the original portfolio. The Instagram handle on the
 * original page is not confirmed as personal and is excluded.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/rayneops", verified: true },
  { label: "GitHub", href: "https://github.com/rayneops", verified: true },
  { label: "X (Twitter)", href: "https://x.com/RayneOps", verified: true },
];

/**
 * RayneOps corporate site. The owner supplied https://rayneops.dev as the website.
 * Override with NEXT_PUBLIC_RAYNEOPS_URL.
 */
export const ORGANISATIONS = {
  rayneops: {
    name: "RayneOps",
    url: process.env.NEXT_PUBLIC_RAYNEOPS_URL?.trim() || "https://rayneops.dev",
    description:
      "RayneOps is an umbrella technology company developing AI-powered software, engineering systems and automation products.",
  },
} as const;

/** Primary navigation: kept short. Secondary pages are grouped in the footer. */
export const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/leadership", label: "Leadership & Service" },
  { href: "/stack", label: "Stack" },
  { href: "/contact", label: "Contact" },
] as const;

/** Secondary pages, grouped for the footer. */
export const SECONDARY_NAV = [
  { href: "/products", label: "Products and ventures" },
  { href: "/education", label: "Education" },
  { href: "/recognition", label: "Recognition" },
  { href: "/gallery", label: "Photography" },
  { href: "/resume", label: "Resume" },
  { href: "/privacy", label: "Privacy" },
] as const;
