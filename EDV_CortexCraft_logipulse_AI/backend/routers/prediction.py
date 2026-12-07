"""
Prediction Router — LogiPulse AI.

POST /predict
  → Validates input
  → Runs the rule engine (feature builder + AI model)
  → Applies risk engine and cost engine
  → Persists to db.json
  → Returns structured PredictionResponse
"""

import uuid
from datetime import datetime, timezone

from fastapi import APIRouter, HTTPException

from schemas.request_schemas  import PredictionRequest
from schemas.response_schemas import PredictionResponse
from services.rule_engine     import process_request
from services.risk_engine     import calculate_risk
from services.cost_engine     import calculate_financial_risk
from database.database        import insert_shipment

router = APIRouter()


@router.post(
    "/predict",
    response_model=PredictionResponse,
    summary="Predict shipment risk and ETA",
    description=(
        "Accepts a shipment payload, routes it through the "
        "industry-aware AI model, and returns a full risk + ETA prediction."
    ),
)
def predict_shipment(req: PredictionRequest) -> PredictionResponse:
    """
    Main prediction endpoint.

    1. Run the rule engine (feature builder → AI model)
    2. Apply risk categorisation
    3. Calculate financial exposure
    4. Persist the log
    5. Return structured response
    """
    try:
        # --- Step 1: Core AI pipeline ---
        pipeline_result = process_request(req)
        features        = pipeline_result["features"]
        model_output    = pipeline_result["model_output"]

        # --- Step 2: Risk assessment ---
        risk_result = calculate_risk(
            model_output["delay_risk_percent"], req.industry
        )

        # --- Step 3: Financial impact ---
        cost_result = calculate_financial_risk(
            industry=req.industry,
            delay_risk_percent=model_output["delay_risk_percent"],
            priority=req.priority,
        )

        # --- Step 4: Build response ---
        shipment_id = f"SHIP-{datetime.now(timezone.utc).strftime('%Y%m%d')}-{uuid.uuid4().hex[:6].upper()}"
        timestamp   = datetime.now(timezone.utc).isoformat()

        response_data = {
            "shipment_id":        shipment_id,
            "industry":           req.industry,
            "origin":             req.origin,
            "destination":        req.destination,
            "eta_minutes":        model_output["eta_minutes"],
            "delay_risk_percent": risk_result["delay_risk_percent"],
            "risk_level":         risk_result["risk_level"],
            "recommended_route":  model_output["recommended_route"],
            "financial_risk":     cost_result["financial_risk"],
            "confidence_score":   model_output["confidence_score"],
            "features_used":      features,
            "timestamp":          timestamp,
        }

        # --- Step 5: Persist ---
        log_entry = {**response_data, "priority": req.priority}
        insert_shipment(log_entry)

        return PredictionResponse(**response_data)

    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=500, detail=f"Prediction failed: {str(exc)}"
        ) from exc
