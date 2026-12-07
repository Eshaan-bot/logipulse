"""
Business Rule Engine — LogiPulse AI.

Acts as the central dispatcher:
  1. Validates the industry type
  2. Selects the correct feature builder
  3. Routes to the correct AI model
  4. Returns the raw model output

By keeping the routing logic here, adding new industries
(e.g., "chemical", "livestock") only requires:
  - A new feature builder function
  - A new model file
  - One line here
"""

from typing import Dict, Any

from services.feature_builder import (
    build_medicine_features,
    build_food_features,
    build_fragile_features,
)
from models.medicine_model import predict_medicine
from models.food_model      import predict_food
from models.fragile_model   import predict_fragile


# ---------------------------------------------------------------------------
# Industry → (feature_builder, model) registry
# ---------------------------------------------------------------------------

_REGISTRY = {
    "medicine": (build_medicine_features, predict_medicine),
    "food":     (build_food_features,     predict_food),
    "fragile":  (build_fragile_features,  predict_fragile),
}


# ---------------------------------------------------------------------------
# Public API
# ---------------------------------------------------------------------------

def process_request(req) -> Dict[str, Any]:
    """
    Central rule engine entry point.

    Parameters
    ----------
    req : PredictionRequest
        Validated Pydantic model from the router.

    Returns
    -------
    dict
        Combined dict: { features, model_output }
    """
    industry = req.industry.lower()

    if industry not in _REGISTRY:
        raise ValueError(
            f"Unknown industry '{industry}'. "
            f"Supported: {list(_REGISTRY.keys())}"
        )

    feature_builder_fn, model_fn = _REGISTRY[industry]

    # Step 1 — build industry-specific feature vector
    features = feature_builder_fn(req)

    # Step 2 — run the AI model
    model_output = model_fn(features)

    return {
        "features":     features,
        "model_output": model_output,
    }
