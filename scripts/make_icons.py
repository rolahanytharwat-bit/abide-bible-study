"""Generate ABIDE brand icons (pure Pillow, no external assets)."""
from PIL import Image, ImageDraw
import math, os

OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'icons')
os.makedirs(OUT, exist_ok=True)

FOREST = (29, 58, 46)
FOREST_LIGHT = (42, 74, 58)
GOLD = (194, 164, 107)
GOLD_SOFT = (222, 201, 158)
IVORY = (247, 243, 234)


def leaf(draw, cx, cy, length, width, angle, color):
    """Draw a filled leaf as a rotated ellipse-like polygon."""
    pts = []
    steps = 40
    for i in range(steps + 1):
        t = i / steps * math.pi
        x = length * math.cos(t)
        y = width * math.sin(t) * math.sin(t) * (1 if math.cos(t) > 0 else 1)
        # pointed at both ends
        y = width * math.sin(t) * (math.sin(t / 2) ** 0.8)
        rx = cx + x * math.cos(angle) - y * math.sin(angle)
        ry = cy + x * math.sin(angle) + y * math.cos(angle)
        pts.append((rx, ry))
    for t in [i / steps * math.pi for i in range(steps, -1, -1)]:
        x = length * math.cos(t)
        y = -width * math.sin(t) * (math.sin(t / 2) ** 0.8)
        rx = cx + x * math.cos(angle) - y * math.sin(angle)
        ry = cy + x * math.sin(angle) + y * math.cos(angle)
        pts.append((rx, ry))
    draw.polygon(pts, fill=color)


def build(size, maskable=False):
    S = 1024
    img = Image.new('RGB', (S, S), FOREST)
    d = ImageDraw.Draw(img, 'RGBA')

    # soft radial glow
    glow = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-260, -340, S + 260, S + 120), fill=(255, 244, 214, 22))
    img = Image.alpha_composite(img.convert('RGBA'), glow).convert('RGB')
    d = ImageDraw.Draw(img, 'RGBA')

    pad = 0.20 if maskable else 0.135
    cx = S / 2
    base = S * (0.70 if maskable else 0.745)
    top = S * (0.33 if maskable else 0.275)

    # circular hairline frame
    if not maskable:
        r = S * 0.355
        d.ellipse((cx - r, cx - r, cx + r, cx + r), outline=GOLD + (70,), width=max(2, S // 340))

    # main vine stem
    stem_w = max(6, int(S * 0.013))
    d.line([(cx, base), (cx, top + S * 0.055)], fill=GOLD, width=stem_w, joint='curve')
    # slight taper via overlay lines
    d.line([(cx, base), (cx, base - S * 0.02)], fill=GOLD_SOFT, width=max(2, stem_w // 2))

    # branches + leaves (three pairs)
    nodes = [(0.50, 0.88), (0.405, 0.425), (0.30, 0.33)]
    for i, (t, ang) in enumerate(nodes):
        y = base - (base - top) * (0.18 + i * 0.27)
        spread = S * (0.135 - i * 0.012)
        lift = S * (0.075 - i * 0.008)
        for sign in (-1, 1):
            x2 = cx + sign * spread
            y2 = y - lift
            d.line([(cx, y), (x2, y2)], fill=GOLD, width=max(4, int(stem_w * 0.72)), joint='curve')
            leaf(d, x2, y2, S * 0.085, S * 0.042, math.radians(-32 * sign if sign > 0 else 180 + 32), GOLD_SOFT + (235,))

    # top leaves
    leaf(d, cx, top + S * 0.015, S * 0.082, S * 0.040, math.radians(-90), GOLD)
    leaf(d, cx - S * 0.028, top + S * 0.075, S * 0.070, S * 0.034, math.radians(-150), GOLD_SOFT + (220,))
    leaf(d, cx + S * 0.028, top + S * 0.075, S * 0.070, S * 0.034, math.radians(-30), GOLD_SOFT + (220,))

    # roots / ground line
    d.line([(cx - S * 0.13, base), (cx + S * 0.13, base)], fill=GOLD + (150,), width=max(3, int(stem_w * 0.6)))
    for dx in (-0.075, 0.0, 0.075):
        d.arc((cx + dx * S - S * 0.035, base, cx + dx * S + S * 0.035, base + S * 0.05), 200, 340, fill=GOLD + (120,), width=max(3, int(stem_w * 0.5)))

    # small berries
    for (bx, by) in [(cx - 0.095, base - 0.32), (cx + 0.102, base - 0.50)]:
        rr = S * 0.008
        d.ellipse((bx * S - rr, by * S - rr, bx * S + rr, by * S + rr), fill=GOLD)

    img = img.resize((size, size), Image.LANCZOS)
    return img


for size in (192, 512, 1024):
    build(size).save(os.path.join(OUT, f'icon-{size}.png'), optimize=True)
build(512, maskable=True).save(os.path.join(OUT, 'icon-maskable-512.png'), optimize=True)
build(180).save(os.path.join(OUT, 'apple-touch-icon.png'), optimize=True)

# Favicon with transparent-ish rounded corners is not needed; SVG mark is used.
print('icons written to', OUT)
