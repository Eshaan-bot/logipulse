"""
LogiPulse AI — Flask Application Factory  (v2)

Run with:
    python app.py                   (development)
    flask --app app run --port 5000 (Flask CLI)

API base: http://localhost:5000/api/
"""

from flask import Flask, jsonify
from flask_cors import CORS

from config import SECRET_KEY, CORS_ORIGINS, DEBUG, HOST, PORT, APP_TITLE, APP_VERSION
from utils.logger import get_logger

logger = get_logger(__name__)


def create_app() -> Flask:
    app = Flask(__name__)
    app.config["SECRET_KEY"] = SECRET_KEY
    app.config["JSON_SORT_KEYS"] = False

    # ── CORS ──────────────────────────────────────────────────────────────────
    CORS(app, origins=CORS_ORIGINS, supports_credentials=True)

    # ── Register blueprints ───────────────────────────────────────────────────
    from routes.risk     import risk_bp
    from routes.routing  import routing_bp
    from routes.ai_bp    import ai_bp
    from routes.metrics  import metrics_bp

    app.register_blueprint(risk_bp,     url_prefix="/api")
    app.register_blueprint(routing_bp,  url_prefix="/api")
    app.register_blueprint(ai_bp,       url_prefix="/api")
    app.register_blueprint(metrics_bp,  url_prefix="/api")

    # ── Health check ──────────────────────────────────────────────────────────
    @app.get("/health")
    def health():
        return jsonify({"status": "ok", "service": APP_TITLE, "version": APP_VERSION})

    @app.get("/")
    def root():
        return jsonify({"message": f"Welcome to {APP_TITLE} API v{APP_VERSION}", "docs": "/health"})

    # ── Global error handlers ─────────────────────────────────────────────────
    @app.errorhandler(400)
    def bad_request(e):
        return jsonify({"error": "Bad request", "detail": str(e)}), 400

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"error": "Not found", "detail": str(e)}), 404

    @app.errorhandler(500)
    def server_error(e):
        logger.exception("Unhandled server error")
        return jsonify({"error": "Internal server error", "detail": str(e)}), 500

    logger.info("Flask app created — %s v%s", APP_TITLE, APP_VERSION)
    return app


# ── Entry point ───────────────────────────────────────────────────────────────
application = create_app()

if __name__ == "__main__":
    application.run(host=HOST, port=PORT, debug=DEBUG)
