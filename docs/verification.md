# Demo verification

## Passed locally

- Astro 7.2.9 static build: 14 generated pages, including 5 sample articles.
- `npm run check:content`: CMS category and media mapping, article filename/slug match, cover and alt text presence, published route/title presence, and 506 local link/asset references after the outdoor redesign.
- Draft exclusion: a temporary article with `draft: true` was added, built, and confirmed absent from generated routes and the article listing. The temporary fixture was removed and the final source rebuilt.

## Not verified

- Clean `npm install` from the public registry: this execution environment could not resolve registry.npmjs.org. Local build dependencies were extracted from previously cached official npm package archives. No custom installer is part of this repository. A normal network-enabled environment should run `npm install`, then build, and commit its generated lockfile after validation.
- Browser layout, keyboard interaction, mobile interaction, checklist persistence, and print layout: the execution sandbox denied binding a local HTTP server. These behaviors are implemented but not browser-tested in this session.
- GitHub push: the connected account can read the target repository, but the write action was rejected with `MCP tool call requires approval, but approval policy is never`.
- Vercel project creation/deployment: rejected with the same approval-policy error. No deployment URL or project ID has been created or verified.
- Pages CMS sign-in, repository installation, image upload, and publish-to-deployment flow: config is ready, but the owner must authorize the CMS and the Git/Vercel connection must work before this can be verified end to end.

The demo has noindex in metadata, Vercel headers, and robots.txt. All seeded articles are explicitly marked demo content. No paid domain, paid upgrade, checkout, cart, or affiliate account was created.

## Outdoor redesign

- Rebuilt after the requested reference-inspired redesign: all 14 routes still build.
- New shared navigation, GET search into the article library, 6 linked visual category cards, readiness guide feature, story banner, article cards, checklist invitation, and forest footer.
- Added desktop, tablet and mobile CSS breakpoints plus print exclusions for the new top bar and invitation.
- New hero, essentials and story images delivered as WebP, approximately 526 KB combined; no external stock image requests.
- No subscription checkout, fake customer reviews, invented review scores, or nonfunctional email collection was added.
- Browser visual QA remains unverified: the browser policy rejected the file-protocol review page; no browser-policy workaround was attempted.
- Desktop repository was read to verify it matches the starting commit. Changes are in the workspace checkout; Desktop synchronization and the next GitHub push have not been performed.
