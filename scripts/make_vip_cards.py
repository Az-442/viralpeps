"""Create VIP guide cards (blue template, from create_guide_image.py)."""
from PIL import Image, ImageDraw, ImageFont
import os

FONT_DIR = "/System/Library/Fonts"
HELV = os.path.join(FONT_DIR, "Helvetica.ttc")

CARD_W, CARD_H = 1200, 675
BLUE = (37, 99, 235)
TEXT_X = 60
TEXT_MAX_W = 600          # hard cap on the text column
VIAL_H = 430

CARDS = [
    dict(
        badge="RESEARCH GUIDE",
        title="Vasoactive Intestinal Peptide",
        subtitle="28 residues · C-terminal amide · VPAC1 / VPAC2",
        lines=[
            "The formula is public and two UK vendors still",
            "publish it wrong. The sequence is in UniProt,",
            "the largest human trial was negative, and the",
            "blood half-life is about two minutes.",
        ],
        out="public/images/guides/vip-research-guide.png",
    ),
    dict(
        badge="UK PRICE GUIDE",
        title="VIP Price Per mg",
        subtitle="16 listings · £2.90 to £11.00 per mg",
        lines=[
            "Two dosage bands: 5 mg and 10 mg. The 5 mg",
            "median costs 78% more per milligram than the",
            "10 mg median — and the cheapest sticker is",
            "not the cheapest milligram.",
        ],
        out="public/images/guides/vip-uk-price-guide.png",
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

    # vial first, so text is never painted under it
    vial_path = "public/images/compounds/vip-vial.png"
    if os.path.exists(vial_path):
        v = Image.open(vial_path).convert("RGBA")
        w = int(v.width * (VIAL_H / v.height))
        v = v.resize((w, VIAL_H), Image.LANCZOS)
        card.paste(v, (CARD_W - w - 60, (CARD_H - VIAL_H) // 2), v)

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

    # badge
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
