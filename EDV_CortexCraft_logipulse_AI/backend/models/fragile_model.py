"""
Fragile Goods Industry AI Model — Simulated ML predictor for LogiPulse AI.

Real-world fragile-goods logistics priorities:
  - Road quality (potholes, highway vs dirt road)
  - Vibration exposure (truck type, suspension)
  - Slope / terrain (mountain vs flat)
  - Packaging adequacy

The prediction function uses weighted scoring to mimic
a trained model without heavy ML dependencies.
"""

import random
from typing import Dict, Any


# ---------------------------------------------------------------------------
# Prediction entry point
# ---------------------------------------------------------------------------

def predict_fragile(features: Dict[str, Any]) -> Dict[str, Any]:
    """
    Simulate ML inference for a fragile-goods shipment.

    Parameters
    ----------
    features : dict
        Output of ``feature_builder.build_fragile_features()``.

    Returns
    -------
    dict with keys: eta_minutes, delay_risk_percent, recommended_route,
                    confidence_score
    """
    road_quality    = features.get("road_quality_score", 7)  # 0-10 (10 = perfect)
    vibration_risk  = features.get("vibration_score", 5)     # 0-10 (10 = extreme)
    slope_factor    = features.get("slope_factor", 2)         # 0-10 (10 = steep)
    distance_km     = features.get("distance_km", 300)
    traffic_score   = features.get("traffic_score", 4)

    # --- Base ETA ---
    # Fragile shipments travel ~15% slower for safety
    speed_kmh = max(25, 65 - (traffic_score * 3) - (10 - road_quality) * 2)
    base_eta  = (distance_km / speed_kmh) * 60 * 1.15   # +15% safety buffer
    eta_minutes = int(base_eta)

    # --- Delay risk ---
    road_risk      = (10 - road_quality) * 3     # bad roads → higher risk
    vibration_risk_val = vibration_risk * 2
    slope_risk     = slope_factor * 1.5
    delay_risk     = road_risk + vibration_risk_val + slope_risk
    delay_risk     = min(max(delay_risk + random.uniform(-4, 4), 5), 95)

    # --- Route recommendation ---
    if road_quality >= 8 and vibration_risk <= 3:
        route = "Premium Highway (Smooth Surface)"
    elif slope_factor >= 7:
        route = "Valley Bypass (Avoid Mountain Passes)"
    elif vibration_risk >= 7:
        route = "Low-Vibration Expressway"
    else:
        route = "Standard Route with Handle-With-Care Protocol"

    # --- Confidence ---
    # Better road data → higher confidence
    confidence = 0.78 + (road_quality / 10) * 0.15
    confidence = round(min(confidence + random.uniform(-0.03, 0.03), 0.97), 2)

    return {
        "eta_minutes":        eta_minutes,
        "delay_risk_percent": round(delay_risk, 1),
        "recommended_route":  route,
        "confidence_score":   confidence,
    }
