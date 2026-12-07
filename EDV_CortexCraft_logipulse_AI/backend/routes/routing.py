"""
Routing Blueprint — POST /api/optimize-route
Runs Dijkstra + A* with risk-adjusted costs and returns ranked route options.
"""

from flask import Blueprint, request
from utils.validators      import validate_json, RouteRequest
from utils.response_helpers import ok, error
from utils.logger          import get_logger
from services.routing_engine import optimize_routes
from services.maps_service   import get_directions, build_maps_embed_url
from algorithms.dpi_calculator import calculate_dpi

logger     = get_logger(__name__)
routing_bp = Blueprint("routing", __name__)


@routing_bp.post("/optimize-route")
def optimize_route():
    """
    POST /api/optimize-route

    Body (JSON):
        origin, destination, industry, priority, use_google_api
        Optional: traffic_index, weather_severity, historical_delay, route_distance
    """
    data = request.get_json(silent=True) or {}
    req, err = validate_json(RouteRequest, data)
    if err:
        return error("Validation failed", detail=err)

    # Compute DPI from optional inputs to feed into routing engine
    dpi_result = calculate_dpi(
        traffic_index    = float(data.get("traffic_index",    5.0)),
        weather_severity = float(data.get("weather_severity", 3.0)),
        historical_delay = float(data.get("historical_delay", 20.0)),
        route_distance   = float(data.get("route_distance",  200.0)),
        industry         = req.industry,
    )

    result = optimize_routes(
        origin         = req.origin,
        destination    = req.destination,
        industry       = req.industry,
        priority       = req.priority,
        use_google_api = req.use_google_api,
        dpi            = dpi_result["dpi"],
        weather_sev    = float(data.get("weather_severity", 3.0)),
    )

    # Attach Directions API data if available
    directions = get_directions(req.origin, req.destination) if req.use_google_api else None
    embed_url  = build_maps_embed_url(req.origin, req.destination)

    result["directions_api"] = directions
    result["maps_embed_url"] = embed_url

    logger.info("Route optimization complete: %d options for %s → %s",
                len(result["routes"]), req.origin, req.destination)
    return ok(result)
