# powerlab.id website

Marketing site for Powerlab: Microsoft Power Platform solutions and custom full-stack systems on Azure and Cloudflare.

Built with [Astro](https://astro.build) and the Cloudflare adapter. Pages are prerendered to static HTML.

## Commands

| Command             | What it does                                         |
| :------------------ | :--------------------------------------------------- |
| `npm ci`            | Install dependencies from the lockfile               |
| `npm run dev`       | Local dev server at `localhost:4321`                 |
| `npm run build`     | Build the site to `./dist/`                          |
| `npm run typecheck` | `astro check` plus `tsc --noEmit`                    |
| `npm run preview`   | Build, then serve locally with Wrangler              |
| `npm run deploy`    | Deploys to Cloudflare. Only run after review.        |

## Where to edit content

- `src/consts.ts`: site name and contact email (email is the only public contact channel).
- `src/i18n/ui.ts`: all interface text (navigation, headings, buttons, forms, location), in English and Bahasa Indonesia.
- `src/data/site.ts` (English) and `src/data/site.id.ts` (Bahasa Indonesia): metrics, case studies, service offers, platform guide, process steps, engagement models (no prices: pricing is confidential), FAQ. Change both when you change one.
- `src/views/`: page layouts, shared by both languages. `src/pages/` holds the English routes and `src/pages/id/` the Indonesian ones.
- `src/components/`: shared sections (hero, solution tracks, architecture guide, case studies, engagements, FAQ, CTA, contact form).
- `src/styles/global.css`: design tokens (dark theme, brand violet `#8c52ff`) and base styles.
- `src/lib/icons.ts`: the line icons used across the site.
- `public/`: Open Graph image, robots.txt.

## Client roster

The home page's gated client roster reads names and logos from the `ROSTER_DB` D1 database at request time. No client data is kept in this repo. Setup (database, schema, seed, secrets) is in `CHANGELOG_REVAMP.md` under "Gated client roster". Keep real data in `roster/seed.local.sql`, which git ignores.

## Pages

| Route                         | Purpose                                                      |
| :---------------------------- | :----------------------------------------------------------- |
| `/`                           | Positioning, proof, two solution tracks, platform guide, CTA |
| `/solutions/power-platform`   | Power Platform services and case studies                     |
| `/solutions/full-stack-cloud` | Custom builds on Azure and Cloudflare                        |
| `/work`                       | Featured enterprise engagement and all case studies          |
| `/pricing`                    | Engagement models and FAQ                                    |
| `/contact`                    | Project brief form (opens a pre-filled email)                |
| `/id/...`                     | The same pages in Bahasa Indonesia                           |
| `/api/roster/*`               | Gated client roster (server routes, need D1 and secrets)     |

See `CHANGELOG_REVAMP.md` for the December 2026 revamp and the placeholders still to review.
