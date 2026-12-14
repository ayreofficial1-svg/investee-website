"""Create branded 1200 × 630 social cards for the homepage and legal pages.

Requires Pillow (scripts/requirements.txt). Run locally with npm run og.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

from generate_seo_files import OG_HEIGHT, OG_WIDTH, PUBLIC, ROOT, load_pages, load_site

MARK = ROOT / "assets-source" / "brand" / "investee_mark_on_light.png"
FONTS = ROOT / "assets-source" / "fonts"
TOKENS = ROOT / "src" / "styles" / "tokens.css"

WIDTH, HEIGHT = OG_WIDTH, OG_HEIGHT


def read_palette() -> dict[str, str]:
    css = TOKENS.read_text(encoding="utf-8")
    return {
        name: f"#{value}"
        for name, value in re.findall(r"--([\w-]+):\s*#([0-9a-fA-F]{6})\s*;", css)
    }


def font(weight: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / f"Manrope-{weight}.ttf"), size)


def wrap_text(
    text: str, draw: ImageDraw.ImageDraw, face: ImageFont.FreeTypeFont, width: int
) -> str:
    lines: list[str] = []
    line = ""
    for word in text.split():
        next_line = f"{line} {word}" if line else word
        if line and draw.textlength(next_line, font=face) > width:
            lines.append(line)
            line = word
        else:
            line = next_line
    if line:
        lines.append(line)
    return "\n".join(lines)


def draw_stage(canvas: Image.Image, palette: dict[str, str], home: bool) -> None:
    stage_width, stage_height = 374, 496
    panel = Image.new("RGB", (stage_width, stage_height), palette["raised"])
    panel_draw = ImageDraw.Draw(panel)
    panel_draw.polygon(
        [(0, 376), (stage_width, 271), (stage_width, stage_height), (0, stage_height)],
        fill=palette["mast"],
    )
    panel_draw.line([(0, 376), (stage_width, 271)], fill=palette["rule"], width=2)

    if home:
        # A simple overview of the app, with no mock prices or market data.
        label = font("Bold", 25)
        for index, title in enumerate(("Stock ideas", "Weekly Report", "Learn")):
            top = 88 + 103 * index
            left = 35 + 12 * index
            panel_draw.rounded_rectangle(
                (left, top, left + 256, top + 77),
                radius=18,
                fill=palette["surface"],
                outline=palette["border"],
                width=2,
            )
            panel_draw.rounded_rectangle(
                (left + 20, top + 24, left + 46, top + 50),
                radius=7,
                fill=palette["highlight"] if index == 0 else palette["mast"],
            )
            panel_draw.text(
                (left + 62, top + 37), title, font=label, fill=palette["accent"], anchor="lm"
            )
    else:
        panel_draw.rounded_rectangle(
            (88, 117, 263, 367), radius=24, fill=palette["mast"], outline=palette["rule"], width=2
        )
        panel_draw.rounded_rectangle(
            (105, 97, 280, 350), radius=24, fill=palette["surface"], outline=palette["rule"], width=2
        )
        panel_draw.polygon([(132, 135), (197, 122), (197, 141), (132, 154)], fill=palette["highlight"])
        for row, width in enumerate((122, 102, 113, 72)):
            top = 180 + row * 32
            panel_draw.rounded_rectangle(
                (132, top, 132 + width, top + 6), radius=3, fill=palette["mast"]
            )

    panel_mask = Image.new("L", (stage_width, stage_height), 0)
    ImageDraw.Draw(panel_mask).rounded_rectangle(
        (0, 0, stage_width - 1, stage_height - 1), radius=48, fill=255
    )
    canvas.paste(panel, (750, 67), panel_mask)


def render_card(
    name: str,
    mark: Image.Image,
    title: str,
    description: str,
    palette: dict[str, str],
    *,
    home: bool,
) -> Image.Image:
    canvas = Image.new("RGB", (WIDTH, HEIGHT), palette["bg"])
    draw_stage(canvas, palette, home)
    draw = ImageDraw.Draw(canvas)

    canvas.paste(mark, (74, 73), mark)
    draw.text((74 + mark.width + 13, 95), name, font=font("ExtraBold", 34), fill=palette["accent"], anchor="lm")

    draw.text(
        (74, 166),
        "MARKET RESEARCH" if home else "LEGAL INFORMATION",
        font=font("ExtraBold", 20),
        fill=palette["accent"],
    )
    heading_face = font("ExtraBold", 81 if home else 65)
    heading = wrap_text(title, draw, heading_face, 630)
    position = (71, 207)
    draw.multiline_text(position, heading, font=heading_face, spacing=4, fill=palette["ink"])

    # Use the rendered text height so even the longest legal title leaves room for its summary.
    title_bottom = draw.multiline_textbbox(position, heading, font=heading_face, spacing=4)[3]
    description_face = font("SemiBold", 27)
    body = wrap_text(description, draw, description_face, 590)
    draw.multiline_text((75, title_bottom + 24), body, font=description_face, spacing=7, fill=palette["muted"])
    return canvas


def main() -> int:
    site = load_site()
    name = site["name"]
    palette = read_palette()
    with Image.open(MARK) as source_mark:
        mark = source_mark.convert("RGBA")
        mark.thumbnail((65, 43), Image.Resampling.LANCZOS)

    for page in load_pages(site, None):
        if page.home:
            title = "Stock ideas with context."
            description = "Research on Indian stocks, weekly reports and short market lessons."
        else:
            title = page.title.removesuffix(f" — {name}")
            description = page.share_summary or page.description
        canvas = render_card(name, mark, title, description, palette, home=page.home)
        output = PUBLIC / page.image_file
        output.parent.mkdir(parents=True, exist_ok=True)
        canvas.save(output, format="PNG", optimize=True)
        print(f"wrote {output.relative_to(ROOT)} ({output.stat().st_size // 1024} KB, {WIDTH}x{HEIGHT})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
