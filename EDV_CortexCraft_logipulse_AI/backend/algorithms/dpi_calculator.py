"""
DPI Calculator — Disruption Probability Index
Deterministic weighted scoring model (0–100 scale).

Formula:
    raw_score = Σ (weight_i × normalised_factor_i) × 100
    DPI = clip(raw_score × industry_multiplier, 0, 100)

Factors:
    traffic_index    — 0 (clear) → 10 (gridlock)
    weather_severity — 0 (clear) → 10 (extreme)
    historical_delay — 0 (perfect) → 100 (always delayed) %
    route_distance   — km (longer = more exposure)
    industry_type    — categorical multiplier
"""

from typing import Dict, Any
from config import DPI_WEIGHTS, DPI_BANDS, INDUSTRY_BASE_RISK


# ── Normalisation constants ──────────────────────────────────────────────────
_MAX_TRAFFIC  = 10.0   # worst-case traffic index
_MAX_WEATHER  = 10.0   # worst-case weather severity
_MAX_DELAY    = 100.0  # historical delay % (already 0–100)
_MAX_DISTANCE = 2000.0 # km — distance above this gets capped at 1.0


def calculate_dpi(
    *,
    traffic_index:    float,   # 0–10
    weather_severity: float,   # 0–10
    historical_delay: float,   # 0–100 (%)
    route_distance:   float,   # km
    industry:         str = "general",
) -> Dict[str, Any]:
    """
    Compute the Disruption Probability Index for a shipment.

    Returns
    -------
    {
        "dpi": float,          # 0–100
        "dpi_label": str,      # low | medium | high | critical
        "factor_scores": dict, # normalised contribution of each factor
        "raw_weighted": float  # pre-multiplier score
    }
    """
    # ── 1. Normalise each factor to [0, 1] ────────────────────────────────────
    n_traffic   = min(traffic_index    / _MAX_TRAFFIC,   1.0)
    n_weather   = min(weather_severity / _MAX_WEATHER,   1.0)
    n_delay     = min(historical_delay / _MAX_DELAY,     1.0)
    n_distance  = min(route_distance   / _MAX_DISTANCE,  1.0)
    # industry risk factor is 0–1 mapped from base multipliers
    industry_factor = _industry_to_factor(industry)

    # ── 2. Weighted sum ────────────────────────────────────────────────────────
    w = DPI_WEIGHTS
    raw = (
        w["traffic_index"]    * n_traffic   +
        w["weather_severity"] * n_weather   +
        w["historical_delay"] * n_delay     +
        w["route_distance"]   * n_distance  +
        w["industry_risk"]    * industry_factor
    )

    # ── 3. Apply industry multiplier & scale to 0–100 ─────────────────────────
    multiplier = INDUSTRY_BASE_RISK.get(industry, 1.0)
    dpi = round(min(raw * multiplier * 100, 100.0), 2)

    label = _label_from_dpi(dpi)

    factor_scores = {
        "traffic":   round(n_traffic   * w["traffic_index"]    * 100, 2),
        "weather":   round(n_weather   * w["weather_severity"] * 100, 2),
        "delay":     round(n_delay     * w["historical_delay"] * 100, 2),
        "distance":  round(n_distance  * w["route_distance"]   * 100, 2),
        "industry":  round(industry_factor * w["industry_risk"] * 100, 2),
    }

    return {
        "dpi":           dpi,
        "dpi_label":     label,
        "factor_scores": factor_scores,
        "raw_weighted":  round(raw, 4),
    }


def _industry_to_factor(industry: str) -> float:
    """Map an industry multiplier (1.0–1.4) to a 0–1 risk factor."""
    mult = INDUSTRY_BASE_RISK.get(industry, 1.0)
    # range is 1.0–1.4; normalise to 0–1
    return min((mult - 1.0) / 0.40, 1.0)


def _label_from_dpi(dpi: float) -> str:
    for label, (lo, hi) in DPI_BANDS.items():
        if lo <= dpi < hi:
            return label
    return "critical"
