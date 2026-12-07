"""
Metrics Blueprint — GET /api/dashboard-metrics
Returns aggregated KPI data for the frontend dashboard.
Data is sourced from Convex (via the JS client on the frontend).
This endpoint serves computed / derived analytics that require
server-side calculation (e.g. average DPI, risk trend).
"""

from flask import Blueprint, request
from utils.response_helpers import ok
from utils.logger           import get_logger
import random, math

logger     = get_logger(__name__)
metrics_bp = Blueprint("metrics", __name__)


@metrics_bp.get("/dashboard-metrics")
def dashboard_metrics():
    """
    GET /api/dashboard-metrics

    Returns computed KPIs derived from recent shipment history.
    In production these would be fetched from Convex via a server-side
    Convex client; in development we return representative mock metrics.
    """
    # In a real setup: query Convex for shipment history, aggregate here.
    # For local dev: deterministic computed values.
    metrics = _compute_kpi_metrics()
    logger.debug("Dashboard metrics requested")
    return ok(metrics)


@metrics_bp.get("/risk-trend")
def risk_trend():
    """
    GET /api/risk-trend
    Returns 30-day DPI trend data for Recharts line chart.
    """
    trend = _generate_risk_trend(days=30)
    return ok({"trend": trend})


# ── Private helpers ──────────────────────────────────────────────────────────

def _compute_kpi_metrics() -> dict:
    # Deterministic seed for consistent demo values
    return {
        "total_shipments":      1_240,
        "active_shipments":     38,
        "avg_dpi":              31.4,
        "on_time_rate_pct":     87.6,
        "delayed_rate_pct":     12.4,
        "total_routes_optimized": 892,
        "fuel_savings_pct":     14.2,
        "avg_eta_minutes":      142,
        "critical_alerts":      5,
        "industry_breakdown": {
            "medicine":   0.32,
            "food":       0.28,
            "fragile":    0.22,
            "high_value": 0.10,
            "general":    0.08,
        },
        "risk_distribution": {
            "low":      0.51,
            "medium":   0.31,
            "high":     0.14,
            "critical": 0.04,
        },
        "monthly_savings_inr": 1_248_000,
    }


def _generate_risk_trend(days: int = 30) -> list:
    """Generate a pseudo-random DPI trend for the last N days."""
    data = []
    base_dpi = 28.0
    for d in range(days - 1, -1, -1):
        # Simple sinusoidal variation + noise
        noise = math.sin(d * 0.7) * 5 + (d % 7) * 0.8
        dpi   = round(max(10, min(75, base_dpi + noise)), 1)
        from datetime import date, timedelta
        day = (date.today() - timedelta(days=d)).isoformat()
        data.append({"date": day, "dpi": dpi, "shipments": int(35 + noise * 1.5)})
    return data
