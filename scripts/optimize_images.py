"""Resize and convert brand images and screenshots. Never redraws or alters artwork.

Brand marks   : assets-source/brand/*.png          -> src/assets/img/*.webp (several widths)
Screenshots   : assets-source/screenshots/*.{png,jpg,jpeg,webp} -> src/assets/img/screenshots/*.webp
Public icons  : assets-source/favicons, assets-source/icons -> public/ (favicons, apple-touch-icon, manifest icons)
Manifest      : src/content/images.manifest.json (file name -> width/height) to prevent layout shift.
Local tool only. Requires: Pillow.
"""
from pathlib import Path
import json
import shutil

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-source"
IMG_OUT = ROOT / "src" / "assets" / "img"
SHOT_OUT = IMG_OUT / "screenshots"
PUBLIC = ROOT / "public"
MANIFEST = ROOT / "src" / "content" / "images.manifest.json"

# source file -> (output stem, widths)
BRAND = {
    "investee_mark_on_light.png": ("investee-mark-on-light", [160, 320, 640]),
    "investee_mark_on_dark.png": ("investee-mark-on-dark", [160, 320, 640]),
    "ayre_logo.png": ("app-icon-on-dark", [256, 512]),
    "ayre_logo_light.png": ("app-icon-on-light", [256, 512]),
}
SHOT_WIDTHS = [360, 720, 1080]
SHOT_EXT = {".png", ".jpg", ".jpeg", ".webp"}


def resized(im: Image.Image, width: int) -> Image.Image:
    if im.width <= width:
        return im.copy()
    height = round(im.height * width / im.width)
    return im.resize((width, height), Image.Resampling.LANCZOS)


def save_webp(im: Image.Image, dest: Path, quality: int = 86) -> tuple[int, int]:
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=quality, method=6)
    return im.size


def main() -> int:
    manifest: dict[str, dict[str, int]] = {}

    for src_name, (stem, widths) in BRAND.items():
        src = SRC / "brand" / src_name
        if not src.exists():
            print(f"missing: {src}")
            continue
        im = Image.open(src).convert("RGBA")
        for w in widths:
            out = IMG_OUT / f"{stem}-{w}.webp"
            size = save_webp(resized(im, w), out, quality=90)
            manifest[out.name] = {"width": size[0], "height": size[1]}
            print(f"{out.relative_to(ROOT)}  {size[0]}x{size[1]}  {out.stat().st_size / 1024:.1f} KB")

    shots_dir = SRC / "screenshots"
    for src in sorted(shots_dir.iterdir()) if shots_dir.exists() else []:
        if src.suffix.lower() not in SHOT_EXT:
            continue
        im = Image.open(src).convert("RGB")
        stem = src.stem.lower().replace(" ", "-").replace("_", "-")
        for w in SHOT_WIDTHS:
            out = SHOT_OUT / f"{stem}-{w}.webp"
            size = save_webp(resized(im, w), out, quality=82)
            manifest[f"screenshots/{out.name}"] = {"width": size[0], "height": size[1]}
            print(f"{out.relative_to(ROOT)}  {size[0]}x{size[1]}  {out.stat().st_size / 1024:.1f} KB")

    # Favicons and icons are copied/resized, never redrawn.
    PUBLIC.mkdir(exist_ok=True)
    (PUBLIC / "icons").mkdir(exist_ok=True)
    for name in ("favicon.png", "favicon-light.png", "favicon-dark.png"):
        shutil.copyfile(SRC / "favicons" / name, PUBLIC / name)
    icons = {
        "Icon-192.png": "icon-192.png",
        "Icon-512.png": "icon-512.png",
        "Icon-maskable-192.png": "icon-maskable-192.png",
        "Icon-maskable-512.png": "icon-maskable-512.png",
    }
    for src_name, out_name in icons.items():
        shutil.copyfile(SRC / "icons" / src_name, PUBLIC / "icons" / out_name)
    touch = Image.open(SRC / "icons" / "Icon-192.png").convert("RGBA")
    touch = touch.resize((180, 180), Image.Resampling.LANCZOS)
    touch.save(PUBLIC / "apple-touch-icon.png", "PNG", optimize=True)
    print("public favicons, icons/ and apple-touch-icon.png written")

    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print(f"{MANIFEST.relative_to(ROOT)} written ({len(manifest)} images)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
