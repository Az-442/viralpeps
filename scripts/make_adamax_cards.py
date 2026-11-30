"""Adamax Class C guide cards (1200x675). Reuses the canonical template + real product photos."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__))))
from batch_generate_guide_cards import draw_guide_card

CARDS = [
    {
        "compound": "Adamax",
        "vial_paths": ["public/images/products/revexa/adamax-10mg.webp"],
        "output_path": "public/images/guides/adamax-research-guide.png",
        "description_lines": [
            "A ~1032 Da adamantyl Semax analogue with no",
            "CAS and no PubChem record — the formula that",
            "does not compute, and the 984 vs 1032 trap.",
        ],
        "badge_text": "Research Guide",
        "subtitle_text": "Identity, Mechanism & Evidence",
    },
    {
        "compound": "Adamax",
        "vial_paths": ["public/images/products/vialverse/adamax.webp"],
        "output_path": "public/images/guides/adamax-uk-price-guide.png",
        "description_lines": [
            "Ten UK listings, £4.30 to £10.00 per mg.",
            "Why the 10 mg band is tight, why a 5 mg vial",
            "costs more, and what a fair price looks like.",
        ],
        "badge_text": "Price Guide",
        "subtitle_text": "UK Cost Per Milligram",
    },
]

if __name__ == "__main__":
    for c in CARDS:
        print(draw_guide_card(**c))
