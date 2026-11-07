import type { Metadata } from "next";
import { SITE, SOCIAL_LINKS, ORGANISATIONS, CONTACT } from "@/content/site";
import { absoluteUrl, getSiteUrl } from "./site-url";

export interface PageSeoInput {
  /** Route path, for example "/projects". Use "/" for the homepage. */
  path: string;
  /** Page-specific title. The site name is appended by the root template. */
  title: string;
  description: string;
  /** Open Graph type. */
  type?: "website" | "article" | "profile";
  /** Set when the page must not be indexed (for example the 404 page). */
  noIndex?: boolean;
  /** Optional image path on the site, for example "/opengraph-image". */
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Builds consistent metadata for every page: unique title and description,
 * absolute canonical, Open Graph, Twitter card and robots directives.
 */
export function buildMetadata(input: PageSeoInput): Metadata {
  const canonical = absoluteUrl(input.path);
  const ogImage = absoluteUrl(input.image ?? "/opengraph-image");
  const openGraphType = input.type ?? "website";

  return {
    title: input.title,
    description: input.description,
    alternates: { canonical },
    robots: input.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    openGraph: {
      type: openGraphType,
      url: canonical,
      siteName: SITE.name,
      title: input.title,
      description: input.description,
      locale: SITE.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: SITE.ogImageAlt }],
      ...(openGraphType === "article" && input.publishedTime
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime, authors: [SITE.name] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImage],
    },
  };
}

/** Schema.org Person for the site owner. Only verified profiles appear in sameAs. */
export function personSchema() {
  const sameAs = SOCIAL_LINKS.filter((link) => link.verified).map((link) => link.href);
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${getSiteUrl()}/#person`,
    name: SITE.name,
    alternateName: [SITE.shortName, SITE.nickname],
    url: getSiteUrl(),
    image: absoluteUrl("/images/profile/usman-portrait.webp"),
    description: SITE.shortDescription,
    jobTitle: ["Agentic AI & Autonomous Systems Engineer", "Founder"],
    email: CONTACT.email,
    telephone: CONTACT.phoneDisplay,
    address: { "@type": "PostalAddress", addressLocality: "Minna", addressCountry: "NG" },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: SITE.education.institution,
    },
    knowsAbout: [
      "Agentic AI",
      "Autonomous systems",
      "Mechatronics",
      "Robotics",
      "CAD",
      "Cybersecurity",
      "Workflow automation",
      "Technology entrepreneurship",
    ],
    worksFor: { "@id": `${getSiteUrl()}/#rayneops` },
    sameAs,
  };
}

/** Schema.org Organization for RayneOps, referenced from the Person entity. */
export function rayneOpsOrganisationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${getSiteUrl()}/#rayneops`,
    name: ORGANISATIONS.rayneops.name,
    url: ORGANISATIONS.rayneops.url,
    description: ORGANISATIONS.rayneops.description,
    founder: { "@id": `${getSiteUrl()}/#person` },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${getSiteUrl()}/#website`,
    url: getSiteUrl(),
    name: SITE.name,
    inLanguage: "en",
    publisher: { "@id": `${getSiteUrl()}/#person` },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(input: {
  path: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.publishedAt,
    dateModified: input.updatedAt ?? input.publishedAt,
    author: { "@id": `${getSiteUrl()}/#person` },
    publisher: { "@id": `${getSiteUrl()}/#person` },
    image: absoluteUrl(input.image ?? "/opengraph-image"),
    inLanguage: "en",
  };
}
