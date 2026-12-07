# LogiPulse AI — Backend

Industry-Aware AI Logistics Prediction Engine built with **FastAPI**.

---

## Quick Start

```bash
# 1. Create & activate a virtual environment
cd backend
python -m venv venv
venv\Scripts\activate       # Windows
# source venv/bin/activate  # macOS / Linux

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run the development server
uvicorn main:app --reload --port 8000
```

**Interactive API docs →** http://localhost:8000/docs  
**ReDoc →** http://localhost:8000/redoc  
**Health check →** http://localhost:8000/health

---

## Architecture

```
backend/
├── main.py              # FastAPI app + CORS + router registration
├── config.py            # Centralised settings (ports, CORS, thresholds)
├── requirements.txt
│
├── routers/             # HTTP handlers — thin, delegate to services
│   ├── prediction.py    # POST /predict
│   ├── shipment.py      # GET  /shipments, GET /shipments/{id}
│   ├── feedback.py      # POST /feedback, GET /feedback
│   └── auth.py          # POST /auth/login
│
├── services/            # Business logic layer
│   ├── rule_engine.py   # Central dispatcher → correct model
│   ├── feature_builder.py  # Industry-specific feature extraction
│   ├── routing_service.py  # Route option generation
│   ├── risk_engine.py   # Risk categorisation + mitigation tips
│   └── cost_engine.py   # Financial exposure calculation
│
├── models/              # Simulated ML inference functions
│   ├── medicine_model.py
│   ├── food_model.py
│   └── fragile_model.py
│
├── schemas/             # Pydantic request & response models
│   ├── request_schemas.py
│   └── response_schemas.py
│
└── database/            # Local JSON storage layer
    ├── db.json          # Data file (gitignore in production)
    └── database.py      # Read / write helpers
```

---

## API Endpoints

| Method | Path                  | Description                         |
|--------|-----------------------|-------------------------------------|
| GET    | `/health`             | Liveness probe                      |
| POST   | `/predict`            | Run AI prediction on a shipment     |
| GET    | `/shipments`          | List all shipment logs              |
| GET    | `/shipments/{id}`     | Get single shipment                 |
| POST   | `/feedback`           | Submit post-delivery feedback       |
| GET    | `/feedback`           | List all feedback                   |
| POST   | `/auth/login`         | Login stub                          |

---

## Prediction Request Example

```json
POST /predict
{
  "industry": "medicine",
  "origin": "Mumbai",
  "destination": "Delhi",
  "priority": "high",
  "max_delay": 20,
  "emergency_score": 8,
  "hospital_distance_km": 5
}
```

## Prediction Response Example

```json
{
  "shipment_id": "SHIP-20260227-A1B2C3",
  "industry": "medicine",
  "origin": "Mumbai",
  "destination": "Delhi",
  "eta_minutes": 42,
  "delay_risk_percent": 18.0,
  "risk_level": "Low",
  "recommended_route": "Highway + Emergency Corridor",
  "financial_risk": 13500.0,
  "confidence_score": 0.91,
  "features_used": {
    "distance_km": 1415.0,
    "traffic_score": 3.0,
    "hospital_distance_km": 5.0,
    "emergency_score": 8.0
  },
  "timestamp": "2026-02-27T10:00:00+00:00"
}
```

---

## Industry Support

| Industry | Features Used                                    | Base Risk (₹) |
|----------|--------------------------------------------------|---------------|
| medicine | traffic, hospital_distance, emergency_score      | 50,000        |
| food     | temperature, stop_count, wait_time               | 2,000         |
| fragile  | road_quality, vibration_score, slope             | 15,000        |

---

## Adding a New Industry

1. Add a builder in `services/feature_builder.py`
2. Add a model in `models/<industry>_model.py`
3. Register one line in `services/rule_engine.py` `_REGISTRY`
4. Add base cost in `config.py` `FINANCIAL_RISK`

---

## Future Cloud Deploy (Convex / Railway / GCP)

- Replace `database/database.py` with Convex client calls
- Set environment variables for `LOGIPULSE_HOST`, `LOGIPULSE_PORT`
- Add JWT middleware in `routers/auth.py`
- Remove `"*"` from `CORS_ORIGINS` in `config.py`
