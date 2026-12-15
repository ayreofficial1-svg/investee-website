"""Pre-deploy release guard. Not a test suite: it checks that nothing unfinished or forbidden ships.

Usage:
  python scripts/check_release.py              Release mode: every finding is an error.
  python scripts/check_release.py --prelaunch  Pre-launch mode (for *.pages.dev previews): unresolved owner items
                                               ([[NEEDS: ...]], domain, store URLs, badges) are warnings, and the
                                               site must be noindex everywhere. Everything else is still an error.

Exit code 1 when there is at least one error. Standard library only.
Checks (plan Sections 3.2, 3.3, 4.2, 4.5 and Phase 6):
  1. Unresolved [[NEEDS: ...]] in site.config.json and src/content.
  2. siteUrl, launchStatus, store URLs and official badge artwork.
  3. Forbidden terms in marketing content (src/content/*.json and the seo block; legal text is verbatim and exempt).
  4. Alt text on images (content JSON, JSX, HTML shells).
  5. HTML shells: generated SEO block up to date, unique titles/descriptions, noindex/canonical/OG consistency,
     JSON-LD contents, no inline style or inline script (strict CSP), 404.html noindex.
  6. Legal pages: tokens used in the text are listed in _index.json and exist in the config; pages with unresolved
     values are noindex and out of the sitemap.
  7. robots.txt and sitemap.xml match siteUrl and the indexing rules.
  8. public/_headers: strict CSP, cache rules, *.pages.dev noindex.
  9. Project rules: build script, dependencies, Node version, no Pages Functions.
 10. Cloudflare Pages limits and, when dist/ exists, performance budgets and third-party requests.
"""
from __future__ import annotations

import argparse
import gzip
import html
import json
import re
import sys
from pathlib import Path
from urllib.parse import urlparse

import generate_seo_files as seo

ROOT = seo.ROOT
SRC = ROOT / "src"
CONTENT = SRC / "content"
LEGAL = CONTENT / "legal"
PUBLIC = ROOT / "public"
DIST = ROOT / "dist"
BADGES = SRC / "assets" / "badges"

MAX_FILES = 20_000
MAX_FILE_BYTES = 25 * 1024 * 1024
BUDGET_JS_GZ = 100 * 1024
BUDGET_CSS_GZ = 25 * 1024
BUDGET_HERO_BYTES = 150 * 1024

ALLOWED_DEPS = {"react", "react-dom"}
ALLOWED_DEV_DEPS = {"vite", "@vitejs/plugin-react"}


class Report:
    def __init__(self, prelaunch: bool) -> None:
        self.prelaunch = prelaunch
        self.errors: list[str] = []
        self.warnings: list[str] = []

    def error(self, msg: str) -> None:
        self.errors.append(msg)

    def warn(self, msg: str) -> None:
        self.warnings.append(msg)

    def pending(self, msg: str) -> None:
        """An unresolved owner item: an error in release mode, a warning in pre-launch mode."""
        (self.warnings if self.prelaunch else self.errors).append(msg)


def rel(path: Path) -> str:
    return path.relative_to(ROOT).as_posix()


def read(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def load_json(path: Path):
    return json.loads(read(path))


def walk(node, path=""):
    """Yield (dotted path, value) for every leaf of a JSON structure."""
    if isinstance(node, dict):
        for key, value in node.items():
            yield from walk(value, f"{path}.{key}" if path else key)
    elif isinstance(node, list):
        for i, value in enumerate(node):
            yield from walk(value, f"{path}[{i}]")
    else:
        yield path, node


def content_files() -> list[Path]:
    return sorted(p for p in CONTENT.rglob("*.json") if p.name != "images.manifest.json")


def html_files() -> list[Path]:
    files = [ROOT / "index.html", ROOT / "404.html"]
    files += [ROOT / e["slug"] / "index.html" for e in load_json(LEGAL / "_index.json")]
    return [f for f in files if f.exists()]


# 1. Unresolved placeholders ---------------------------------------------------------------------------------------
def check_needs(rep: Report, site: dict) -> None:
    for path, value in walk(site):
        if seo.has_needs(value):
            rep.pending(f"site.config.json: {path} is unresolved ({value})")
    for file in content_files():
        for path, value in walk(load_json(file)):
            if seo.has_needs(value):
                rep.pending(f"{rel(file)}: {path} contains an unresolved [[NEEDS: ...]]")


# 2. Site URL, launch state, stores, badges ------------------------------------------------------------------------
def check_site(rep: Report, site: dict, base: str | None) -> None:
    try:
        _, status = seo.site_base(site)
    except ValueError as err:
        rep.error(f"site.config.json: {err}")
        status = ""
    if base is None and status:
        rep.pending(f"site.config.json: {status}; a production domain is required (M7)")

    launch = site.get("launchStatus")
    if launch not in ("coming-soon", "live"):
        rep.error(f'site.config.json: launchStatus must be "coming-soon" or "live", got {launch!r}')

    hosts = {"googlePlay": "play.google.com", "appStore": "apps.apple.com"}
    for store, host in hosts.items():
        url = seo.config_value(site, f"stores.{store}.url")
        if url is None:
            if launch == "live":
                rep.error(f'site.config.json: stores.{store}.url is null while launchStatus is "live"')
            continue
        parsed = urlparse(str(url))
        if parsed.scheme != "https" or (parsed.hostname or "").lower() != host:
            rep.error(f"site.config.json: stores.{store}.url must be an https://{host}/ URL, got {url!r}")

    app_id = seo.config_value(site, "stores.appStore.appId")
    if app_id is not None and not str(app_id).isdigit():
        rep.error("site.config.json: stores.appStore.appId must be the numeric App Store ID or null")

    for stem in ("google-play", "app-store"):
        found = [p for p in BADGES.glob(f"{stem}.*") if p.suffix in (".svg", ".png")] if BADGES.exists() else []
        if not found:
            msg = f"src/assets/badges/{stem}.(svg|png) is missing: official badge artwork is required (M6)"
            if launch == "live":
                rep.error(msg)
            else:
                rep.pending(msg)


# 3. Forbidden terms -----------------------------------------------------------------------------------------------
FORBIDDEN = [
    ("indicator or strategy detail", re.compile(r"\b(?:SMA|EMA|MACD|RSI)\b")),
    (
        "indicator or strategy detail",
        re.compile(
            r"moving average|swing scanner|double bottom|weekly rising|\b3 conditions\b|hourly scan|nifty ?500|scan time",
            re.I,
        ),
    ),
    (
        "backend vendor or infrastructure name",
        re.compile(r"\b(?:fyers|railway|flask|gunicorn)\b|admin (?:web)?site|service account", re.I),
    ),
    (
        "performance claim",
        re.compile(
            r"\b(?:win|hit|success|strike)[- ]?rate\b|\bbacktest(?:ed|s|ing)?\b|\bbeat(?:s|ing)? the market\b|\boutperform",
            re.I,
        ),
    ),
    (
        "superlative or ranking",
        re.compile(r"#\s?1\b|\bnumber (?:one|1)\b|\bbest\b|\btop[- ]rated\b|\b(?:most|highly) (?:trusted|accurate)\b", re.I),
    ),
    (
        "guarantee claim",
        re.compile(r"\b(?:guaranteed|assured)\s+(?:returns?|profits?|gains?|income|wins?)\b|\brisk[- ]free\b|\bsure[- ]?shot\b", re.I),
    ),
    (
        "social proof",
        re.compile(
            r"testimonial|trusted by|\b\d[\d,.]*\+?\s*(?:k|m|lakh|crore)?\s*(?:downloads|installs|users|investors|subscribers)\b|[★⭐]|\b\d(?:\.\d)?\s*(?:/\s*5|stars?)\b|\brated\b",
            re.I,
        ),
    ),
    (
        "AI claim (M13)",
        re.compile(
            r"\bAI[- ](?:powered|driven|based|generated|enabled)\b|powered by AI|machine learning|\bML\b|\b(?:no|without|not using|free of)\s+(?:AI|artificial intelligence)\b",
            re.I,
        ),
    ),
    (
        "Weekly Report scope claim (M12)",
        re.compile(
            r"\b(?:every|all)\s+(?:closed\s+)?(?:recommendations?|stocks?|calls?)\b(?=[^.]{0,60}\b(?:week|weekly|report|closed|record)\b)|\b(?:every|all)\s+closed\b",
            re.I,
        ),
    ),
    # The owner confirmed a free trial. Duration, pricing and plan terms still come from the stores.
    (
        "pricing promise (M10)",
        re.compile(
            r"(?:₹|\bRs\.?|\bINR)\s?\d|\bfree[- ](?:plan|tier|access)\b|"
            r"\b\d+[- ](?:day|week|month|year)s? (?:free\b|trial\b)|"
            r"\b(?:free|trial)\b.{0,25}\b\d+[- ](?:day|week|month|year)s?\b|"
            r"\bper (?:month|year)\b|/\s?(?:month|year|mo|yr)\b|\bdiscount|\blimited[- ]time\b",
            re.I,
        ),
    ),
    (
        "unsupported platform",
        re.compile(r"\b(?:web app|desktop app|web version|desktop version|windows app|mac app|browser version)\b", re.I),
    ),
]
WARN_PATTERNS = [
    ("percentage figure: confirm it is not a return or accuracy claim", re.compile(r"\d\s?%")),
    ("accuracy wording: confirm it is not a performance claim", re.compile(r"\baccura(?:te|cy)\b", re.I)),
]


def scan_strings(rep: Report, label: str, strings) -> None:
    for path, value in strings:
        if not isinstance(value, str):
            continue
        for name, pattern in FORBIDDEN:
            match = pattern.search(value)
            if match:
                rep.error(f'{label}: {path}: {name} ("{match.group(0)}")')
        for name, pattern in WARN_PATTERNS:
            if pattern.search(value):
                rep.warn(f"{label}: {path}: {name}")


def check_forbidden(rep: Report, site: dict) -> None:
    for file in content_files():
        if LEGAL in file.parents:
            continue  # legal text is mirrored verbatim from the app (plan D-7)
        scan_strings(rep, rel(file), walk(load_json(file)))
    scan_strings(
        rep,
        "src/config/site.config.json",
        [("tagline", site.get("tagline")), *[(f"seo.{k}", v) for k, v in site.get("seo", {}).items()]],
    )


# 4. Alt text ------------------------------------------------------------------------------------------------------
IMG_JSX_RE = re.compile(r"<img\b(?:[^>{}]|\{(?:[^{}]|\{[^{}]*\})*\})*>", re.S)


def check_alt(rep: Report) -> None:
    for file in content_files():
        data = load_json(file)

        def visit(node, path=""):
            if isinstance(node, dict):
                if "stem" in node and not str(node.get("alt", "")).strip():
                    rep.error(f"{rel(file)}: {path or 'root'}: image entry has no alt text")
                for key, value in node.items():
                    visit(value, f"{path}.{key}" if path else key)
            elif isinstance(node, list):
                for i, value in enumerate(node):
                    visit(value, f"{path}[{i}]")

        visit(data)

    for file in sorted(SRC.rglob("*.jsx")):
        for tag in IMG_JSX_RE.findall(read(file)):
            if not re.search(r"\balt\b", tag):
                rep.error(f"{rel(file)}: <img> without an alt attribute")
    for file in html_files():
        for tag in re.findall(r"<img\b[^>]*>", read(file)):
            if not re.search(r"\balt=", tag):
                rep.error(f"{rel(file)}: <img> without an alt attribute")


# 5. HTML shells ---------------------------------------------------------------------------------------------------
def meta(text: str, attr: str, key: str) -> str | None:
    m = re.search(rf'<meta\s+{attr}="{re.escape(key)}"\s+content="([^"]*)"', text)
    return html.unescape(m.group(1)) if m else None


def has_noindex(text: str) -> bool:
    return bool(re.search(r'<meta name="robots" content="[^"]*noindex', text))


def check_shells(rep: Report, site: dict, base: str | None, pages: list[seo.Page]) -> None:
    for page in pages:
        name = rel(page.file)
        if not page.file.exists():
            rep.error(f"{name}: missing HTML shell")
            continue
        text = read(page.file)

        # The generated block must match what generate_seo_files.py would write now.
        try:
            expected = seo.render_shell(page, text, site, base)
        except ValueError as err:
            rep.error(str(err))
            continue
        if expected != text:
            rep.error(f"{name}: generated SEO/noscript block is out of date. Run: npm run seo")

        if '<html lang="en-IN">' not in text:
            rep.error(f'{name}: <html lang="en-IN"> missing')

        title = re.search(r"<title>(.*?)</title>", text, re.S)
        description = meta(text, "name", "description")
        title_text = html.unescape(title.group(1)).strip() if title else ""
        if not title_text:
            rep.error(f"{name}: <title> missing")
        elif len(title_text) > 70:
            rep.warn(f"{name}: title is longer than 70 characters")
        if not description:
            rep.error(f"{name}: meta description missing")
        elif not 50 <= len(description) <= 170:
            rep.warn(f"{name}: meta description length is {len(description)} (aim for 50-160)")

        canonical = re.search(r'<link rel="canonical" href="([^"]*)"', text)
        if not page.indexable:
            if not has_noindex(text):
                rep.error(f"{name}: page is not indexable (unresolved values or no production domain) but has no noindex")
            if canonical:
                rep.error(f"{name}: a noindex page must not carry a canonical link")
        else:
            if has_noindex(text):
                rep.error(f"{name}: indexable page still has noindex")
            if not canonical or html.unescape(canonical.group(1)) != f"{base}{page.path}":
                rep.error(f"{name}: canonical must be {base}{page.path}")

        if base:
            og_image = meta(text, "property", "og:image")
            if og_image != f"{base}/{page.image_file}":
                rep.error(f"{name}: og:image must be {base}/{page.image_file}")
            if meta(text, "property", "og:url") != f"{base}{page.path}":
                rep.error(f"{name}: og:url must be {base}{page.path}")
            if meta(text, "name", "twitter:image") != og_image:
                rep.error(f"{name}: twitter:image must equal og:image")
            if meta(text, "name", "twitter:card") != "summary_large_image":
                rep.error(f"{name}: twitter:card must be summary_large_image")
        for key, attr in (("og:title", "property"), ("twitter:title", "name")):
            if meta(text, attr, key) != title_text:
                rep.error(f"{name}: {key} must equal the page title")
        for key, attr in (("og:description", "property"), ("twitter:description", "name")):
            if meta(text, attr, key) != description:
                rep.error(f"{name}: {key} must equal the meta description")

        check_json_ld(rep, name, text, page)
        check_csp_safe_markup(rep, name, text)

    titles = [p.title for p in pages]
    descriptions = [p.description for p in pages]
    if len(set(titles)) != len(titles):
        rep.error("page titles are not unique")
    if len(set(descriptions)) != len(descriptions):
        rep.error("page descriptions are not unique")

    notfound = ROOT / "404.html"
    if not notfound.exists():
        rep.error("404.html is missing")
    else:
        text = read(notfound)
        if not has_noindex(text):
            rep.error("404.html: noindex missing")
        check_csp_safe_markup(rep, "404.html", text)


FORBIDDEN_LD_KEYS = {"aggregaterating", "offers", "review", "reviews", "price", "pricecurrency", "ratingvalue", "ratingcount"}


def check_json_ld(rep: Report, name: str, text: str, page: seo.Page) -> None:
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', text, re.S)
    if not page.home:
        if blocks:
            rep.error(f"{name}: JSON-LD is only allowed on the landing page")
        return
    if not page.indexable:
        if blocks:
            rep.error(f"{name}: JSON-LD must not be present while the page is not indexable")
        return
    if len(blocks) != 1:
        rep.error(f"{name}: expected exactly one JSON-LD block, found {len(blocks)}")
        return
    try:
        data = json.loads(blocks[0].replace("<\\/", "</"))
    except json.JSONDecodeError as err:
        rep.error(f"{name}: JSON-LD is not valid JSON ({err})")
        return
    if data.get("@type") != "SoftwareApplication":
        rep.error(f"{name}: JSON-LD @type must be SoftwareApplication")
    if data.get("applicationCategory") != "FinanceApplication":
        rep.error(f"{name}: JSON-LD applicationCategory must be FinanceApplication")
    if data.get("operatingSystem") != "Android, iOS":
        rep.error(f'{name}: JSON-LD operatingSystem must be "Android, iOS"')
    for path, _ in walk(data):
        if any(part.split("[")[0].lower() in FORBIDDEN_LD_KEYS for part in path.split(".")):
            rep.error(f"{name}: JSON-LD contains a forbidden key ({path})")


def check_csp_safe_markup(rep: Report, name: str, text: str) -> None:
    if re.search(r"<[a-zA-Z][^>]*\sstyle=", text):
        rep.error(f"{name}: an inline style attribute is blocked by the CSP; use a CSS class")
    for m in re.finditer(r"<script\b([^>]*)>", text):
        attrs = m.group(1)
        if "src=" in attrs or "application/ld+json" in attrs:
            continue
        rep.error(f"{name}: an inline <script> is blocked by the CSP; move it to a file")
    if re.search(r"<[a-zA-Z][^>]*\son[a-z]+=", text):
        rep.error(f"{name}: an inline event handler attribute is blocked by the CSP")


# 6. Legal pages ---------------------------------------------------------------------------------------------------
TOKEN_RE = re.compile(r"\{\{([a-zA-Z.]+)\}\}")


def check_legal(rep: Report, site: dict) -> None:
    index = load_json(LEGAL / "_index.json")
    slugs = {e["slug"] for e in index}
    for file in sorted(LEGAL.glob("*.json")):
        if not file.name.startswith("_") and file.stem not in slugs:
            rep.error(f"{rel(file)}: not listed in src/content/legal/_index.json")
    vite_config = read(ROOT / "vite.config.js")
    for entry in index:
        slug = entry["slug"]
        file = LEGAL / f"{slug}.json"
        if not file.exists():
            rep.error(f"{rel(file)}: listed in _index.json but missing")
            continue
        used = set(TOKEN_RE.findall(read(file)))
        listed = set(entry["tokens"])
        for token in sorted(used - listed):
            rep.error(f"{rel(file)}: uses {{{{{token}}}}} but the _index.json tokens for '{slug}' omit it")
        for token in sorted(listed):
            if seo.config_value(site, token) is None:
                rep.error(f"_index.json: token {token} does not exist in site.config.json")
        if not (ROOT / slug / "index.html").exists():
            rep.error(f"{slug}/index.html: missing page shell")
        if f"./{slug}/index.html" not in vite_config:
            rep.error(f"vite.config.js: {slug}/index.html is not listed as a build input")


# 7. robots.txt and sitemap.xml ------------------------------------------------------------------------------------
def check_seo_files(rep: Report, base: str | None, pages: list[seo.Page]) -> None:
    robots = PUBLIC / "robots.txt"
    if not robots.exists():
        rep.error("public/robots.txt is missing. Run: npm run seo")
    elif read(robots) != seo.render_robots(base):
        rep.error("public/robots.txt is out of date. Run: npm run seo")

    sitemap = PUBLIC / "sitemap.xml"
    expected = seo.render_sitemap(pages, base)
    if expected is None:
        if sitemap.exists():
            rep.error("public/sitemap.xml must not exist while siteUrl is not a production domain. Run: npm run seo")
    elif not sitemap.exists():
        rep.error("public/sitemap.xml is missing. Run: npm run seo")
    else:
        if read(sitemap) != expected:
            rep.error("public/sitemap.xml is out of date. Run: npm run seo")
        locs = set(re.findall(r"<loc>([^<]*)</loc>", read(sitemap)))
        for page in pages:
            listed = f"{base}{page.path}" in locs
            if listed and not page.indexable:
                rep.error(f"public/sitemap.xml lists a noindex page: {page.path}")
            if page.indexable and not listed:
                rep.error(f"public/sitemap.xml is missing {page.path}")

    og = PUBLIC / seo.OG_FILE
    if not og.exists():
        rep.error(f"public/{seo.OG_FILE} is missing. Run: npm run og")
    elif og.stat().st_size > 300 * 1024:
        rep.warn(f"public/{seo.OG_FILE} is {og.stat().st_size // 1024} KB; keep link-preview images small")


# 8. _headers ------------------------------------------------------------------------------------------------------
REQUIRED_CSP = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    "frame-ancestors 'none'",
]


def check_headers(rep: Report) -> None:
    path = PUBLIC / "_headers"
    if not path.exists():
        rep.error("public/_headers is missing")
        return
    text = read(path)
    csp = re.search(r"^\s+Content-Security-Policy:\s*(.+)$", text, re.M)
    if not csp:
        rep.error("public/_headers: Content-Security-Policy missing")
    else:
        value = csp.group(1)
        for directive in REQUIRED_CSP:
            if directive not in value:
                rep.error(f"public/_headers: the CSP lacks `{directive}`")
        if "unsafe-inline" in value or "unsafe-eval" in value:
            rep.error("public/_headers: the CSP must not use unsafe-inline or unsafe-eval (move code to files instead)")
        if re.search(r"https?:", value):
            rep.error("public/_headers: the CSP must not allow third-party origins")
    for header in ("X-Content-Type-Options", "Referrer-Policy", "X-Frame-Options", "Permissions-Policy"):
        if header not in text:
            rep.error(f"public/_headers: {header} missing")

    by_path: dict[str, str] = {}
    for block in re.split(r"\n(?=\S)", text):
        lines = [ln for ln in block.splitlines() if ln.strip() and not ln.lstrip().startswith("#")]
        if lines:
            by_path[lines[0].strip()] = "\n".join(lines[1:])
    if "Cache-Control" in by_path.get("/*", ""):
        rep.error("public/_headers: do not set Cache-Control under /* (it would merge with the /assets/* rule)")
    assets = by_path.get("/assets/*", "")
    if "immutable" not in assets or "max-age=31536000" not in assets:
        rep.error("public/_headers: /assets/* must be cached for a year with immutable")
    if not any("X-Robots-Tag: noindex" in v for k, v in by_path.items() if "pages.dev" in k):
        rep.error("public/_headers: the *.pages.dev noindex rule is missing")


# 9. Project rules -------------------------------------------------------------------------------------------------
def check_project(rep: Report) -> None:
    pkg = load_json(ROOT / "package.json")
    if pkg.get("scripts", {}).get("build") != "vite build":
        rep.error('package.json: "build" must be exactly "vite build" (no Python or other steps on Cloudflare)')
    for dep in sorted(set(pkg.get("dependencies", {})) - ALLOWED_DEPS):
        rep.error(f"package.json: dependency {dep} is not in the approved list (plan Section 4.3)")
    for dep in sorted(set(pkg.get("devDependencies", {})) - ALLOWED_DEV_DEPS):
        rep.error(f"package.json: devDependency {dep} is not in the approved list (plan Section 4.3)")
    if not (ROOT / ".node-version").exists():
        rep.error(".node-version is missing")
    if (ROOT / "functions").exists():
        rep.error("functions/ exists: Pages Functions must not be used")
    if (PUBLIC / "_redirects").exists():
        rep.warn("public/_redirects exists: confirm it is needed (multi-page site, no SPA fallback)")


# 10. Limits, budgets, third-party requests ------------------------------------------------------------------------
def gz_size(path: Path) -> int:
    return len(gzip.compress(path.read_bytes(), compresslevel=9))


def check_limits(rep: Report, pages: list[seo.Page]) -> list[str]:
    notes: list[str] = []
    root = DIST if DIST.exists() else PUBLIC
    files = [p for p in root.rglob("*") if p.is_file()]
    if len(files) > MAX_FILES:
        rep.error(f"{rel(root)}: {len(files)} files exceeds the Pages limit of {MAX_FILES}")
    for f in files:
        if f.stat().st_size > MAX_FILE_BYTES:
            rep.error(f"{rel(f)}: larger than the Pages limit of 25 MiB")
    if files:
        biggest = max(files, key=lambda p: p.stat().st_size)
        notes.append(f"{rel(root)}: {len(files)} files, largest {rel(biggest)} ({biggest.stat().st_size // 1024} KB)")

    shots = SRC / "assets" / "img" / "screenshots"
    if shots.exists():
        for f in shots.glob("home-*.webp"):
            if f.stat().st_size > BUDGET_HERO_BYTES:
                rep.warn(f"{rel(f)}: {f.stat().st_size // 1024} KB exceeds the 150 KB hero image budget")

    share_images = [page.image_file for page in pages]
    for image in share_images:
        if not (PUBLIC / image).is_file():
            rep.error(f"public/{image} is missing. Run: npm run og")

    if not DIST.exists():
        notes.append("dist/ not found: run `npm run build`, then check again, to include the build output")
        return notes

    for name in ("_headers", "robots.txt", "404.html", *share_images):
        if not (DIST / name).exists():
            rep.error(f"dist/{name} is missing from the build output")

    assets_dir = DIST / "assets"
    js = list(assets_dir.glob("*.js")) if assets_dir.exists() else []
    css = list(assets_dir.glob("*.css")) if assets_dir.exists() else []
    js_gz = sum(gz_size(p) for p in js)
    css_gz = sum(gz_size(p) for p in css)
    notes.append(f"dist JS (all chunks) {js_gz / 1024:.1f} KB gzip, CSS {css_gz / 1024:.1f} KB gzip")
    if js_gz > BUDGET_JS_GZ:
        rep.warn(f"total JS is {js_gz / 1024:.1f} KB gzip (budget 100 KB): log the reason or trim")
    if css_gz > BUDGET_CSS_GZ:
        rep.warn(f"total CSS is {css_gz / 1024:.1f} KB gzip (budget 25 KB): log the reason or trim")

    external = re.compile(r"""(?:src|href|srcset)=["']\s*(?:https?:)?//""", re.I)
    for page in DIST.rglob("*.html"):
        for tag in re.findall(r"<(?:script|link|img|source|iframe|video|audio)\b[^>]*>", read(page)):
            if external.search(tag) and 'rel="canonical"' not in tag:
                rep.error(f"{rel(page)}: third-party request: {tag[:100]}")
    for sheet in css:
        if re.search(r"""url\(\s*["']?(?:https?:)?//|@import\s+["']?(?:https?:)?//""", read(sheet)):
            rep.error(f"{rel(sheet)}: third-party request in CSS")
    return notes


# ------------------------------------------------------------------------------------------------------------------
def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(errors="replace")
    parser = argparse.ArgumentParser(description="Pre-deploy release guard")
    parser.add_argument("--prelaunch", action="store_true", help="treat unresolved owner items as warnings")
    args = parser.parse_args()
    rep = Report(args.prelaunch)

    site = seo.load_site()
    if not {"homeTitle", "homeDescription"} <= set(site.get("seo", {})):
        print("ERROR: site.config.json needs seo.homeTitle and seo.homeDescription")
        return 1
    try:
        base, _ = seo.site_base(site)
    except ValueError:
        base = None  # reported by check_site
    pages = seo.load_pages(site, base)

    check_needs(rep, site)
    check_site(rep, site, base)
    check_forbidden(rep, site)
    check_alt(rep)
    check_shells(rep, site, base, pages)
    check_legal(rep, site)
    check_seo_files(rep, base, pages)
    check_headers(rep)
    check_project(rep)
    notes = check_limits(rep, pages)

    mode = "pre-launch" if args.prelaunch else "release"
    print(f"Investee release check ({mode} mode)")
    for page in pages:
        print(f"  {page.path:<20} {page.reason}")
    for note in notes:
        print(f"  note: {note}")
    if rep.warnings:
        print(f"\nWarnings ({len(rep.warnings)}):")
        for msg in rep.warnings:
            print(f"  - {msg}")
    if rep.errors:
        print(f"\nErrors ({len(rep.errors)}):")
        for msg in rep.errors:
            print(f"  - {msg}")
        print("\nRelease check FAILED.")
        return 1
    print("\nRelease check passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
