"""
Food Industry AI Model — Simulated ML predictor for LogiPulse AI.

Real-world food logistics priorities:
  - Temperature control (cold chain integrity)
  - Number of stops (contamination / delay exposure)
  - Wait time at loading docks
  - Perishability window vs ETA

The prediction function uses weighted scoring to mimic
a trained model without heavy ML dependencies.
"""

import random
from typing import Dict, Any


# ---------------------------------------------------------------------------
# Prediction entry point
# ---------------------------------------------------------------------------

def predict_food(features: Dict[str, Any]) -> Dict[str, Any]:
    """
    Simulate ML inference for a food shipment.

    Parameters
    ----------
    features : dict
        Output of ``feature_builder.build_food_features()``.

    Returns
    -------
    dict with keys: eta_minutes, delay_risk_percent, recommended_route,
                    confidence_score
    """
    temperature        = features.get("temperature_celsius", 4)   # target ≤ 4°C
    stop_count         = features.get("stop_count", 2)
    wait_time_minutes  = features.get("wait_time_minutes", 15)
    distance_km        = features.get("distance_km", 200)
    traffic_score      = features.get("traffic_score", 4)

    # --- Base ETA ---
    speed_kmh = max(35, 75 - (traffic_score * 3))
    base_eta  = (distance_km / speed_kmh) * 60
    # Add wait time per stop
    base_eta += stop_count * wait_time_minutes
    eta_minutes = int(base_eta)

    # --- Delay risk ---
    # Each stop adds +3% risk; temperature deviations add risk
    temp_risk    = max(0, (temperature - 4) * 3)   # every degree above 4°C adds 3%
    stop_risk    = stop_count * 3
    traffic_risk = traffic_score * 3
    delay_risk   = temp_risk + stop_risk + traffic_risk
    delay_risk   = min(max(delay_risk + random.uniform(-4, 4), 5), 95)

    # --- Route recommendation ---
    if stop_count == 0:
        route = "Direct Cold-Chain Express"
    elif temperature > 10:
        route = "Refrigerated Highway via Cold Hub"
    elif stop_count <= 2:
        route = "Multi-Stop Optimal Corridor"
    else:
        route = "Hub-and-Spoke Distribution Route"

    # --- Confidence ---
    confidence = 0.82 + (1 / max(stop_count + 1, 1)) * 0.12
    confidence = round(min(confidence + random.uniform(-0.03, 0.03), 0.98), 2)

    return {
        "eta_minutes":        eta_minutes,
        "delay_risk_percent": round(delay_risk, 1),
        "recommended_route":  route,
        "confidence_score":   confidence,
    }
