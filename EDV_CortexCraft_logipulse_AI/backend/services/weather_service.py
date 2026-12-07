"""
Weather Service — LogiPulse AI
Fetches current weather data from OpenWeatherMap and converts it to a
0–10 severity score used by the DPI Calculator.
"""

import requests
from typing import Dict, Any, Optional
from config import OPENWEATHER_API_KEY
from utils.logger import get_logger

logger = get_logger(__name__)

_OWM_URL = "https://api.openweathermap.org/data/2.5/weather"

# ── Condition → severity mapping ─────────────────────────────────────────────
_CONDITION_SCORES: Dict[str, float] = {
    "clear":          1.0,
    "clouds":         2.5,
    "mist":           3.5,
    "fog":            5.0,
    "haze":           3.0,
    "drizzle":        4.0,
    "rain":           6.0,
    "thunderstorm":   9.0,
    "snow":           7.5,
    "tornado":       10.0,
    "squall":         8.0,
    "dust":           6.5,
    "smoke":          5.5,
    "sand":           6.0,
    "ash":            7.0,
}


def get_weather(city: str) -> Dict[str, Any]:
    """
    Fetch current weather for *city* and return structured dict with
    a severity score (0–10).  Falls back to neutral mock data on error.
    """
    if not OPENWEATHER_API_KEY:
        logger.warning("OPENWEATHER_API_KEY not set — using neutral weather mock.")
        return _mock_weather(city)

    try:
        resp = requests.get(
            _OWM_URL,
            params={"q": city, "appid": OPENWEATHER_API_KEY, "units": "metric"},
            timeout=5,
        )
        resp.raise_for_status()
        data = resp.json()

        condition_main = data["weather"][0]["main"].lower()
        condition_desc = data["weather"][0]["description"]
        temp           = data["main"]["temp"]
        humidity       = data["main"]["humidity"]
        wind_speed     = data["wind"].get("speed", 0)

        severity = _compute_severity(condition_main, wind_speed, humidity)

        return {
            "city":        city,
            "condition":   condition_main,
            "description": condition_desc,
            "temp_c":      temp,
            "humidity":    humidity,
            "wind_kmh":    round(wind_speed * 3.6, 1),
            "severity":    severity,
            "source":      "openweathermap",
        }

    except Exception as exc:
        logger.error("OpenWeather fetch failed for '%s': %s", city, exc)
        return _mock_weather(city)


def _compute_severity(condition: str, wind_speed: float, humidity: float) -> float:
    """Blend condition score with wind (>50 km/h) and humidity (>85%) penalties."""
    base = _CONDITION_SCORES.get(condition, 3.0)
    wind_penalty  = min((wind_speed * 3.6 / 50), 1.0) * 2.0   # up to +2.0
    humid_penalty = max(0, (humidity - 85) / 15) * 1.0          # up to +1.0
    return round(min(base + wind_penalty + humid_penalty, 10.0), 2)


def _mock_weather(city: str) -> Dict[str, Any]:
    return {
        "city":        city,
        "condition":   "clouds",
        "description": "scattered clouds",
        "temp_c":      22.0,
        "humidity":    65,
        "wind_kmh":    18.0,
        "severity":    2.5,
        "source":      "mock",
    }
