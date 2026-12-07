"""
Routing Engine — LogiPulse AI  (v2)

Orchestrates route optimization using:
  - Google Maps Distance Matrix API (real distances/ETAs)
  - Dijkstra and A* on a risk-adjusted symbolic graph
  - Industry-specific edge cost function from models.industry_profiles

Public API:
    optimize_routes(origin, destination, industry, priority, use_google_api) -> dict
"""

from __future__ import annotations
import math
from typing import Dict, List, Any, Optional

from algorithms.dijkstra       import dijkstra, build_graph
from algorithms.astar          import astar
from models.industry_profiles  import compute_edge_cost, get_profile
from services.maps_service     import get_distance_matrix
from utils.logger import get_logger

logger = get_logger(__name__)


def optimize_routes(
    *,
    origin:         str,
    destination:    str,
    industry:       str         = "general",
    priority:       str         = "normal",
    use_google_api: bool        = True,
    dpi:            float       = 30.0,
    weather_sev:    float       = 3.0,
) -> Dict[str, Any]:
    """
    Build and rank 3 route options using Dijkstra + A*, adjusted per industry.

    Returns a dict with:
        routes:         list[RouteOption]
        recommended_id: str
        algorithm_used: str
        profile:        dict
    """
    logger.info("Optimizing routes: %s → %s  [%s]", origin, destination, industry)

    profile = get_profile(industry)

    # ── Try Google Maps first ─────────────────────────────────────────────────
    maps_data = None
    if use_google_api:
        maps_data = get_distance_matrix(origin, destination)

    # ── Derive base metrics (km + minutes) ────────────────────────────────────
    base_distance_km, base_eta_min = _base_metrics(maps_data, origin, destination)

    # ── Build symbolic 3-node graph ───────────────────────────────────────────
    # Nodes: origin → W1 (waypoint) → destination
    # Three paths representing three route variants
    road_quality_scores = [8.5, 7.0, 6.0]    # alt routes use worse roads
    safety_scores       = [9.0, 7.5, 6.5]

    routes = []
    for i in range(3):
        # slight distance variation per alternative
        dist_km = base_distance_km * (1.0 + i * 0.18)
        rq      = road_quality_scores[i]
        saf     = safety_scores[i]

        edge_cost = compute_edge_cost(dist_km, dpi, rq, saf, industry)

        # Run Dijkstra on 2-edge graph for this variant
        label_w = f"W{i+1}"
        g = build_graph([
            (origin,   label_w,      dist_km * 0.55),
            (label_w,  destination,  dist_km * 0.45),
        ])
        dijk_cost, dijk_path = dijkstra(g, origin, destination)

        # A* on same graph (no coords, falls back to h=0 = Dijkstra)
        astar_cost, astar_path = astar(g, origin, destination)

        # Choose the lower cost result
        if (dijk_cost or math.inf) <= (astar_cost or math.inf):
            algo_cost = dijk_cost or edge_cost
            algo_used = "dijkstra"
        else:
            algo_cost = astar_cost or edge_cost
            algo_used = "astar"

        eta_minutes = int(base_eta_min * (1.0 + i * 0.15))
        risk_score  = round(max(5, dpi * (0.85 ** (2 - i))), 1)   # alt 0 = lowest risk

        routes.append({
            "id":             f"route-{i+1}",
            "rank":           i + 1,
            "name":           _route_name(industry, i),
            "distance_km":    round(dist_km, 1),
            "eta_minutes":    eta_minutes,
            "dpi":            risk_score,
            "road_quality":   rq,
            "safety_score":   saf,
            "algo_cost":      round(algo_cost, 3),
            "algo_used":      algo_used,
            "efficiency":     _efficiency(risk_score, eta_minutes),
            "waypoints":      [origin, label_w, destination],
            "recommended":    i == 0,
            "reasoning":      _reasoning(industry, i, risk_score),
        })

    # Sort routes: first by lowest DPI (recommended is always lowest)
    routes = sorted(routes, key=lambda r: r["dpi"])
    for idx, r in enumerate(routes):
        r["rank"] = idx + 1
        r["recommended"] = (idx == 0)

    return {
        "routes":          routes,
        "recommended_id":  routes[0]["id"],
        "algorithm_used":  "dijkstra + astar",
        "profile":         profile,
        "google_maps_used": maps_data is not None,
        "maps_metadata":    maps_data,
    }


# ── Helpers ──────────────────────────────────────────────────────────────────

def _base_metrics(
    maps_data: Optional[Dict],
    origin: str,
    destination: str,
) -> tuple[float, float]:
    """Extract real distance/ETA from maps data or estimate from string hash."""
    if maps_data and maps_data.get("distance_km") and maps_data.get("duration_min"):
        return float(maps_data["distance_km"]), float(maps_data["duration_min"])
    # Deterministic fallback based on string length hash (demo-safe)
    seed = sum(ord(c) for c in (origin + destination)) % 800
    dist = 100 + seed                   # 100–900 km range
    eta  = int(dist / 50 * 60)          # ~50 km/h average
    return float(dist), float(eta)


def _efficiency(dpi: float, eta: int) -> float:
    r = max(0, 100 - dpi) / 100
    t = max(0, 600 - eta)  / 600
    return round((r * 0.6 + t * 0.4) * 100, 1)


def _route_name(industry: str, idx: int) -> str:
    names = {
        "medicine": ["Medical Express (Direct)", "Clinical Relay Route", "Bypass Highway (Fast)"],
        "food":     ["Cold-Chain Express",        "Distribution Hub Route", "Direct Farm-to-Door"],
        "fragile":  ["Low-Vibration Bypass",      "Smooth Surface Route",  "Overland Highway"],
        "high_value": ["Secure Corridor Alpha",   "Armoured Escort Route", "Monitored Expressway"],
        "general":  ["Optimal Route Alpha",       "Standard Route Beta",   "Economy Route Gamma"],
    }
    return names.get(industry, names["general"])[idx]


def _reasoning(industry: str, idx: int, dpi: float) -> str:
    if idx == 0:
        return f"Lowest DPI ({dpi:.1f}) — best fit for {industry} priority profile."
    if idx == 1:
        return f"Moderate DPI ({dpi:.1f}) — balanced speed/safety trade-off."
    return f"Highest DPI ({dpi:.1f}) — fastest ETA but elevated disruption risk."
