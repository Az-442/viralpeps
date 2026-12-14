"""Mazdutide fat-loss-results card — same template as the rest of the guide cards."""
from PIL import Image, ImageDraw, ImageFont
import os

COMPOUND = "Mazdutide"
VIAL_PATH = "public/images/compounds/mazdutide-vial.png"
OUTPUT_PATH = "public/images/guides/mazdutide-fat-loss-results.png"
DESCRIPTION_LINES = [
    "The dual GLP-1/glucagon agonist, read by",
    "estimand. The US phase 2 reached 18.1% at",
    "16 mg - and a fifth of participants stopped",
    "there. No trial has published a fat-mass",
    "measurement. Every number here is weight.",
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

# Same blue gradient as the other guide cards
for y in range(card_h):
    t = y / card_h
    r = int(37 + (17 - 37) * t)
    g = int(99 + (24 - 99) * t)
    b = int(235 + (39 - 235) * t)
    draw.line([(0, y), (card_w, y)], fill=(r, g, b))

# Badge
draw.rounded_rectangle([70, 60, 250, 96], radius=18, fill=(255, 255, 255))
draw.text((84, 70), "RESEARCH GUIDE", font=badge_font, fill=BLUE)

# Title
draw.text((70, 130), COMPOUND, font=title_font, fill=(255, 255, 255))
draw.text((70, 200), "Fat Loss: What the Trials", font=subtitle_font, fill=(219, 234, 254))
draw.text((70, 242), "Weighed, and Never Measured", font=subtitle_font, fill=(219, 234, 254))

# Description
y = 330
for line in DESCRIPTION_LINES:
    draw.text((70, y), line, font=body_font, fill=(219, 234, 254))
    y += 32

# Footer
draw.text((70, 600), "viralpeps.co.uk  ·  research use only", font=small_font, fill=(147, 197, 253))

# Vial, right side
if os.path.exists(VIAL_PATH):
    vial = Image.open(VIAL_PATH).convert("RGBA")
    max_h = 420
    ratio = max_h / vial.height
    vial = vial.resize((int(vial.width * ratio), max_h), Image.LANCZOS)
    card.paste(vial, (card_w - vial.width - 60, (card_h - vial.height) // 2), vial)

os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
card.save(OUTPUT_PATH, "PNG")
print("wrote", OUTPUT_PATH, card.size)
