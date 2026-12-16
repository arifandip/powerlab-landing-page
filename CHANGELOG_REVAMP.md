# Conversion revamp — morning summary

Branch: `feat/conversion-revamp` (not merged, not deployed). Date: 11 December 2026.

## What this is

The repo held the untouched Cloudflare Astro blog starter. The live powerlab.id site runs as static files on the Cloudflare Worker `cool-art-166a` and its source was not available here, so this branch is a **rebuild**: the live site's copy, metrics and 8 case studies, repositioned for two offers (Power Platform, and custom full-stack builds on Azure and Cloudflare), with a new dark design in the brand violet `#8c52ff`.

Nothing here touches the live site. The repo is not linked to `cool-art-166a`. Do not link it to that Worker or run `npm run deploy` until you have reviewed and are ready to replace the live site.

## Verification

- `npm run build`: passes, 7 pages prerendered, sitemap generated.
- `npx tsc --noEmit`: passes.
- `npx astro check`: 0 errors, 0 warnings, 0 hints (58 files, after the Bahasa Indonesia version).
- `npm run build` now prerenders 13 pages: 6 in English, 6 under `/id/`, and the 404.
- The roster's signing, single-use link and blocklist logic was exercised in a small offline script (signatures verify, tampered or wrong-secret links fail, `slb.com` and its subdomains are blocked). The endpoints themselves were not run against a database, since no D1 database exists yet.
- The build prints two notices that were already there with the starter: the adapter enabling sessions with a `SESSION` KV binding, and sharp not running on Cloudflare. Neither breaks the build.
- Not done: a visual check in a browser. No browser was available in the build environment. Run `npm run dev` and look at each page on desktop and mobile before merging.

## Conversion changes

- **Positioning:** hero now sells two tracks, "enterprise automation that ships in weeks" (Power Platform) and "custom software that scales without the licence bill" (Azure and Cloudflare). Metrics sit right under the CTA.
- **Solution tracks:** two clear paths from the home page to dedicated pages.
- **Architecture guide:** when to choose Power Platform, Azure or Cloudflare, with the trade-off for each. This is the bridge between the two offers.
- **Proof:** 8 case studies with result first, build time and tools. Figures copied exactly as published on the live site.
- **Engagement models:** Discovery sprint, Fixed-scope build, Managed support. Each card links to the contact form with the engagement pre-selected.
- **Lead capture:** a project-brief form (name, company, email, role, need, engagement, timeline, description) that opens a pre-filled email to cs@powerlab.id. No backend and nothing stored.
- **Trust fixes from the live site:** "Five tools" heading over six cards is now "Six capabilities"; "since 2023" removed; "Jakarta" replaced by a location placeholder.
- **SEO:** canonical URLs on https://powerlab.id, unique title and description per page, Open Graph and Twitter cards with a new 1200x630 image, ProfessionalService and FAQPage structured data, sitemap, robots.txt, 404 page.
- **Mobile and accessibility:** sticky header with a no-JavaScript mobile menu, skip link, focus styles, reduced-motion support.

## Placeholders and copy to review

| # | Where | What to check |
|---|---|---|
| 1 | WhatsApp | Removed on 2026-12-16 at your request. Email is the only contact channel. |
| 2 | `src/i18n/ui.ts` → `location` (EN and ID) | Shows "Indonesia, remote-first" / "Indonesia, melayani secara remote". Change to Surabaya/Sidoarjo, Jakarta or whatever you want public. |
| 3 | `src/consts.ts` → `CONTACT_EMAIL` | Uses cs@powerlab.id from the live site. |
| 4 | Prices | Removed on 2026-12-16 at your request: prices are confidential, so engagement cards show no price. |
| 5 | `src/data/site.ts` → `ENGAGEMENTS[].includes` | Drafted deliverables for each model, including "Fixed quote for the build", "Licence and platform updates handled for you", "Priority access for new requests". Confirm these match what you actually offer. |
| 6 | `src/pages/solutions/full-stack-cloud.astro` | "Full-stack case studies are on the way" section. Replace with real case studies when you can publish them (marked `REVIEW` in the file). |
| 7 | `src/data/site.ts` → `FULL_STACK_OFFERS`, and the Azure/Cloudflare stack cards on the full-stack page | Service descriptions and named technologies. Remove anything you don't want to sell yet. |
| 8 | `src/data/site.ts` → `FAQS` | Four drafted answers. Check the wording matches how you sell. |
| 9 | `src/data/site.ts` → `CASE_STUDIES[].summary` | One-line summaries rewritten from the live site. Results, durations and tools are unchanged. |
| 10 | Logo | Kept as the live site has it: the text wordmark "powerlab.id" in the header and footer, with no icon. The made-up "P" mark and its favicon were removed. If you have a logo file, add it to `public/` and swap it into `src/components/Header.astro` (a comment marks the spot). The live site had no favicon, so none is set. |
| 11 | `public/og-image.png` | Generated social preview image with tagline and metrics. Swap for a designed one if you have it. |
| 12 | Metrics in `$` (US dollars) | Kept as published ($300K+, US$86,370). Consider whether Indonesian buyers should also see IDR. |
| 13 | Language | English only. A Bahasa Indonesia version would likely help local enterprise buyers. |
| 14 | Featured engagement on `/work` (`FEATURED_ENGAGEMENT` in `src/data/site.ts`) | Anonymous on purpose: "Enterprise client, Indonesia (name under NDA)". No client name, logo, people, prices or quote numbers. Check that the wording fits what your contract lets you say publicly. |
| 15 | Client roster data | The site ships with no client names. Load the real roster into the database yourself (see "Gated client roster" below). |

## Gated client roster

A card near the bottom of the home page, "Enterprise & Confidential Client Track Record", shows seven blurred placeholder shapes under a lock with the text you asked for, and a **Request Access to Client Roster** button that opens a form (full name, work email, phone or WhatsApp, company optional).

**How it protects the names**
- The page and its JavaScript contain no client names, logos, logo URLs or alt text. The repo is public, so none were committed anywhere: not in code, tests, comments or this file. The real list lives only in a D1 database table that you fill in.
- `GET /api/roster` returns the list only to a browser holding a signed session cookie for an approved request, and checks the request is still approved on every call, so setting it back to `rejected` in the database revokes access.
- Requests go to `POST /api/roster/request`: email, name and phone validated on both sides, a hidden honeypot field, a minimum fill time, optional Cloudflare Turnstile, and rate limits (5 per IP per hour, 3 per email per day, 40 site-wide per hour). Requester details are never written to logs.
- Emails at `slb.com` and its subdomains are blocked before you are notified (stored as `blocked`, no notification; the visitor sees the normal "received" message). The list is set by `ROSTER_BLOCKED_DOMAINS`, and `ROSTER_BLOCKLIST_MODE=flag` notifies you with a warning instead.
- You get a notification (Microsoft Teams, Telegram and/or email) with Approve and Reject links. They are HMAC-signed with `ROSTER_SIGNING_SECRET`, expire after 7 days and work once. Opening a link shows a confirmation page and nothing changes until you press the button, so link scanners cannot approve anything.
- On approval the requester gets a single-use access link by email (which proves they own the address). If email sending is not set up, the approval page shows the link for you to send yourself. Opening it and pressing Unlock sets a 30-day signed, HttpOnly cookie.
- SLB was removed from the roster on your request; the `slb.com` blocklist stays.

**TODO before it works (nothing was created in Cloudflare)**
1. The feature needs this repo deployed as a Worker with its server code (`main` in `wrangler.json`). It will not work on the current assets-only Worker `cool-art-166a`; there the card stays locked and the form says requests can't be sent.
2. Create a D1 database and add it to `wrangler.json` (not changed in this branch):
   ```json
   "d1_databases": [{ "binding": "ROSTER_DB", "database_name": "powerlab-roster", "database_id": "<id from wrangler d1 create>" }]
   ```
3. Create the tables: `npx wrangler d1 execute powerlab-roster --remote --file=roster/schema.sql`
4. Load the roster: copy `roster/seed.example.sql` to `roster/seed.local.sql` (gitignored), replace the seven placeholders with the real names, labels and logos (as base64 data URIs), then run `npx wrangler d1 execute powerlab-roster --remote --file=roster/seed.local.sql`. Never commit that file.
5. Secrets and settings (`npx wrangler secret put <NAME>` for secrets):
   - `ROSTER_SIGNING_SECRET` (secret, required): a random string of at least 32 characters.
   - `ROSTER_SITE_ORIGIN`: `https://powerlab.id`.
   - Notification, at least one: `ROSTER_TEAMS_WEBHOOK_URL` (secret, see below); or `ROSTER_TELEGRAM_BOT_TOKEN` (secret) and `ROSTER_TELEGRAM_CHAT_ID`; or `ROSTER_RESEND_API_KEY` (secret), `ROSTER_EMAIL_FROM` and `ROSTER_OWNER_EMAIL`. Teams only notifies you; sending the approved visitor their access link by email still needs Resend, otherwise the approval page shows the link for you to send yourself.
   - Optional: `ROSTER_BLOCKED_DOMAINS` (default `slb.com`), `ROSTER_BLOCKLIST_MODE` (`reject` or `flag`), `ROSTER_TURNSTILE_SECRET` with `PUBLIC_TURNSTILE_SITE_KEY` set at build time.
6. **Microsoft Teams approvals (optional).** Each request arrives in Teams as a card with the requester's details and Approve and Reject buttons. The buttons open the same signed confirmation pages, so nothing changes until you press the button there.
   1. In Teams, open **Workflows** (or **Apps > Workflows**) with your Microsoft 365 business account and choose **Create > Post to a chat when a webhook request is received** (or the channel version, **Post to a channel when a webhook request is received**).
   2. Pick who posts the card (Flow bot) and the chat or channel, then finish the setup and copy the webhook URL it shows.
   3. Store it as a secret: `npx wrangler secret put ROSTER_TEAMS_WEBHOOK_URL`, and paste the URL. Anyone with that URL can post into your chat, so never put it in code, `wrangler.json`, logs or a commit.
   4. Send one test request from the site and check the card arrives. If the template is missing, your Microsoft 365 admin may have turned Workflows off for the tenant.
7. Check your client contracts first. Showing names behind a form is still disclosure: an NDA or a conflict-of-interest clause may forbid naming a client at all, and an approved viewer can screenshot the list.

**Files:** `src/components/ClientRosterCard.astro`, `src/pages/api/roster/` (`index.ts`, `request.ts`, `decide.ts`, `verify.ts`), `src/lib/roster/` (`env.ts`, `crypto.ts`, `http.ts`, `validate.ts`, `tokens.ts`, `notify.ts` with the Teams, Telegram and Resend notifiers), `roster/schema.sql`, `roster/seed.example.sql`, `.gitignore` (ignores `roster/*.local.*` and `private-assets/`), `src/env.d.ts` (type for the optional Turnstile key).

## Bahasa Indonesia version

English stays at `/`. Bahasa Indonesia lives under `/id/` (`/id/`, `/id/work`, `/id/pricing`, `/id/contact`, `/id/solutions/power-platform`, `/id/solutions/full-stack-cloud`).

**How it works**
- An EN / ID switcher in the header (desktop and mobile menu) keeps the visitor on the same page in the other language.
- Every page sets `<html lang="en">` or `<html lang="id">`, and has `hreflang` links for `en`, `id` and `x-default` (English). `og:locale` is `en_US` or `id_ID`. The sitemap lists both languages for each page.
- Product names stay in English in both languages: Power Apps, Power Automate, Power BI, SharePoint, Dataverse, Azure, Cloudflare.
- The featured engagement on `/id/work` is anonymous in Indonesian too: "Klien enterprise, Indonesia (nama dirahasiakan sesuai NDA)".
- The roster card, the request form and its messages are in Indonesian on `/id/`. The request remembers the language it came from, so the approval email and the unlock page reach the requester in their language, and the unlock link brings them back to `/id/#client-roster`.
- The pages and the Teams, Telegram or email notice that go to **you** (Approve or Reject) stay in English, with a new "Language" line so you can see which site the request came from. Visitors never see those.
- The "link not valid" page shows both languages, because an expired link no longer says which one the requester used.
- The 404 page shows both languages.

**Indonesian copy to review.** I wrote it in a plain business tone. Please read it once before going live, above all the parts below.

| # | Where | What to check |
|---|---|---|
| ID-1 | `src/i18n/ui.ts`, the `id` block | All interface text: navigation, hero, section titles, buttons, form labels, footer, roster card, 404 and page titles. |
| ID-2 | `src/data/site.id.ts` | Case studies, services, process steps, engagement models, FAQ and the featured engagement. Results, durations and tools match the English file exactly. |
| ID-3 | Navigation labels | "Portofolio" for Work and "Model kerja sama" for Pricing. "Full-stack & cloud" stays in English. |
| ID-4 | Number format | Indonesian style, for example US$86.370 and 5.035. Change back to US$86,370 if you prefer. |
| ID-5 | Terms kept in English | "Discovery sprint", "scope", "discovery", "low-code", "full-stack", "as-is / to-be", since Indonesian buyers in this space use them as is. Swap them if you want fuller Indonesian. |
| ID-6 | Roster card | Lock text: "Daftar klien enterprise & studi kasus dibatasi sesuai kebijakan NDA/kepatuhan. Verifikasi identitas Anda untuk mengajukan akses." Button: "Ajukan Akses ke Daftar Klien". |
| ID-7 | Approval email to the requester (`src/lib/roster/notify.ts`, `ACCESS_EMAIL.id`) | Subject "Akses daftar klien Powerlab Anda" and its short body. |
| ID-8 | Unlock page (`src/pages/api/roster/verify.ts`, `COPY.id`) | "Buka daftar klien Powerlab", with the 30-day and single-use note. |
| ID-9 | Location line | "Indonesia, melayani secara remote" (placeholder 2). |

**Database change:** `roster/schema.sql` has a new `lang` column (`en` or `id`, default `en`). If you already created the `roster_access_requests` table, run once: `ALTER TABLE roster_access_requests ADD COLUMN lang TEXT NOT NULL DEFAULT 'en' CHECK (lang IN ('en', 'id'));`. If you have not created it yet, nothing to do.

**Files:** `src/i18n/index.ts` (language helpers), `src/i18n/ui.ts` (interface text, EN and ID), `src/data/site.id.ts` (Indonesian content), `src/data/content.ts` (picks the content for a language), `src/views/` (one view per page, shared by both languages), `src/pages/id/` (Indonesian routes), the English routes in `src/pages/` (now thin wrappers), every component in `src/components/`, `src/layouts/BaseLayout.astro`, `src/consts.ts` (location and navigation moved to `src/i18n/ui.ts`), `src/data/site.ts` (types only), the roster files `request.ts`, `decide.ts`, `verify.ts`, `http.ts`, `notify.ts`, `roster/schema.sql`, and `astro.config.mjs` (sitemap languages).

## Dark restyle

The whole site (English and Bahasa Indonesia) now uses a dark theme with the brand violet `#8c52ff` as its one bright accent. It takes only the general style of the reference you shared, so no files, images, icons or layouts from that template are used. The icons are simple line drawings made for this site (`src/lib/icons.ts`).

**What changed**
- **Colours:** a near-black violet base (`#0a0714`) with slightly lighter cards. Every colour is a token at the top of `src/styles/global.css`.
- **Backgrounds:** thin grid lines in the hero, page headers and several sections (`.bg-grid`), with soft violet glows behind them (`.glow`).
- **Cards:** rounder corners (20 to 28px), a faint gradient fill and a glowing line along the top edge.
- **Icon-led blocks:** an icon tile now leads each solution track, each service on the Power Platform and Full-stack pages, each platform card and the roster's lock.
- **Infographics:** the hero metrics are now stat tiles with icons. The 4-step process is a milestone line with numbered nodes, which turns vertical on phones. The `/work` stats got matching tiles.
- **Unchanged:** the "powerlab.id" text logo, all copy, and the page structure. The roster card still works the same way and still shows only blurred placeholders until a request is approved. Unlocked client logos sit on a light tile so dark logos stay visible.
- The pages a requester or you see from the roster API (approve, reject, unlock) use the same dark look.

**Contrast (WCAG AA)**
- I checked every text colour against every background it sits on. Body text is 11:1 or higher, secondary text 6.5:1 or higher, and violet text (`#b794ff`) is 6.5:1 or higher.
- White text on the exact brand violet `#8c52ff` measures 4.4:1, just under the 4.5:1 that AA asks for. So buttons are filled with `#8247fc`, a hair deeper, which gives 4.9:1. `#8c52ff` itself is still used for glows, borders, lines and highlights.

**To review**
- I could not look at the pages in a browser here. Run `npm run dev` and check the home page, `/work` and `/id/` on desktop and phone before merging.
- `public/og-image.png` (the link preview picture) still has the earlier violet design. Say if you want it redone dark.

**Files:** `src/styles/global.css`, new `src/components/Icon.astro` and `src/lib/icons.ts`, `Hero`, `SolutionTracks`, `OfferGrid` (now takes an `icons` list), `ArchitectureGuide`, `ProcessSteps`, `IndustryStrip`, `CaseStudyCard`, `FeaturedEngagement`, `EngagementModels`, `FAQ`, `CTASection`, `Header`, `Footer`, `PageHero`, `ContactForm`, `ClientRosterCard`, `BaseHead` (theme colour), `src/views/Work.astro`, `Contact.astro`, `PowerPlatform.astro`, `FullStack.astro`, and `src/lib/roster/http.ts` (styles of the roster pages only).

## Files

**Added**
- `src/data/site.ts` — all page content in one place
- `src/layouts/BaseLayout.astro`
- `src/components/FeaturedEngagement.astro` — anonymous enterprise engagement on `/work`
- Gated client roster files (see above)
- `src/components/Hero.astro`, `IndustryStrip.astro`, `SolutionTracks.astro`, `ArchitectureGuide.astro`, `CaseStudyCard.astro`, `CaseStudyGrid.astro`, `ProcessSteps.astro`, `EngagementModels.astro`, `FAQ.astro`, `CTASection.astro`, `OfferGrid.astro`, `PageHero.astro`, `ContactForm.astro`
- `src/pages/solutions/power-platform.astro`, `src/pages/solutions/full-stack-cloud.astro`, `src/pages/work.astro`, `src/pages/pricing.astro`, `src/pages/contact.astro`, `src/pages/404.astro`
- `public/og-image.png`, `public/robots.txt`
- `CHANGELOG_REVAMP.md`

**Rewritten**
- `src/pages/index.astro`, `src/components/BaseHead.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/styles/global.css`, `src/consts.ts`, `README.md`, `src/pages/work.astro`
- `astro.config.mjs` — `site` set to https://powerlab.id (nothing else changed)
- `package.json` / `package-lock.json` — added dev dependency `@astrojs/check`, a `typecheck` script, and an `overrides` entry pinning `@astrojs/language-server` to 2.16.16, because the newest version crashes `astro check` with Astro 5.16. You can drop the override after upgrading Astro.

**Removed (starter template content)**
- Demo blog: `src/pages/blog/`, `src/content/`, `src/content.config.ts`, `src/layouts/BlogPost.astro`, `src/pages/rss.xml.js`
- Lorem ipsum `src/pages/about.astro`, `src/components/HeaderLink.astro`, `src/components/FormattedDate.astro`
- `public/favicon.svg` (the starter's Astro icon; the live site has no favicon)
- Placeholder images `public/blog-placeholder-*.jpg` and the Atkinson fonts (the site now uses the system font stack)

**Untouched:** `wrangler.json`, `tsconfig.json`, `worker-configuration.d.ts`. `src/env.d.ts` only gained the Turnstile key type. The `@astrojs/mdx` and `@astrojs/rss` packages are now unused and can be removed later.

## Before going live

1. Fill placeholders 1, 2 and 4 to 8 above, and do the roster TODO list if you want the gated card live.
2. Run `npm run dev` and review every page on desktop and mobile.
3. Decide how to deploy: point the powerlab.id domain at a Worker built from this repo, or replace the files in `cool-art-166a`. Either way, keep the current live site until the new one is checked on a preview URL.
4. Optional next steps: a server-side form endpoint (for example a Cloudflare Worker that stores briefs in D1 and emails you) instead of mailto, and analytics on the "Start a project" clicks.

## 2026-12-16: go-live changes

- WhatsApp removed everywhere (buttons, footer link, number setting). Email (cs@powerlab.id) is the only contact channel. The roster access form now asks for a phone number, without WhatsApp wording.
- Prices removed: engagement cards no longer show a price line or a "Quoted per scope" fallback, and the price field is gone from the data files.
- `wrangler.json` now deploys to the existing Worker `cool-art-166a`, the one that serves powerlab.id, with `keep_vars: true` so variables and secrets set in the dashboard survive a deploy.
- The gated client roster stays in its safe "not configured" state until ROSTER_DB, ROSTER_SIGNING_SECRET and the notifier are set up (steps above).
- 2026-12-16: repo connected to Worker `cool-art-166a` through Workers Builds. Every push to `main` now deploys powerlab.id.
