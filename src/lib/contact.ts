import { z } from "zod";

/** Server-side validation for the contact form. Client validation is UX only. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(254, "Email address is too long.")
    .email("Please enter a valid email address."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(120, "Subject must be 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(20, "Please write at least 20 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),
  /** Honeypot: real visitors never fill this hidden field. */
  // Not rejected here: the route treats a filled honeypot as a bot and responds generically.
  website: z.string().max(500).optional().default(""),
  /** Milliseconds between form render and submit. Bots tend to submit instantly. */
  elapsedMs: z.number().int().nonnegative().max(1000 * 60 * 60 * 24).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactFieldErrors = Partial<Record<keyof ContactInput, string>>;

export function fieldErrorsFromZod(error: z.ZodError): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof ContactInput] = issue.message;
    }
  }
  return errors;
}

export type DeliveryResult =
  | { status: "sent" }
  | { status: "not-configured" }
  | { status: "failed" };

/**
 * Sends the message through Resend when configured. Required environment:
 * RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL (a verified sender).
 * If any is missing the result is "not-configured" and the caller must not
 * tell the visitor that the message was delivered.
 */
export async function deliverContactMessage(input: ContactInput): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!apiKey || !to || !from) return { status: "not-configured" };

  const text = [
    `Name: ${input.name}`,
    `Reply to: ${input.email}`,
    `Subject: ${input.subject}`,
    "",
    input.message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject: `[usman.rayneops.dev] ${input.subject}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok ? { status: "sent" } : { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}
