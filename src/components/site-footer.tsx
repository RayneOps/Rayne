import Link from "next/link";
import { CONTACT, ORGANISATIONS, SECONDARY_NAV, SITE, SOCIAL_LINKS, NAV_LINKS } from "@/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const verifiedSocial = SOCIAL_LINKS.filter((link) => link.verified);
  return (
    <footer className="theme-obsidian mt-24 border-t border-[var(--border)] bg-[var(--bg)] text-[var(--fg)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <p className="font-display text-lg font-semibold">{SITE.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-[var(--fg-muted)]">{SITE.headline}</p>
          <p className="mt-4 text-sm text-[var(--fg-muted)]">
            Founder of{" "}
            <a href={ORGANISATIONS.rayneops.url} className="text-[var(--accent)] underline-offset-4 hover:underline" rel="noopener">
              {ORGANISATIONS.rayneops.name}
            </a>
            .
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold">Explore</p>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-[var(--fg-muted)]">
            {[...NAV_LINKS, ...SECONDARY_NAV].map((link) => (
              <li key={link.href}>
                <Link className="hover:text-[var(--fg)]" href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-[var(--fg-muted)]">
            <li>
              <a className="hover:text-[var(--fg)]" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <a className="hover:text-[var(--fg)]" href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
            </li>
            {verifiedSocial.map((link) => (
              <li key={link.href}>
                <a className="hover:text-[var(--fg)]" href={link.href} rel="me noopener" target="_blank">
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)]">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-[var(--fg-muted)] sm:px-6 lg:px-8">
          &copy; {year} {SITE.name}. An independent personal site, not a RayneOps corporate page.
        </p>
      </div>
    </footer>
  );
}
