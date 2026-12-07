"""
Google Maps Service — LogiPulse AI
Wraps the Directions API and Distance Matrix API.
Falls back gracefully to mock data when API key is not set.
"""

import requests
from typing import Dict, Any, Optional, List
from config import GOOGLE_MAPS_API_KEY
from utils.logger import get_logger

logger = get_logger(__name__)

_DIRECTIONS_URL      = "https://maps.googleapis.com/maps/api/directions/json"
_DIST_MATRIX_URL     = "https://maps.googleapis.com/maps/api/distancematrix/json"


def get_distance_matrix(
    origin:      str,
    destination: str,
    mode:        str = "driving",
) -> Optional[Dict[str, Any]]:
    """
    Call the Distance Matrix API to get distance (km) and duration (min).
    Returns None if API key is missing or request fails.
    """
    if not GOOGLE_MAPS_API_KEY:
        logger.warning("GOOGLE_MAPS_API_KEY not set — using mock distance data.")
        return None

    try:
        resp = requests.get(
            _DIST_MATRIX_URL,
            params={
                "origins":      origin,
                "destinations": destination,
                "mode":         mode,
                "key":          GOOGLE_MAPS_API_KEY,
            },
            timeout=5,
        )
        resp.raise_for_status()
        data = resp.json()

        element = data["rows"][0]["elements"][0]
        if element["status"] != "OK":
            logger.warning("Distance Matrix returned non-OK: %s", element["status"])
            return None

        return {
            "distance_km":  element["distance"]["value"] / 1000.0,
            "duration_min": element["duration"]["value"] / 60.0,
            "distance_text": element["distance"]["text"],
            "duration_text": element["duration"]["text"],
        }

    except Exception as exc:
        logger.error("Distance Matrix API error: %s", exc)
        return None


def get_directions(
    origin:      str,
    destination: str,
    alternatives: bool = True,
    mode:        str  = "driving",
) -> Optional[Dict[str, Any]]:
    """
    Call the Directions API and return structured route data including
    polylines, waypoints, and per-leg durations.
    """
    if not GOOGLE_MAPS_API_KEY:
        logger.warning("GOOGLE_MAPS_API_KEY not set — skipping Directions API.")
        return None

    try:
        resp = requests.get(
            _DIRECTIONS_URL,
            params={
                "origin":       origin,
                "destination":  destination,
                "alternatives": "true" if alternatives else "false",
                "mode":         mode,
                "key":          GOOGLE_MAPS_API_KEY,
            },
            timeout=8,
        )
        resp.raise_for_status()
        data = resp.json()

        if data.get("status") != "OK":
            logger.warning("Directions API status: %s", data.get("status"))
            return None

        routes = []
        for r in data.get("routes", []):
            leg = r["legs"][0]
            routes.append({
                "summary":        r.get("summary", ""),
                "distance_km":    leg["distance"]["value"] / 1000.0,
                "duration_min":   leg["duration"]["value"] / 60.0,
                "start_address":  leg["start_address"],
                "end_address":    leg["end_address"],
                "overview_polyline": r["overview_polyline"]["points"],
                "waypoints":      [s["html_instructions"] for s in leg.get("steps", [])[:5]],
            })

        return {"routes": routes, "origin": origin, "destination": destination}

    except Exception as exc:
        logger.error("Directions API error: %s", exc)
        return None


def build_maps_embed_url(origin: str, destination: str) -> str:
    """Return a Google Maps embed URL the frontend can display in an iframe."""
    if not GOOGLE_MAPS_API_KEY:
        return ""
    import urllib.parse
    params = urllib.parse.urlencode({
        "origin":      origin,
        "destination": destination,
        "key":         GOOGLE_MAPS_API_KEY,
    })
    return f"https://www.google.com/maps/embed/v1/directions?{params}"
