"""
Pydantic response schemas for LogiPulse AI.
These define the exact JSON shape clients will receive.
"""

from pydantic import BaseModel, Field
from typing import Literal, List, Optional
from datetime import datetime


# ---------------------------------------------------------------------------
# Core prediction response — returned by POST /predict
# ---------------------------------------------------------------------------
class PredictionResponse(BaseModel):
    """Full structured prediction result."""
    shipment_id: str = Field(..., description="Auto-generated unique shipment ID")
    industry: str
    origin: str
    destination: str
    eta_minutes: int = Field(..., description="Estimated time of arrival in minutes")
    delay_risk_percent: float = Field(..., description="Probability of delay (0-100)")
    risk_level: Literal["Low", "Medium", "High"] = Field(
        ..., description="Categorised risk level"
    )
    recommended_route: str = Field(..., description="Human-readable route suggestion")
    financial_risk: float = Field(..., description="Predicted financial exposure in ₹")
    confidence_score: float = Field(..., ge=0, le=1, description="Model confidence 0-1")
    features_used: dict = Field(..., description="Industry-specific features computed")
    timestamp: str = Field(..., description="ISO-8601 prediction timestamp")

    class Config:
        json_schema_extra = {
            "example": {
                "shipment_id": "SHIP-20260227-001",
                "industry": "medicine",
                "origin": "Mumbai",
                "destination": "Delhi",
                "eta_minutes": 42,
                "delay_risk_percent": 18.0,
                "risk_level": "Low",
                "recommended_route": "Highway + Emergency Corridor",
                "financial_risk": 50000,
                "confidence_score": 0.91,
                "features_used": {
                    "traffic_score": 6,
                    "hospital_distance_km": 5,
                    "emergency_score": 8,
                },
                "timestamp": "2026-02-27T10:00:00",
            }
        }


# ---------------------------------------------------------------------------
# Shipment log entry (stored in db.json)
# ---------------------------------------------------------------------------
class ShipmentLog(BaseModel):
    shipment_id: str
    industry: str
    origin: str
    destination: str
    priority: str
    eta_minutes: int
    delay_risk_percent: float
    risk_level: str
    recommended_route: str
    financial_risk: float
    confidence_score: float
    timestamp: str


# ---------------------------------------------------------------------------
# Feedback stored entry
# ---------------------------------------------------------------------------
class FeedbackLog(BaseModel):
    feedback_id: str
    shipment_id: str
    route_rating: int
    delay_happened: bool
    damage_reported: bool
    comments: Optional[str]
    timestamp: str


# ---------------------------------------------------------------------------
# Auth response stub
# ---------------------------------------------------------------------------
class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    message: str


# ---------------------------------------------------------------------------
# Shipment list response
# ---------------------------------------------------------------------------
class ShipmentListResponse(BaseModel):
    total: int
    shipments: List[ShipmentLog]


# ---------------------------------------------------------------------------
# Generic message
# ---------------------------------------------------------------------------
class MessageResponse(BaseModel):
    message: str
    status: str = "success"
