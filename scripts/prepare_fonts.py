"""Convert the Manrope static TTFs to subsetted WOFF2 for self-hosting.

Input : assets-source/fonts/Manrope-{Medium,SemiBold,Bold,ExtraBold}.ttf, OFL.txt
Output: public/fonts/Manrope-{500,600,700,800}.woff2, public/fonts/OFL.txt
Local tool only. Requires: fonttools, brotli.
"""
from pathlib import Path
import shutil
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-source" / "fonts"
OUT = ROOT / "public" / "fonts"

WEIGHTS = {
    "Manrope-Medium.ttf": 500,
    "Manrope-SemiBold.ttf": 600,
    "Manrope-Bold.ttf": 700,
    "Manrope-ExtraBold.ttf": 800,
}

# Basic Latin, Latin-1 Supplement, general punctuation, rupee sign, true minus, arrows.
UNICODES = (
    list(range(0x0020, 0x007F))
    + list(range(0x00A0, 0x0100))
    + [0x0131, 0x0152, 0x0153, 0x0160, 0x0161, 0x0178, 0x017D, 0x017E, 0x0192, 0x02C6, 0x02DC]
    + list(range(0x2010, 0x2016))  # hyphens and dashes
    + list(range(0x2018, 0x201F))  # curly quotes
    + [0x2020, 0x2021, 0x2022, 0x2026, 0x2030, 0x2032, 0x2033, 0x2039, 0x203A]
    + [0x20B9]  # ₹
    + [0x2122]  # ™
    + [0x2190, 0x2191, 0x2192, 0x2193]
    + [0x2212]  # true minus
)


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, weight in WEIGHTS.items():
        src = SRC / name
        if not src.exists():
            print(f"missing: {src}", file=sys.stderr)
            return 1
        options = subset.Options()
        options.flavor = "woff2"
        options.layout_features = ["*"]
        options.name_IDs = ["*"]
        options.notdef_outline = True
        options.hinting = False
        font = TTFont(str(src))
        subsetter = subset.Subsetter(options)
        subsetter.populate(unicodes=UNICODES)
        subsetter.subset(font)
        dest = OUT / f"Manrope-{weight}.woff2"
        font.flavor = "woff2"
        font.save(str(dest))
        print(f"{dest.relative_to(ROOT)}  {dest.stat().st_size / 1024:.1f} KB")
    shutil.copyfile(SRC / "OFL.txt", OUT / "OFL.txt")
    print("public/fonts/OFL.txt copied")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
