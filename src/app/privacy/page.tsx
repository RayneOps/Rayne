import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { CONTACT } from "@/content/site";
import { Breadcrumbs, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/privacy",
  title: "Privacy Policy",
  description: "How this personal website handles contact messages and what data it does not collect.",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHeader eyebrow="Legal" title="Privacy policy" description="Last updated: to be set at launch.">
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy", href: "/privacy" }]} /></div>
      </PageHeader>
      <Section>
        <div className="prose-like max-w-2xl space-y-5 text-[15px] leading-relaxed text-[var(--fg-muted)]">
          <h2 className="text-xl font-semibold text-[var(--fg)]">What this site collects</h2>
          <p>
            This site does not use analytics, advertising trackers or optional cookies, so there is no cookie banner. The
            site may store technical data that the hosting provider records for security and reliability (such as request
            logs and IP addresses). Those logs are held by the host, not by this site.
          </p>
          <h2 className="text-xl font-semibold text-[var(--fg)]">Contact form</h2>
          <p>
            If you send a message through the contact form, the name, email address, subject and message you enter are
            sent to the site owner by email. They are used only to reply to you. The form stores nothing on the site
            itself. Messages are not delivered if the email service is not configured; the form tells you so.
          </p>
          <h2 className="text-xl font-semibold text-[var(--fg)]">Your choices</h2>
          <p>
            You can ask for your message to be deleted by writing to{" "}
            <a className="text-[var(--accent)] underline-offset-4 hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
          </p>
          <h2 className="text-xl font-semibold text-[var(--fg)]">Changes</h2>
          <p>This policy will be updated if the site starts to use analytics or optional cookies.</p>
        </div>
      </Section>
    </>
  );
}
