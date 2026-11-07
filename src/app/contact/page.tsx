import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { CONTACT, SOCIAL_LINKS } from "@/content/site";
import { Breadcrumbs, PageHeader, Section } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = buildMetadata({
  path: "/contact",
  title: "Contact Abubakar Usman Damilare",
  description:
    "Contact Abubakar Usman Damilare (RayneOps) about agentic AI, automation, robotics, engineering and technology ventures.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHeader
        eyebrow="Contact"
        title="Get in touch"
        description="For collaboration, technical discussions, speaking or opportunities. I read every message."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} /></div>
      </PageHeader>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div className="space-y-6 text-[15px] text-[var(--fg-muted)]">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">Email</h2>
              <a className="mt-1 block text-lg font-semibold text-[var(--accent)] underline-offset-4 hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">WhatsApp</h2>
              <p className="mt-1">
                <a className="text-[var(--accent)] underline-offset-4 hover:underline" href={CONTACT.whatsappHref} rel="noopener" target="_blank">Message on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">Profiles</h2>
              <ul className="mt-1 space-y-1">
                {SOCIAL_LINKS.filter((link) => link.verified).map((link) => (
                  <li key={link.href}>
                    <a className="text-[var(--accent)] underline-offset-4 hover:underline" href={link.href} rel="me noopener" target="_blank">{link.label}<span className="sr-only"> (opens in a new tab)</span></a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
