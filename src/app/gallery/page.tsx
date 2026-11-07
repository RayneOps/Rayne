import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { GALLERY } from "@/content/gallery";
import { Breadcrumbs, Eyebrow, PageHeader, Section, MediaFrame, ButtonLink } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/gallery",
  title: "Gallery: Engineering and Service Photographs",
  description:
    "Curated photographs and screenshots from engineering work and community service by Abubakar Usman Damilare, each with a caption and its related record.",
});

export default function GalleryPage() {
  // Only images without identifiable people are shown; group photographs await consent.
  const visible = GALLERY.filter((image) => !image.containsIdentifiablePeople);
  const pending = GALLERY.length - visible.length;
  const [lead, ...rest] = visible;

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }])} />
      <PageHeader
        eyebrow="Gallery"
        title="A visual record of the work"
        description="Engineering work and service, each photograph captioned with what is known and linked to the record it illustrates."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Gallery", href: "/gallery" }]} /></div>
      </PageHeader>

      <Section>
        {lead ? (
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
            <figure>
              <MediaFrame media={{ src: lead.src, alt: lead.alt }} aspect="aspect-[4/3]" priority />
              <figcaption className="mt-4 text-sm text-[var(--fg-muted)]">
                {lead.caption}{" "}
                <a href={lead.associatedWith.href} className="text-[var(--accent)] underline-offset-4 hover:underline">See related record</a>
              </figcaption>
            </figure>
            {rest.length > 0 ? (
              <ul className="space-y-10">
                {rest.map((image) => (
                  <li key={image.id}>
                    <figure>
                      <MediaFrame media={{ src: image.src, alt: image.alt }} aspect="aspect-[4/3]" />
                      <figcaption className="mt-3 text-sm text-[var(--fg-muted)]">
                        {image.caption}{" "}
                        <a href={image.associatedWith.href} className="text-[var(--accent)] underline-offset-4 hover:underline">See related record</a>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : (
          <p className="text-[var(--fg-muted)]">No images are published yet.</p>
        )}

        {pending > 0 ? (
          <div className="mt-16 max-w-2xl">
            <Eyebrow>Awaiting consent</Eyebrow>
            <p className="mt-3 text-sm text-[var(--fg-muted)]">
              {pending} group photograph{pending === 1 ? "" : "s"} from community service will be added once consent for identifiable people is confirmed.
            </p>
          </div>
        ) : null}

        <div className="mt-16">
          <ButtonLink href="/community" variant="secondary">Community and service</ButtonLink>
        </div>
      </Section>
    </>
  );
}
