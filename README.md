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
| `about.json` | `{ heading, paragraphs: string[] }` |
| `features.json` | `{ heading, helper, items: [{ icon, title, description }] }` |
| `how-it-works.json` | `{ heading, steps: [{ title, description }] }` |
| `screens.json` | `{ heading, items: [{ id, title, caption, image, alt }] }` |
| `why.json` | `{ heading, items: [{ title, description }] }` |
| `trust.json` | `{ heading, doesNotDo: string[], sebiDisclaimer, methodology }` (`methodology`: `null` or string) |
| `access.json` | `{ heading, body }` |
| `faq.json` | `{ heading, items: [{ question, answer }] }` |
| `cta.json` | `{ heading, body }` |
| `legal/*.json` | Phase 5: `{ title, lastUpdated, blocks: [{ type: "h2" | "p" | "ul", … }] }` |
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
