import { NextResponse } from "next/server";
import { contactSchema, deliverContactMessage, fieldErrorsFromZod } from "@/lib/contact";
import { createRateLimiter } from "@/lib/rate-limit";
import { getSiteUrl } from "@/lib/site-url";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;
const limiter = createRateLimiter({
  limit: Number(process.env.CONTACT_RATE_LIMIT) || 5,
  windowMs: 10 * 60 * 1000,
});

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const first = forwarded?.split(",")[0]?.trim();
  return first || request.headers.get("x-real-ip") || "unknown";
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients; body validation still applies.
  try {
    const allowed = new URL(getSiteUrl()).origin;
    return origin === allowed || origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ status: "error", message: "Request origin not allowed." }, { status: 403 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ status: "error", message: "Unsupported content type." }, { status: 415 });
  }

  const declaredLength = Number(request.headers.get("content-length") ?? "0");
  if (declaredLength > MAX_BODY_BYTES) {
    return NextResponse.json({ status: "error", message: "Message is too large." }, { status: 413 });
  }

  const limit = limiter.check(clientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { status: "rate-limited", message: "Too many messages. Please try again later." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let raw: unknown;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) {
      return NextResponse.json({ status: "error", message: "Message is too large." }, { status: 413 });
    }
    raw = JSON.parse(text);
  } catch {
    return NextResponse.json({ status: "error", message: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { status: "invalid", message: "Please correct the highlighted fields.", errors: fieldErrorsFromZod(parsed.error) },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot filled: treat as a bot. Respond generically without delivering.
  if (data.website) {
    return NextResponse.json({ status: "received", message: "Thanks, your message has been received." }, { status: 202 });
  }

  // Submitted implausibly fast after the form rendered.
  if (data.elapsedMs !== undefined && data.elapsedMs < 1500) {
    return NextResponse.json({ status: "error", message: "Please wait a moment and try again." }, { status: 400 });
  }

  const result = await deliverContactMessage(data);

  if (result.status === "sent") {
    return NextResponse.json({ status: "sent", message: "Thanks, your message has been sent." }, { status: 200 });
  }

  if (result.status === "not-configured") {
    // Never claim delivery when no mail provider is configured.
    return NextResponse.json(
      {
        status: "not-configured",
        message:
          "The contact form is not connected to an email service yet, so your message was not sent. Please use the email address below instead.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    { status: "failed", message: "Your message could not be sent right now. Please try again or use the email address below." },
    { status: 502 },
  );
}
