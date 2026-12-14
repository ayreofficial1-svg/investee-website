# Investee Promotional Website — Implementation Plan

**Document status:** Plan v1.0 — authored from analysis of the two supplied source archives. No website code exists yet.
**Hand-off target:** A separate AI or developer implements this plan phase by phase.
**Site type:** Static, informational, promotional. Not a web app.

---

## 0. READ FIRST — Rules for the implementer

### 0.1 Non-negotiable process rules

1. Implement **exactly one phase at a time**, in order (Phase 1 → 6).
2. **Do not start the next phase** until the owner has received, for the current phase:
   - (a) the phase ZIP,
   - (b) the exact destination path of every file in it,
   - (c) the updated `website_implementation_plan.md` (inside the ZIP **and** attached separately).
   Then wait for the owner to say "continue".
3. After finishing a phase, update **Section 12 (Implementation Log)** of this file: what was completed, files created/modified, decisions made, deviations, open owner items, what remains.
4. **Phase ZIP contents:** only files created or modified in that phase, as **complete files** (never diffs or snippets), laid out in their real project-relative folder structure. The updated `website_implementation_plan.md` is always included at the project root of the ZIP.
5. **File-location list:** after each phase, output a table: `ZIP path → destination path in the owner's local project`. Destination paths are relative to the project root `investee-website/`.
6. **Never invent** features, statistics, performance figures, returns, accuracy/win-rate claims, testimonials, ratings, download counts, prices, URLs, registration numbers, addresses, emails or phone numbers. Anything not in Section 2 as *Confirmed* is either a flagged assumption or a `[[NEEDS: …]]` placeholder (Section 3.3).
7. **Never expose strategy details.** See Section 3.2.

### 0.2 Owner working rules (apply to the implementer)

- Write code only. **Do not run `npm run build`, `npm run dev` or `vite`.** The owner builds and runs locally. If the owner reports an error, fix the code and re-deliver the complete corrected files.
- **Exception:** the Python *asset* scripts (fonts, image optimization, SEO file generation) **may** be run in the implementer's sandbox, because their binary outputs (`.woff2`, `.webp`) must ship in the ZIP. If Python/Pillow/fonttools are unavailable, ship the scripts and record the exact commands as an owner action in the log.
- Do not troubleshoot the owner's local environment (Node/Python install, PATH, etc.) unless the owner shows clear evidence that it is the cause.
- **No tests.** Do not write or edit test files, add a test framework or add test config. Verification is the manual checklists in this plan.
- Keep replies terse: no pleasantries or closing summaries. Deliver the ZIP, the path table and the updated plan.
- Keep the implementation lightweight. Do not add libraries not listed in Section 4.3 without logging a decision.

### 0.3 Standard end-of-phase deliverable (every phase)

```
Phase N delivered.
1. phase-N-delta.zip  (new/modified files only, project-relative structure, includes website_implementation_plan.md)
2. website_implementation_plan.md  (updated, attached separately)
3. File location table:
   | ZIP path | Destination (relative to investee-website/) | New / Modified |
4. Owner actions required before Phase N+1 (commands to run, assets to supply)
```

---

## 1. What was analysed

| Archive | Contents | Relevance to the website |
|---|---|---|
| `ayre-scanner-app-main.zip` | Flutter app (`pubspec.yaml`, `lib/`, `assets/brand`, `assets/fonts`, `web/`, `LEGAL_NOTES.md`, platform folders) | **Primary source.** User-facing product: name, screens, copy, legal text, FAQ, brand colours, fonts, logos. |
| `ayre-scanner-main.zip` | Python/Flask backend + React admin site (`main.py`, `scanner/`, `data/`, `frontend/`, `static/`, README) | **Background only.** Private operator tooling that feeds the app. Confirms which data the app can read. **Almost none of it may appear on the public website.** |

Key observations:

- Public product name is **Investee** (Android label, iOS display name, manifest, `kBrandName`). The repos and legal pack use the internal name **Ayre / ayre_scanner**. The website uses **Investee**. See decision D-1.
- Short product description in the app: *"Investee: market research and signals."*
- Operated by an **individual SEBI-registered Research Analyst (sole proprietor)**. All identity and registration details are **unfilled placeholders** in `lib/legal/legal_config.dart`.
- The app was stripped of all exchange-sourced data on 2026-10-17 ("compliance removal"). It shows **no** live prices, index levels, movers, breadth, sentiment or "entry reached" facts. The website must not imply otherwise.
- No screenshots, store URLs, store badges, domain, pricing or marketing copy exist in either archive.
- `LEGAL_NOTES.md` states that strategy details are deliberately confidential and that the bundle in the admin site leaks "SMA44" and "MACD". The public site must not repeat this.

---

## 2. Confirmed information (usable on the website)

Source paths are relative to `ayre-scanner-app-main/` unless stated.

### 2.1 Identity and positioning

| # | Fact | Source |
|---|---|---|
| C1 | Name shown to users: **Investee** | `android/app/src/main/AndroidManifest.xml`, `ios/Runner/Info.plist`, `lib/legal/legal_config.dart` |
| C2 | Description: "Investee: market research and signals." | `pubspec.yaml`, `web/index.html`, `web/manifest.json` |
| C3 | "A research service run by an individual SEBI-registered Research Analyst. It publishes research recommendations on listed Indian stocks, a record of closed recommendations, market notes and learning articles." | `lib/legal/legal_content.dart` → FAQ "What is Investee?" |
| C4 | Onboarding headline: "Your research, in one place." Lead: "Research signals, weekly reports and lessons in one place." | `lib/onboarding/onboarding_content.dart` |
| C5 | Onboarding second page: "See the record. Learn the market." | same |
| C6 | Platforms to promote: Android (Google Play) and iOS (App Store). | `pubspec.yaml` (`in_app_purchase`), android/ios folders, owner brief |

### 2.2 What the app does (feature facts)

| # | Feature | Confirmed description | Source |
|---|---|---|---|
| F1 | Four-tab navigation | Home, Reports, Learn, Profile | `README.md` (backend and app), `lib/onboarding/tour_content.dart` |
| F2 | **Recommendations** (Home) | Analyst's research recommendations with **Entry, Exit and Stop-loss** levels, plus the analyst's reasoning behind each pick. | `tour_content.dart`, `lib/screens/paywall_screen.dart` |
| F3 | **Desk notes / Market Insight** (Home) | The analyst's hand-written desk notes, shown as a carousel. | `lib/screens/home_tab.dart`, `tour_content.dart` |
| F4 | **Weekly Report** (Reports) | Records recommendations closed in a week, with entry and exit prices and whether the target or stop-loss was hit. Returns are per share, before costs and taxes. Past results only. Arrows change the week. | FAQ in `legal_content.dart`, `tour_content.dart` |
| F5 | **Learn** | Short courses and lessons on how the stock market works; filter by subject. | `tour_content.dart`, `lib/screens/learn_tab.dart` |
| F6 | **Alerts** | Alerts for new recommendations, updates and exit calls. Push notifications and an in-app alert list with an unread dot. Can be switched off in Settings. | `tour_content.dart`, `pubspec.yaml` (`firebase_messaging`) |
| F7 | **Settings** | Light / dark / system theme; text size; notification switches; change password; delete account (signed-in only). | `tour_content.dart` |
| F8 | **Profile and help** | Profile, email verification, FAQ, grievance redressal, legal pages, support email, sign out. | `tour_content.dart` |
| F9 | **Account** | Email and password sign-in via Firebase Authentication. | `pubspec.yaml`, `LEGAL_NOTES.md` |
| F10 | **Subscription** | A subscription bought through the App Store / Google Play unlocks recommendations. The paywall says: entry, exit and stop-loss levels for every recommendation; the analyst's reasoning behind each pick; alerts when picks are added or updated. Renewal is automatic until cancelled in the store account. | `lib/screens/paywall_screen.dart`, `lib/widgets/paywall_widgets.dart`, `lib/services/subscription_config.dart` |

### 2.3 What the app is **not** (confirmed negative statements — useful trust content)

| # | Statement | Source |
|---|---|---|
| N1 | Cannot buy or sell stocks in the app. Investee only publishes research; it does not place orders or hold money or securities. Trades are placed through the user's own broker. | FAQ |
| N2 | Signals are general research published to all users, **not personal advice**. | FAQ, onboarding |
| N3 | Returns are not guaranteed. | FAQ |
| N4 | Entry / exit / stop-loss are indicative levels, not orders. The market may not trade at them or may jump past them. | FAQ |
| N5 | The app does not show live market prices. | FAQ |
| N6 | The Research Analyst never asks for passwords, OTPs or money. | FAQ |
| N7 | Data collected: name, email, password (held by Google Firebase Authentication), notification token if push is allowed, basic technical logs. Not collected: location, contacts, trading account details. | FAQ |
| N8 | SEBI disclaimer text (verbatim, safe to reuse): "Registration granted by SEBI, enlistment with RAASB and certification from NISM in no way guarantee the performance of the Research Analyst or provide any assurance of returns to investors." | `legal_content.dart` → `kSebiRegistrationDisclaimer` |
| N9 | Public methodology wording (only this, per `LEGAL_NOTES.md` §D): research combines "rule-based screening of price and volume data" with the analyst's review. | `LEGAL_NOTES.md` |

### 2.4 Complete FAQ source

`lib/legal/legal_content.dart`, list `kLegalFaqs` (14 Q&As). The implementer must read that list and reproduce it, adapting only in-app navigation wording (e.g. "Legal > Grievance redressal" becomes a link to the website's grievance page). Dart interpolations (`$kBrandName`, `$kSebiRegistrationDisclaimer`) must be resolved to their values.

### 2.5 Brand and design system (confirmed from `lib/theme/app_theme.dart`)

The implementer must read `app_theme.dart` (token values around the `AppThemeTokens` light/dark instances) and `assets/brand/` before Phase 2. Values verified during analysis:

| Role | Light | Dark |
|---|---|---|
| Background (`--bg`) | `#F7F5EF` | `#0F1512` |
| Surface / card | `#FFFFFF` | `#18211C` |
| Raised / soft | `#ECF1E6` | `#202C26` |
| Brand / accent | `#0F3D2E` | `#3FAE7C` |
| On-accent text | `#F7F5EF` | `#0F1512` |
| Primary text (ink) | `#15211B` | `#F2EFE6` |
| Muted text | `#5A6660` | `#A3B0A8` |
| Hairline / border | `#E3E3D6` | `#27342D` |
| Positive | `#1B7A4E` | `#5FD39A` |
| Negative | `#B23A2A` | `#F08A77` |
| Neutral / attention text | `#6B6130` on `#F0E6C8` | `#CFC6A4` on `#2C2819` |
| Highlight (saffron) | `#FF9933` | `#FF9933` |
| On-highlight | `#2B1600` | `#2B1600` |

Rules carried over from the app's theme comments:

- **Saffron `#FF9933` is a logo / notch / "new" cue only.** Never use it as gain/loss colour, and never as body text on ivory (the app uses a separate darker `highlightText` for text — read its light value from `app_theme.dart`).
- Red/green are **loss/gain** colours; do not use them decoratively, and do not show any gain/loss figures on the site.
- Surface model: background → card → raised. Cards are flat with a 1px opaque border; shadows only on hero surfaces.
- Shapes: card radius is asymmetric (**top-left 8px**, other corners **26px**); buttons are pill-like (**28px** radius, 55px height); chips/fields/tiles use **13px**.
- Font: **Manrope** (SIL OFL 1.1), static weights 500, 600, 700, 800 in `assets/fonts/`. Licence text in `assets/fonts/OFL.txt` must ship with the fonts.
- Theme behaviour: the app supports light, dark and system. The website follows the visitor's system setting (`prefers-color-scheme`). `web/index.html` theme colours: `#F7F5EF` (light) and `#0F1512` (dark). `web/manifest.json` theme colour: `#0F3D2E`.

### 2.6 Brand assets available (`assets/brand/`, `web/`)

| File | Observed | Intended use on website |
|---|---|---|
| `assets/brand/investee_mark_on_light.png` (1001×736) | Deep-green "in" monogram with saffron block (the dot of the "i"), transparent background | Header/footer logo on **light** theme |
| `assets/brand/investee_mark_on_dark.png` (1001×736) | Light-ink version for dark backgrounds (implementer must open and confirm) | Header/footer logo on **dark** theme |
| `assets/brand/ayre_logo.png` (2048×2048) | Ivory + saffron mark on transparent square with padding | App-icon style mark on dark/green surfaces; OG image |
| `assets/brand/ayre_logo_light.png` (2048×2048) | Light-theme variant of the above (implementer to confirm by viewing) | Same, on light surfaces |
| `web/favicon.png`, `favicon-light.png`, `favicon-dark.png` | Favicons | Reuse as favicons |
| `web/icons/Icon-192.png`, `Icon-512.png`, `Icon-maskable-192.png`, `Icon-maskable-512.png` | PWA icons | `apple-touch-icon` (192) and `site.webmanifest` |

The app comments call the mark "the authoritative brand mark, used as-is rather than recreated". **Do not redraw or alter the logo.** Resize/convert only.

`assets/logos/` holds hundreds of third-party company logos (sourced from "Ticker Logos by AllInvestView", attribution required). **Do not use them on the website.**

---

## 3. Gaps, assumptions and guardrails

### 3.1 Information that must be supplied separately (blocking items marked ⛔)

| ID | Missing item | Needed by | Blocking? | Notes |
|---|---|---|---|---|
| M1 | **Google Play listing URL** | Phase 2 (config), Phase 6 (release) | ⛔ release | Do not invent. Depends on final package ID (see M3). |
| M2 | **Apple App Store listing URL** (and numeric app ID, optional for smart banner) | Phase 2, Phase 6 | ⛔ release | Do not invent. |
| M3 | Final Android `applicationId` and iOS bundle ID | Owner | Informational | Both are still `com.example.*` (`android/app/build.gradle.kts`, `ios/Runner.xcodeproj`). Placeholder package names are normally not accepted by the stores (verify), so the real listing URLs cannot exist until changed. |
| M4 | App launch state: live on both stores, one store, or pre-launch | Phase 2 | ⛔ | Drives `launchStatus` in `site.config.json` (D-3). |
| M5 | **Real app screenshots** (Home, Reports, Learn, Profile; light and optionally dark) | Phase 3 | ⛔ release | None exist in the archives. Real captures only. The analyst must confirm any recommendation shown in a screenshot is appropriate for public advertising. |
| M6 | **Official store badge artwork** (Google Play, App Store) | Phase 2 | ⛔ release | Must be official badges per each store's brand guidelines. Do not redraw. |
| M7 | Production domain / canonical URL | Phase 1 (placeholder), Phase 6 | ⛔ SEO | Until known, use the `*.pages.dev` URL and `noindex`. |
| M8 | RA identity block: full name, SEBI registration number (INH…), validity, RAASB enlistment, NISM certificate, address, phone, email | Phase 4, 5 | ⛔ release | Placeholders in `lib/legal/legal_config.dart`. Public claim "SEBI-registered" is only shown next to a supplied registration number. |
| M9 | Support / contact email; grievance email and phone; privacy email; RAASB complaint email | Phase 4, 5 | ⛔ release | Placeholders in `legal_config.dart`. |
| M10 | Subscription plans and prices; free-vs-paid scope; trial offer | Phase 4 | No | Product ID is literally `REPLACE_WITH_PRODUCT_ID` (`subscription_config.dart`). No price is published. Default: no pricing shown (D-5). |
| M11 | Final legal text values: fee statement, Weekly Report scope, holdings/compensation/disciplinary/AI-use disclosures, hosting region, jurisdiction city, "last updated" date | Phase 5 | ⛔ legal pages | All `[...]` placeholders in `legal_config.dart`. Legal pages stay unpublished until filled. |
| M12 | Whether the Weekly Report lists **every** closed recommendation | Phase 3/4 | ⛔ wording | `LEGAL_NOTES.md` flags selective display as a compliance risk. Until confirmed, never write "every" or "all" about the report. |
| M13 | Statement on use of AI in research (`kAiDisclosure`) | Phase 4 | No | Unconfirmed. **Do not claim "no AI".** |
| M14 | How users obtain accounts (self sign-up vs operator-created) | Phase 3 | No | Conflict: the app has Register/Create-account screens, but `LEGAL_NOTES.md` §B7 says the operator creates accounts. Default copy: "Sign in with your email" (D-6). |
| M15 | Account-deletion web page requirement and method | Phase 5 | No | In-app Settings lists "delete account" (tour copy) while FAQ says "write to the privacy contact" and `LEGAL_NOTES.md` says there is no in-app way. Owner to confirm. Google Play may require a web URL for deletion requests for apps with accounts (verify in Play Console). |
| M16 | Owner / publisher legal name for copyright line; trademark status of "Investee" | Phase 4 | No | `kBrandName` comment: confirm entitlement to use the trade name. |
| M17 | Social links, press kit, testimonials, analytics preference | — | No | None exist. No testimonials, ratings or social proof sections will be built (D-8). |
| M18 | Contact method for visitors (email only, or form) | Phase 4 | No | Default: `mailto:` link only. No form, no backend. |

### 3.2 Content guardrails (apply to every phase)

**Never publish:**

- Indicator names, periods, thresholds or logic: no "SMA", "MACD", "moving average", "Nifty 500 swing scanner", "double bottom", "weekly rising", "3 conditions", "hourly scan", scan times.
- Infrastructure or vendor names from the backend: Fyers, Railway, Flask, the admin website, Firebase service accounts. (Firebase Authentication is publicly disclosed in the privacy FAQ and may appear in legal text only.)
- Any return, profit, accuracy, win-rate, hit-rate or backtest figure; any "best", "#1", "guaranteed", "assured", "risk-free", "beat the market".
- Live or delayed prices, index levels, charts of real instruments, or any sample P&L.
- Testimonials, ratings, download numbers, "trusted by".
- Stock tickers or company logos used as endorsements.
- Claims of AI/ML usage, or claims of *no* AI usage (M13).
- "Every/all closed recommendations" (M12).
- Promises about pricing, trials or free tiers (M10).
- Desktop or web versions of the app (the Flutter project contains those folders, but only Android and iOS are in scope).

**Always include (once the facts are supplied):**

- The SEBI disclaimer N8, the "not personal advice" line N2 and the "not guaranteed" line N3 near the hero and in the footer.
- RA name + SEBI registration number + validity wherever "SEBI-registered" is stated.
- Links to the grievance page and risk disclosure.

**Compliance note:** this is promotional material for a SEBI-registered Research Analyst. The owner must have the final copy reviewed by a securities lawyer or compliance professional (`LEGAL_NOTES.md` says the same for the legal pack). The implementer does not give legal advice.

### 3.3 Placeholder convention

All unknown values are written in content JSON as:

```
[[NEEDS: short description of the missing value]]
```

- The UI renders unresolved placeholders with a visible highlight in development so they cannot be missed.
- `scripts/check_release.py` (Phase 6) fails the release check if any `[[NEEDS:` remains in content, or if a store URL is `null` while `launchStatus` is `"live"`.
- When converting Dart placeholders such as `[RA FULL NAME AS ON SEBI CERTIFICATE]`, convert to `[[NEEDS: RA full name as on SEBI certificate]]`. Never fill them.

### 3.4 Assumptions (flagged; owner may override)

| ID | Assumption | Default |
|---|---|---|
| A1 | Website language is English only; locale `en-IN`. | Yes |
| A2 | Website follows system light/dark; no manual toggle. | Yes |
| A3 | One long landing page plus separate legal pages. | Yes |
| A4 | Proposed marketing headlines (Section 7.2 "PROPOSED") are acceptable once the owner approves them. | Owner approval at end of Phase 2/3 |
| A5 | No analytics, cookies, forms or third-party scripts. (No cookie banner needed.) | Yes |
| A6 | Domain is not yet known; the site first ships on `*.pages.dev`. | Yes |

---

## 4. Architecture and technology analysis

### 4.1 Is each requested technology necessary?

| Technology | Needed? | Verdict |
|---|---|---|
| **HTML + CSS** | Yes | The core of the site. Hand-written, no CSS framework. |
| **Vite** | Useful | Fast dev server; produces a hashed, minified static `dist/` that Cloudflare Pages serves as-is. Keep. |
| **React** | Not strictly | A one-page brochure site could be plain HTML. React is retained because the owner requested it and it gives reusable components (store badges, sections, accordion, legal pages) and content-driven rendering. Cost: ~45 KB gzip of runtime. **Mitigation:** no router, no state library, no UI library, no animation library; ship zero client-side data fetching. |
| **Python** | **Not at runtime** | Cloudflare Pages static hosting cannot run Python, and adding a Python backend would introduce infrastructure and cost for no benefit. Python is used **only as local build-time tooling** (Section 4.2). |
| TypeScript | Not requested | Plain JavaScript (JSX) is used to keep the stack as specified. |

### 4.2 Python's role (zero hosting cost)

Python runs **on the developer's machine** (VS Code terminal, a `.venv`), never on Cloudflare and never in the Pages build command. Its outputs are committed to the repository as static files.

| Script (in `scripts/`) | Purpose | Libraries | Output |
|---|---|---|---|
| `prepare_fonts.py` | Convert the four Manrope `.ttf` files (from the Flutter repo) to subsetted `.woff2` (Latin, ₹ U+20B9, true minus U+2212, common punctuation). | `fonttools`, `brotli` | `public/fonts/*.woff2` |
| `optimize_images.py` | Resize and convert brand images and screenshots to WebP (+ PNG fallback where needed), emit multiple widths, write `images.manifest.json` with dimensions (prevents layout shift). | `Pillow` | `src/assets/img/**`, `src/content/images.manifest.json` |
| `generate_seo_files.py` | Build `robots.txt` and `sitemap.xml` from `site.config.json` (`siteUrl`, page list). | stdlib | `public/robots.txt`, `public/sitemap.xml` |
| `generate_og_image.py` | Compose the 1200×630 social preview from the brand mark and brand colours. No invented claims. | `Pillow` | `public/og-image.png` |
| `check_release.py` | Pre-deploy content guard (not a test suite): unresolved `[[NEEDS:`, null store URLs when live, forbidden terms (Section 3.2) in `src/content/**`, missing image alt text, file count/size against Pages limits. | stdlib | Console report, non-zero exit on failure |

`scripts/requirements.txt` pins exact versions of `Pillow`, `fonttools`, `brotli` (use current stable versions at implementation time and record them in the log). npm scripts wrap them (`npm run assets`, `npm run seo`, `npm run check`).

If the owner prefers to treat `check_release.py` as unwanted testing infrastructure, it can be dropped; the rules it enforces then become a manual Phase 6 checklist (decision D-9).

### 4.3 Dependencies (complete list — add nothing else without logging)

- **Runtime:** `react`, `react-dom`
- **Dev:** `vite`, `@vitejs/plugin-react`
- **Python (local only):** `Pillow`, `fonttools`, `brotli`
- Icons: inline SVG React components. Fonts: self-hosted. Images: self-hosted. **No** Tailwind, router, icon pack, animation library, Google Fonts, analytics or CDN scripts.

### 4.4 Rendering and routing model

- **Multi-page static site, one React bundle.** Vite multi-entry build: `index.html` plus one HTML file per legal page (`privacy/index.html`, `terms/index.html`, …). Each HTML file loads the same `src/main.jsx`, which chooses what to render from `<div id="root" data-page="…">`. No client-side router, no SPA fallback rules.
- **SEO model (decision D-2):** each HTML file carries its own complete static `<head>` (title, description, canonical, Open Graph, Twitter, JSON-LD) so crawlers and link previews do not depend on JavaScript, plus a `<noscript>` block with the essential text and store links. Google renders JavaScript, so the default is client-side rendering of the body. *Optional upgrade if the owner wants fully pre-rendered HTML:* a build-time `react-dom/server` prerender step — only if requested, as it adds complexity.
- **Content is data.** All marketing copy lives in `src/content/*.json`, never hard-coded in JSX, so it can be edited, reviewed and scanned by `check_release.py`.

### 4.5 Cloudflare Pages (free plan) — configuration and limitations

*Figures below are from the implementer's/author's knowledge and must be re-verified against current Cloudflare Pages documentation during Phase 1 and Phase 6.*

| Topic | Requirement / limit | Impact |
|---|---|---|
| Hosting type | Static assets only. **Do not use Pages Functions** (they consume the Workers free quota). | No server code; Python is local only. |
| Build settings | Framework preset: *None* (or *Vite*). Build command: `npm run build`. Output directory: `dist`. Root directory: `/`. | `npm run build` must run **only** `vite build` (no Python step). |
| Node version | Set `NODE_VERSION` environment variable **and** commit `.node-version`. | Avoids Pages defaulting to an old Node. |
| Python in build | Not used. Do not set `PYTHON_VERSION`. | Keeps builds fast and free of pip failures. |
| Builds | Free plan: ~500 builds/month, one build at a time, ~20-minute timeout. | Plenty for this site; avoid pushing every tiny change as its own commit. |
| Files | Max ~20,000 files per deployment; max 25 MiB per file. | The site is far below this; `check_release.py` verifies. |
| Bandwidth / requests | Static asset requests are unlimited on the free plan. | No traffic cost. |
| `_headers` | Supported in `public/_headers` (limited rule count); applies to static assets. | Used for cache, security headers, CSP, preview `noindex`. |
| `_redirects` | Supported in `public/_redirects` (limited rules). | Only for clean legacy paths, if any. Not needed for SPA fallback because the site is multi-page. |
| 404 | A root `404.html` is served for unknown paths. | Provided in Phase 5. |
| Pretty URLs | `privacy/index.html` is served at `/privacy/`. | Use directory-style pages. |
| Preview deployments | Every branch/PR gets a `*.pages.dev` URL, publicly reachable. | Add `X-Robots-Tag: noindex` for `*.pages.dev` hosts in `_headers` (pattern `https://:project.pages.dev/*`) so previews and the default domain do not compete with the custom domain. |
| Custom domain | Added in the Pages dashboard. A subdomain works via CNAME; an apex domain needs the zone on Cloudflare DNS. | Domain is unknown (M7). |
| Deployment method | Prefer **Git integration** (GitHub → Pages). Direct Upload also works, but a project created via Direct Upload cannot later be switched to Git integration. | Decision D-4. |
| Cost | Free plan only. No paid add-ons. | Constraint satisfied. |

---

## 5. Website blueprint

### 5.1 Pages

| Route | File | Purpose |
|---|---|---|
| `/` | `index.html` | Landing page (all sections below) |
| `/privacy/` | `privacy/index.html` | Privacy Policy (mirror of app text) |
| `/terms/` | `terms/index.html` | Terms |
| `/risk-disclosure/` | `risk-disclosure/index.html` | Risk Disclosure |
| `/disclosures/` | `disclosures/index.html` | Research Analyst information and disclosures |
| `/grievance/` | `grievance/index.html` | Grievance redressal and SEBI escalation steps |
| `/account-deletion/` | `account-deletion/index.html` | Only if owner confirms (M15) |
| `/404.html` | `404.html` | Not-found page |

The implementer must read `lib/screens/legal_hub_screen.dart` and `lib/legal/legal_content.dart` to enumerate every document actually reachable from the app's Legal hub (for example Investor Charter / MITC, if present) and mirror those that the owner approves. Legal pages are **verbatim mirrors of the app text with placeholders preserved**, and stay unpublished until M11 is filled.

### 5.2 Landing page section order

| # | Section | Anchor | Content source |
|---|---|---|---|
| 1 | Header: logo, nav (Features, How it works, Why Investee, FAQ), "Download" button | — | Logo from brand assets |
| 2 | **Hero**: eyebrow, headline, subhead, **store badges**, one-line disclaimer, phone mock with screenshot | `#top` | C4, N2; PROPOSED copy |
| 3 | **What is Investee** (intro) | `#about` | C3, N1 |
| 4 | **Features** (card grid): Recommendations, Desk notes, Weekly Report, Learn, Alerts, Light/dark and text size | `#features` | F2–F7 |
| 5 | **How it works** (3–4 steps) | `#how-it-works` | F9, F10, F2, F4, F5, F6 |
| 6 | **App tour / screenshots**: scroll-snap gallery of Home, Reports, Learn, Profile in device frames | `#screens` | M5 screenshots |
| 7 | **Why Investee**: research-only (N1), a visible record (F4), plain-language levels (N4), learning built in (F5), minimal data (N7) | `#why` | N1–N7 |
| 8 | **Trust and compliance**: RA identity block (conditional), what Investee does not do, SEBI disclaimer, grievance link | `#trust` | N1–N9, M8 |
| 9 | **Access note** (subscription via store; no price unless supplied) | `#access` | F10, M10 |
| 10 | **FAQ** (accordion) | `#faq` | `kLegalFaqs` |
| 11 | **Final CTA**: headline + store badges + contact email | `#download` | M9 |
| 12 | **Footer**: logo, nav, legal links, SEBI disclaimer, RA registration line, contact, copyright | — | N8, M8, M16 |

Store badges appear in the **hero**, the **final CTA**, and in a compact form in the **header** and **footer**. The header button scrolls to `#download`.

### 5.3 Responsive behaviour (mobile-first)

| Breakpoint | Target | Layout rules |
|---|---|---|
| ≤ 479px | Small phones (design floor 360px) | Single column; hero stacks (text, badges, phone); badges stack or wrap; hamburger menu |
| 480–767px | Large phones | Single column; feature cards 1–2 columns |
| 768–1023px | Tablet | Two-column feature grid; hero may stay stacked or split; nav still collapsible |
| 1024–1279px | Small desktop | Full nav; hero two columns; three-column feature grid |
| ≥ 1280px | Desktop | Content max-width 1200px, centred |

Rules: no horizontal scroll at any width from 320px; tap targets ≥ 44×44px; `clamp()` for fluid type; images have explicit `width`/`height`; badges keep official aspect ratio and the store's minimum size/clear-space rules.

### 5.4 Store badge requirements

- Two official badges: **Google Play** ("Get it on Google Play") and **App Store** ("Download on the App Store"), supplied by the owner (M6) or downloaded by the implementer from each store's official brand resources. They are used unmodified, with required clear space.
- Each badge is an `<a>` with the store URL, `target="_blank"`, `rel="noopener noreferrer"`, and an accessible name ("Get Investee on Google Play" / "Download Investee on the App Store").
- URLs live **only** in `src/config/site.config.json` under `stores.googlePlay.url` and `stores.appStore.url` (both `null` until M1/M2 are supplied). Never hard-code URLs in components.
- `launchStatus` (`"live"` | `"coming-soon"`):
  - `live`: badges are links; `null` URL fails the release check.
  - `coming-soon`: badges render non-clickable with a visible "Coming soon" label.
- When a URL is `null`, the component renders the non-link state and, in development, a visible `[[NEEDS: Google Play URL]]` note.

---

## 6. Design specification (summary; tokens in Section 2.5)

- **Look:** calm, premium, editorial. Ivory canvas (light) / deep green-black canvas (dark), deep-green accent, saffron used sparingly as a brand accent (notch, small marker) — mirroring the app.
- **Type:** Manrope 800 for H1/H2, 700 for H3, 600 for UI labels, 500 for body. Fluid sizes via `clamp()`. Body ≥ 16px, line-height ~1.6, measure ≤ 70ch.
- **Components:** asymmetric card silhouette (top-left 8px, others 26px) with 1px hairline border; pill buttons (28px radius, 55px height on primary); chips at 13px.
- **Motion:** minimal (hover/focus transitions only). Everything respects `prefers-reduced-motion`. No scroll-jacking, no autoplay, no parallax.
- **Imagery:** real screenshots in a CSS-drawn device frame; the brand mark; abstract brand-colour shapes derived from the mark. **No stock photos, no fake charts, no invented UI.**
- **Dark mode:** same tokens, dark values; logo swaps via `<picture>` + `prefers-color-scheme`; `theme-color` meta for both modes.
- **Accessibility:** WCAG 2.2 AA target; visible focus ring using the app's `focusRing` colour; skip link; semantic landmarks; one `h1`; accessible accordion; descriptive link text; alt text for all non-decorative images.

---

## 7. Copy bank

### 7.1 Confirmed copy (reuse as-is)

- "Your research, in one place." (C4)
- "Research signals, weekly reports and lessons in one place." (C4)
- "See the record. Learn the market." (C5)
- "Signals are general research, not personal advice." (N2)
- "Past results are not an indication of future performance." (onboarding notice)
- Feature one-liners, verbatim from `tour_content.dart` and `onboarding_content.dart`:
  - Home: "Recommendations with Entry, Exit and Stop levels, and the analyst's desk notes."
  - Alerts: "new recommendations, updates and exit calls."
  - Reports: "The Weekly Report lists picks from past weeks and their reported results."
  - Learn: "Short courses and lessons on how the stock market works. Filter them by subject to find what you need."
  - Weekly Report: "Picks from past weeks and their reported results."
  - Learn: "Short lessons to understand the stock market better."
- Paywall benefits: "Entry, exit and stop-loss levels for every recommendation" / "The analyst's reasoning behind each pick" / "Alerts when picks are added or updated"
- SEBI disclaimer (N8) and all FAQ answers (Section 2.4).

### 7.2 PROPOSED copy (assumption A4 — owner must approve; every line is built only from confirmed facts)

| Slot | Proposed text |
|---|---|
| Hero eyebrow | `RESEARCH FROM A SEBI-REGISTERED ANALYST` — **render only once M8 supplies the registration number**; otherwise `RESEARCH SIGNALS AND LESSONS` |
| Hero H1 | Your research, in one place. |
| Hero subhead | Recommendations with entry, exit and stop-loss levels, a record of past weeks' results, and short lessons on how the market works. |
| Hero microcopy | Signals are general research, not personal advice. Past results are not an indication of future performance. |
| About lead | Investee is a research service run by an individual SEBI-registered Research Analyst. It publishes recommendations on listed Indian stocks, a weekly record of closed recommendations, market notes and learning articles. *(Registration claim conditional on M8.)* |
| Why: research only | Research only. Investee does not place orders or hold your money or securities. You place any trade yourself through your own broker. |
| Why: a record | See the record. The Weekly Report shows picks from past weeks and their reported results — past results only. |
| Why: plain levels | Clear levels. Every recommendation carries entry, exit and stop-loss levels, with the analyst's reasoning. |
| Why: learning | Learn as you go. Short lessons explain how the stock market works. |
| Why: data | Light on data. Investee does not collect your location, contacts or trading account details. |
| Final CTA | Get Investee on your phone. |
| How-it-works steps | 1. Install the app and sign in with your email *(wording subject to M14)*. 2. Unlock recommendations with a subscription through your store account *(wording subject to M10)*. 3. Read recommendations and desk notes, and turn on alerts. 4. Check the Weekly Report and keep learning in Learn. |

---

## 8. Project folder structure

The website is a **new, separate project** (not inside the Flutter or backend repos).

```
investee-website/
├── website_implementation_plan.md      This file; updated after every phase
├── README.md                           Short: what this is, npm scripts, Python scripts, deploy notes
├── package.json                        Scripts and the dependency list in Section 4.3
├── package-lock.json                   Generated by npm install (owner's machine)
├── vite.config.js                      React plugin; multi-page inputs; build options
├── index.html                          Landing page HTML shell with full static <head>
├── 404.html                            Not-found page (Phase 5)
├── privacy/index.html                  Legal page shells (Phase 5), each with own <head>
├── terms/index.html
├── risk-disclosure/index.html
├── disclosures/index.html
├── grievance/index.html
├── account-deletion/index.html         Only if confirmed (M15)
├── .node-version                       Pins Node for Cloudflare Pages
├── .gitignore                          node_modules, dist, .venv, __pycache__, assets-source/raw junk
├── .vscode/
│   ├── settings.json                   Format-on-save, Python interpreter = .venv
│   └── extensions.json                 Recommended: ESLint-free minimal set (Python, Prettier optional)
├── assets-source/                      NOT deployed. Raw inputs for the Python scripts
│   ├── fonts/                          Manrope-*.ttf + OFL.txt copied from the Flutter repo
│   ├── brand/                          Logo PNGs copied unmodified from the Flutter repo
│   ├── screenshots/                    Owner-supplied real screenshots (M5)
│   └── badges/                         Official store badge SVGs (M6)
├── scripts/                            Local-only Python tooling (Section 4.2)
│   ├── requirements.txt
│   ├── prepare_fonts.py
│   ├── optimize_images.py
│   ├── generate_seo_files.py
│   ├── generate_og_image.py
│   └── check_release.py
├── public/                             Copied as-is to dist/ root
│   ├── _headers                        Cache, security headers, CSP, preview noindex
│   ├── _redirects                      Only if needed
│   ├── robots.txt                      Generated
│   ├── sitemap.xml                     Generated
│   ├── site.webmanifest                Name, icons, theme colour
│   ├── favicon.png / favicon-light.png / favicon-dark.png
│   ├── apple-touch-icon.png
│   ├── og-image.png                    Generated 1200×630
│   └── fonts/                          Generated .woff2 + OFL.txt
└── src/
    ├── main.jsx                        Entry: reads data-page, renders Home or LegalPage
    ├── App.jsx                         Home page composition (sections in order)
    ├── config/
    │   └── site.config.json            Name, tagline, siteUrl, launchStatus, store URLs, contact, RA details
    ├── content/                        ALL copy as JSON (scanned by check_release.py)
    │   ├── hero.json  about.json  features.json  how-it-works.json
    │   ├── screens.json  why.json  trust.json  access.json  faq.json  cta.json
    │   ├── images.manifest.json        Generated by optimize_images.py
    │   └── legal/                      privacy.json  terms.json  risk-disclosure.json  disclosures.json  grievance.json  [account-deletion.json]
    ├── components/
    │   ├── layout/                     Header.jsx  Footer.jsx  Container.jsx  Section.jsx  SkipLink.jsx
    │   ├── ui/                         Button.jsx  StoreBadge.jsx  StoreBadges.jsx  DeviceFrame.jsx  Accordion.jsx  Icon.jsx  Logo.jsx  NeedsFlag.jsx
    │   ├── sections/                   Hero.jsx About.jsx Features.jsx HowItWorks.jsx Screens.jsx Why.jsx Trust.jsx Access.jsx Faq.jsx FinalCta.jsx
    │   └── legal/                      LegalPage.jsx  LegalBlocks.jsx
    ├── assets/
    │   ├── img/                        Optimized WebP/PNG (generated)
    │   └── badges/                     Official badge SVGs (copied from assets-source)
    └── styles/
        ├── tokens.css                  Colour, type, space, radius, shadow tokens (light + dark)
        ├── base.css                    Reset, @font-face, typography, focus, reduced-motion
        ├── layout.css                  Container, grid, section rhythm, breakpoints
        ├── components.css              Buttons, cards, badges, accordion, device frame
        ├── sections.css                Section-specific rules
        └── legal.css                   Long-form legal typography
```

### Purpose of the important files

| File | Purpose |
|---|---|
| `site.config.json` | Single source of truth for site name, canonical URL, `launchStatus`, store URLs, contact emails and RA identity. Components and `generate_seo_files.py` read it. |
| `src/content/*.json` | All copy. Keeps text separate from layout and lets the release check scan it. |
| `tokens.css` | The only place colours/radii/type scale are defined; light and dark values. |
| `StoreBadge.jsx` | Renders an official badge as a link (or its coming-soon state). The only code that reads store URLs. |
| `DeviceFrame.jsx` | CSS phone frame that wraps a real screenshot; reused in hero and gallery. |
| `public/_headers` | Edge cache and security header rules for Cloudflare Pages. |
| `scripts/*.py` | Local asset and SEO file generation; never run on Cloudflare. |
| `vite.config.js` | Multi-page input list and build options. |

---

## 9. Phases

Workload is balanced so each phase is a comparable amount of work (roughly one focused session). Dependencies run strictly forward.

| Phase | Title | Main outcome |
|---|---|---|
| 1 | Foundation, tooling and pipeline | Project skeleton, config/content model, Python asset tools, fonts, Pages pipeline proven |
| 2 | Design system, layout shell, hero and store badges | Branded shell, header, hero, official badges |
| 3 | Product content sections | About, Features, How it works, Screens, Why |
| 4 | Trust, FAQ and conversion sections | Trust, Access, FAQ, Final CTA, footer — landing page complete |
| 5 | Legal and policy pages | All legal pages, 404, footer legal links |
| 6 | SEO, performance, accessibility, release and launch | Final audit, release guard, production deployment |

---

### PHASE 1 — Foundation, tooling and pipeline

**Objectives**
- Create the project skeleton, VS Code setup and tooling.
- Establish the config and content data model.
- Generate self-hosted fonts and prove the Cloudflare Pages pipeline with a placeholder page.

**Required work**
1. Create the root files: `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `.node-version`, `README.md`, `.vscode/settings.json`, `.vscode/extensions.json`.
2. `package.json`: dependencies per Section 4.3 only (use current stable versions, record them in the log). Scripts: `dev` (`vite`), `build` (`vite build` — **nothing else**), `preview`, `assets` (runs `prepare_fonts.py` and `optimize_images.py`), `seo` (`generate_seo_files.py`), `check` (`check_release.py`, may be a stub until Phase 6).
3. `vite.config.js`: `@vitejs/plugin-react`; `build.rollupOptions.input` listing `index.html` now and a clearly commented array for the legal pages added in Phase 5; `base: '/'`; no sourcemaps in production; no extra plugins.
4. `index.html`: complete static `<head>` skeleton — `lang="en-IN"`, charset, viewport, title, description, `theme-color` for light/dark (`#F7F5EF` / `#0F1512`), favicon links (light/dark media variants), manifest link, canonical placeholder, Open Graph/Twitter placeholders, font preload for the two most-used weights, `<div id="root" data-page="home">`, and a `<noscript>` message with the site name and "Download links require JavaScript to be enabled" fallback text (final noscript content completed in Phase 5/6).
5. `src/config/site.config.json` with the fields: `name`, `tagline`, `siteUrl` (use `[[NEEDS: production domain]]` or the `*.pages.dev` URL once known), `launchStatus` (`"coming-soon"` default until M4), `stores.googlePlay.url = null`, `stores.appStore.url = null`, `contact.supportEmail` / `grievanceEmail` / `privacyEmail` (all `[[NEEDS: …]]`), `ra.*` fields mirroring `legal_config.dart` (all `[[NEEDS: …]]`).
6. Content stubs in `src/content/` with the JSON schema each section will use (empty arrays/strings, `[[NEEDS:]]` where text is unknown). Document each schema in `README.md`.
7. `src/main.jsx` (mount, dispatch on `data-page`), `src/App.jsx` (placeholder "Site under construction" with the logo — temporary), `src/components/ui/NeedsFlag.jsx` (highlights `[[NEEDS:` text in dev).
8. `src/styles/tokens.css` (complete light/dark token set from Section 2.5) and `base.css` (reset, `@font-face` with `font-display: swap`, body typography, focus ring, reduced-motion).
9. Python scripts: `requirements.txt`, `prepare_fonts.py`, `optimize_images.py`, `generate_seo_files.py` (functional); `generate_og_image.py` and `check_release.py` as documented stubs.
10. Copy source assets from the Flutter repo into `assets-source/` unmodified (fonts and brand PNGs; list exactly which). Run `prepare_fonts.py` and `optimize_images.py` (if sandbox allows) and include the generated `public/fonts/*.woff2`, `public/fonts/OFL.txt`, favicons, `apple-touch-icon.png`, `site.webmanifest`, and optimized logo images.
11. `public/_headers` baseline: long-cache for `/assets/*` (Vite hashed files), moderate cache for `/fonts/*`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors none`, and `X-Robots-Tag: noindex` for the `*.pages.dev` host pattern.
12. **Cloudflare Pages pipeline check (owner action, documented in README):** create the Git repository, connect it to Cloudflare Pages with the Section 4.5 settings, deploy the placeholder page, and report the `*.pages.dev` URL. Record any Pages limitation discovered.

**Relevant files/folders:** root config files, `.vscode/`, `scripts/`, `assets-source/`, `public/`, `src/config/`, `src/content/`, `src/styles/tokens.css`, `src/styles/base.css`, `src/main.jsx`, `src/App.jsx`.

**Implementation details**
- Fonts: subset to Latin + `₹` + `−` + common punctuation; four weights; `font-display: swap`; preload only weights used above the fold (500 and 800).
- Logo `<picture>` pattern (used from Phase 2): `on_dark` for `prefers-color-scheme: dark`, `on_light` otherwise.
- Keep `README.md` short: install (`npm install`), run (`npm run dev`), Python venv setup, the npm scripts, Pages settings.

**Dependencies:** Section 2/3 read in full. Owner supplies nothing mandatory except (optionally) the production domain and `launchStatus` (M4, M7).

**Expected outcome:** A project the owner can `npm install && npm run dev` and see a branded placeholder in light and dark mode; fonts and logos present; a successful placeholder deployment on `*.pages.dev`.

**Acceptance criteria**
- [ ] All files in the Phase 1 list exist and are complete (no partial snippets).
- [ ] `package.json` lists only the Section 4.3 dependencies; `build` runs only `vite build`.
- [ ] `site.config.json` has every field listed; unknown values use `[[NEEDS: …]]`; store URLs are `null`; no URL is invented.
- [ ] `tokens.css` values match Section 2.5 exactly for light and dark.
- [ ] Four `.woff2` files + `OFL.txt` exist in `public/fonts/` (or the exact owner command to produce them is in the log).
- [ ] Logos are resized/converted copies of the originals, not redrawn.
- [ ] `_headers` includes cache, security headers and the `*.pages.dev` noindex rule.
- [ ] No test files or test tooling exist.
- [ ] Plan Section 12 updated; ZIP + path table + updated plan delivered.

---

### PHASE 2 — Design system, layout shell, hero and store badges

**Objectives**
- Build the reusable visual foundation and the above-the-fold experience, including the prominent store download options.

**Required work**
1. Finish `layout.css`, `components.css` (buttons, cards with the asymmetric silhouette, chips, focus states) and the beginnings of `sections.css`.
2. Layout components: `Container`, `Section` (id, heading level, background variant), `SkipLink`, `Header`, `Footer` (shell version: logo, minimal nav, disclaimer line, copyright placeholder).
3. `Header`: sticky, logo (`Logo.jsx` with the dark/light `<picture>`), anchor nav, "Download" button to `#download`, mobile menu (button with `aria-expanded`/`aria-controls`, closes on link click and `Escape`, focus managed, keyboard operable).
4. UI components: `Button`, `Icon` (small inline SVG set needed later: check, bell, report, book, shield, sliders, mail, arrow), `NeedsFlag`, `DeviceFrame` (CSS phone frame taking an image + alt; shows a clearly labelled `[[NEEDS: screenshot]]` empty state when none exists).
5. **Store badges:** `StoreBadge.jsx` and `StoreBadges.jsx` per Section 5.4. Place official badge SVGs in `assets-source/badges/` and `src/assets/badges/`. Implement the `launchStatus` and `null`-URL behaviours. Provide `compact` and `large` variants. If official artwork is not supplied (M6), build the component against a temporary plain-text button, log the owner action, and keep the item open as blocking release.
6. `Hero` section driven by `src/content/hero.json`: eyebrow (conditional on M8), H1, subhead, store badges, microcopy, device frame (screenshot if supplied). Hero image is the LCP element: explicit dimensions, no lazy-loading, high fetch priority.
7. `App.jsx`: Header → Hero → (placeholder anchors for later sections) → Footer shell.
8. Finalize favicon/manifest wiring in `index.html` and `public/site.webmanifest` if not already complete.
9. Owner reviews PROPOSED hero copy (A4); record decisions.

**Relevant files:** `src/styles/*.css`, `src/components/layout/*`, `src/components/ui/*`, `src/components/sections/Hero.jsx`, `src/content/hero.json`, `src/App.jsx`, `src/assets/badges/*`, `index.html`, `public/site.webmanifest`.

**Implementation details**
- Breakpoint behaviour per Section 5.3. Build mobile first.
- Buttons: primary = accent fill with on-accent text, 55px height, 28px radius; secondary = bordered; visible `:focus-visible` ring.
- Hero layout: stacked below 1024px (text, badges, phone), two columns from 1024px.
- Saffron only as a small brand accent (e.g. a short bar/notch near the eyebrow), never as text colour on ivory.
- Respect `prefers-reduced-motion`; transitions ≤ 200ms, colour/transform only.

**Dependencies:** Phase 1 accepted. Owner inputs: official badges (M6), launch status (M4), approval of hero copy; optional first screenshot (M5).

**Expected outcome:** Header + hero + store badges + footer shell render correctly in light/dark at 360, 768, 1024 and 1440px.

**Acceptance criteria**
- [ ] Header is sticky, keyboard-operable, and the mobile menu works with keyboard and screen-reader semantics.
- [ ] Both store badges are visible in the hero, use official artwork (or the open item is logged), and have accessible names.
- [ ] Badge behaviour matches `launchStatus`; no URL is hard-coded in components.
- [ ] Hero shows the confirmed disclaimer microcopy; no performance/return claims appear.
- [ ] Logo swaps correctly between light and dark; no logo distortion.
- [ ] No horizontal scroll from 320px to 1920px; tap targets ≥ 44px.
- [ ] Colours come only from `tokens.css`; saffron is not used for text.
- [ ] Hero image has explicit width/height and is not lazy-loaded.
- [ ] Plan Section 12 updated; ZIP + path table + updated plan delivered.

---

### PHASE 3 — Product content sections

**Objectives**
- Explain what the app is, what it does, how it works and what it looks like, using only confirmed material.

**Required work**
1. Sections and content JSON: `About` (`about.json`), `Features` (`features.json`), `HowItWorks` (`how-it-works.json`), `Screens` (`screens.json`), `Why` (`why.json`).
2. **About:** two-to-three sentence intro from C3/N1 with the "research service, not a broker" distinction. Registration claim conditional on M8.
3. **Features:** six cards — Recommendations (entry/exit/stop + reasoning), Desk notes, Weekly Report, Learn, Alerts, Appearance and text size. Each: icon, title, 1–2 sentence description built from Section 2.2/7.1. Weekly Report card wording must avoid "every/all" (M12). Include the entry/exit/stop-loss explanation from the FAQ (N4) as a short helper line.
4. **How it works:** 3–4 numbered steps per Section 7.2 with the M14/M10 caveats resolved or flagged.
5. **Screens:** horizontal scroll-snap gallery in `DeviceFrame`s for Home, Reports, Learn, Profile with captions taken from `tour_content.dart`. Keyboard-scrollable, with visible focus and a `tabindex="0"` scroll region labelled for screen readers. If screenshots are missing, show the flagged empty frames and log M5 as blocking.
6. **Why Investee:** five points from Section 7.2, each tied to a confirmed fact (N1, F4, N4, F5, N7). No comparative or superlative language.
7. Run `optimize_images.py` on screenshots (WebP, 2–3 widths, `srcset`/`sizes`, explicit dimensions, `loading="lazy"` for below-the-fold images, `images.manifest.json` updated).
8. Wire the sections into `App.jsx` in the Section 5.2 order with correct anchors and consistent vertical rhythm.

**Relevant files:** `src/components/sections/{About,Features,HowItWorks,Screens,Why}.jsx`, `src/content/{about,features,how-it-works,screens,why}.json`, `src/content/images.manifest.json`, `src/assets/img/**`, `src/styles/sections.css`, `src/components/ui/DeviceFrame.jsx`, `src/App.jsx`.

**Implementation details**
- Feature grid: 1 column (<768), 2 (768–1023), 3 (≥1024).
- Do not use sample stock names, prices or P&L in any text. Screenshots are supplied by the owner and used as-is; the implementer does not edit their content.
- Alt text describes the screen ("Investee Home tab showing recommendations"), never the specific stock or figures.
- All strings come from JSON.

**Dependencies:** Phases 1–2 accepted. Owner inputs: screenshots (M5), answers to M12 and M14 if available.

**Expected outcome:** The landing page explains the product clearly from About through Why, with real visuals if supplied.

**Acceptance criteria**
- [ ] Every feature statement traces to a source in Section 2 (the log lists the mapping feature → source).
- [ ] No forbidden term from Section 3.2 appears in any content JSON.
- [ ] Weekly Report is described without "every"/"all" unless M12 is confirmed in the log.
- [ ] Screen gallery is operable by touch, mouse and keyboard; images have alt text and dimensions.
- [ ] Missing screenshots are shown only as flagged placeholders and logged as an open owner item.
- [ ] Layout verified at 360, 768, 1024, 1440px in light and dark.
- [ ] Plan Section 12 updated; ZIP + path table + updated plan delivered.

---

### PHASE 4 — Trust, FAQ and conversion sections

**Objectives**
- Complete the landing page with trust/compliance content, access information, the FAQ and the closing call to action, and finish the footer.

**Required work**
1. **Trust (`trust.json`, `Trust.jsx`):**
   - "What Investee does not do" list from N1–N6 (research only; no orders; no custody; not personal advice; no guaranteed returns; no live prices; never asks for passwords, OTPs or money).
   - RA identity block (name, SEBI registration number, validity, RAASB, NISM, address, contact) rendered from `site.config.json`; **hidden entirely while values are `[[NEEDS:]]` in production**, visible with flags in development.
   - SEBI disclaimer (N8) verbatim; link to the grievance page (built in Phase 5; use a placeholder href to `/grievance/` that resolves after Phase 5).
   - Methodology line limited to N9 wording, only if the owner approves it for the website.
2. **Access (`access.json`, `Access.jsx`):** short note that recommendations are unlocked by a subscription bought through the App Store or Google Play and managed in the store account. No prices, plans or trial terms unless M10 is supplied. If supplied, render exactly what the owner provides.
3. **FAQ (`faq.json`, `Faq.jsx`, `Accordion.jsx`):** all 14 Q&As from `kLegalFaqs`, wording preserved except in-app navigation references replaced with website links. Accessible disclosure pattern (native `<details>/<summary>` or button + `aria-expanded`/`aria-controls`), keyboard operable, no JS dependency for content.
4. **FinalCta (`cta.json`, `FinalCta.jsx`):** headline, `StoreBadges` (large), support email (M9) as a `mailto:` link. Anchor `#download`.
5. **Footer (full):** logo, section links, SEBI disclaimer N8, "not personal advice / not guaranteed" line, RA registration line (conditional), contact email, copyright with owner name (M16, placeholder until supplied). Legal-page links are added in Phase 5 to avoid dead links.
6. Complete `App.jsx` with all 12 sections in order.
7. Write the first full draft of `<noscript>` content in `index.html` (site name, one-paragraph description, store links if URLs exist).

**Relevant files:** `src/components/sections/{Trust,Access,Faq,FinalCta}.jsx`, `src/components/ui/Accordion.jsx`, `src/components/layout/Footer.jsx`, `src/content/{trust,access,faq,cta}.json`, `src/App.jsx`, `index.html`, `src/styles/sections.css`.

**Implementation details**
- The trust block is informative, not alarmist; use the neutral/attention token (champagne), never red.
- FAQ answers that reference an in-app screen are rewritten as "in the app" with the website link where one exists; do not change the substance.
- Keep the footer disclaimer text identical to the app's wording.

**Dependencies:** Phases 1–3 accepted. Owner inputs: RA details (M8), contact emails (M9), publisher name (M16), pricing information if any (M10), AI statement (M13 — unconfirmed means omit).

**Expected outcome:** The full landing page is complete, readable end to end, with all required disclaimers and both store download areas.

**Acceptance criteria**
- [ ] All 14 FAQ entries present and match source meaning; none omitted.
- [ ] SEBI disclaimer text matches `kSebiRegistrationDisclaimer` verbatim.
- [ ] RA block never shows invented values; in production build with unresolved values it is hidden.
- [ ] No price, trial, or plan is shown unless supplied by the owner.
- [ ] No AI-use claim is made (or removed if M13 stays open).
- [ ] FAQ works with keyboard and without layout shift.
- [ ] Store badges present in hero, final CTA, and (compact) header/footer.
- [ ] Landing page checked at 360, 768, 1024, 1440px, light and dark.
- [ ] Plan Section 12 updated; ZIP + path table + updated plan delivered.

---

### PHASE 5 — Legal and policy pages

**Objectives**
- Provide website versions of the app's legal documents and finish site-wide navigation and error handling.

**Required work**
1. Read `lib/screens/legal_hub_screen.dart`, `lib/legal/legal_content.dart` and the related `*_screen.dart` files to list every document in the Legal hub. Record the list in the log, then convert each approved document to structured JSON under `src/content/legal/` (headings, paragraphs, lists) — **verbatim text, placeholders preserved** as `[[NEEDS: …]]`, Dart interpolations resolved only to confirmed values.
2. `LegalPage.jsx` and `LegalBlocks.jsx`: render the JSON (title, last-updated line, table of contents for long documents, sections, lists), long-form typography in `legal.css`, back-to-home link, consistent header/footer.
3. HTML shells: `privacy/`, `terms/`, `risk-disclosure/`, `disclosures/`, `grievance/` (and `account-deletion/` if confirmed per M15), each with its own full static `<head>` (title, description, canonical, `robots` meta), `data-page` attribute and `<noscript>` fallback linking to the documents' key content.
4. Update `vite.config.js` inputs to include every page and `404.html`.
5. `404.html`: branded, light, with a link home.
6. Footer: add legal links and the grievance link; add the same links to the legal pages' footer.
7. **Publishing rule:** while any `[[NEEDS:` remains in a legal page (M11), that page ships with `<meta name="robots" content="noindex">` and is not linked from the footer in the production release (the release check in Phase 6 enforces this). Document this behaviour in the log.
8. Grievance page: mirror the app's Grievance screen (`lib/screens/grievance_screen.dart`) including steps (analyst → RAASB → SEBI SCORES → SMART ODR). The monthly complaint table is **not** mirrored unless the owner supplies current data (it is time-sensitive).
9. Add a short note at the top of each legal page: "This page mirrors the text in the Investee app" only if the owner approves that wording; otherwise omit.

**Relevant files:** `src/components/legal/*`, `src/content/legal/*.json`, `src/styles/legal.css`, `privacy/index.html` etc., `404.html`, `vite.config.js`, `src/components/layout/Footer.jsx`, `src/main.jsx`.

**Implementation details**
- Because the site is multi-entry, each page imports the same bundle; verify shared chunks are not duplicated.
- Readable measure (≤ 75ch), clear heading hierarchy (single `h1`), anchored sections, print-friendly styles.
- No legal text is paraphrased, shortened or "improved". If the app text looks outdated or inconsistent, flag it to the owner in the log; do not silently fix it.

**Dependencies:** Phases 1–4 accepted. Owner inputs: M11, M9, M15.

**Expected outcome:** All legal pages render consistently, are linked sitewide, and are safe by default (noindex until completed).

**Acceptance criteria**
- [ ] Log lists every document found in the app's Legal hub and states which were mirrored or deferred (with reason).
- [ ] Text matches the app source; placeholders preserved, none filled by the implementer.
- [ ] Each page has unique title, description, canonical and exactly one `h1`.
- [ ] `vite.config.js` inputs and `404.html` are correct; directory-style URLs work.
- [ ] Footer links resolve on every page; no dead links.
- [ ] Pages readable at 360, 768, 1024px; tables/long words do not cause horizontal scroll.
- [ ] Pages with unresolved placeholders carry `noindex`.
- [ ] Plan Section 12 updated; ZIP + path table + updated plan delivered.

---

### PHASE 6 — SEO, performance, accessibility, release and launch

**Objectives**
- Finalize search and sharing metadata, meet performance and accessibility targets, add the release guard and deploy to production on Cloudflare Pages.

**Required work**
1. **SEO:**
   - Final `<title>`, meta description, canonical, `og:*`, `twitter:*` for every page; `og-image.png` via `generate_og_image.py` (brand mark and name only).
   - JSON-LD on the landing page: `SoftwareApplication` (name, `applicationCategory: "FinanceApplication"`, `operatingSystem: "Android, iOS"`, publisher). **No** `aggregateRating`, `offers`, review or price data. Add `Organization` details only from supplied M8/M16 facts.
   - `robots.txt` and `sitemap.xml` generated from `site.config.json` (`siteUrl` must be the real domain; exclude `noindex` pages).
   - Optional iOS smart-app-banner meta only if the numeric App Store ID is supplied.
2. **Performance:**
   - Budgets (targets): total JS ≤ 100 KB gzip, CSS ≤ 25 KB gzip, hero image ≤ 150 KB, no layout shift (all images sized), LCP image preloaded, only 2 fonts preloaded, offscreen images lazy-loaded.
   - Audit `dist` composition; remove unused CSS/JS; confirm no third-party requests.
   - Finalize `_headers`: cache policy (`/assets/*` immutable; HTML short/revalidate), security headers, and a strict CSP (`default-src 'self'`, `img-src 'self' data:`, `style-src 'self'`, `script-src 'self'`, `font-src 'self'`, `frame-ancestors 'none'`) — adjust only if Vite output requires, and log any relaxation.
3. **Accessibility and responsive audit** (manual, across all pages): headings order, landmarks, skip link, focus order/visibility, contrast in both themes (saffron not text), reduced motion, zoom to 200% and 400% reflow, keyboard-only walkthrough, screen-reader names for badges/menu/accordion, language attribute, tap targets, 320–1920px widths, tablet portrait/landscape.
4. **`scripts/check_release.py` (full):** per Section 4.2. Also checks: legal pages with `[[NEEDS:` have `noindex`; sitemap excludes them; `siteUrl` is not a placeholder; badge URLs present when `launchStatus` is `live`; total file count and largest file vs Pages limits.
5. **Deployment:**
   - Confirm Pages settings from Phase 1; add `NODE_VERSION`; production branch `main`.
   - Switch `launchStatus` to `live` only when M1/M2 URLs exist.
   - Attach the custom domain (subdomain via CNAME, or apex if DNS is on Cloudflare); set `siteUrl`; regenerate SEO files; verify HTTPS and `noindex` is absent on the production domain but present on `*.pages.dev`.
   - Final manual checklist run in Chrome DevTools/Lighthouse (mobile + desktop) and on a real phone; record scores in the log as observations, not guarantees.
6. `README.md` final: how to edit content, run asset scripts, regenerate SEO files, deploy, and the release checklist.
7. Hand-over summary in the log: remaining owner items and a "post-launch update" list (update the site whenever the app's legal text, store URLs or screenshots change).

**Relevant files:** `index.html` and all page shells, `public/{_headers,robots.txt,sitemap.xml,og-image.png}`, `scripts/*`, `src/config/site.config.json`, `README.md`, `src/styles/*.css`, `vite.config.js`.

**Implementation details**
- Lighthouse targets: Performance ≥ 95 (mobile), Accessibility 100, Best Practices ≥ 95, SEO 100. Treat as targets; record actuals.
- CSP must not break the Vite-built pages; if any inline script is introduced, prefer moving it to a file over weakening CSP.
- Do not add analytics. If the owner later wants Cloudflare Web Analytics, log it as a separate decision.

**Dependencies:** Phases 1–5 accepted. Owner inputs: store URLs (M1/M2), domain (M7), final legal values (M11), screenshots (M5) and badges (M6), approved final copy.

**Expected outcome:** A fast, accessible, SEO-ready site deployed on Cloudflare Pages' free plan, with a release guard confirming no placeholders or forbidden content ship.

**Acceptance criteria**
- [ ] Every page has unique title/description/canonical/OG/Twitter metadata; OG image renders correctly in a link preview.
- [ ] JSON-LD contains no ratings, prices or unverifiable claims.
- [ ] `robots.txt` and `sitemap.xml` use the production domain and exclude `noindex` pages.
- [ ] Performance budgets met or deviations logged with reasons.
- [ ] CSP/security headers active on the deployed site; no third-party network requests.
- [ ] `npm run check` passes: no `[[NEEDS:`, store URLs present for `live`, no forbidden terms, alt text present, file limits OK.
- [ ] Manual accessibility and responsive checklists completed and recorded.
- [ ] Production domain serves over HTTPS; `*.pages.dev` is `noindex`.
- [ ] Store badges link to the correct listings (verified by clicking each).
- [ ] Plan Section 12 updated with final state; ZIP + path table + updated plan delivered.

---

## 10. Cross-cutting checklists (referenced by phases)

### 10.1 Responsive check (every phase that changes UI)
Verify at 360, 414, 768, 1024, 1280, 1440px; portrait and landscape tablet; light and dark; browser zoom 200%. No horizontal scroll, no clipped text or badges, tap targets ≥ 44px.

### 10.2 Content integrity check (every phase that changes copy)
- Each claim maps to a Section 2 item (record the mapping in the log).
- No Section 3.2 forbidden content.
- No invented URL, number, name or date.
- All unknowns are `[[NEEDS: …]]`.

### 10.3 Accessibility quick check (every phase)
One `h1` per page; logical heading order; focus visible; keyboard path through all controls; alt text; colour contrast ≥ 4.5:1 for text (3:1 for large text/UI); reduced-motion respected.

---

## 11. Decision register

| ID | Decision | Default / recommendation | Status |
|---|---|---|---|
| D-1 | Public brand name | **Investee** (internal repos use "Ayre") | Owner to confirm |
| D-2 | Rendering | Client-rendered body with full static `<head>` + `<noscript>`; prerender only if requested | Default accepted unless owner objects |
| D-3 | Pre-launch behaviour | `launchStatus: "coming-soon"` shows disabled badges; `"live"` requires real URLs | Awaiting M4 |
| D-4 | Deployment method | Git integration (GitHub → Pages); Direct Upload only as fallback | Owner to choose in Phase 1 |
| D-5 | Pricing display | None unless supplied (M10) | Default |
| D-6 | Account wording | "Sign in with your email"; no claim about self sign-up until M14 resolved | Default |
| D-7 | Legal pages | Mirror app text verbatim; noindex while placeholders remain | Default |
| D-8 | Social proof | None (no testimonials, ratings, counts) | Default |
| D-9 | `check_release.py` | Keep as deploy guard; drop if owner treats it as testing | Owner to confirm |
| D-10 | Language | JavaScript (JSX), not TypeScript | Default |
| D-11 | Indexing rule | Computed from `siteUrl` and unresolved legal values (`generate_seo_files.py`); no manual noindex lists | Default (Phase 6) |

---

## 12. Implementation Log (update after each phase)

> The implementer replaces each "Not started" block with the real record. Keep earlier phases intact.

### Phase 1 — Foundation, tooling and pipeline
- **Status:** Code complete, awaiting owner acceptance (14 Dec 2026). Nothing built, run or tested by the implementer (`npm`/`vite` not run); only the Python asset scripts were run.
- **Completed:** Project skeleton, VS Code setup, Vite multi-entry config, static `<head>` skeleton, config and content data model, `NeedsFlag`, `tokens.css` (Section 2.5 light + dark), `base.css`, Python tooling, Manrope WOFF2 subsets, optimised brand images, favicons/icons/manifest, `_headers`, README with schemas and Pages steps.
- **Files created / modified:** all new. Root: `package.json`, `vite.config.js`, `index.html`, `.gitignore`, `.node-version`, `README.md`, `.vscode/{settings,extensions}.json`. `scripts/`: `requirements.txt`, `prepare_fonts.py`, `optimize_images.py`, `generate_seo_files.py`, `generate_og_image.py` (stub), `check_release.py` (stub). `public/`: `_headers`, `site.webmanifest`, `robots.txt`, favicons, `apple-touch-icon.png`, `icons/*`, `fonts/*`. `src/`: `main.jsx`, `App.jsx`, `config/site.config.json`, `content/*.json` stubs, `components/ui/NeedsFlag.jsx`, `styles/{tokens,base}.css` (+ empty `layout/components/sections/legal.css` stubs), `assets/img/*.webp`. `assets-source/`: copied unmodified from the Flutter repo (4 Manrope TTFs + `OFL.txt`; 4 brand PNGs; 3 favicons; 4 PWA icons).
- **Decisions made / deviations:**
  - Logos verified by viewing: `investee_mark_on_dark.png` = ivory "in" with saffron block; `favicon-light.png` = green (for light UI), `favicon-dark.png` = ivory (for dark UI).
  - `ayre_logo.png` -> `app-icon-on-dark-*`, `ayre_logo_light.png` -> `app-icon-on-light-*` (names only; artwork untouched). Not yet used.
  - Manifest icons copied to `public/icons/` with lower-case names; `display: "browser"` (the site is not an installable app).
  - `index.html` carries `<meta name="robots" content="noindex">` and no canonical/og:url/og:image until M7 (domain). `generate_seo_files.py` writes a blocking `robots.txt` and no sitemap while `siteUrl` is a placeholder. Remove both in Phase 6.
  - Light `--highlight-text` = `#8A4500` and `--focus-ring` = `#0F3D2E` (light), `#3FAE7C` (dark), read from `app_theme.dart`.
  - `_headers`: only `frame-ancestors` in CSP for now; strict CSP in Phase 6. Preview-host noindex rule added for both `:project.pages.dev` and `:version.:project.pages.dev`.
  - Unresolved `[[NEEDS:]]` values render highlighted in dev and render nothing in production (`NeedsFlag`).
  - Cloudflare Pages limits in Section 4.5 not re-verified against live docs in this phase; re-verify at Phase 6.
  - `hero.json` eyebrow is a `[[NEEDS:]]` pending approval (A4/M8); other content stubs are empty.
- **Library versions pinned:** react 19.3.1, react-dom 19.3.1, vite 8.4.2, @vitejs/plugin-react 6.3.1 (current `npm view` results); Pillow 13.0.0, fonttools 4.67.0, brotli 1.2.1; Node 22 (`.node-version`).
- **Open owner items:** `npm install` (creates `package-lock.json`, commit it); create repo and complete the Pages pipeline check (README), choose D-4 deployment method, report the `*.pages.dev` URL; confirm D-1 and D-9; supply M4 (launch state) and M7 (domain) if known; official badges (M6) and screenshots (M5) are needed from Phase 2/3.
- **Remaining for next phases:** Phases 2-6 as planned.

### Phase 2 — Design system, layout shell, hero and store badges
- **Status:** Code complete, awaiting owner acceptance (14 Dec 2026). Nothing built, run or tested by the implementer.
- **Completed:** `layout.css`, `components.css`, hero rules in `sections.css`; `Container`, `Section`, `SkipLink`, `Header` (sticky, accessible mobile menu), `Footer` (shell); `Logo`, `Button`, `Icon` (check, bell, report, book, shield, sliders, mail, arrow, menu, close), `DeviceFrame`, `StoreBadge`, `StoreBadges`; `Hero` driven by `hero.json`; `App.jsx` = SkipLink, Header, Hero, zero-height anchors, Footer.
- **Files created / modified:**
  - New: `src/components/layout/{Container,Section,SkipLink,Header,Footer}.jsx`, `src/components/ui/{Button,Icon,Logo,DeviceFrame,StoreBadge,StoreBadges}.jsx`, `src/components/sections/Hero.jsx`, `src/lib/images.js`, `src/content/layout.json`, `src/content/footer.json`.
  - Modified: `src/App.jsx`, `src/main.jsx` (imports the three new stylesheets), `src/content/hero.json`, `src/styles/{tokens,base,layout,components,sections}.css`, `README.md`, this plan. `index.html` and `site.webmanifest` reviewed: already complete, unchanged.
- **Decisions made / deviations:**
  - Added `layout.json` and `footer.json` (not in Section 8) so all copy stays in JSON.
  - Added tokens `--device-frame` (light `#15211B`, dark `#27342D`) and `--header-h`. Removed the Phase 1 `.placeholder` CSS from `base.css`.
  - **M6 open:** no official badge artwork supplied, so `StoreBadge` renders a temporary plain-text badge. It auto-uses `src/assets/badges/google-play.svg` and `app-store.svg` when present. Badge `<img>` gets a `height` but no `width` (official aspect ratios are unknown; no guessing). Blocks release.
  - Badge state: `live` + URL = link; otherwise non-link with visible "Coming soon" when `launchStatus` is `coming-soon`; a flagged `[[NEEDS: … URL]]` note shows in development when the URL is null.
  - Hero eyebrow: `RESEARCH SIGNALS AND LESSONS` while `ra.registrationNumber` is unresolved; switches automatically to `RESEARCH FROM A SEBI-REGISTERED ANALYST` once it is supplied (M8). Proposed hero copy (A4) used as written, awaiting owner approval.
  - Hero screenshot: loaded by stem `home` from `images.manifest.json`; flagged empty phone frame until M5 supplies a capture. Hero image is eager, `fetchpriority=high`, explicit width/height. Analyst must approve any recommendation visible in a screenshot.
  - Header: compact Download button in the bar from 480px; below 480px it moves into the menu panel. Compact badges are in the footer, not the header. Menu closes on link click, Escape (focus returns to the toggle) and outside press.
  - `id="download"` sits on the hero badge wrapper until the Phase 4 final CTA takes it over. Zero-height anchors (`#about … #faq`) keep nav links resolving until their sections exist.
  - Footer shell carries the verbatim SEBI disclaimer (N8) and the not-personal-advice / not-guaranteed / past-results line; copyright owner falls back to "Investee" in production while M16 is unresolved.
- **Open owner items:** M6 badges (blocking release); M5 `home` screenshot; approve hero copy (A4); M4 launch state.
- **Remaining for next phases:** Phases 3-6 as planned.

### Phase 3 — Product content sections
- **Status:** Code complete, awaiting owner acceptance (14 Dec 2026). Nothing built, run or tested by the implementer.
- **Completed:** `About`, `Features`, `HowItWorks`, `Screens`, `Why` sections and content JSON; wired into `App.jsx` in Section 5.2 order; styles in `sections.css`; badge fetch script.
- **Files created / modified:**
  - New: `src/components/sections/{About,Features,HowItWorks,Screens,Why}.jsx`, `scripts/fetch_badges.py`.
  - Modified: `src/App.jsx`, `src/content/{about,features,how-it-works,screens,why}.json`, `src/styles/sections.css`, `src/components/ui/Icon.jsx` (added `note` icon), `src/components/ui/StoreBadge.jsx` (accepts `.svg` or `.png` badge files), `package.json` (`badges` script), `README.md`, this plan.
- **Feature → source mapping:** Recommendations: F2, F10 · Desk notes: F3 · Weekly Report: F4 + owner statement (below) · Learn: F5 · Alerts: F6 · Light/dark/text size: F7 · Helper line (indicative levels): N4 (FAQ "What do entry, exit and stop-loss mean?") · About: C3, N1 · How it works: F9, F10, F2, F3, F6, F4, F5 · Screens captions: `tour_content.dart` · Why: N1, F4, F2/N4, F5, N7.
- **Decisions made / deviations:**
  - **Weekly Report scope (M12, partly answered by owner, 14 Dec 2026):** the report shows the stocks recommended during that week. Copy says "the stocks recommended during each week" and avoids "every"/"all". **Flag:** the app's own FAQ, `legal_content.dart` and `LEGAL_NOTES.md` describe it as recommendations "closed" in a week. Owner to reconcile the app text and the site text; the website copy was not changed to match the app silently.
  - About lead says "SEBI-registered" only once `ra.registrationNumber` is supplied (M8); otherwise `leadUnregistered` is shown. About says "a weekly record of past recommendations" (not "closed").
  - How it works step 1 uses neutral "sign in with your email" (D-6/M14); step 2 states the subscription without price, plan or trial (D-5/M10).
  - Screens gallery: scroll region (`role="region"`, `tabindex="0"`, labelled) on mobile/tablet; four phones side by side from 1024px. Screenshots are looked up by stem (`home`, `reports`, `learn`, `profile`); none exist yet, so flagged empty frames show in development. M5 stays open and blocks release.
  - **Badges (M6):** the implementer sandbox has no access to Google/Apple domains, so official badges could not be downloaded. `npm run badges` (`scripts/fetch_badges.py`) fetches them from the stores' own badge URLs on the owner's machine; URLs not verified from here. Badges must be used unmodified and checked against each store's guidelines. Until fetched the temporary text badge shows. Still blocking release.
  - No images were processed this phase (no screenshots supplied).
- **Open owner items:** run `npm run badges` (or save badges manually); M5 screenshots; M12 reconciliation noted above; M14; M10.
- **Remaining for next phases:** Phases 4-6 as planned.

### Phase 4 — Trust, FAQ and conversion sections
- **Status:** Code complete, awaiting owner acceptance (14 Dec 2026). Nothing built, run or tested by the implementer.
- **Completed:** `Trust`, `Access`, `Faq` (+ `Accordion`), `FinalCta`; full `Footer`; `App.jsx` now has all 12 sections in order; first full `<noscript>` draft in `index.html`.
- **Files created / modified:**
  - New: `src/components/sections/{Trust,Access,Faq,FinalCta}.jsx`, `src/components/ui/Accordion.jsx`, `src/lib/ra.js`.
  - Modified: `src/App.jsx`, `src/components/layout/Footer.jsx`, `src/components/sections/Hero.jsx` (`id="download"` moved to the final CTA), `src/content/{trust,access,faq,cta,footer}.json`, `src/styles/sections.css`, `index.html`, `README.md`, this plan.
- **Decisions made / deviations:**
  - **FAQ:** all 14 Q&As from `kLegalFaqs` are in `faq.json`, wording preserved, Dart interpolations resolved. In-app navigation replaced with website links (`/disclosures/`, `/privacy/`, `/grievance/`; pages arrive in Phase 5). "Open Profile > Settings" kept as in-app instruction ("In the app, open …").
  - **Registration claims (M8):** Q1 falls back to an unregistered wording and Q2 ("Is the Research Analyst registered with SEBI?") is hidden in production until name, registration number and validity are supplied; both always show in development. The trust RA block and the footer registration line follow the same rule.
  - **Open conflict (M12):** FAQ Q1 and Q7 are verbatim from the app and say the Weekly Report records recommendations "closed" in a week, while the owner stated the report shows stocks recommended during that week (Phase 3 copy). The site now shows both wordings. Owner to reconcile the app text and site text; neither was altered silently.
  - **AI (M13):** the FAQ question "Does Investee use artificial intelligence?" only points to the Research Analyst information page; no AI claim (or "no AI" claim) is made anywhere.
  - **Methodology (N9):** `trust.json.methodology` is `null`. Proposed wording for owner approval: research combines "rule-based screening of price and volume data" with the analyst's review.
  - **Pricing (M10/D-5):** Access section states only that a subscription bought through the store unlocks recommendations and renews automatically until cancelled in the store account (F10). No price, plan or trial.
  - Trust section uses the champagne tokens (not red). Disclaimers N8 are verbatim in Trust and the footer. The "What Investee does not do" list is built from N1-N6.
  - Final CTA: badges (large) and support email (shown only when supplied). Header Download button now scrolls to the final CTA; hero keeps its own large badges. Compact badges are in the footer (header has the Download button, per Phase 2).
  - `<noscript>` is static text (name, description without registration claim, risk line); no store links because URLs are `null`. Revisit in Phase 6 once URLs exist.
  - Footer legal-page links intentionally not added until Phase 5.
- **Open owner items:** M8 RA details; M9 contact emails; M16 publisher name; M10 pricing (optional); M12/M13 as above; approve or reject N9 methodology line.
- **Remaining for next phases:** Phases 5-6 as planned.

### Phase 5 — Legal and policy pages
- **Status:** Code complete, awaiting owner acceptance (14 Dec 2026). Nothing built, run or tested by the implementer.
- **Legal documents found in the app's Legal hub (`legal_hub_screen.dart`):** Using Investee: Terms and Conditions, Privacy Policy, Risk Disclosure. Research Analyst: Registration and disclosures (screen "Research Analyst information"), Most Important Terms and Conditions (MITC), Investor Charter. Outside the hub: Grievance redressal (`grievance_screen.dart`, under Help on Profile) and the FAQ (already on the home page, Phase 4).
- **Mirrored / deferred (with reason):** Mirrored: all six hub documents and Grievance redressal (7 pages). Deferred: monthly complaint-data table (time-sensitive, no data supplied); account-deletion page (M15 unconfirmed, and the app has no in-app route for it).
- **Files created / modified:**
  - New: `{privacy,terms,risk-disclosure,disclosures,mitc,investor-charter,grievance}/index.html`, `404.html`; `src/content/legal/{terms,privacy,risk-disclosure,disclosures,mitc,investor-charter,grievance}.json`, `src/content/legal/_index.json`, `src/content/legal/_ui.json`; `src/components/legal/{LegalShell,LegalPage,GrievancePage,LegalBlocks}.jsx`; `src/lib/legal.js`.
  - Modified: `vite.config.js`, `src/main.jsx` (lazy page and document chunks), `src/styles/{legal,layout}.css`, `src/components/layout/{Header,Footer}.jsx` (`home` prop, legal links), `src/content/footer.json`, `src/config/site.config.json` (new `legal.*` block), `scripts/generate_seo_files.py`, `README.md`, this plan.
- **Decisions made / deviations:**
  - **Verbatim text:** documents were transcribed by hand from `legal_content.dart`; wording, numbering and order unchanged, including references that only make sense in the app ("under Legal in your Profile", "the Grievance Redressal screen under Legal"). **Flagged for the owner:** these in-app references read oddly on the website; the implementer did not reword them.
  - **Placeholders:** Dart constants became `{{path}}` tokens resolved from `site.config.json`; new `legal.*` fields added (last updated, jurisdiction city, fee statement, Weekly Report scope, holdings, compensation, disciplinary history, AI disclosure, other registrations, hosting region), all `[[NEEDS: …]]`. No value was filled by the implementer. Unresolved text is always visible (highlighted) on legal pages, never hidden.
  - **Publishing rule:** all pages currently ship `noindex` and are excluded from the sitemap; in production the footer and "other legal pages" list link only to pages with no unresolved config value (computed from `_index.json` tokens). All links are shown in development. Phase 6 `check_release.py` must verify this.
  - **Extra pages:** `/mitc/` and `/investor-charter/` added beyond the plan's list, because both are in the app's Legal hub. The RA page uses the slug `/disclosures/` (the home FAQ already links there) and the app screen's title.
  - **Canonical URL:** not added to the shells until the domain is known (M7); each shell has a comment marking the line to add in Phase 6.
  - **Conflicts found in app text (not changed):** Terms s.2/s.7, Risk and MITC say the Weekly Report records recommendations "closed" in a week, while the owner stated it shows stocks recommended during the week (M12). Terms s.9 and MITC item 2 depend on `feeStatement`, while the site Access section says subscriptions are bought through the stores; the owner should reconcile the fee statement with the store subscription model. Privacy s.6 says fonts may load from Google's servers; the website self-hosts its fonts (the app text is unchanged).
  - **Grievance page:** steps (analyst, SCORES, SMART ODR), SEBI address and personal-data complaint note mirrored; contacts become mailto/tel links once supplied; SEBI helpline numbers and portal URLs copied from the app and not re-verified (see `LEGAL_NOTES.md` item 5).
  - **"Mirrors the app" note (item 9):** omitted, wording not approved.
  - **Architecture:** `main.jsx` now loads each page type and each legal document as a lazy chunk, so the home page does not download legal text. `404.html` is static (no JavaScript), uses the shared token stylesheets and a `noindex` meta.
  - Header and Footer take a `home` prop; on other pages in-page links point to `/#section`.
- **Open owner items:** M11 (all legal values listed above, incl. last-updated date); M9 (contact emails, RAASB email, grievance phone); M8 (RA identity, NISM/RAASB details); M12 and M10 reconciliation as above; M13 (AI statement); M15 (account deletion); decision on the in-app wording references; review `LEGAL_NOTES.md` section B with a securities lawyer.
- **Remaining for next phases:** Phase 6 as planned (canonical/OG metadata, release guard incl. noindex/sitemap/footer-link checks, CSP, audits, deployment).

### Phase 6 — SEO, performance, accessibility, release and launch
- **Status:** Code complete, awaiting owner acceptance (14 Dec 2026). Nothing built, run or tested by the implementer (`npm`/`vite` not run; the full `check_release.py` not run, only its forbidden-term and alt-text checks were dry-run against current content with no findings). Only two Python asset scripts were run, as Section 0.2 allows: `generate_og_image.py` (produced `public/og-image.png`, 17 KB) and `generate_seo_files.py` (rewrote the shell head blocks, `robots.txt`).
- **Completed:** generated SEO head for every page (title, description, robots, canonical, `og:*`, `twitter:*`, optional JSON-LD and iOS smart-app-banner) driven by `site.config.json`; `og-image.png` script; `robots.txt` / `sitemap.xml` generation; strict CSP and cache rules in `_headers`; full `check_release.py`; noscript moved off inline styles and given generated store links; README final.
- **Files created / modified:**
  - New: `public/og-image.png`.
  - Modified: `scripts/{generate_seo_files,generate_og_image,check_release}.py` (stubs completed), `public/_headers`, `package.json` (scripts `og`, `check:prelaunch`), `src/config/site.config.json` (new `seo` block), `src/styles/base.css` (`.noscript-note`), `index.html` and the seven legal shells `{privacy,terms,risk-disclosure,disclosures,mitc,investor-charter,grievance}/index.html` (head now between `seo:begin/end` markers, generated), `README.md`, this plan. `public/robots.txt` regenerated, content unchanged (blocks all while `siteUrl` is a placeholder). `404.html` and `vite.config.js` reviewed, unchanged.
- **Lighthouse / audit observations:** none recorded. Lighthouse, the accessibility audit (Section 10.3), the responsive check (Section 10.1) and the real-phone run are manual and need a deployed or locally built site, so they are owner actions. Code-level accessibility already in place from Phases 2-5 (skip link, landmarks, accordion and menu names, reduced motion, `lang="en-IN"`).
- **Deployment details (project name, domain, settings):** not done by the implementer. Settings to confirm in Pages: Git integration, preset None, build `npm run build`, output `dist`, root `/`, `NODE_VERSION` = `22`, production branch `main`, no Functions, no `PYTHON_VERSION`. Domain not supplied (M7), so the site remains `noindex` everywhere.
- **Decisions made / deviations:**
  - **Indexing is computed, not hand-listed.** `NOINDEX_PAGES` is gone. A page is indexable only when `siteUrl` is a real https origin (not `*.pages.dev`) and, for legal pages, every config value in its `_index.json` `tokens` is supplied. The same rule drives the footer links (`src/lib/legal.js`), the sitemap and the `noindex` meta. Nothing is edited by hand when values arrive: run `npm run seo`.
  - **Generated head block.** Each shell keeps its own complete static `<head>` (D-2) between `seo:begin/end` markers; `npm run seo` rewrites it. `index.html`'s pre-launch `noindex` and the legal shells' canonical comments were removed because the generator now owns them.
  - **Pre-launch state (current):** every page `noindex`, no canonical, no `og:image`/`og:url`, `twitter:card` = `summary`, blocking `robots.txt`, no `sitemap.xml`, no JSON-LD. `og:image` and the canonical appear only with a real domain, because both need absolute URLs.
  - **JSON-LD:** `SoftwareApplication` with `name`, `url`, `description`, `applicationCategory: FinanceApplication`, `operatingSystem: "Android, iOS"`. `publisher` is added only when `publisher.legalName` is supplied (M16); it is omitted until then. No rating, offer, review or price data. Only generated once the home page is indexable.
  - **Home description (new copy, approval needed, A4):** "Investee: research on listed Indian stocks with entry, exit and stop-loss levels, a weekly record of past recommendations, and short market lessons." Mapping: F2, F3/F4, F5 (same facts as the hero subhead); no performance, price or "SEBI-registered" claim. Title unchanged.
  - **OG image:** brand mark (resized only) and the name "Investee" in Manrope ExtraBold on the dark-theme background from `tokens.css`. No other text.
  - **`sitemap.xml`** has no `<lastmod>` (a date regenerated on every run would not reflect real content changes).
  - **CSP:** `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`. No relaxation from the plan. This relies on the code having no inline scripts and no `style=` attributes in HTML (verified by search; React sets inline styles through the DOM, which the CSP allows). The old `<noscript>` inline styles were moved to `.noscript-note` in `base.css`. JSON-LD is a data block and is not blocked. **Not verified in a browser** (nothing was run): if the console shows a CSP violation after deploy, report it; fix the code, do not weaken the CSP.
  - **Other headers:** added `Strict-Transport-Security: max-age=31536000` and `Cross-Origin-Opener-Policy: same-origin`. `Cache-Control` is deliberately not set under `/*` because Pages merges matching rules and would send two values; HTML uses the Pages default (revalidate). `/assets/*` immutable for a year; `/fonts/*` and `/icons/*` 30 days (stable file names); `/og-image.png` 1 day.
  - **LCP image preload not added (deviation).** The hero screenshot is rendered by React and its file name is content-hashed by Vite, so a static `<link rel="preload" as="image">` cannot name it without an extra build plugin (not allowed, Section 4.3). The image already has `fetchpriority="high"`, `loading="eager"` and explicit width and height. No screenshot exists yet (M5). The two font preloads stay.
  - **`check_release.py`:** two modes. `npm run check` (release): every finding is an error. `npm run check:prelaunch`: owner items ([[NEEDS:]], domain, store URLs, badges) are warnings; real errors still fail. It also verifies that the generated blocks are current, indexing consistency (noindex, canonical, OG, sitemap), JSON-LD content, inline style/script, forbidden terms (marketing content only; legal text is verbatim), alt text, legal token coverage, `_headers`, dependencies, Pages limits, and, when `dist/` exists, JS/CSS gzip budgets and third-party requests. Budgets are warnings (targets). Decision D-9 stays "owner to confirm".
  - **Forbidden-term list** is a code constant in `check_release.py`. Allowed by design: negated guarantee wording ("not guaranteed"), the FAQ question about AI, and "Every recommendation carries entry, exit and stop-loss levels". The forbidden-term and alt-text checks were dry-run against current content (no findings); the rest of the guard was not run.
  - **`<noscript>`** now says "The app is coming soon." while `launchStatus` is `coming-soon`, and shows the store links when `live` with URLs.
  - **Cloudflare Pages limits** (Section 4.5) were not re-verified against live documentation (no network access in the sandbox). Owner: check the current limits for files per deployment, file size, and `_headers` rules before launch.
  - **Not done in this phase (needs owner or a live site):** deployment, custom domain, HTTPS check, Lighthouse runs, real-phone test, badge click-through, link-preview test.
- **Open owner items / post-launch update list:**
  - Before launch: M1/M2 store URLs, M4 launch state, M5 screenshots, M6 badges, M7 domain (then set `siteUrl`, `npm run seo`), M8, M9, M11, M16 (all `[[NEEDS:]]` must be gone for `npm run check` to pass), approval of the home description and the other proposed copy (A4), N9 methodology line, M12/M13/M14/M15 as listed in the earlier phases.
  - Run order: `npm install` (if not done), `npm run seo`, `npm run check:prelaunch`, `npm run build`, `npm run check:prelaunch` again, commit and push. At launch, `npm run check` must pass.
  - After deploy: Lighthouse (mobile and desktop), accessibility and responsive checklists, headers check, link-preview test, badge click-through; record the results in this log.
  - Post-launch updates: update the site whenever the app's legal text, store URLs, screenshots, registration details or fee statement change (edit config/content, `npm run seo`, `npm run check`, push). If analytics is ever wanted, log it as a separate decision (Cloudflare Web Analytics; CSP and the no-third-party rule would change).

### Master list of unresolved owner items (keep current)

| ID | Item | Status |
|---|---|---|
| M1 | Google Play URL | Open |
| M2 | App Store URL | Open |
| M3 | Final package / bundle IDs | Open |
| M4 | Launch state | Open |
| M5 | Screenshots | Open |
| M6 | Official store badges | Open |
| M7 | Production domain | Open |
| M8 | RA identity and registration details | Open |
| M9 | Contact / grievance / privacy emails, RAASB email | Open |
| M10 | Plans, prices, free vs paid scope | Open |
| M11 | Legal placeholders and "last updated" date | Open |
| M12 | Weekly Report scope | Open |
| M13 | AI-use statement | Open |
| M14 | Account creation method | Open |
| M15 | Account-deletion page | Open |
| M16 | Publisher name / trade-name entitlement | Open |
| M17 | Social links, analytics preference | Open |
| M18 | Contact method | Open |
