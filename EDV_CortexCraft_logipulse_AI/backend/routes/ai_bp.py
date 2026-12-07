"""
AI Explain Blueprint — POST /api/ai/explain
Generates Gemini-powered natural-language route and risk explanations.
"""

from flask import Blueprint, request
from utils.validators       import validate_json, ExplainRequest
from utils.response_helpers import ok, error
from utils.logger           import get_logger
from services.gemini_service import explain_route

logger = get_logger(__name__)
ai_bp  = Blueprint("ai", __name__)


@ai_bp.post("/ai/explain")
def ai_explain():
    """
    POST /api/ai/explain

    Body (JSON):
        origin, destination, industry, dpi, dpi_label,
        chosen_route, eta_minutes, key_factors (optional)
    """
    data = request.get_json(silent=True) or {}
    req, err = validate_json(ExplainRequest, data)
    if err:
        return error("Validation failed", detail=err)

    result = explain_route(
        origin       = req.origin,
        destination  = req.destination,
        industry     = req.industry,
        dpi          = req.dpi,
        dpi_label    = req.dpi_label,
        chosen_route = req.chosen_route,
        eta_minutes  = req.eta_minutes,
        key_factors  = req.key_factors,
    )

    logger.info("AI explanation generated (%s) for %s→%s DPI=%.1f",
                result.get("generated_by"), req.origin, req.destination, req.dpi)
    return ok(result)
