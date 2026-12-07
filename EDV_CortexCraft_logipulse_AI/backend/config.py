"""
LogiPulse AI — Flask Backend Configuration  (v2 — Flask rewrite)
All settings sourced from environment variables with safe defaults.
Copy .env.example -> .env and fill in your actual API keys.
"""

import os
from pathlib import Path

# ── Load .env file if python-dotenv is installed ────────────────────────────
try:
    from dotenv import load_dotenv
    load_dotenv(Path(__file__).parent / ".env")
except ImportError:
    pass  # dotenv optional; set env vars manually if needed

# ── App ─────────────────────────────────────────────────────────────────────
APP_TITLE   = "LogiPulse AI"
APP_VERSION = "2.0.0"
DEBUG       = os.getenv("FLASK_DEBUG", "true").lower() == "true"
HOST        = os.getenv("FLASK_HOST", "0.0.0.0")
PORT        = int(os.getenv("FLASK_PORT", "5000"))
SECRET_KEY  = os.getenv("SECRET_KEY", "logipulse-dev-secret-key-change-in-prod")

# ── CORS ─────────────────────────────────────────────────────────────────────
CORS_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
]

# ── External API Keys ────────────────────────────────────────────────────────
GOOGLE_MAPS_API_KEY = os.getenv("GOOGLE_MAPS_API_KEY", "")
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "")
GEMINI_API_KEY      = os.getenv("GEMINI_API_KEY", "")

# ── DPI (Disruption Probability Index) Weights — must sum to 1.0 ─────────────
DPI_WEIGHTS = {
    "traffic_index":    0.25,
    "weather_severity": 0.20,
    "historical_delay": 0.25,
    "route_distance":   0.15,
    "industry_risk":    0.15,
}

# ── DPI band thresholds (0–100 scale) ────────────────────────────────────────
DPI_BANDS = {
    "low":      (0,   30),
    "medium":   (30,  60),
    "high":     (60,  80),
    "critical": (80, 101),
}

# ── Industry base risk multipliers ───────────────────────────────────────────
INDUSTRY_BASE_RISK = {
    "medicine":   1.30,
    "food":       1.15,
    "fragile":    1.20,
    "high_value": 1.40,
    "general":    1.00,
}

# ── Financial risk constants (₹ per delivery incident) ───────────────────────
FINANCIAL_RISK = {
    "medicine":   50_000,
    "food":        2_000,
    "fragile":    15_000,
    "high_value": 80_000,
    "general":     1_500,
}

# ── Legacy compatibility ──────────────────────────────────────────────────────
RISK_LEVELS = {
    "low":    (0,   30),
    "medium": (30,  60),
    "high":   (60, 101),
}
DB_FILE_PATH = os.path.join(os.path.dirname(__file__), "database", "db.json")
APP_DESCRIPTION = "AI-Powered Predictive Logistics Optimization System — Flask backend."
