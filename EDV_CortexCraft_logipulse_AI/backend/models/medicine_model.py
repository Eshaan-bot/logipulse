"""
Medicine Industry AI Model — Simulated ML predictor for LogiPulse AI.

Real-world medicine logistics priorities:
  - Emergency scoring (patient-critical cargo)
  - Hospital proximity (last-mile urgency)
  - Traffic impact on ETA
  - Cold-chain feasibility

The prediction function is deterministic-but-realistic:
it uses weighted scoring instead of a trained model so the
app works offline during the hackathon without any heavy ML
dependencies, while producing believable, industry-sensible outputs.
"""

import random
from typing import Dict, Any


# ---------------------------------------------------------------------------
# Prediction entry point
# ---------------------------------------------------------------------------

def predict_medicine(features: Dict[str, Any]) -> Dict[str, Any]:
    """
    Simulate ML inference for a medicine shipment.

    Parameters
    ----------
    features : dict
        Output of ``feature_builder.build_medicine_features()``.

    Returns
    -------
    dict with keys: eta_minutes, delay_risk_percent, recommended_route,
                    confidence_score
    """
    traffic_score    = features.get("traffic_score", 5)       # 0-10 (10 = worst)
    hospital_dist    = features.get("hospital_distance_km", 10)
    emergency_score  = features.get("emergency_score", 5)      # 0-10 (10 = critical)
    distance_km      = features.get("distance_km", 500)

    # --- Base ETA calculation ---
    # Assume average speed 60 km/h, degraded by traffic
    speed_kmh = max(30, 80 - (traffic_score * 4))
    base_eta  = (distance_km / speed_kmh) * 60  # minutes

    # Emergency shipments get priority lanes → up to 20% faster
    if emergency_score >= 8:
        base_eta *= 0.80
    elif emergency_score >= 5:
        base_eta *= 0.92

    eta_minutes = int(base_eta)

    # --- Delay risk ---
    # Higher traffic and lower emergency score → higher delay risk
    delay_risk = (traffic_score * 4) + (10 - emergency_score) * 2
    delay_risk = min(max(delay_risk + random.uniform(-3, 3), 5), 95)

    # --- Route recommendation ---
    if emergency_score >= 8:
        route = "Highway + Emergency Corridor"
    elif hospital_dist <= 5:
        route = "City Fast-Track + Hospital Lane"
    elif traffic_score <= 4:
        route = "National Highway (Low-Traffic Window)"
    else:
        route = "Bypass Route via Ring Road"

    # --- Confidence ---
    # More inputs → higher confidence; emergency context always reliable
    confidence = 0.85 + (emergency_score / 10) * 0.10
    confidence = round(min(confidence + random.uniform(-0.03, 0.03), 0.99), 2)

    return {
        "eta_minutes":        eta_minutes,
        "delay_risk_percent": round(delay_risk, 1),
        "recommended_route":  route,
        "confidence_score":   confidence,
    }
