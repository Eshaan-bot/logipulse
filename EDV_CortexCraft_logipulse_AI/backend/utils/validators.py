"""
Input validators for Flask request bodies — LogiPulse AI
Uses Pydantic v2 for schema validation and type coercion.
"""

from __future__ import annotations
from typing import Literal, Optional
from pydantic import BaseModel, Field, field_validator


Industry = Literal["medicine", "food", "fragile", "high_value", "general"]
Priority = Literal["low", "normal", "high", "critical"]


class RiskRequest(BaseModel):
    origin:           str     = Field(..., min_length=2, max_length=100)
    destination:      str     = Field(..., min_length=2, max_length=100)
    industry:         Industry = "general"
    traffic_index:    float   = Field(5.0, ge=0, le=10)
    weather_severity: float   = Field(3.0, ge=0, le=10)
    historical_delay: float   = Field(20.0, ge=0, le=100)
    route_distance:   float   = Field(100.0, ge=1, le=20_000)

    @field_validator("origin", "destination")
    @classmethod
    def strip_whitespace(cls, v: str) -> str:
        return v.strip()


class RouteRequest(BaseModel):
    origin:         str      = Field(..., min_length=2, max_length=100)
    destination:    str      = Field(..., min_length=2, max_length=100)
    industry:       Industry = "general"
    priority:       Priority = "normal"
    use_google_api: bool     = True          # False = fall back to mock graph


class ExplainRequest(BaseModel):
    origin:      str
    destination: str
    industry:    Industry = "general"
    dpi:         float    = Field(..., ge=0, le=100)
    dpi_label:   str      = "medium"
    chosen_route: str     = "Optimal Route"
    eta_minutes: int      = Field(60, ge=1)
    key_factors: Optional[dict] = None


def validate_json(model_cls, data: dict):
    """
    Helper: validate a dict against a Pydantic model.
    Returns (instance, None) on success, (None, error_str) on failure.
    """
    try:
        return model_cls(**data), None
    except Exception as exc:
        return None, str(exc)
