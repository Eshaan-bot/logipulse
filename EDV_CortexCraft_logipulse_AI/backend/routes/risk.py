"""
Risk Blueprint — POST /api/calculate-risk
Accepts shipment parameters, fetches live weather, calculates DPI.
"""

from flask import Blueprint, request
from utils.validators     import validate_json, RiskRequest
from utils.response_helpers import ok, error
from utils.logger         import get_logger
from services.risk_engine import assess_risk
from services.weather_service import get_weather

logger  = get_logger(__name__)
risk_bp = Blueprint("risk", __name__)


@risk_bp.post("/calculate-risk")
def calculate_risk():
    """
    POST /api/calculate-risk

    Body (JSON):
        origin, destination, industry, traffic_index,
        weather_severity, historical_delay, route_distance
    """
    data = request.get_json(silent=True) or {}
    req, err = validate_json(RiskRequest, data)
    if err:
        return error("Validation failed", detail=err)

    # Auto-fetch weather severity if not provided explicitly
    weather_data = None
    effective_weather = req.weather_severity
    if req.weather_severity == 3.0:   # default — try live data
        weather_data = get_weather(req.origin.split(",")[0].strip())
        if weather_data:
            effective_weather = weather_data["severity"]
            logger.debug("Live weather severity for %s: %.1f", req.origin, effective_weather)

    result = assess_risk(
        origin           = req.origin,
        destination      = req.destination,
        industry         = req.industry,
        traffic_index    = req.traffic_index,
        weather_severity = effective_weather,
        historical_delay = req.historical_delay,
        route_distance   = req.route_distance,
        weather_data     = weather_data,
    )

    logger.info("Risk assessment: DPI=%.1f (%s) for %s → %s",
                result["dpi"], result["dpi_label"], req.origin, req.destination)
    return ok(result)
