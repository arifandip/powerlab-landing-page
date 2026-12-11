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

- `src/consts.ts`: site name, contact email, WhatsApp number, location, navigation.
- `src/data/site.ts`: metrics, case studies, service offers, platform guide, process steps, engagement models and prices, FAQ.
- `src/pages/`: page layout and page-specific copy.
- `src/components/`: shared sections (hero, solution tracks, architecture guide, case studies, engagements, FAQ, CTA, contact form).
- `src/styles/global.css`: design tokens (brand violet `#8c52ff`) and base styles.
- `public/`: favicon, Open Graph image, robots.txt.

## Pages

| Route                         | Purpose                                                      |
| :---------------------------- | :----------------------------------------------------------- |
| `/`                           | Positioning, proof, two solution tracks, platform guide, CTA |
| `/solutions/power-platform`   | Power Platform services and case studies                     |
| `/solutions/full-stack-cloud` | Custom builds on Azure and Cloudflare                        |
| `/work`                       | All case studies with results                                |
| `/pricing`                    | Engagement models and FAQ                                    |
| `/contact`                    | Project brief form (opens a pre-filled email)                |

See `CHANGELOG_REVAMP.md` for the December 2026 revamp and the placeholders still to review.
