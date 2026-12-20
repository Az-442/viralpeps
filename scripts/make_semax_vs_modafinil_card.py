"""Semax vs Modafinil card — same template as the rest of the guide cards."""
from PIL import Image, ImageDraw, ImageFont
import os

COMPOUND = "Semax vs Modafinil"
VIAL_PATH = "public/images/compounds/semax-vial.png"
OUTPUT_PATH = "public/images/guides/semax-vs-modafinil.png"
DESCRIPTION_LINES = [
    "One is a peptide with rat mechanism and Russian",
    "patient trials. One is a prescribed wakefulness drug",
    "with healthy-volunteer meta-analysis.",
    "No trial has ever run them against each other.",
]

font_dir = "/System/Library/Fonts"
helvetica = os.path.join(font_dir, "Helvetica.ttc")
if os.path.exists(helvetica):
    title_font = ImageFont.truetype(helvetica, 54, index=1)
    subtitle_font = ImageFont.truetype(helvetica, 30)
    badge_font = ImageFont.truetype(helvetica, 14)
    body_font = ImageFont.truetype(helvetica, 20)
    small_font = ImageFont.truetype(helvetica, 16)
else:
    title_font = subtitle_font = badge_font = body_font = small_font = ImageFont.load_default()

card_w, card_h = 1200, 675
BLUE = (37, 99, 235)

card = Image.new("RGB", (card_w, card_h), (255, 255, 255))
draw = ImageDraw.Draw(card)

for y in range(card_h):
    t = y / card_h
    r = int(37 + (17 - 37) * t)
    g = int(99 + (24 - 99) * t)
    b = int(235 + (39 - 235) * t)
    draw.line([(0, y), (card_w, y)], fill=(r, g, b))

draw.rounded_rectangle([70, 60, 250, 96], radius=18, fill=(255, 255, 255))
draw.text((84, 70), "RESEARCH GUIDE", font=badge_font, fill=BLUE)

draw.text((70, 130), COMPOUND, font=title_font, fill=(255, 255, 255))
draw.text((70, 200), "Two Routes to the", font=subtitle_font, fill=(219, 234, 254))
draw.text((70, 242), "Same Complaint", font=subtitle_font, fill=(219, 234, 254))

y = 330
for line in DESCRIPTION_LINES:
    draw.text((70, y), line, font=body_font, fill=(219, 234, 254))
    y += 32

draw.text((70, 600), "viralpeps.co.uk  ·  research use only", font=small_font, fill=(147, 197, 253))

if os.path.exists(VIAL_PATH):
    vial = Image.open(VIAL_PATH).convert("RGBA")
    max_h = 420
    ratio = max_h / vial.height
    vial = vial.resize((int(vial.width * ratio), max_h), Image.LANCZOS)
    card.paste(vial, (card_w - vial.width - 60, (card_h - vial.height) // 2), vial)

os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
card.save(OUTPUT_PATH, "PNG")
print("wrote", OUTPUT_PATH, card.size)
