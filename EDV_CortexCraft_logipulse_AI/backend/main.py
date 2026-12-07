"""
LogiPulse AI — Backend Entry Point  (Flask v2)

NOTE: This project was migrated from FastAPI → Flask.
      The application factory lives in app.py.

Run with:
    python main.py                     (development, same as python app.py)
    flask --app app run --port 5000    (Flask CLI)
    flask --app app run --debug        (hot-reload)

API endpoints:
    POST /api/calculate-risk      — DPI risk assessment
    POST /api/optimize-route      — Dijkstra + A* route optimization
    POST /api/ai/explain          — Gemini natural-language explanation
    GET  /api/dashboard-metrics   — KPI aggregates
    GET  /api/risk-trend          — 30-day DPI trend data
    GET  /health                  — liveness probe
"""

from app import application

if __name__ == "__main__":
    from config import HOST, PORT, DEBUG
    application.run(host=HOST, port=PORT, debug=DEBUG)

