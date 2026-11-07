import Link from "next/link";
import { NAV_LINKS, SITE } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] glass">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="group flex min-w-0 items-center gap-2 text-obsidian" aria-label={`${SITE.name}, home`}>
          <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg bg-obsidian text-sm font-bold text-glacier">
            AUD
          </span>
          <span className="truncate font-display text-sm font-semibold tracking-tight sm:text-base">
            {SITE.name}
          </span>
        </Link>

        {/* Mobile navigation: a native disclosure, so it works without JavaScript. */}
        <details className="group relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-[var(--border-strong)] bg-white px-3 py-2 text-sm font-semibold text-obsidian marker:hidden focus-visible:outline-2">
            Menu
          </summary>
          <nav aria-label="Main" className="absolute right-0 mt-2 w-56 rounded-[var(--radius-lg)] border border-[var(--border)] bg-white p-2 shadow-md">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="block rounded-md px-3 py-2 text-sm text-obsidian hover:bg-glacier">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </details>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md px-2.5 py-2 text-sm text-[#4A5670] transition-colors hover:bg-white hover:text-obsidian"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
