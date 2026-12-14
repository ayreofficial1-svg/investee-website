# Investee website

Static promotional site for the Investee app. Vite + React (JSX), hand-written CSS, self-hosted fonts. Hosted on Cloudflare Pages (free plan, static assets only). Python is used only as local build-time tooling. Full plan: `website_implementation_plan.md`.

## Run locally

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
npm run seo        # public/robots.txt and sitemap.xml from src/config/site.config.json
npm run check      # release guard (stub until Phase 6)
```

Raw inputs live in `assets-source/` (not deployed). Generated outputs are committed. Drop real screenshots in `assets-source/screenshots/` and official store badge SVGs in `assets-source/badges/`.

## Configuration

`src/config/site.config.json` is the single source of truth: `name`, `tagline`, `siteUrl`, `launchStatus` (`"coming-soon"` | `"live"`), `stores.googlePlay.url`, `stores.appStore.url` / `appId`, `contact.*`, `publisher.legalName`, `ra.*`.
Unknown values are written as `[[NEEDS: description]]`. Never fill them with guesses. Store URLs stay `null` until real listings exist.

## Content schemas (`src/content/*.json`)

All copy is data. Components never hard-code text.

| File | Shape |
|---|---|
| `hero.json` | `{ eyebrow, headline, subhead, microcopy, screenshot }` (`screenshot`: `null` or `{ src, alt }`) |
| `about.json` | `{ heading, lead, leadUnregistered, paragraphs: string[] }` (`lead` used only once `ra.registrationNumber` is supplied) |
| `features.json` | `{ heading, helper, items: [{ icon, title, description }] }` |
| `how-it-works.json` | `{ heading, steps: [{ title, description }] }` |
| `screens.json` | `{ heading, regionLabel, items: [{ id, title, caption, stem, alt }] }` |
| `why.json` | `{ heading, items: [{ title, description }] }` |
| `trust.json` | `{ heading, intro, doesNotDoHeading, doesNotDo: string[], raHeading, raLabels, sebiDisclaimer, grievance, risk, methodology }` (`methodology`: `null` or string, only if the owner approves it) |
| `access.json` | `{ heading, body }` |
| `faq.json` | `{ heading, items: [{ question, answer, links?, requiresRegistration?, answerUnregistered? }] }` |
| `cta.json` | `{ heading, body, contactLabel }` |
| `legal/*.json` | See "Phase 5 notes" below: `{ slug, description, title, intro, showLastUpdated, sections: [{ heading?, paragraphs, bullets, closing }] }`; `{{path}}` tokens resolve from `site.config.json` |
| `images.manifest.json` | Generated: `{ "file.webp": { width, height } }` |

## Cloudflare Pages

- Git integration (GitHub -> Pages) is preferred. A Direct Upload project cannot later be switched to Git.
- Framework preset: None. Build command: `npm run build`. Output directory: `dist`. Root directory: `/`.
- Environment variable: `NODE_VERSION` = `22` (also pinned in `.node-version`). Do not set `PYTHON_VERSION`.
- Do not use Pages Functions.
- `public/_headers` sets cache and security headers and `X-Robots-Tag: noindex` on `*.pages.dev` hosts.

### Phase 1 pipeline check

1. Create a Git repository from this folder and push it to GitHub.
2. Cloudflare dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git. Use the settings above.
3. Deploy. Open the `*.pages.dev` URL: the Investee mark and "Site under construction" should show, in light and dark.
4. Report the `*.pages.dev` URL and any limitation you hit.

## Phase 2 notes

- **Store badges:** drop the official SVGs into `src/assets/badges/` as `google-play.svg` and `app-store.svg` (keep copies in `assets-source/badges/`). Until then a temporary plain-text badge shows. Store URLs and `launchStatus` live only in `site.config.json`.
- **Hero screenshot:** save a real capture as `assets-source/screenshots/home.png` (or .jpg/.webp), run `npm run assets`. The hero picks up `home-*.webp` automatically; without it a flagged empty phone frame shows (development only).
- `src/content/layout.json` (nav, header and store UI strings) and `src/content/footer.json` hold the layout copy.

## Phase 3 notes

- `npm run badges` downloads the official Google Play and App Store badges into `src/assets/badges/` (and `assets-source/badges/`). It needs internet access; if it fails, save the badges manually as `google-play.svg|png` and `app-store.svg|png`.
- Gallery screenshots: save real captures as `assets-source/screenshots/{home,reports,learn,profile}.png`, then run `npm run assets`. Until then flagged empty phone frames show (development only).

## Phase 4 notes

- RA details (`ra.*` in `site.config.json`) appear in the Trust section and footer only once name, SEBI registration number and validity are all supplied; in development they always show, flagged.
- Contact email shows only once `contact.supportEmail` is supplied.

## Phase 5 notes: legal pages

- Pages: `/terms/`, `/privacy/`, `/risk-disclosure/`, `/disclosures/` (Research Analyst information), `/mitc/`, `/investor-charter/`, `/grievance/`, plus `404.html`. Each has its own HTML shell (`<dir>/index.html`) and is listed in `vite.config.js`.
- Text lives in `src/content/legal/<slug>.json`, copied verbatim from `lib/legal/legal_content.dart` in the app. Document shape: `{ slug, description, title, intro, showLastUpdated, sections: [{ heading?, paragraphs[], bullets[], closing[] }] }`. `grievance.json` has `{ title, intro, steps: [{ heading, paragraphs[], contacts: [{ label, value, kind: "email" | "phone" | "link" | "text", href? }] }], extra: [{ heading, paragraphs[] }] }`.
- Values the app took from `legal_config.dart` are `{{path}}` tokens (for example `{{ra.name}}`, `{{legal.feeStatement}}`) filled from `src/config/site.config.json` (`ra.*`, `contact.*`, `legal.*`). Fill them there; do not edit the legal text.
- Still-unresolved values show as highlighted `[[NEEDS: …]]` text on the legal pages (never hidden).
- `src/content/legal/_index.json` lists each page and the config paths it uses (`tokens`). If you add a `{{path}}` to a legal JSON file, add it to that page's `tokens`.
- Publishing rule: a page with an unresolved value ships with `<meta name="robots" content="noindex">` in its shell and is not linked from the footer or the "other legal pages" list in production. When every value of a page is supplied, remove its `noindex` meta and its entry in `NOINDEX_PAGES` in `scripts/generate_seo_files.py`.
- Not mirrored: the monthly complaint-data table (time-sensitive; supply current data to add it) and the account-deletion page (M15, not confirmed).
