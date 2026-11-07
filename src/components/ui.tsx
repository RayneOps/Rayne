import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import type { ProductStatus, MediaItem } from "@/content/types";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Section({
  children,
  className = "",
  id,
  labelledBy,
  dark = false,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
  dark?: boolean;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${dark ? "theme-obsidian bg-[var(--bg)] text-[var(--fg)]" : ""} py-16 sm:py-20 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 disabled:cursor-not-allowed disabled:opacity-60";

const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-[var(--color-cobalt)] text-white shadow-sm hover:bg-[var(--accent-strong)] dark:hover:bg-[var(--accent-strong)]",
  secondary: "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg)] hover:border-[var(--accent)]",
  ghost: "text-[var(--accent)] hover:underline underline-offset-4",
};

export function buttonClass(variant: ButtonVariant = "primary", extra = "") {
  return `${buttonBase} ${buttonVariants[variant]} ${extra}`;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">{children}</p>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--bg)] pb-12 pt-14 sm:pb-16 sm:pt-20">
      <Container>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.1] text-[var(--fg)] sm:text-5xl">{title}</h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] sm:text-lg">{description}</p>
        ) : null}
        {children}
      </Container>
    </header>
  );
}

const statusLabel: Record<ProductStatus, string> = {
  planned: "Planned",
  provisional: "Provisional",
  "in-development": "In development",
  "private-alpha": "Private alpha",
  "early-access": "Early access",
  beta: "Beta",
  "coming-soon": "Coming soon",
  live: "Live",
  completed: "Completed",
  "owner-to-confirm": "Status to be confirmed",
};

/** Status is shown exactly as recorded. It is never decorated to look more mature. */
export function StatusBadge({ status }: { status: ProductStatus }) {
  const tone =
    status === "live" || status === "completed"
      ? "bg-emerald-500/10 text-emerald-700 border-emerald-600/30 dark:text-emerald-300"
      : status === "owner-to-confirm" || status === "provisional"
        ? "bg-amber-500/10 text-amber-800 border-amber-600/30 dark:text-amber-300"
        : "bg-[var(--accent)]/10 text-[var(--accent-strong)] border-[var(--accent)]/25";
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tone}`}>
      {statusLabel[status]}
    </span>
  );
}

/** Media frame with a fixed aspect ratio so the layout never shifts while images load. */
export function MediaFrame({
  media,
  aspect = "aspect-[4/3]",
  priority = false,
  sizes = "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw",
}: {
  media: MediaItem;
  aspect?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`relative w-full overflow-hidden rounded-[var(--radius-lg)] bg-[var(--surface)] ${aspect}`}>
      <Image src={media.src} alt={media.alt} fill sizes={sizes} className="object-cover" priority={priority} />
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[var(--fg-muted)]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {index === items.length - 1 ? (
              <span aria-current="page" className="text-[var(--fg)]">
                {item.name}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-[var(--accent)] hover:underline underline-offset-4">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--fg-muted)]">
      {children}
    </span>
  );
}

export function ReviewNote({ show, children }: { show: boolean; children: ReactNode }) {
  if (!show) return null;
  return (
    <p className="mt-3 rounded-[var(--radius-md)] border border-amber-600/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
      {children}
    </p>
  );
}
