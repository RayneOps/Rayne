# SEO strategy

## Goal

Make the owner's full name the strongest, most consistent search result, and make every claim on the site checkable. The site earns search visibility through accurate pages, not keyword volume.

## Target queries

- Abubakar Usman Damilare (primary)
- Abubakar Usman Damilare engineer / AI / RayneOps / mechatronics
- RayneOps founder

## What is implemented

- **Titles and descriptions**: unique per page through `buildMetadata` (`src/lib/seo.ts`). The name leads the homepage title.
- **Canonicals**: absolute, from `NEXT_PUBLIC_SITE_URL`.
- **Open Graph and Twitter**: 1200×630 generated image (`src/app/opengraph-image.tsx`) and matching alt text.
- **Person schema**: full name, alternate names, description, `worksFor` RayneOps, `alumniOf` FUT Minna, and `sameAs` **only for verified profiles** (LinkedIn, GitHub, X).
- **Organisation schema**: RayneOps, linked from Person through `founder` and `worksFor`.
- **WebSite schema** and **BreadcrumbList** on section pages.
- **Article schema** on case studies and writing posts.
- **sitemap.xml**: generated from real routes (`src/lib/routes.ts`). Drafts never appear.
- **robots.txt**: allows public pages, disallows `/api/`, `/_next/`, `/preview/`, `/admin/`, and references the sitemap.
- **HTTP 404**: unknown routes return 404 with `noindex`.
- **Headings**: one `h1` per page; sections use `h2` and `h3`.
- **Internal linking**: cross-links between experience, leadership, community and certifications (for example the BeMINT entry links to Solid Edge training; the Interact leadership entry is linked from community).
- **Images**: descriptive alt text, fixed aspect frames to prevent layout shift, `next/image` optimisation.

## Accuracy rules that protect search quality

- Do not present an unverified role as a title. Use "Details being confirmed" until verified.
- Do not present a venture the owner does not own as founded by the owner. Classence (technical advisor) and CropVault (CTO / Full Stack Developer) are listed under their true roles.
- Do not describe RayneOps products with a status more mature than their catalogue status.
- Do not create backlinks, reviews or external references that do not exist. There are none in this build.

## Search Console

1. Add the property `https://usman.rayneops.dev` in Search Console.
2. Choose the HTML tag method, copy the content value into `GOOGLE_SITE_VERIFICATION`, and redeploy.
3. Submit `https://usman.rayneops.dev/sitemap.xml`.
4. Use URL Inspection on the homepage and one case study after the first crawl.
5. Check Coverage and Enhancements (structured data) weekly for the first month.

## Not yet done

- Search Console verification has not been performed.
- No external profile links beyond the verified three have been added to Person schema.
- No writing exists yet, so there is no article content to index.
