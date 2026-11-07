import Link from "next/link";
import type { VerificationStatus } from "@/content/types";
import type { TimelineEntry } from "@/content/timeline";

const verificationLabel: Record<VerificationStatus, string> = {
  verified: "Verified",
  "owner-confirmed": "Confirmed by owner",
  "needs-verification": "Details being confirmed",
  draft: "Draft",
};

/** Public-facing verification label. Drafts never reach a public page. */
export function VerificationBadge({ status }: { status: VerificationStatus }) {
  if (status === "draft") return null;
  const tone =
    status === "verified"
      ? "text-emerald-700 dark:text-emerald-300"
      : status === "owner-confirmed"
        ? "text-[var(--accent)]"
        : "text-amber-800 dark:text-amber-300";
  return <span className={`text-xs font-semibold ${tone}`}>{verificationLabel[status]}</span>;
}

export function TimelineCard({ entry }: { entry: TimelineEntry }) {
  return (
    <article
      id={entry.id}
      aria-labelledby={`${entry.id}-title`}
      className="scroll-mt-24 rounded-[var(--radius-xl)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-7"
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        {entry.period ? <p className="text-sm text-[var(--fg-muted)]">{entry.period}</p> : null}
        <VerificationBadge status={entry.verification} />
      </div>
      <h3 id={`${entry.id}-title`} className="mt-2 text-xl font-semibold text-[var(--fg)]">
        {entry.title}
      </h3>
      {entry.role ? <p className="mt-1 text-sm font-medium text-[var(--accent)]">{entry.role}</p> : null}
      <p className="mt-3 text-[15px] leading-relaxed text-[var(--fg-muted)]">{entry.summary}</p>
      {entry.highlights.length > 0 ? (
        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-[var(--fg-muted)] marker:text-[var(--accent)]">
          {entry.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {entry.partners && entry.partners.length > 0 ? (
        <div className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--fg-subtle)]">Programme partners</p>
          <ul className="mt-2 flex flex-wrap gap-2 text-xs text-[var(--fg-muted)]">
            {entry.partners.map((partner) => (
              <li key={partner} className="rounded-full border border-[var(--border)] px-2.5 py-1">
                {partner}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
      {entry.related && entry.related.length > 0 ? (
        <p className="mt-4 text-sm">
          Related:{" "}
          {entry.related.map((item, index) => (
            <span key={item.href}>
              {index > 0 ? ", " : null}
              <Link href={item.href} className="text-[var(--accent)] underline-offset-4 hover:underline">
                {item.label}
              </Link>
            </span>
          ))}
        </p>
      ) : null}
    </article>
  );
}
