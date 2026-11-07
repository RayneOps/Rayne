<<<<<<< HEAD
# Abubakar Usman Damilare: personal portfolio

The personal website of Abubakar Usman Damilare (RayneOps). It presents verified work, products, experience, education, leadership, recognition and community service.

- Primary domain: `https://usman.rayneops.dev` (the future `usman.me` is not canonical until authorised)
- Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Zod, Vitest, Playwright

## Run it

```bash
npm ci
npm run dev          # local development
npm run typecheck
npm run lint
npm test             # unit tests (Vitest)
npm run build        # production build
npm run start        # serve the production build
npm run test:e2e     # Playwright end-to-end and accessibility tests
```

Copy `ENVIRONMENT.md`'s variables into `.env.local` for local work. Without the contact-form variables the form says the message was not sent, which is correct behaviour.

## Where things live

| Want to change | Edit |
| --- | --- |
| Headline, LinkedIn, contact details | `src/content/site.ts` |
| Products and initiatives (role, status, evidence) | `src/content/ventures.ts` |
| Case studies | `src/content/projects.ts` |
| Released tools (add here when a release exists) | `src/content/tools.ts` |
| Contributions inside teams and organisations | `src/content/contributions.ts` |
| Experience | `src/content/experience.ts` |
| Training, leadership, community timeline | `src/content/timeline.ts` |
| Education, affiliations, early leadership | `src/content/education.ts` |
| Awards, scholarships, certificates | `src/content/credentials.ts` |
| Reflections, books (drafts kept out of public pages) | `src/content/reflections.ts`, `src/content/books.ts` |
| Journal articles (publish with `published: true`) | `src/content/writing.ts` |
| Gallery images and their captions | `src/content/gallery.ts` |
| Images | `public/images/` (originals in `archive/originals/`) |

Every record carries a verification status (`verified`, `owner-confirmed`, `needs-verification`, `draft`) and a source note. See [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md) and [IMAGE_INVENTORY.md](IMAGE_INVENTORY.md).

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage |
| `/about` | Background, interests, reflections |
| `/work`, `/work/[slug]` | Case studies |
| `/products` | Products and initiatives, grouped by the owner's role |
| `/tools` | Released tools and experiments (honest status) |
| `/contributions` | Team and organisation contributions |
| `/experience` | Professional experience and training |
| `/education` | Education, training, affiliations, early leadership |
| `/leadership` | Leadership timeline and programmes |
| `/recognition` | Awards, scholarships, participation, certificates |
| `/community` | Red Cross, first-responder training, service, Lagos Island record |
| `/journal`, `/journal/[slug]` | Articles |
| `/gallery` | Curated photographs |
| `/contact` | Contact form |
| `/resume` | Resume overview |
| `/privacy` | Privacy policy |

Superseded routes (`/projects`, `/ventures`, `/initiatives`, `/awards`, `/certifications`, `/writing`) redirect permanently (308) to their new pages. The original single-page site is kept in `legacy/`.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md): structure, rendering, contact flow
- [PERSONAL_BRAND.md](PERSONAL_BRAND.md): identity, tone, visual language
- [CONTENT_INVENTORY.md](CONTENT_INVENTORY.md): every record and its verification status
- [IMAGE_INVENTORY.md](IMAGE_INVENTORY.md): every image, its original and its display copy
- [SEO_STRATEGY.md](SEO_STRATEGY.md): search implementation and Search Console steps
- [DEPLOYMENT.md](DEPLOYMENT.md): deployment (not yet authorised)
- [ENVIRONMENT.md](ENVIRONMENT.md): environment variables
- [PRELAUNCH_AUDIT.md](PRELAUNCH_AUDIT.md): test results, blockers and the missing-information checklist

## Status

Nothing is committed, pushed or deployed. See `PRELAUNCH_AUDIT.md` for what is verified, what is awaiting evidence, and what is a draft.
=======
# usmanme1703.github.io
>>>>>>> origin/main
