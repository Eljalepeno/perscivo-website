# Perscivo Marketing Website

React + TypeScript + Tailwind. Production build verified (`npm run build` passes clean,
no TS errors).

## Run locally

```bash
npm install
cp .env.example .env   # fill in real URLs
npm run dev
```

## Build for production

```bash
npm run build     # outputs to /dist
npm run preview   # serve the build locally to sanity-check
```

## Deployment

Static site — deploy `/dist` to any static host. No server required.

**Vercel / Netlify (recommended)**
1. Push this repo to GitHub.
2. Import the repo in Vercel or Netlify.
3. Build command: `npm run build`. Output directory: `dist`.
4. Set environment variables (below) in the host's dashboard.
5. Because this is a client-side-routed SPA, add a rewrite so all paths serve
   `index.html`:
   - Vercel: add a `vercel.json` with a catch-all rewrite to `/index.html`.
   - Netlify: add `public/_redirects` containing `/* /index.html 200`.

**Any static host (S3+CloudFront, Cloudflare Pages, GitHub Pages, etc.)**
Upload the contents of `/dist`. Configure the host to serve `index.html` for
unknown paths (SPA fallback), or switch `BrowserRouter` in `src/main.tsx` to
`HashRouter` if the host can't do path rewrites.

## Environment variables

Copy `.env.example` to `.env`:

| Variable | Purpose |
|---|---|
| `VITE_APP_STORE_URL` | Link to the live App Store listing |
| `VITE_WEB_APP_URL` | Link to the actual Perscivo web app (sign in / trial start) |
| `VITE_LAUNCH_MODE` | `live`, `waitlist`, or `coming-soon` — see below |
| `VITE_ANALYTICS_WRITE_KEY` | Passed into `src/lib/analytics.ts`, only used once you wire a provider |

## Editing content

Everything editorial lives in **`src/config/site.config.ts`**: pricing, trial
length, trial limits, Founding Member copy, feature copy, FAQ, testimonials,
screenshot list, social links, launch mode. Change content there, not in the
component files, for anything routine.

- `pricing.cardRequired` — the business model requires a card at trial
  signup. Every card-required disclosure on the site (hero, pricing, sign-in
  page, closing CTA, Terms) is written from this assumption. If that ever
  changes, those five spots need matching edits — it's not driven off the
  flag automatically, because the copy differs by context.
- `trialLimits` — the bounded-but-complete trial (1 Profile analysis, 1
  Conversation analysis, 1 Photo Ranking session, 3 Message Assistant
  generations, 1 Decision Brief). Shown on the Pricing section and the Sign
  In page.
- `foundingMember` — launch-window price-lock messaging. Set `enabled:
  false` once the launch window closes to remove the badge from Pricing and
  Sign In, and drop the FAQ item (still needs a manual delete from `faq`).

### In-app trial/billing/upgrade UX
`docs/trial-billing-upgrade-spec.md` is a copy-ready spec for the trial
onboarding, upgrade-prompt, and billing screens that live in the actual
Perscivo product app — not in this repo. Hand it to whoever builds those
screens; nothing in it is wired to code here.

### Launch modes
- `live` — normal site, CTAs link to the web app / App Store.
- `waitlist` — the Sign In page shows an email capture form instead of a
  live signup link. Wire the form's `handleSubmit` in `src/pages/SignIn.tsx`
  to your email provider.
- `coming-soon` — Sign In page shows a holding message.

## File structure

```
src/
  components/
    layout/     Header, Footer, SEO, Logomark, LegalLayout
    home/       One component per homepage section (Hero, Problem, ...)
    ui/         Button, Container, Section primitives
  config/
    site.config.ts   <- edit content/pricing/links here
  lib/
    analytics.ts     <- wire a real analytics provider here
  pages/
    Home.tsx, SignIn.tsx, Privacy.tsx, Terms.tsx, Contact.tsx, NotFound.tsx
  types/
    index.ts
public/
  screenshots/   <- drop real screenshot PNGs here (see below)
  favicon.svg, robots.txt, sitemap.xml
```

## Placeholder assets — need to be replaced before launch

1. **Logo/icon** (`src/components/layout/Logomark.tsx`, `public/favicon.svg`)
   No Perscivo icon file was included in the brief. Built a simple placeholder
   mark (converging signal lines → a point) in the brand accent color that
   works at favicon size. Replace both files with the real icon.

2. **Screenshots** (`public/screenshots/*.png`)
   No real screenshots were supplied. The Screenshots section references 4
   filenames in `site.config.ts` and gracefully falls back to a styled
   placeholder card if a file is missing, so the site works with zero assets
   today. Export real device screenshots (recommend 1290×2796, iPhone 15/16
   Pro Max size, dark UI, status bar cropped) and drop them in
   `public/screenshots/` using the exact filenames already referenced in
   `site.config.ts`, or update the filenames there.

3. **OG image** (`public/og-image.png`, referenced in `index.html`)
   Not created — add a 1200×630 social preview image.

4. **Testimonials** (`site.config.ts` → `testimonials`)
   Placeholder quotes, initials only. Replace with real, permissioned
   quotes and names before launch — using unverified/fabricated testimonials
   in production is a legal and trust risk, not just a copy problem.

## Assumptions made (confirm or correct)

- **No brand icon was supplied** despite the brief referencing one — built a
  placeholder (see above).
- **Sign In page is a gateway, not a real auth implementation.** The brief's
  "Sign In / Web App" page links out to `VITE_WEB_APP_URL` (your actual
  Perscivo web app, e.g. the TanStack Start app) rather than implementing
  authentication inside this marketing site. That matches a marketing-site +
  separate-app architecture; say so if you actually want auth built here.
- **Privacy Policy and Terms are complete first drafts, not attorney-reviewed
  final text.** They're specific to Perscivo's real trial/pricing/product
  model (not generic Lorem Ipsum legal boilerplate), but the liability cap,
  governing law, and arbitration sections are marked `[INSERT]` and need a
  lawyer's input before publishing.
- **Contact form has no backend wired.** It's a real, validated form with a
  clear TODO in `src/pages/Contact.tsx` for where to POST to (a serverless
  function, Resend/Postmark, or a service like Formspree).
- **Analytics is provider-agnostic and currently a no-op in production**
  (logs to console in dev only). Wire GA4/Segment/PostHog/etc. in the one
  `dispatch()` function in `src/lib/analytics.ts` — every CTA and page view
  already calls `track()`, so nothing else needs to change.
- **Reviews section is explicitly placeholder**, per the brief calling it
  "Reviews placeholder." Flagged in the UI copy itself as a reminder to swap
  before launch.
