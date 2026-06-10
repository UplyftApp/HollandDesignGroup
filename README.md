# Holland Design Group — Website

Astro + React islands + Tailwind. Liquid-chrome mercury hero (raw WebGL),
animated H logo, orange `#F26522` / cyan `#57D7FF` accent system, clay-frame
imagery. Content runs from local data today and swaps to Sanity with one flag.

## Run locally

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # outputs to /dist
npm run preview      # preview the production build
```

Node 18+ required.

## Project map

```
src/
  components/
    MercuryHero.jsx   # WebGL chrome hero (Astro island, client:load)
    ui.jsx            # logo, buttons, nav, pricing toggle (islands)
  layouts/Base.astro  # SEO meta, OG tags, view transitions, favicon
  pages/
    index.astro       # home (hero, studio, services, work, contact)
    work/[slug].astro # one page per case study (auto-generated)
  lib/
    brand.js          # color tokens, CAL_URL, timezone — edit here
    content.js        # content source (local now, Sanity-ready)
    sanity.js         # Sanity client + queries (off until env vars set)
  styles/global.css   # Tailwind + clay-frame utilities
public/favicon.svg    # the H mark
sanity-schema/        # paste into a Sanity Studio to enable the CMS
```

## Things to edit first

- `src/lib/brand.js` → set `CAL_URL` to your real Cal.com/Calendly link.
- `src/pages/index.astro` → hero copy, contact email.
- `src/lib/content.js` → services, pricing, case studies (until CMS is on).
- Replace the gradient placeholders: set `image` or `video` on a case study,
  or drop real screenshots into the `.clay-frame .inner` blocks. The frame
  treatment stays automatic.

## Deploy: GitHub → Vercel

1. `git init && git add -A && git commit -m "HDG site"` then push to a new
   GitHub repo (keep it separate from the Uplyft repo).
2. In Vercel: **Add New → Project → import the repo.** Vercel auto-detects
   Astro; framework preset and build command (`astro build`, output `dist`)
   are filled in. Click Deploy.
3. Every push to `main` auto-deploys. Branches get preview URLs.

### Custom domain (SiteGround keeps DNS + email)

- In Vercel → Project → Settings → Domains, add `hollanddesigngroup.com`.
- Vercel shows the DNS records. In SiteGround → Site Tools → Domain → DNS,
  add them (an `A` record / `CNAME` as instructed). Keep your MX records so
  `hello@` email stays on SiteGround.
- SSL is automatic on Vercel once DNS resolves.

## Turn on the CMS (Sanity, free)

1. `npm create sanity@latest` (separate folder or repo). Note `projectId`.
2. Add the schemas from `sanity-schema/` to the Studio, deploy the Studio.
3. In this project's `.env` (and in Vercel's env vars) set:
   ```
   PUBLIC_SANITY_PROJECT_ID=xxxx
   PUBLIC_SANITY_DATASET=production
   ```
4. Flip `USE_SANITY = true` in `src/lib/content.js`. Done — pages now pull
   from Sanity. Local data stays as the fallback if a query returns empty.

To rebuild automatically when you edit content in Sanity, add a Vercel
Deploy Hook (Project → Settings → Git → Deploy Hooks) and paste it into
Sanity's webhooks. Otherwise content appears on the next push/redeploy.
