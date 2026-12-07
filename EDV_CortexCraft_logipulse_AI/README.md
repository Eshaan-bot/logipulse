# LogiPulse AI

AI-Powered Predictive Logistics Optimization System  
Flask backend + React/TypeScript/Vite frontend

---

## Architecture

```
Frontend  (React 18 + Vite + TailwindCSS 3)    http://localhost:5173
Backend   (Flask 3.0 + Python 3.11+)            http://localhost:5000
Database  (Convex)                               cloud
```

### DPI Risk Formula

```
DPI = clip( weighted_sum  industry_multiplier, 0, 100 )

Weights:
  traffic_index      0.25
  weather_severity   0.20
  historical_delay   0.25
  route_distance     0.15
  industry_risk      0.15

Industry multipliers:
  medicine    1.30   high_value  1.40
  food        1.15   general     1.00
  fragile     1.20

Bands:  Low 0-29 | Medium 30-59 | High 60-79 | Critical 80-100
```

---

## Quick Start

### 1. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
# source venv/bin/activate     # macOS/Linux
pip install -r requirements.txt
cp .env.example .env           # then fill in API keys
python main.py
```

Backend runs at `http://localhost:5000`

### 2. Frontend Setup

```bash
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

### 3. Convex (optional)

```bash
npx convex dev
```

Set `VITE_CONVEX_URL` in `.env.local` to the provided deployment URL.

---

## Environment Variables

### `backend/.env`

| Variable | Description |
|----------|-------------|
| `FLASK_ENV` | `development` or `production` |
| `FLASK_PORT` | Default `5000` |
| `GOOGLE_MAPS_API_KEY` | Google Maps Directions + Distance Matrix |
| `OPENWEATHER_API_KEY` | OpenWeatherMap current weather |
| `GEMINI_API_KEY` | Gemini 1.5 Flash AI explanations |

### `.env.local` (frontend)

| Variable | Description |
|----------|-------------|
| `VITE_FLASK_API_URL` | `http://localhost:5000` |
| `VITE_GOOGLE_MAPS_API_KEY` | Google Maps embed key |
| `VITE_CONVEX_URL` | Convex deployment URL |

> All external services degrade gracefully to mock data when keys are absent.

---

## API Reference

All endpoints return `{ success: bool, data: ... }`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/calculate-risk` | DPI risk assessment |
| POST | `/api/optimize-route` | Dijkstra + A* route optimization |
| POST | `/api/ai/explain` | Gemini AI route explanation |
| GET | `/api/dashboard-metrics` | KPI summary |
| GET | `/api/risk-trend?days=30` | 30-day DPI trend |
| GET | `/api/health` | Health check |

### POST `/api/calculate-risk`

```json
{
  "origin": "Mumbai",
  "destination": "Delhi",
  "industry": "medicine",
  "traffic_index": 7.5,
  "weather_severity": 4.0,
  "historical_delay": 0.25,
  "route_distance_km": 1400,
  "auto_weather": true
}
```

Response: `dpi`, `dpi_label`, `on_time_probability`, `factor_scores`, `financial_exposure`, `mitigation_advice`.

### POST `/api/optimize-route`

```json
{
  "origin": "Mumbai",
  "destination": "Delhi",
  "industry": "medicine",
  "priority": "balanced",
  "use_google_api": false
}
```

Response: 3 ranked routes with `distanceKm`, `etaMinutes`, `dpi`, `efficiency`, `algoUsed`, `recommended`.

### POST `/api/ai/explain`

```json
{
  "origin": "Mumbai",
  "destination": "Delhi",
  "industry": "medicine",
  "dpi": 65.3,
  "dpi_label": "high",
  "chosen_route": "Route Alpha",
  "eta_minutes": 960,
  "key_factors": ["weather", "traffic"]
}
```

Response: `route_explanation`, `risk_insight`, `recommendations`, `generated_by`.

---

## Running Tests

```bash
cd backend
pytest tests/ -v
```

Test coverage:
- DPI Calculator (8 parametrized scenarios)
- Risk Engine (financial exposure, mitigation, edge cases)
- Dijkstra algorithm (shortest path, disconnected graphs)
- A* algorithm (haversine heuristic, coord fallback)
- Industry profiles (edge cost function, 5 industries)

---

## Project Structure

```
logipulse_AI/
 backend/
    app.py                    # Flask factory (4 blueprints)
    main.py                   # Entry point
    config.py                 # DPI weights, industry profiles
    algorithms/
       dpi_calculator.py     # Weighted DPI (0-100)
       dijkstra.py           # Min-heap Dijkstra
       astar.py              # A* + haversine heuristic
    models/
       industry_profiles.py  # compute_edge_cost()
    services/
       risk_engine.py        # assess_risk()
       routing_engine.py     # optimize_routes()
       maps_service.py       # Google Maps wrapper
       gemini_service.py     # AI explanations
       weather_service.py    # OWM severity scorer
    routes/
       risk.py               # POST /api/calculate-risk
       routing.py            # POST /api/optimize-route
       ai_bp.py              # POST /api/ai/explain
       metrics.py            # GET  /api/dashboard-metrics
    tests/
        test_risk_engine.py
        test_routing_engine.py
 src/
    context/ThemeContext.tsx   # Dark mode provider
    hooks/useConvex.ts         # Convex React hooks
    services/
       apiService.ts          # Flask API (camelCase  snake_case)
       mockData.ts            # Fallback mock data
    components/
       dashboard/
          RiskPanel.tsx      # DPI form + results
          RoutePanel.tsx     # Route optimizer + map
          AnalyticsPanel.tsx # Recharts KPIs + PieChart
          InventoryPanel.tsx # Stock alerts
       ui/
           DpiBadge.tsx       # Color-coded DPI badge
           KpiCard.tsx        # Metric card with trend
           RiskTrendChart.tsx # 30-day AreaChart
           GoogleMapView.tsx  # Maps embed + fallback
           DarkModeToggle.tsx # Light/dark toggle
    pages/
        Dashboard.tsx          # Tabbed dashboard
        modules/               # Full-page module views
 convex/
     schema.ts                  # shipments, routeHistory, dpiScores, analytics
     shipments.ts               # Mutations + queries
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite 5, TailwindCSS 3 |
| Charts | Recharts |
| Maps | @googlemaps/react-wrapper |
| Database | Convex |
| Backend | Flask 3.0, Flask-CORS |
| Validation | Pydantic v2 |
| Algorithms | Dijkstra, A* (haversine) |
| Testing | pytest 8 |

---

## API Keys

| Service | Get it at |
|---------|-----------|
| Google Maps | console.cloud.google.com |
| OpenWeatherMap | openweathermap.org/api |
| Gemini | aistudio.google.com |
