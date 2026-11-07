"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT } from "@/content/site";
import type { ContactFieldErrors } from "@/lib/contact";

type Phase =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent"; message: string }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const renderedAt = useRef<number>(0);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    renderedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (phase.kind !== "idle" && phase.kind !== "submitting") statusRef.current?.focus();
  }, [phase]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
      elapsedMs: Date.now() - renderedAt.current,
    };

    setErrors({});
    setPhase({ kind: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as {
        status?: string;
        message?: string;
        errors?: ContactFieldErrors;
      };

      if (response.status === 200 || response.status === 202) {
        form.reset();
        renderedAt.current = Date.now();
        setPhase({ kind: "sent", message: body.message ?? "Thanks, your message has been sent." });
        return;
      }
      if (response.status === 422 && body.errors) {
        setErrors(body.errors);
        setPhase({ kind: "error", message: body.message ?? "Please correct the highlighted fields." });
        return;
      }
      setPhase({
        kind: "error",
        message:
          body.message ??
          `Your message could not be sent. Please email ${CONTACT.email} directly.`,
      });
    } catch {
      setPhase({
        kind: "error",
        message: `Network error: your message was not sent. Please email ${CONTACT.email} directly.`,
      });
    }
  }

  const busy = phase.kind === "submitting";

  return (
    // method="post" so that a submit before hydration can never place the message in the URL.
    <form method="post" action="/api/contact" onSubmit={onSubmit} noValidate className="app-window space-y-5 p-6 sm:p-8" aria-describedby="contact-help">
      <p id="contact-help" className="text-sm text-[var(--fg-muted)]">
        Fields marked with an asterisk are required. Messages are checked on the server before anything is sent.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name *" error={errors.name} autoComplete="name" />
        <Field id="email" label="Email *" type="email" error={errors.email} autoComplete="email" />
      </div>
      <Field id="subject" label="Subject *" error={errors.subject} />
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-[var(--fg)]">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className="mt-2 w-full rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg)] focus-visible:outline-2"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-red-700">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot: hidden from people and assistive technology; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-cobalt)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {busy ? "Sending…" : "Send message"}
        </button>
        <p className="text-sm text-[var(--fg-muted)]">
          Prefer email? <a className="text-[var(--accent)] underline-offset-4 hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
      </div>

      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="outline-none"
      >
        {phase.kind === "sent" ? (
          <p className="rounded-[var(--radius-md)] bg-emerald-50 px-4 py-3 text-sm text-emerald-900">{phase.message}</p>
        ) : null}
        {phase.kind === "error" ? (
          <p className="rounded-[var(--radius-md)] bg-red-50 px-4 py-3 text-sm text-red-900">{phase.message}</p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[var(--fg)]">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="mt-2 w-full rounded-[var(--radius-md)] border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg)] focus-visible:outline-2"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
