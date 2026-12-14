"""Download the official store badges from each store's own brand resources.

Output: src/assets/badges/{google-play,app-store}.{svg|png} and copies in assets-source/badges/.
Badges are used unmodified. Review each store's badge guidelines (size, clear space) before release.
Local tool only. Standard library only. Needs internet access.
"""
from pathlib import Path
import urllib.request

ROOT = Path(__file__).resolve().parent.parent
DEST = [ROOT / "src" / "assets" / "badges", ROOT / "assets-source" / "badges"]

SOURCES = {
    "google-play": "https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
    "app-store": "https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83",
}


def extension(data: bytes) -> str | None:
    head = data[:512].lstrip()
    if data.startswith(b"\x89PNG"):
        return "png"
    if head.startswith(b"<svg") or (head.startswith(b"<?xml") and b"<svg" in data[:2048]):
        return "svg"
    return None


def main() -> int:
    failed = False
    for d in DEST:
        d.mkdir(parents=True, exist_ok=True)
    for name, url in SOURCES.items():
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=30) as resp:
                data = resp.read()
        except Exception as exc:  # noqa: BLE001
            print(f"{name}: download failed ({exc})")
            failed = True
            continue
        ext = extension(data)
        if ext is None:
            print(f"{name}: unexpected content, not saved")
            failed = True
            continue
        for d in DEST:
            for old in d.glob(f"{name}.*"):
                old.unlink()
            (d / f"{name}.{ext}").write_bytes(data)
        print(f"{name}.{ext} saved ({len(data) / 1024:.1f} KB)")
    if failed:
        print("Some badges failed. Download them from the official store brand pages and save them as "
              "google-play.svg|png and app-store.svg|png in src/assets/badges/.")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
