import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import { COMMUNITY_SERVICE } from "@/content/timeline";
import { COMMUNITY } from "@/content/credentials";
import { GALLERY } from "@/content/gallery";
import { Breadcrumbs, Eyebrow, PageHeader, Section, ReviewNote } from "@/components/ui";
import { TimelineCard } from "@/components/records";
import { MediaFrame } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  path: "/community",
  title: "Community Service and Humanitarian Work",
  description:
    "Humanitarian and community service of Abubakar Usman Damilare: Nigerian Red Cross volunteer leadership, Health Emergency Initiative first-responder training, Rotary and Interact service, Scouts and youth outreach.",
});

const RED_CROSS_AND_FIRST_RESPONSE = COMMUNITY_SERVICE.filter((entry) =>
  ["nrcs", "health-emergency-initiative"].includes(entry.id),
);
const OTHER_SERVICE = COMMUNITY_SERVICE.filter((entry) => !["nrcs", "health-emergency-initiative"].includes(entry.id));

export default function CommunityPage() {
  // Group photographs are withheld until consent is recorded in the gallery manifest.
  const photos = GALLERY.filter((image) => image.placements.includes("community") && !image.containsIdentifiablePeople);
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Community", path: "/community" }])} />
      <PageHeader
        eyebrow="Community"
        title="Community service and humanitarian work"
        description="Volunteering across first aid, humanitarian outreach, youth leadership and advocacy. Red Cross volunteer leadership and first-responder training are separate records and are not merged."
      >
        <div className="mt-6"><Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Community", href: "/community" }]} /></div>
      </PageHeader>

      <Section labelledBy="first-aid-heading">
        <Eyebrow>First aid and emergency response</Eyebrow>
        <h2 id="first-aid-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Red Cross and first-responder training</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {RED_CROSS_AND_FIRST_RESPONSE.map((entry) => (
            <TimelineCard key={entry.id} entry={entry} />
          ))}
        </div>
      </Section>

      <Section dark labelledBy="service-heading">
        <Eyebrow>Service and youth leadership</Eyebrow>
        <h2 id="service-heading" className="mt-2 text-3xl font-bold">Rotary, Interact, Scouts and advocacy</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {OTHER_SERVICE.map((entry) => (
            <TimelineCard key={entry.id} entry={entry} />
          ))}
        </div>
      </Section>

      <Section labelledBy="lagos-heading">
        <Eyebrow>Lagos Island community contributions</Eyebrow>
        <h2 id="lagos-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">Documented community work</h2>
        <p className="mt-3 max-w-2xl text-[var(--fg-muted)]">
          Only documented activity is listed. Specific Lagos Island events, dates and beneficiary numbers are not
          published until they are confirmed with records.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {COMMUNITY.map((item) => (
            <li key={item.id} className="rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-5">
              <h3 className="text-base font-semibold text-[var(--fg)]">{item.name}</h3>
              <p className="text-sm text-[var(--fg-muted)]">{item.organisation}</p>
              <p className="mt-2 text-sm text-[var(--fg-muted)]">{item.summary}</p>
            </li>
          ))}
        </ul>
        <ReviewNote show>Location, dates and roles for each activity are being confirmed.</ReviewNote>
      </Section>

      {photos.length > 0 ? (
        <Section labelledBy="photos-heading">
          <Eyebrow>Photographs</Eyebrow>
          <h2 id="photos-heading" className="mt-2 text-3xl font-bold text-[var(--fg)]">From community service</h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--fg-muted)]">
            Dates are shown only where confirmed.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {photos.map((image) => (
              <li key={image.id}>
                <figure>
                  <MediaFrame media={{ src: image.src, alt: image.alt }} aspect="aspect-[4/3]" />
                  <figcaption className="mt-3 text-sm text-[var(--fg-muted)]">{image.caption}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}
    </>
  );
}
