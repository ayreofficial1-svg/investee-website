# Investee website

Static promotional site for the Investee app, built with Vite, React and self-hosted Manrope fonts. The site uses the Flutter app’s light palette with a forest green download section. Cloudflare Pages serves the static output. Python is used for local asset and SEO tooling. `website_implementation_plan.md` records the original implementation phases.

## Run locally

On Windows, double-click **Start Investee.cmd** in the project folder. It uses Node.js 22.12 or newer and npm, installs missing project dependencies on the first launch and opens the site in your desktop browser.

To view the same site on a phone, connect both devices to the same trusted private network. Open the **Network** URL printed in the command window, including its port. If several addresses appear, use the one for your Wi-Fi or Ethernet connection. The launcher starts at port 5174 so an existing desktop session can stay open. Keep the window open while previewing and press **Ctrl+C** to stop sharing.

For a desktop-only session, use the usual commands below.

```
npm install
npm run dev        # dev server
npm run build      # vite build only -> dist/
npm run preview    # serve dist/
```

## Python tools (local only, never on Cloudflare)

```
python -m venv .venv
.venv\Scripts\activate            # Windows   (macOS/Linux: source .venv/bin/activate)
pip install -r scripts/requirements.txt

npm run assets     # fonts -> public/fonts/*.woff2; images -> src/assets/img/*.webp + src/content/images.manifest.json
npm run badges     # official store badges -> src/assets/badges/ (needs internet)
npm run og         # homepage and legal-page share images in public/
npm run qr         # local QR codes for configured, live store listings
npm run seo        # SEO <head> blocks in every HTML shell, noscript store links, public/robots.txt, public/sitemap.xml
npm run check      # release guard: fails on anything unfinished or forbidden (run before every production deploy)
npm run check:prelaunch   # same guard for *.pages.dev previews: owner items are warnings, site must be noindex
```

Raw inputs live in `assets-source/` (not deployed). Generated outputs are committed. Drop real screenshots in `assets-source/screenshots/` and official store badge SVGs in `assets-source/badges/`.

## Configuration

`src/config/site.config.json` holds the domain, launch status, store listings, support and legal contacts, publisher, Research Analyst details and home metadata. The website and app are intended to launch together. Set both confirmed listing `url` values and `launchStatus` to `"live"` before the public launch. The current storefront URLs provide working links during setup. The Research Analyst identity appears after the name, registration number and validity have been supplied.

## Content schemas (`src/content/*.json`)

Homepage copy and section labels live in the content files.

| File                   | Shape                                                                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `hero.json`            | Headline, general and registered descriptions, risk line, phone capture and price labels                                                |
| `features.json`        | Desktop introduction and feature cards, with optional hero previews if the Home capture is missing                                        |
| `how-it-works.json`    | Three mobile steps and the desktop walkthrough with screenshots                                                                           |
| `screens.json`         | Mobile carousel captions, desktop tabs, screenshot options, price definitions and practice copy                                             |
| `why.json`             | Desktop reasons and the two fictional Weekly Report outcomes shown on mobile                                                              |
| `founder.json`         | Founder name, role, bio, and optional approved quote. Set `portrait` to the site path of the headshot after adding the file to `public/`. |
| `audience.json`        | Audience and comparison details inside Why Investee                                                                                       |
| `trust.json`           | Research limits, risk notice, optional analyst details and legal links                                                                    |
| `layout.json`          | Desktop and mobile navigation, accessibility labels and screenshot viewer controls                                                          |
| `faq.json`             | Questions, answers and optional links. Set `requiresLegalLink` for answers that depend on a published document                            |
| `cta.json`             | Trial action, store chooser, free and subscription features, billing copy and QR labels                                                     |
| `legal/*.json`         | Document text and `{{path}}` values resolved from site configuration                                                                      |
| `images.manifest.json` | Generated: `{ "file.webp": { width, height } }`                                                                                           |

## Cloudflare Pages

- Git integration (GitHub -> Pages) is preferred. A Direct Upload project cannot later be switched to Git.
- Framework preset: None. Build command: `npm run build`. Output directory: `dist`. Root directory: `/`.
- Environment variable: `NODE_VERSION` = `22` (also pinned in `.node-version`). Do not set `PYTHON_VERSION`.
- Do not use Pages Functions.
- `public/_headers` sets cache and security headers and `X-Robots-Tag: noindex` on `*.pages.dev` hosts.

## App screenshots and badges

Save approved portrait captures from the app’s light mode in `assets-source/screenshots/`. Keep personal account details out of view and trim any phone system chrome that distracts from the app.

| File           | Capture                                                                     |
| -------------- | --------------------------------------------------------------------------- |
| `home.png`     | Home tab scrolled to Recommendations. This is the current hero image.       |
| `reports.png`  | Weekly Report showing how entry, exit and outcomes are presented.           |
| `register.png` | Create account screen with empty fields for the first Getting started step. |
| `settings.png` | Settings screen showing alert and display controls.                         |
| `learn.png`    | Learn tab with the daily concept, next lesson and learning paths.           |

The Home, Weekly Report, Learn and Create account captures use Investee’s Flutter widgets in an isolated local session. Home and Reports use fictional data for DEMO and SAMPLE. The website labels those examples and starts the price sliders at the same levels as DEMO. Learn uses the app’s bundled lessons. Settings is an Android capture. Keep real recommendations and account details out of public screenshots.

Save only public images in `assets-source/screenshots/`. `npm run assets` converts them to responsive WebP files while preserving their proportions. `src/content/hero.json`, `src/content/screens.json` and `src/content/how-it-works.json` select the captures and their captions.

The owner confirmed a free trial. The store controls the trial length, eligibility and renewal price. Confirm that the live products offer the trial and that the subscription covers recommendations and alerts before publishing. If the offer changes, update `cta.json`, `layout.json`, the FAQ and the fallback in `index.html`.

The trial action uses the configured App Store or Google Play destination on iOS and Android. Other platforms show both store choices. The mobile bar appears between the hero and download section. Only desktop shows QR codes. If you replace the screenshots, match the fictional results in `why.json` and the sample levels in `src/lib/prices.js` to the new captures. Review the placement of the price strip in `landing.css`.

Official badges live in `src/assets/badges/` as `google-play.svg` or `.png` and `app-store.svg` or `.png`. `npm run badges` can fetch the artwork when network access is available. After confirming the live listing URLs, run `npm run qr` and commit the generated images and `src/content/store-qr.json`. A QR code appears only when it matches the active listing URL.

## Legal pages

- Pages: `/terms/`, `/privacy/`, `/risk-disclosure/`, `/disclosures/` (Research Analyst information), `/mitc/`, `/investor-charter/`, `/grievance/`, plus `404.html`. Each has its own HTML shell (`<dir>/index.html`) and is listed in `vite.config.js`.
- Text lives in `src/content/legal/<slug>.json`, copied verbatim from `lib/legal/legal_content.dart` in the app. Document shape: `{ slug, description, title, intro, showLastUpdated, sections: [{ heading?, paragraphs[], bullets[], closing[] }] }`. `grievance.json` has `{ title, intro, steps: [{ heading, paragraphs[], contacts: [{ label, value, kind: "email" | "phone" | "link" | "text", href? }] }], extra: [{ heading, paragraphs[] }] }`.
- Values the app took from `legal_config.dart` are `{{path}}` tokens (for example `{{ra.name}}`, `{{legal.feeStatement}}`) filled from `src/config/site.config.json` (`ra.*`, `contact.*`, `legal.*`). Fill them there; do not edit the legal text.
- `src/content/legal/_index.json` lists the required configuration paths for each document (`tokens`). Add a path there when a document depends on its value. The Investor Charter’s version date is optional metadata.
- Routes with unresolved required values show an unavailable message at their existing URL. They stay out of site navigation and the sitemap and use `noindex`. Complete the required values and regenerate SEO metadata to publish them when a production domain is configured.
- Not mirrored: the monthly complaint-data table (time-sensitive; supply current data to add it) and the account-deletion page (M15, not confirmed).

## SEO, headers and release

### How to edit things

- **Copy:** `src/content/*.json` (never in JSX). Legal text: `src/content/legal/*.json`; fill its values in `site.config.json`.
- **Page titles and descriptions:** home = `seo.homeTitle` / `seo.homeDescription` in `site.config.json`; legal pages = `title` in `src/content/legal/_index.json` and `description` in each legal JSON. Titles and descriptions must be unique.
- **Never edit by hand** the block between `<!-- seo:begin … -->` and `<!-- seo:end -->` in any HTML shell, or between `noscript:links:begin/end` in `index.html`. `npm run seo` rewrites them.

### SEO model

- Until `siteUrl` is a real https domain (not `*.pages.dev`): every page is `noindex`, has no canonical or `og:image`, `robots.txt` blocks everything, and there is no `sitemap.xml`.
- Once `siteUrl` is real: the home page is indexable (canonical, `og:*`, `twitter:*`, JSON-LD `SoftwareApplication` with no rating, offer, review or price data). A legal page is indexable only when every config value it uses is supplied; the others stay `noindex` and out of the sitemap. `404.html` is always `noindex`.
- JSON-LD adds `publisher` once `publisher.legalName` is supplied. The iOS smart app banner requires a live App Store listing and a numeric `stores.appStore.appId`.
- `npm run og` generates `public/og-image.png` and a separate share card for each legal document in `public/og/`. With the production origin set, the pages use those images for large link previews. Commit the generated files.
- The HTML shells and web manifest use the app’s light background for browser chrome. The home page’s JavaScript-free fallback uses the same storefront and live listing destinations.

### Security headers

`public/_headers` sets a strict CSP (`default-src 'self'`, `img-src 'self' data:`, no inline script or style, `frame-ancestors 'none'`), other security headers, long cache for `/assets/*`, and `X-Robots-Tag: noindex` on `*.pages.dev` hosts. Rules: no inline `<script>`, no `style="…"` attributes in HTML, no third-party requests. If you need a third-party origin, log a decision in the plan first.

### Release checklist

1. Supply confirmed values in `site.config.json`. Set `launchStatus` to `"live"` when both store listings are available.
2. Add the real screenshots and run `npm run assets`. Add official badge artwork when linking to the stores.
3. Set `siteUrl` to the production origin (for example `https://example.com`, no path), then run `npm run qr`, `npm run og`, and `npm run seo`.
4. `npm run check`. It must pass. Build with `npm run build`, run `npm run check` again (it then also checks `dist/`: file limits, JS/CSS budgets, third-party requests).
5. Commit and push to `main`. Cloudflare Pages builds with `npm run build` and publishes `dist/`.
6. In the Pages dashboard: Custom domains -> add the domain (subdomain via CNAME; apex needs the zone on Cloudflare DNS). Keep `NODE_VERSION` = `22`.
7. Verify on the live domain: HTTPS, response headers (CSP, nosniff, frame options), `noindex` absent on the production domain and present on `*.pages.dev`, `robots.txt`, `sitemap.xml`, a link preview of the home page, each store badge by clicking it.
8. Manual audits: Lighthouse (mobile and desktop) and the accessibility and responsive checklists in the plan (Section 10). Record scores in the plan log as observations.

### Pre-launch deploys

While owner items are open, deploy to `*.pages.dev` and run `npm run check:prelaunch`: it still fails on real errors (stale generated blocks, missing noindex, inline styles or scripts, forbidden terms, missing alt text, headers) and only reports owner items as warnings.

### Post-launch update list

Update the site whenever the app's legal text, store URLs, screenshots, registration details or fee statement change. After each change: edit the config or content, `npm run seo`, `npm run check`, commit..
