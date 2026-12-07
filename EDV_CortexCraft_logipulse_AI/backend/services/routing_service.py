"""
Routing Service — LogiPulse AI.

Generates route options and rationale text based on industry, priority,
and model output. In production, this would integrate with Google Maps /
OpenRouteService. For the hackathon it uses deterministic logic.
"""

from typing import Dict, Any, List


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def get_route_options(
    industry: str,
    origin: str,
    destination: str,
    features: Dict[str, Any],
    model_output: Dict[str, Any],
) -> List[Dict[str, Any]]:
    """
    Return 3 ranked route options for display on the frontend.

    Parameters
    ----------
    industry : str
    origin   : str
    destination : str
    features : dict  (from feature_builder)
    model_output : dict (from AI model)

    Returns
    -------
    list of dicts, each with: name, eta_minutes, risk_percent, score
    """
    base_eta  = model_output["eta_minutes"]
    base_risk = model_output["delay_risk_percent"]

    routes: List[Dict[str, Any]] = [
        {
            "rank":        1,
            "name":        model_output["recommended_route"],
            "eta_minutes": base_eta,
            "risk_percent": base_risk,
            "efficiency_score": _compute_efficiency(base_risk, base_eta),
            "recommended": True,
        },
        {
            "rank":        2,
            "name":        _alt_route_name(industry, 1),
            "eta_minutes": int(base_eta * 1.18),
            "risk_percent": round(base_risk * 0.75, 1),
            "efficiency_score": _compute_efficiency(base_risk * 0.75, base_eta * 1.18),
            "recommended": False,
        },
        {
            "rank":        3,
            "name":        _alt_route_name(industry, 2),
            "eta_minutes": int(base_eta * 0.88),
            "risk_percent": round(base_risk * 1.35, 1),
            "efficiency_score": _compute_efficiency(base_risk * 1.35, base_eta * 0.88),
            "recommended": False,
        },
    ]
    return routes


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

def _compute_efficiency(risk: float, eta: float) -> float:
    """
    Simple efficiency score (0–100): lower risk + lower ETA = higher score.
    """
    risk_factor = max(0, 100 - risk) / 100
    if eta <= 0:
        return 0.0
    # Normalise ETA on 0-300 min scale
    time_factor = max(0, 300 - eta) / 300
    score = (risk_factor * 0.6 + time_factor * 0.4) * 100
    return round(score, 1)


_ALT_ROUTES = {
    "medicine": [
        "State Highway (Backup Medical Lane)",
        "Expressway (Fastest — Higher Risk)",
    ],
    "food": [
        "Cold-Chain Distribution Hub via Ring Road",
        "Direct Express (Skip Intermediate Hub)",
    ],
    "fragile": [
        "Low-Vibration Bypass (Safer Surface)",
        "Expressway (Faster — Rougher Terrain)",
    ],
}

_DEFAULT_ALT = ["Secondary Route", "Economy Express Route"]


def _alt_route_name(industry: str, index: int) -> str:
    options = _ALT_ROUTES.get(industry, _DEFAULT_ALT)
    return options[index % len(options)]
