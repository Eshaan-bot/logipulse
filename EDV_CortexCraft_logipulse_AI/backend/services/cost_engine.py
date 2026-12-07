"""
Cost Engine — LogiPulse AI.

Converts delay risk into estimated financial exposure (₹).
Uses industry-specific base cost constants from config and
scales them by probability and priority multipliers.
"""

from typing import Dict, Any
from config import FINANCIAL_RISK


# ---------------------------------------------------------------------------
# Priority multipliers — critical cargo costs more when delayed
# ---------------------------------------------------------------------------
_PRIORITY_MULTIPLIER = {
    "critical": 2.0,
    "high":     1.5,
    "normal":   1.0,
    "low":      0.7,
}


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def calculate_financial_risk(
    industry: str,
    delay_risk_percent: float,
    priority: str = "normal",
) -> Dict[str, Any]:
    """
    Estimate business financial exposure for a given shipment.

    Parameters
    ----------
    industry           : str  (medicine / food / fragile)
    delay_risk_percent : float (0–100)
    priority           : str  (critical / high / normal / low)

    Returns
    -------
    dict with: financial_risk (₹), base_cost, risk_multiplier,
               breakdown
    """
    base_cost   = FINANCIAL_RISK.get(industry, 10_000)
    risk_factor = delay_risk_percent / 100.0
    priority_mult = _PRIORITY_MULTIPLIER.get(priority, 1.0)

    # Financial exposure = base cost × probability × priority multiplier
    exposure = base_cost * risk_factor * priority_mult

    return {
        "financial_risk":   round(exposure, 2),
        "base_cost":        base_cost,
        "risk_multiplier":  round(risk_factor * priority_mult, 3),
        "breakdown": {
            "base_industry_risk_inr":  base_cost,
            "delay_probability":       f"{delay_risk_percent:.1f}%",
            "priority_multiplier":     priority_mult,
            "estimated_exposure_inr":  round(exposure, 2),
        },
    }
