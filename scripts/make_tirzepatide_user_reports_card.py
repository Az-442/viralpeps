"""Create the tirzepatide user-reports guide card (same template as make_vip_cards.py)."""
from PIL import Image, ImageDraw, ImageFont
import os

FONT_DIR = "/System/Library/Fonts"
HELV = os.path.join(FONT_DIR, "Helvetica.ttc")

CARD_W, CARD_H = 1200, 675
BLUE = (37, 99, 235)
TEXT_X = 60
TEXT_MAX_W = 600
VIAL_H = 430

CARDS = [
    dict(
        badge="USER REPORTS",
        title="Tirzepatide: What Users Report",
        subtitle="410,198 posts · 67,008 self-reported users",
        lines=[
            "43.5% described a side effect. That is a",
            "share of people who posted, not a rate.",
            "And the muscle data users argue about",
            "was measured: 4.67 kg vs 3.57 kg.",
        ],
        out="public/images/guides/tirzepatide-user-reports.png",
    ),
]


def make(cfg):
    card = Image.new("RGB", (CARD_W, CARD_H), (255, 255, 255))
    d = ImageDraw.Draw(card)

    for y in range(CARD_H):
        r = y / CARD_H
        d.line([(0, y), (CARD_W, y)],
               fill=(int(245 - r * 15), int(248 - r * 15), int(255 - r * 15)))

    d.ellipse([-80, -80, 250, 250], fill=(230, 240, 255))
    d.ellipse([CARD_W - 180, CARD_H - 180, CARD_W + 80, CARD_H + 80], fill=(230, 240, 255))

    vial_path = "public/images/compounds/tirzepatide-vial.png"
    if os.path.exists(vial_path):
        v = Image.open(vial_path).convert("RGBA")
        w = int(v.width * (VIAL_H / v.height))
        v = v.resize((w, VIAL_H), Image.LANCZOS)
        card.paste(v, (CARD_W - w - 60, (CARD_H - VIAL_H) // 2), v)
    else:
        print("WARN vial missing:", vial_path)

    badge_font = ImageFont.truetype(HELV, 14)
    body_font = ImageFont.truetype(HELV, 20)

    def fit(text, start, index, min_size):
        size = start
        while size > min_size:
            f = ImageFont.truetype(HELV, size, index=index)
            if d.textlength(text, font=f) <= TEXT_MAX_W:
                return f
            size -= 2
        return ImageFont.truetype(HELV, size, index=index)

    bw = d.textlength(cfg["badge"], font=badge_font)
    d.rounded_rectangle([TEXT_X, 56, TEXT_X + bw + 32, 92], radius=18, fill=BLUE)
    d.text((TEXT_X + 16, 66), cfg["badge"], font=badge_font, fill=(255, 255, 255))

    tfont = fit(cfg["title"], 54, 1, 26)
    d.text((TEXT_X, 118), cfg["title"], font=tfont, fill=(15, 23, 42))

    sfont = fit(cfg["subtitle"], 28, 0, 18)
    d.text((TEXT_X, 118 + tfont.size + 22), cfg["subtitle"], font=sfont, fill=(71, 85, 105))

    y = 118 + tfont.size + 22 + sfont.size + 48
    for line in cfg["lines"]:
        d.text((TEXT_X, y), line, font=body_font, fill=(51, 65, 85))
        y += 34

    card.save(cfg["out"], "PNG")
    print("wrote", cfg["out"], card.size, "title size", tfont.size)


for c in CARDS:
    make(c)
