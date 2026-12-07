"""
Industry Profiles — LogiPulse AI
Defines the per-industry weight profiles used by the route optimization engine.
Each profile biases the risk-adjusted cost function toward what matters most.
"""

from typing import Dict


# ── Profile keys map to algorithm cost weights ───────────────────────────────
# speed_weight:       importance of minimising ETA
# risk_weight:        importance of minimising DPI
# road_quality_weight: importance of smooth roads (fragile cargo)
# safety_weight:      importance of security/theft prevention
# reliability_weight: importance of guaranteed on-time delivery
#
# Values are relative weights; do NOT need to sum to 1.0

INDUSTRY_PROFILES: Dict[str, Dict[str, float]] = {
    "medicine": {
        "speed_weight":        0.30,
        "risk_weight":         0.25,
        "road_quality_weight": 0.10,
        "safety_weight":       0.15,
        "reliability_weight":  0.20,   # ← HIGHEST for medicine
        "description": "Time-critical — reliability and regulatory compliance first.",
        "priority":    "reliability",
    },
    "food": {
        "speed_weight":        0.40,   # ← HIGHEST for food (perishability)
        "risk_weight":         0.20,
        "road_quality_weight": 0.10,
        "safety_weight":       0.10,
        "reliability_weight":  0.20,
        "description": "Perishable cargo — speed to minimise spoilage.",
        "priority":    "speed",
    },
    "fragile": {
        "speed_weight":        0.15,
        "risk_weight":         0.20,
        "road_quality_weight": 0.40,   # ← HIGHEST for fragile (avoid vibration)
        "safety_weight":       0.15,
        "reliability_weight":  0.10,
        "description": "Damage-sensitive — smooth roads and careful handling.",
        "priority":    "road_quality",
    },
    "high_value": {
        "speed_weight":        0.10,
        "risk_weight":         0.20,
        "road_quality_weight": 0.10,
        "safety_weight":       0.45,   # ← HIGHEST for high-value (security)
        "reliability_weight":  0.15,
        "description": "High-security — theft prevention and safe corridors.",
        "priority":    "safety",
    },
    "general": {
        "speed_weight":        0.25,
        "risk_weight":         0.25,
        "road_quality_weight": 0.20,
        "safety_weight":       0.15,
        "reliability_weight":  0.15,
        "description": "Balanced optimisation across all factors.",
        "priority":    "balanced",
    },
}


def get_profile(industry: str) -> Dict[str, float]:
    """Return the weight profile for the given industry (defaults to general)."""
    return INDUSTRY_PROFILES.get(industry, INDUSTRY_PROFILES["general"])


def compute_edge_cost(
    base_distance: float,
    dpi:           float,
    road_quality:  float,   # 0–10 (10=perfect)
    safety_score:  float,   # 0–10 (10=safest)
    industry:      str,
) -> float:
    """
    Risk-adjusted edge cost for graph traversal.

    Combines distance with weighted penalties/bonuses based on industry profile.
    Higher cost = less preferred edge.
    """
    p = get_profile(industry)

    # Normalise inputs
    risk_penalty   = (dpi / 100.0)
    road_penalty   = 1.0 - (road_quality / 10.0)   # bad road → high penalty
    safety_penalty = 1.0 - (safety_score / 10.0)   # unsafe  → high penalty

    cost = base_distance * (
        1.0
        + p["risk_weight"]         * risk_penalty
        + p["road_quality_weight"] * road_penalty
        + p["safety_weight"]       * safety_penalty
    )
    return round(cost, 4)
