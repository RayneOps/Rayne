import { SITE } from "@/content/site";

/**
 * Canonical origin. Production must set NEXT_PUBLIC_SITE_URL to the deployed
 * https origin. The default is the primary deployment domain. The future
 * canonical domain (usman.me) is only used once explicitly authorised.
 */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || SITE.defaultUrl;
  try {
    const url = new URL(raw);
    if (process.env.NODE_ENV === "production" && url.protocol !== "https:") {
      throw new Error("NEXT_PUBLIC_SITE_URL must use https in production");
    }
    return url.origin;
  } catch (error) {
    if (error instanceof Error && error.message.includes("https")) throw error;
    throw new Error(`NEXT_PUBLIC_SITE_URL is not a valid URL: ${raw}`);
  }
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  if (path === "/" || path === "") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
