"""Compose public/og-image.png (1200 x 630) for link previews.

Content: the Investee brand mark (assets-source/brand, resized only, never redrawn) and the name "Investee"
set in Manrope ExtraBold, on the light-theme background. Colours are read from
src/styles/tokens.css. No claims, figures, ratings or other text.

Local tool only. Requires: Pillow (scripts/requirements.txt). Run: npm run og
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
MARK = ROOT / "assets-source" / "brand" / "investee_mark_on_light.png"
FONT = ROOT / "assets-source" / "fonts" / "Manrope-ExtraBold.ttf"
TOKENS = ROOT / "src" / "styles" / "tokens.css"
OUT = ROOT / "public" / "og-image.png"

WIDTH, HEIGHT = 1200, 630
MARK_HEIGHT = 230
GAP = 56
NAME = "Investee"
FONT_SIZE = 132


def read_token(name: str) -> tuple[int, int, int]:
    css = TOKENS.read_text(encoding="utf-8")
    match = re.search(rf"--{re.escape(name)}:\s*#([0-9a-fA-F]{{6}})\s*;", css)
    if not match:
        raise SystemExit(f"Token --{name} not found in tokens.css")
    value = match.group(1)
    return tuple(int(value[i : i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def main() -> int:
    for needed in (MARK, FONT, TOKENS):
        if not needed.exists():
            print(f"ERROR: missing {needed.relative_to(ROOT)}")
            return 1

    background = read_token("bg")
    ink = read_token("ink")

    canvas = Image.new("RGBA", (WIDTH, HEIGHT), background + (255,))

    mark = Image.open(MARK).convert("RGBA")
    mark_width = round(mark.width * MARK_HEIGHT / mark.height)
    mark = mark.resize((mark_width, MARK_HEIGHT), Image.Resampling.LANCZOS)

    font = ImageFont.truetype(str(FONT), FONT_SIZE)
    draw = ImageDraw.Draw(canvas)
    text_width = round(draw.textlength(NAME, font=font))

    group_width = mark_width + GAP + text_width
    left = (WIDTH - group_width) // 2
    top = (HEIGHT - MARK_HEIGHT) // 2

    canvas.alpha_composite(mark, (left, top))
    draw.text((left + mark_width + GAP, HEIGHT // 2), NAME, font=font, fill=ink + (255,), anchor="lm")

    OUT.parent.mkdir(exist_ok=True)
    canvas.convert("RGB").save(OUT, format="PNG", optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size // 1024} KB, {WIDTH}x{HEIGHT})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
