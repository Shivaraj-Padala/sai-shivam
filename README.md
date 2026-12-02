# Sai-Shivam — website

Website for **Sai-Shivam**, an independent building planning, architectural design, construction and building-permission consultancy based in **Hubballi, Karnataka**.

Built with React 19 + TypeScript + Vite, Tailwind CSS v4, GSAP (ScrollTrigger + Flip), Lenis smooth scrolling and Three.js. Every page is pre-rendered to static HTML at build time and then hydrated, so it loads fast, is crawlable by search engines, and runs on GitHub Pages.

---

## Before going live — replace the placeholders

The site **does not invent** business facts. Anything not yet provided is clearly marked with a small **Placeholder** or **Sample** tag on the page. To finish the site:

| What | Where |
| --- | --- |
| Phone, WhatsApp, email, office address, hours | `src/data/site.ts` → `contact` (set each `placeholder: false` once real) |
| Exact office pin on Google Maps | `src/data/site.ts` → `map` |
| Completed projects (title, category, location, year, description, photos) | `src/data/projects.ts` + `public/images/projects/<slug>/` |
| Client testimonials (genuine, with permission) | `src/data/testimonials.ts` |
| Founder / team introduction | `src/pages/About.tsx` → "The people" section |
| Logo | `src/components/ui/Logo.tsx` and `public/favicon.svg` (current mark is a simple wordmark) |
| Enquiry form delivery | see [Connecting the enquiry form](#connecting-the-enquiry-form) |

When everything is real, set `showPlaceholderMarkers: false` in `src/data/site.ts` to hide any remaining markers.

Please keep it honest: don't add years of experience, project counts, awards, licences or government affiliations unless they are accurate and verifiable.

## About the images

All building images currently on the site are **original 3D sample visuals** generated for this website (procedural models in `src/three/`). They are not photographs of real client work, and they are labelled "Sample visual" on the site.

### Adding real project photos

1. Create `public/images/projects/<project-slug>/`.
2. For each photo, save two WebP sizes: `<name>-800.webp` and `<name>-1600.webp` (16:10 works best). For example, with [Squoosh](https://squoosh.app) or with sharp:
   ```bash
   npx sharp-cli -i photo.jpg -o public/images/projects/my-house/front-1600.webp resize 1600 -f webp
   npx sharp-cli -i photo.jpg -o public/images/projects/my-house/front-800.webp resize 800 -f webp
   ```
3. Add the project to `src/data/projects.ts` with `sample: false`, using `projects/my-house/front` as the image `src` (no size suffix).
4. Remove the sample entries you no longer need (and their folders).

`compare` (before/after slider) is optional — e.g. site photo vs. finished building, or 2D drawing vs. 3D elevation.

### Regenerating the sample renders

```bash
npm run render:visuals            # all shots → public/images/
npm run render:visuals villa      # only shots whose id contains "villa"
```

Requires Playwright with Chromium. Shot definitions live in `src/render/shots.ts`.

## Connecting the enquiry form

The form validates input, blocks common spam (hidden honeypot field, minimum fill time, per-browser rate limit) and posts to **one** delivery service, configured with a build-time variable:

| Variable | Service | Result |
| --- | --- | --- |
| `VITE_ENQUIRY_ENDPOINT` | Included Google Apps Script — **recommended**, free | Saved to a Google Sheet **and** emailed to you |
| `VITE_WEB3FORMS_KEY` | [Web3Forms](https://web3forms.com) access key | Emailed to you |
| `VITE_FORMSPREE_ID` | [Formspree](https://formspree.io) form id | Emailed + Formspree dashboard |

Set it as a **GitHub repository variable** (Settings → Secrets and variables → Actions → *Variables*), then redeploy. For local testing copy `.env.example` to `.env.local`.

Google Apps Script setup: [`backend/google-apps-script/README.md`](backend/google-apps-script/README.md).

Until a service is connected, submitting the form shows a clear message and offers to send the same (pre-written) enquiry by **WhatsApp or email** instead — so make sure the contact details in `site.ts` are real.

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check, build, pre-render all pages → dist/
npm run preview    # serve dist/
npm run lint
```

Node 20.19+ (CI uses Node 22).

### Project structure

```
src/
  data/            ← all editable content (site, services, projects, testimonials)
  pages/           Home, About, Services, ServiceDetail, Projects, ProjectDetail, Contact, NotFound
  components/
    layout/        header, mobile menu, footer, smooth scroll, page transition
    home/          hero (+ live 3D), services showcase, process, testimonials …
    projects/      project grid (Flip filtering), cards, before/after, lightbox
    contact/       enquiry form, contact details, map
    ui/            shared primitives (buttons, headings, images, tags)
  lib/             animation helpers, enquiry submission, asset URLs
  three/           procedural building models, live hero scene, offline renderer
  seo.ts           per-page titles/descriptions + structured data
  entry-server.tsx server render used by scripts/prerender.mjs
scripts/
  prerender.mjs    writes dist/<route>/index.html, 404.html, sitemap.xml, robots.txt
  render-visuals.mjs
backend/google-apps-script/   optional enquiry backend
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds with the correct base path and deploys to GitHub Pages (enable Pages with **Source: GitHub Actions** in the repository settings).

- On `https://<user>.github.io/sai-shivam/` the base path is detected automatically.
- With a **custom domain**, configure it in the Pages settings; the workflow picks up the new origin and base path automatically.
- Any other static host: `BASE_PATH=/ SITE_URL=https://your-domain npm run build` and upload `dist/`.

## Motion, accessibility & performance

- Animations use GSAP + ScrollTrigger; all of them (and smooth scrolling and the 3D hero loop) are disabled when the visitor prefers reduced motion. Content is visible without JavaScript.
- The 3D hero loads lazily after the page is idle, pauses when off-screen or in a background tab, lowers quality on small/low-memory devices, and falls back to a still image without WebGL or with Data Saver on.
- Keyboard-accessible navigation, skip link, focus styles, labelled form fields with inline errors, accessible dialog menu/lightbox, and a native range-input before/after slider.
- Images are responsive WebP (`srcset`) and lazy-loaded below the fold. The Google Map loads only when the visitor asks for it.
