"""Generate public/robots.txt and public/sitemap.xml from src/config/site.config.json.

Until siteUrl is a real URL (no [[NEEDS: …]]), robots.txt blocks everything and no sitemap is written.
Pages listed in NOINDEX_PAGES are excluded from the sitemap.
Local tool only. Standard library only.
"""
from pathlib import Path
import json
from datetime import date

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "src" / "config" / "site.config.json"
PUBLIC = ROOT / "public"

# Routes that exist (404.html is not a route).
PAGES = [
    "/",
    "/terms/",
    "/privacy/",
    "/risk-disclosure/",
    "/disclosures/",
    "/mitc/",
    "/investor-charter/",
    "/grievance/",
]
# Routes that carry <meta name="robots" content="noindex"; excluded from the sitemap.
# Legal pages stay here until none of their values is a [[NEEDS: …]] placeholder (M11); then remove the page
# from this list AND delete the noindex meta from its HTML shell.
NOINDEX_PAGES: list[str] = [p for p in PAGES if p != "/"]


def main() -> int:
    site = json.loads(CONFIG.read_text(encoding="utf-8"))
    url = str(site.get("siteUrl", "")).strip()
    PUBLIC.mkdir(exist_ok=True)

    if not url or "[[NEEDS:" in url:
        (PUBLIC / "robots.txt").write_text("User-agent: *\nDisallow: /\n", encoding="utf-8")
        sitemap = PUBLIC / "sitemap.xml"
        if sitemap.exists():
            sitemap.unlink()
        print("siteUrl not set: wrote blocking robots.txt, no sitemap.xml")
        return 0

    base = url.rstrip("/")
    (PUBLIC / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\n\nSitemap: {base}/sitemap.xml\n", encoding="utf-8"
    )
    today = date.today().isoformat()
    entries = "".join(
        f"  <url>\n    <loc>{base}{p}</loc>\n    <lastmod>{today}</lastmod>\n  </url>\n"
        for p in PAGES
        if p not in NOINDEX_PAGES
    )
    (PUBLIC / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        f"{entries}</urlset>\n",
        encoding="utf-8",
    )
    print(f"wrote robots.txt and sitemap.xml for {base}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
