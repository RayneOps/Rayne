import type { Metadata } from "next";
import { ButtonLink, Section, Eyebrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

/** Unknown routes return HTTP 404 through the framework, with this page as the body. */
export default function NotFound() {
  return (
    <Section>
      <div className="mx-auto max-w-xl text-center">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-3 text-4xl font-bold text-[var(--fg)]">This page does not exist</h1>
        <p className="mt-4 text-[var(--fg-muted)]">The link may be out of date, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/">Go to homepage</ButtonLink>
          <ButtonLink href="/work" variant="secondary">Browse projects</ButtonLink>
        </div>
      </div>
    </Section>
  );
}
