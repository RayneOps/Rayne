# Environment variables

Copy `.env.example` to `.env.local` for local development. Never commit real values.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes in production | Canonical origin, for example `https://usman.rayneops.dev`. Must be https in production. Default is the primary domain. |
| `NEXT_PUBLIC_RAYNEOPS_URL` | No | RayneOps corporate site. Default `https://rayneops.dev` (assumed; confirm). |
| `GOOGLE_SITE_VERIFICATION` | No | Search Console HTML-tag verification value. |
| `RESEND_API_KEY` | For contact form | Resend API key. |
| `CONTACT_TO_EMAIL` | For contact form | Address that receives messages. |
| `CONTACT_FROM_EMAIL` | For contact form | Verified sender address in Resend. |

Without the three contact variables the form returns HTTP 503 and tells the visitor the message was **not** sent.

## Limitations

- The rate limiter (`src/lib/rate-limit.ts`) is in memory. On serverless platforms each instance counts separately. Use a shared store before relying on it against abuse at scale.
- There is no CAPTCHA. Spam protection is a honeypot field, a minimum submission time, a same-origin check, a body size limit and the rate limit.
