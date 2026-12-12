"""Create the tirzepatide-fat-loss-results guide card (same template as make_tirzepatide_user_reports_card.py)."""
import sys
sys.path.insert(0, "scripts")
from make_tirzepatide_user_reports_card import make, CARDS  # noqa: E402

CFG = dict(
    badge="TRIAL DATA",
    title="Tirzepatide: The 75/25 Split",
    subtitle="SURMOUNT-1 DXA substudy · 160 participants · 72 weeks",
    lines=[
        "Fat loss −33.9%, lean −10.9% — and placebo",
        "lost weight in the identical 75/25 ratio.",
        "The drug changed the amount, not the mix.",
        "Strength was never measured in any trial.",
    ],
    out="public/images/guides/tirzepatide-fat-loss-results.png",
)

make(CFG)
