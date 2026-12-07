"""
Shipment Router — LogiPulse AI.

GET /shipments           → List all shipment prediction logs
GET /shipments/{id}      → Get a single shipment by ID
"""

from fastapi import APIRouter, HTTPException

from schemas.response_schemas import ShipmentListResponse, ShipmentLog
from database.database        import get_all_shipments, get_shipment_by_id

router = APIRouter()


@router.get(
    "",
    response_model=ShipmentListResponse,
    summary="List all shipment logs",
    description="Returns all stored shipment prediction records, newest first.",
)
def list_shipments() -> ShipmentListResponse:
    """Fetch every shipment log stored in db.json."""
    shipments = get_all_shipments()
    return ShipmentListResponse(
        total=len(shipments),
        shipments=[ShipmentLog(**s) for s in shipments],
    )


@router.get(
    "/{shipment_id}",
    response_model=ShipmentLog,
    summary="Get a single shipment by ID",
)
def get_shipment(shipment_id: str) -> ShipmentLog:
    """Fetch a shipment record by its unique ID."""
    record = get_shipment_by_id(shipment_id)
    if not record:
        raise HTTPException(
            status_code=404, detail=f"Shipment '{shipment_id}' not found."
        )
    return ShipmentLog(**record)
