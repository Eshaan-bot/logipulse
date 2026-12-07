"""
Feedback Router — LogiPulse AI.

POST /feedback   → Submit post-delivery feedback
GET  /feedback   → List all feedback entries
"""

import uuid
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException

from schemas.request_schemas  import FeedbackRequest
from schemas.response_schemas import FeedbackLog, MessageResponse
from database.database        import (
    insert_feedback,
    get_all_feedbacks,
    get_shipment_by_id,
)

router = APIRouter()


@router.post(
    "",
    response_model=MessageResponse,
    summary="Submit delivery feedback",
    description=(
        "Record a post-delivery rating and damage/delay report. "
        "Data is appended to db.json for future ML retraining."
    ),
)
def submit_feedback(req: FeedbackRequest) -> MessageResponse:
    """Validate, enrich, and persist a feedback entry."""
    # Optionally validate that the shipment exists
    shipment = get_shipment_by_id(req.shipment_id)
    if not shipment:
        raise HTTPException(
            status_code=404,
            detail=f"Shipment '{req.shipment_id}' not found. Cannot attach feedback.",
        )

    feedback_entry = {
        "feedback_id":     f"FB-{uuid.uuid4().hex[:8].upper()}",
        "shipment_id":     req.shipment_id,
        "route_rating":    req.route_rating,
        "delay_happened":  req.delay_happened,
        "damage_reported": req.damage_reported,
        "comments":        req.comments,
        "timestamp":       datetime.now(timezone.utc).isoformat(),
    }

    insert_feedback(feedback_entry)

    return MessageResponse(
        message=f"Feedback submitted successfully for shipment {req.shipment_id}.",
        status="success",
    )


@router.get(
    "",
    response_model=list,
    summary="List all feedback entries",
)
def list_feedbacks() -> list:
    """Return all stored feedback entries."""
    return get_all_feedbacks()
