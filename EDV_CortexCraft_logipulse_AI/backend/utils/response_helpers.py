"""Response helpers — LogiPulse AI"""

from flask import jsonify
from typing import Any, Dict, Optional


def ok(data: Any, status: int = 200):
    return jsonify({"success": True,  "data": data}), status


def error(message: str, detail: Optional[str] = None, status: int = 400):
    body: Dict[str, Any] = {"success": False, "error": message}
    if detail:
        body["detail"] = detail
    return jsonify(body), status
