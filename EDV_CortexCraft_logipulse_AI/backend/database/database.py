"""
LogiPulse AI — Local JSON database layer.

All reads and writes go through this module.
When switching to a real DB (PostgreSQL, Firestore, Convex), only this
file needs to change — all service/router code stays the same.
"""

import json
import os
from typing import Any, Dict, List

from config import DB_FILE_PATH


# ---------------------------------------------------------------------------
# Internal helpers
# ---------------------------------------------------------------------------

def _load() -> Dict[str, List[Any]]:
    """Read the entire database file into memory."""
    if not os.path.exists(DB_FILE_PATH):
        # Bootstrap an empty database if the file is missing
        empty: Dict[str, List[Any]] = {"shipments": [], "feedbacks": [], "users": []}
        _save(empty)
        return empty

    with open(DB_FILE_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def _save(data: Dict[str, List[Any]]) -> None:
    """Persist the in-memory dictionary back to disk as pretty-printed JSON."""
    os.makedirs(os.path.dirname(DB_FILE_PATH), exist_ok=True)
    with open(DB_FILE_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)


# ---------------------------------------------------------------------------
# Shipment operations
# ---------------------------------------------------------------------------

def insert_shipment(record: Dict[str, Any]) -> None:
    """Append a new shipment prediction record to the database."""
    db = _load()
    db["shipments"].append(record)
    _save(db)


def get_all_shipments() -> List[Dict[str, Any]]:
    """Return all stored shipment records (newest first)."""
    db = _load()
    return list(reversed(db.get("shipments", [])))


def get_shipment_by_id(shipment_id: str) -> Dict[str, Any] | None:
    """Fetch a single shipment by its ID, or None if not found."""
    db = _load()
    for s in db.get("shipments", []):
        if s.get("shipment_id") == shipment_id:
            return s
    return None


# ---------------------------------------------------------------------------
# Feedback operations
# ---------------------------------------------------------------------------

def insert_feedback(record: Dict[str, Any]) -> None:
    """Append a feedback entry to the database."""
    db = _load()
    db["feedbacks"].append(record)
    _save(db)


def get_all_feedbacks() -> List[Dict[str, Any]]:
    """Return all stored feedback entries."""
    db = _load()
    return list(reversed(db.get("feedbacks", [])))


# ---------------------------------------------------------------------------
# User operations (stub — extend for JWT auth)
# ---------------------------------------------------------------------------

def get_user(username: str) -> Dict[str, Any] | None:
    """Find a user record by username."""
    db = _load()
    for u in db.get("users", []):
        if u.get("username") == username:
            return u
    return None
