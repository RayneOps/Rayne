# Deployment

**Not deployed.** Deployment requires explicit authorisation.

## Build and run

```bash
npm ci
npm run typecheck
npm run lint
npm test
npm run build
npm run start -- -p 3000
```

## Target

- Primary domain: `https://usman.rayneops.dev`.
- Set `NEXT_PUBLIC_SITE_URL=https://usman.rayneops.dev` in the host's production environment.
- Any future move to `usman.me` requires explicit authorisation. Change `SITE.defaultUrl` and `NEXT_PUBLIC_SITE_URL` then, not before.

## Steps

1. Create a project on a Next.js-capable host (for example Vercel) from this folder, independent of the RayneOps corporate site.
2. Set the environment variables in [ENVIRONMENT.md](ENVIRONMENT.md).
3. Add the `usman.rayneops.dev` domain and configure DNS as the host instructs.
4. Confirm `https://usman.rayneops.dev/sitemap.xml` and `/robots.txt` respond after deployment.
5. Submit the sitemap in Google Search Console (see [SEO_STRATEGY.md](SEO_STRATEGY.md)).
6. Run Lighthouse on the deployed URL and record results in [PRELAUNCH_AUDIT.md](PRELAUNCH_AUDIT.md).

## Legacy site

The original single-page site is archived at `legacy/original-index.html`. The root-level images and `index.html` are kept as the owner's originals and are not served by the Next.js app. Decide whether to remove them after launch.
