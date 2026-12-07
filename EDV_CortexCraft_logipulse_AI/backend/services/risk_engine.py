"""
Risk Engine — LogiPulse AI  (v2 — DPI-based)

Public API:
    assess_risk(origin, destination, industry, traffic_index, weather_severity,
                historical_delay, route_distance, weather_data=None) -> dict

Internally calls:
    - algorithms.dpi_calculator.calculate_dpi
    - services.weather_service.get_weather_severity   (if weather_data absent)
    - models.industry_profiles.get_profile
"""

from typing import Dict, Any, Optional
from algorithms.dpi_calculator import calculate_dpi
from models.industry_profiles  import get_profile
from utils.logger import get_logger

logger = get_logger(__name__)


def assess_risk(
    *,
    origin:           str,
    destination:      str,
    industry:         str,
    traffic_index:    float,
    weather_severity: float,
    historical_delay: float,
    route_distance:   float,
    weather_data:     Optional[Dict[str, Any]] = None,
) -> Dict[str, Any]:
    """
    Full risk assessment returning DPI, label, industry-specific factors,
    financial exposure and mitigation advice.
    """
    logger.debug("Assessing risk: %s → %s  [%s]", origin, destination, industry)

    dpi_result = calculate_dpi(
        traffic_index    = traffic_index,
        weather_severity = weather_severity,
        historical_delay = historical_delay,
        route_distance   = route_distance,
        industry         = industry,
    )

    dpi       = dpi_result["dpi"]
    dpi_label = dpi_result["dpi_label"]
    profile   = get_profile(industry)

    financial_exposure = _financial_exposure(industry, dpi)
    on_time_probability = round(max(0, 100 - dpi * 0.85), 1)

    return {
        "dpi":                  dpi,
        "dpi_label":            dpi_label,
        "delay_risk_percent":   dpi,           # alias for backwards-compat
        "on_time_probability":  on_time_probability,
        "factor_scores":        dpi_result["factor_scores"],
        "industry":             industry,
        "industry_priority":    profile.get("priority", "balanced"),
        "financial_exposure":   financial_exposure,
        "mitigation_advice":    _mitigation(industry, dpi_label),
        "weather_input":        weather_data,
        "inputs": {
            "origin":           origin,
            "destination":      destination,
            "traffic_index":    traffic_index,
            "weather_severity": weather_severity,
            "historical_delay": historical_delay,
            "route_distance":   route_distance,
        },
    }


# ── Helpers ──────────────────────────────────────────────────────────────────

def _financial_exposure(industry: str, dpi: float) -> float:
    from config import FINANCIAL_RISK
    base = FINANCIAL_RISK.get(industry, 1_500)
    return round(base * (dpi / 100.0), 2)


_MITIGATIONS = {
    ("medicine", "critical"): "Activate emergency 3PL partner — notify hospital ICU immediately.",
    ("medicine", "high"):     "Dispatch backup cold-chain carrier; pre-clear destination customs.",
    ("medicine", "medium"):   "Pre-alert destination; monitor temperature probes every 15 min.",
    ("medicine", "low"):      "Standard protocol — GPS tracking active.",
    ("food",     "critical"): "Urgent: switch to direct cold-chain express, eliminate all stops.",
    ("food",     "high"):     "Reduce stops; increase refrigeration check frequency to 20 min.",
    ("food",     "medium"):   "Monitor temperature logs every 30 min; have backup cooling units ready.",
    ("food",     "low"):      "Standard refrigeration monitoring — on track.",
    ("fragile",  "critical"): "Re-route via low-vibration corridors; add air-ride suspension truck.",
    ("fragile",  "high"):     "Add extra shock-absorbent packaging; avoid highway overpasses.",
    ("fragile",  "medium"):   "Visual inspection at each waypoint; add foam padding.",
    ("fragile",  "low"):      "Handle-with-care stickers active; standard monitoring.",
}


def _mitigation(industry: str, label: str) -> str:
    key = (industry, label)
    return _MITIGATIONS.get(key, "Monitor shipment via GPS tracker; report anomalies immediately.")

