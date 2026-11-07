# Architecture

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Zod for validation. Tests: Vitest (unit) and Playwright with axe (end-to-end and accessibility). The versions match the RayneOps corporate site; the two apps are separate and share no code.

## Layout

```
src/
  app/                    routes (App Router)
    page.tsx              homepage
    about/                background, interests, reflections, gallery link
    work/ work/[slug]/    case studies (static)
    products/             products and initiatives, grouped by role
    stack/                technology stack and hardware & autonomous systems
    tools/                tools and experiments, with honest release status
    contributions/        team and organisation contributions
    experience/           professional experience and training
    education/            education, training, affiliations, early leadership
    leadership/           leadership timeline and programmes
    recognition/          awards, scholarships, participation, certificates
    community/            Red Cross, first-response training, service
    journal/ journal/[slug]/   articles (published only)
    gallery/              curated photographs
    contact/              contact form page
    resume/  privacy/
    api/contact/          contact form handler (POST)
    sitemap.ts robots.ts opengraph-image.tsx not-found.tsx icon.svg
  content/                typed content; the only place facts live
  components/             UI primitives, timeline records, forms, JSON-LD
  lib/                    SEO helpers, route list, contact validation, rate limit
public/images/            display copies (WebP), by category
archive/originals/        byte-identical originals (not served)
archive/image-map.json    migration report: original to display copy
legacy/                   the original single-page site, for reference
e2e/                      Playwright end-to-end and accessibility tests
```

## Content model

Each record is typed in `src/content/types.ts` and carries a verification status (`verified`, `owner-confirmed`, `needs-verification`, `draft`) and a source note. Pages show the status rather than invent detail.

- Initiatives: `ventures.ts`, grouped into four roles: founder-owner, cto-engineering-lead, technical-advisor, team-contributor.
- Stack items: `stack.ts`, each labelled hands-on, owner-confirmed or owner-reported.
- Books: `books.ts`. Entries not verified as published stay `draft` and are never rendered.
- Gallery: `gallery.ts`, one record per image. Images with identifiable people are excluded from public pages until consent is recorded.

## Rendering

- Pages are statically generated. The only dynamic route is `POST /api/contact`.
- The project filter and the contact form are client components. Everything else is server-rendered HTML.
- Images use `next/image` with AVIF and WebP output. Every image sits in a fixed aspect-ratio frame, so the layout does not shift while images load.

## Redirects

Set in `next.config.ts` as permanent redirects: `/projects` to `/work`, `/initiatives` and `/ventures` to `/products`, `/awards` and `/certifications` to `/recognition`, `/writing` to `/journal`, and the matching `[slug]` routes.

## Security headers

Set in `next.config.ts`: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY`, and a restrictive `Permissions-Policy`.

## Contact flow

1. The client validates for usability only.
2. `POST /api/contact` checks origin, content type, body size and the rate limit.
3. Zod validates the body on the server.
4. Honeypot and minimum-time checks run. A filled honeypot gets a generic acknowledgement and nothing is sent.
5. `deliverContactMessage` sends through Resend when configured. Otherwise it returns `not-configured`.
6. The status code and message match what actually happened. The page never says "sent" unless the server returned 200.

The contact form is **not verified as operational**: no email credentials are configured, so real delivery has not been tested.
