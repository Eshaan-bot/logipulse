"""
Pydantic request schemas for LogiPulse AI.
Validated automatically by FastAPI before any handler runs.
"""

from pydantic import BaseModel, Field
from typing import Literal, Optional


# ---------------------------------------------------------------------------
# Prediction request — POST /predict
# ---------------------------------------------------------------------------
class PredictionRequest(BaseModel):
    """
    Shipment prediction input.
    The `industry` field routes the request to the correct AI model.
    """
    industry: Literal["medicine", "food", "fragile"] = Field(
        ..., description="Type of goods being shipped"
    )
    origin: str = Field(..., min_length=2, example="Mumbai")
    destination: str = Field(..., min_length=2, example="Delhi")
    priority: Literal["low", "normal", "high", "critical"] = Field(
        default="normal", description="Shipment urgency level"
    )
    max_delay: int = Field(
        default=30, ge=0, description="Maximum acceptable delay in minutes"
    )
    distance_km: Optional[float] = Field(
        default=None, ge=0, description="Override auto-estimated distance"
    )
    # --- Medicine-specific optional fields ---
    emergency_score: Optional[float] = Field(
        default=None, ge=0, le=10, description="Emergency urgency (0-10)"
    )
    hospital_distance_km: Optional[float] = Field(
        default=None, ge=0, description="Distance to nearest hospital"
    )
    # --- Food-specific optional fields ---
    temperature_celsius: Optional[float] = Field(
        default=None, description="Cargo temperature"
    )
    stop_count: Optional[int] = Field(
        default=None, ge=0, description="Number of planned stops"
    )
    # --- Fragile-specific optional fields ---
    road_quality_score: Optional[float] = Field(
        default=None, ge=0, le=10, description="Road quality rating (0=bad, 10=excellent)"
    )
    vibration_risk: Optional[float] = Field(
        default=None, ge=0, le=10, description="Expected vibration level"
    )

    class Config:
        json_schema_extra = {
            "example": {
                "industry": "medicine",
                "origin": "Mumbai",
                "destination": "Delhi",
                "priority": "high",
                "max_delay": 20,
                "emergency_score": 8,
                "hospital_distance_km": 5,
            }
        }


# ---------------------------------------------------------------------------
# Feedback request — POST /feedback
# ---------------------------------------------------------------------------
class FeedbackRequest(BaseModel):
    """User-submitted post-delivery feedback."""
    shipment_id: str = Field(..., description="ID returned from /predict")
    route_rating: int = Field(..., ge=1, le=5, description="Route quality rating 1-5")
    delay_happened: bool = Field(..., description="Was there an actual delay?")
    damage_reported: bool = Field(..., description="Was cargo damaged?")
    comments: Optional[str] = Field(default=None, max_length=500)

    class Config:
        json_schema_extra = {
            "example": {
                "shipment_id": "SHIP-001",
                "route_rating": 4,
                "delay_happened": False,
                "damage_reported": False,
                "comments": "Delivery was smooth.",
            }
        }


# ---------------------------------------------------------------------------
# Auth (stub for future JWT integration)
# ---------------------------------------------------------------------------
class LoginRequest(BaseModel):
    username: str
    password: str
