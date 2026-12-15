#!/usr/bin/env python3
"""Compute the WCAG 2.x contrast ratio of colour pairs.

Usage:
  contrast.py "#1a1a1a" "#ffffff"                  one pair (text, background)
  contrast.py "#1a1a1a:#ffffff" "#767676:#f5f5f5"  one or more text:background pairs

Accepted colours: #rgb, #rrggbb, rgb(r, g, b). A semi-transparent colour must
first be blended with its actual background: the contrast depends on what is
underneath.

Thresholds (WCAG 2.2):
  body text     >= 4.5  (1.4.3)
  large text    >= 3.0  (1.4.3: >= 24 px, or >= 18.66 px bold)
  UI component  >= 3.0  (1.4.11: button borders, focus ring, meaningful icons)
The ratio is never rounded up: 4.499 fails.
"""
import re
import sys

HEX = re.compile(r"#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})")
RGB = re.compile(r"rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*(?:,\s*([\d.]+%?)\s*)?\)")


def parse(color: str) -> tuple[int, int, int]:
    c = color.strip()
    m = HEX.fullmatch(c)
    if m:
        h = m.group(1)
        if len(h) == 3:
            h = "".join(ch * 2 for ch in h)
        return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
    m = RGB.fullmatch(c)
    if m:
        alpha = m.group(4)
        if alpha is not None:
            a = float(alpha.rstrip("%")) / (100 if alpha.endswith("%") else 1)
            if a < 1:
                raise ValueError(f"{c}: semi-transparent colour, blend it with its actual background first")
        rgb = tuple(int(v) for v in m.groups()[:3])
        if all(0 <= v <= 255 for v in rgb):
            return rgb
    raise ValueError(f"unrecognised colour: {color!r}")


def luminance(rgb: tuple[int, int, int]) -> float:
    def channel(v: int) -> float:
        s = v / 255
        return s / 12.92 if s <= 0.04045 else ((s + 0.055) / 1.055) ** 2.4

    r, g, b = (channel(v) for v in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def ratio(fg: tuple[int, int, int], bg: tuple[int, int, int]) -> float:
    hi, lo = sorted((luminance(fg), luminance(bg)), reverse=True)
    return (hi + 0.05) / (lo + 0.05)


def main(argv: list[str]) -> int:
    if len(argv) == 2 and ":" not in argv[0] and ":" not in argv[1]:
        pairs = [(argv[0], argv[1])]
    elif argv and all(":" in a for a in argv):
        pairs = [tuple(a.split(":", 1)) for a in argv]
    else:
        print(__doc__, file=sys.stderr)
        return 2

    def ok(r: float, threshold: float) -> str:
        return "yes" if r >= threshold else "NO"

    print(f"{'text':<12} {'background':<12} {'ratio':>7}  {'body 4.5':<9} {'large 3':<8} {'UI 3':<6}")
    status = 0
    for fg_s, bg_s in pairs:
        try:
            r = ratio(parse(fg_s), parse(bg_s))
        except ValueError as e:
            print(f"error: {e}", file=sys.stderr)
            status = 2
            continue
        shown = int(r * 100) / 100  # truncated, never rounded up
        print(f"{fg_s:<12} {bg_s:<12} {shown:>6.2f}:1  {ok(r, 4.5):<9} {ok(r, 3):<8} {ok(r, 3):<6}")
    return status


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
