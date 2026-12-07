"""
Feature Builder Service — LogiPulse AI.

Constructs the feature dictionary that each industry AI model expects.
Each builder:
  1. Reads the raw PredictionRequest fields
  2. Derives/estimates missing values from sensible defaults
  3. Adds cross-cutting features (traffic, distance) used by all models
"""

import random
from typing import Dict, Any


# ---------------------------------------------------------------------------
# Cross-cutting helpers
# ---------------------------------------------------------------------------

def _estimate_distance(origin: str, destination: str) -> float:
    """
    Heuristic distance estimator.
    In production this would call a Maps API.
    Seeds on the combined string for deterministic results.
    """
    seed = sum(ord(c) for c in (origin + destination).lower())
    random.seed(seed)
    dist = random.uniform(100, 1200)   # km
    random.seed(None)                  # reset seed
    return round(dist, 1)


def _estimate_traffic(priority: str) -> float:
    """
    Map priority to a baseline traffic score (0–10).
    High-priority shipments: off-peak dispatch assumed.
    """
    mapping = {"critical": 2, "high": 3, "normal": 5, "low": 7}
    return float(mapping.get(priority, 5))


# ---------------------------------------------------------------------------
# Medicine feature builder
# ---------------------------------------------------------------------------

def build_medicine_features(req) -> Dict[str, Any]:
    """
    Extract and enrich features for a medicine shipment.

    Medicine-specific features:
      - traffic_score     : 0-10 road congestion
      - hospital_distance_km : proximity to destination hospital
      - emergency_score   : 0-10 urgency of cargo
      - distance_km       : route distance
    """
    distance   = req.distance_km or _estimate_distance(req.origin, req.destination)
    traffic    = _estimate_traffic(req.priority)

    return {
        "distance_km":          distance,
        "traffic_score":        traffic,
        "hospital_distance_km": req.hospital_distance_km or random.uniform(2, 30),
        "emergency_score":      req.emergency_score       or 5.0,
    }


# ---------------------------------------------------------------------------
# Food feature builder
# ---------------------------------------------------------------------------

def build_food_features(req) -> Dict[str, Any]:
    """
    Extract and enrich features for a food shipment.

    Food-specific features:
      - temperature_celsius  : cargo/ambient temperature
      - stop_count           : number of intermediate stops
      - wait_time_minutes    : average wait per stop
      - traffic_score        : road congestion
      - distance_km          : route distance
    """
    distance = req.distance_km or _estimate_distance(req.origin, req.destination)
    traffic  = _estimate_traffic(req.priority)

    return {
        "distance_km":         distance,
        "traffic_score":       traffic,
        "temperature_celsius": req.temperature_celsius or 4.0,   # safe cold chain default
        "stop_count":          req.stop_count          or 2,
        "wait_time_minutes":   15,    # industry average
    }


# ---------------------------------------------------------------------------
# Fragile feature builder
# ---------------------------------------------------------------------------

def build_fragile_features(req) -> Dict[str, Any]:
    """
    Extract and enrich features for a fragile-goods shipment.

    Fragile-specific features:
      - road_quality_score : 0-10 (10 = perfect tarmac)
      - vibration_score    : 0-10 (10 = extreme shake)
      - slope_factor       : 0-10 terrain steepness
      - traffic_score      : road congestion
      - distance_km        : route distance
    """
    distance = req.distance_km or _estimate_distance(req.origin, req.destination)
    traffic  = _estimate_traffic(req.priority)

    return {
        "distance_km":       distance,
        "traffic_score":     traffic,
        "road_quality_score": req.road_quality_score or 6.5,
        "vibration_score":    req.vibration_risk      or 4.0,
        "slope_factor":       random.uniform(1, 6),
    }
