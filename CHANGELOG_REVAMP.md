# Conversion revamp — morning summary

Branch: `feat/conversion-revamp` (not merged, not deployed). Date: 11 December 2026.

## What this is

The repo held the untouched Cloudflare Astro blog starter. The live powerlab.id site runs as static files on the Cloudflare Worker `cool-art-166a` and its source was not available here, so this branch is a **rebuild**: the live site's copy, metrics and 8 case studies, repositioned for two offers (Power Platform, and custom full-stack builds on Azure and Cloudflare), with a new design in the brand violet `#8c52ff`.

Nothing here touches the live site. The repo is not linked to `cool-art-166a`. Do not link it to that Worker or run `npm run deploy` until you have reviewed and are ready to replace the live site.

## Verification

- `npm run build`: passes, 7 pages prerendered, sitemap generated.
- `npx tsc --noEmit`: passes.
- `npx astro check`: 0 errors, 0 warnings, 0 hints (30 files).
- Not done: a visual check in a browser. No browser was available in the build environment. Run `npm run dev` and look at each page on desktop and mobile before merging.

## Conversion changes

- **Positioning:** hero now sells two tracks, "enterprise automation that ships in weeks" (Power Platform) and "custom software that scales without the licence bill" (Azure and Cloudflare). Metrics sit right under the CTA.
- **Solution tracks:** two clear paths from the home page to dedicated pages.
- **Architecture guide:** when to choose Power Platform, Azure or Cloudflare, with the trade-off for each. This is the bridge between the two offers.
- **Proof:** 8 case studies with result first, build time and tools. Figures copied exactly as published on the live site.
- **Engagement models:** Discovery sprint, Fixed-scope build, Managed support. Each card links to the contact form with the engagement pre-selected.
- **Lead capture:** a project-brief form (name, company, email, role, need, engagement, timeline, description) that opens a pre-filled email to cs@powerlab.id. No backend and nothing stored. WhatsApp buttons appear everywhere once a number is set.
- **Trust fixes from the live site:** "Five tools" heading over six cards is now "Six capabilities"; "since 2023" removed; "Jakarta" replaced by a location placeholder.
- **SEO:** canonical URLs on https://powerlab.id, unique title and description per page, Open Graph and Twitter cards with a new 1200x630 image, ProfessionalService and FAQPage structured data, sitemap, robots.txt, 404 page.
- **Mobile and accessibility:** sticky header with a no-JavaScript mobile menu, skip link, focus styles, reduced-motion support.

## Placeholders and copy to review

| # | Where | What to check |
|---|---|---|
| 1 | `src/consts.ts` → `WHATSAPP_NUMBER` | Empty, so all WhatsApp buttons are hidden. Add your number (e.g. `62812...`) to show them. |
| 2 | `src/consts.ts` → `LOCATION` | Shows "Indonesia, remote-first". Change to Surabaya/Sidoarjo, Jakarta or whatever you want public. |
| 3 | `src/consts.ts` → `CONTACT_EMAIL` | Uses cs@powerlab.id from the live site. |
| 4 | `src/data/site.ts` → `ENGAGEMENTS[].price` | All `null`, so cards show "Quoted per scope". Set e.g. "From IDR 15 million" if you want to publish prices. |
| 5 | `src/data/site.ts` → `ENGAGEMENTS[].includes` | Drafted deliverables for each model, including "Fixed quote for the build", "Licence and platform updates handled for you", "Priority access for new requests". Confirm these match what you actually offer. |
| 6 | `src/pages/solutions/full-stack-cloud.astro` | "Full-stack case studies are on the way" section. Replace with real case studies when you can publish them (marked `REVIEW` in the file). |
| 7 | `src/data/site.ts` → `FULL_STACK_OFFERS`, and the Azure/Cloudflare stack cards on the full-stack page | Service descriptions and named technologies. Remove anything you don't want to sell yet. |
| 8 | `src/data/site.ts` → `FAQS` | Four drafted answers. Check the wording matches how you sell. |
| 9 | `src/data/site.ts` → `CASE_STUDIES[].summary` | One-line summaries rewritten from the live site. Results, durations and tools are unchanged. |
| 10 | `public/favicon.svg`, header brand mark | Simple violet "P" mark, not your real logo. Replace with the logo file. |
| 11 | `public/og-image.png` | Generated social preview image with tagline and metrics. Swap for a designed one if you have it. |
| 12 | Metrics in `$` (US dollars) | Kept as published ($300K+, US$86,370). Consider whether Indonesian buyers should also see IDR. |
| 13 | Language | English only. A Bahasa Indonesia version would likely help local enterprise buyers. |

## Files

**Added**
- `src/data/site.ts` — all page content in one place
- `src/layouts/BaseLayout.astro`
- `src/components/Hero.astro`, `IndustryStrip.astro`, `SolutionTracks.astro`, `ArchitectureGuide.astro`, `CaseStudyCard.astro`, `CaseStudyGrid.astro`, `ProcessSteps.astro`, `EngagementModels.astro`, `FAQ.astro`, `CTASection.astro`, `OfferGrid.astro`, `PageHero.astro`, `ContactForm.astro`
- `src/pages/solutions/power-platform.astro`, `src/pages/solutions/full-stack-cloud.astro`, `src/pages/work.astro`, `src/pages/pricing.astro`, `src/pages/contact.astro`, `src/pages/404.astro`
- `public/og-image.png`, `public/robots.txt`
- `CHANGELOG_REVAMP.md`

**Rewritten**
- `src/pages/index.astro`, `src/components/BaseHead.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/styles/global.css`, `src/consts.ts`, `public/favicon.svg`, `README.md`
- `astro.config.mjs` — `site` set to https://powerlab.id (nothing else changed)
- `package.json` / `package-lock.json` — added dev dependency `@astrojs/check`, a `typecheck` script, and an `overrides` entry pinning `@astrojs/language-server` to 2.16.16, because the newest version crashes `astro check` with Astro 5.16. You can drop the override after upgrading Astro.

**Removed (starter template content)**
- Demo blog: `src/pages/blog/`, `src/content/`, `src/content.config.ts`, `src/layouts/BlogPost.astro`, `src/pages/rss.xml.js`
- Lorem ipsum `src/pages/about.astro`, `src/components/HeaderLink.astro`, `src/components/FormattedDate.astro`
- Placeholder images `public/blog-placeholder-*.jpg` and the Atkinson fonts (the site now uses the system font stack)

**Untouched:** `wrangler.json`, `tsconfig.json`, `worker-configuration.d.ts`, `src/env.d.ts`. The `@astrojs/mdx` and `@astrojs/rss` packages are now unused and can be removed later.

## Before going live

1. Fill placeholders 1, 2 and 4 to 8 above.
2. Run `npm run dev` and review every page on desktop and mobile.
3. Decide how to deploy: point the powerlab.id domain at a Worker built from this repo, or replace the files in `cool-art-166a`. Either way, keep the current live site until the new one is checked on a preview URL.
4. Optional next steps: a server-side form endpoint (for example a Cloudflare Worker that stores briefs in D1 and emails you) instead of mailto, analytics on the "Start a project" clicks, and a Bahasa Indonesia version.
