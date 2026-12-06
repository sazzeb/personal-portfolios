"""Persist a minimal visit record from the authenticated portfolio frontend."""
from datetime import datetime
from uuid import UUID

from .database import connect
from .models import ContactError


def save_event(database_url: str, payload: dict) -> dict:
    try:
        event_id = UUID(payload["id"])
        visit = UUID(payload["visit_id"]) if payload.get("visit_id") is not None else None
        timestamp = datetime.fromisoformat(payload["created_at"].replace("Z", "+00:00"))
        if timestamp.tzinfo is None:
            raise ValueError
    except (ValueError, TypeError, AttributeError, KeyError):
        raise ContactError(400, "Invalid visit identifier or timestamp.")
    path, kind, method = (payload.get(key) for key in ("path", "kind", "method"))
    if (not isinstance(path, str) or not path.startswith("/") or path.startswith("//")
            or len(path) > 1024 or any(c in path for c in "?#\\")
            or not path.isprintable() or kind not in ("page", "request")
            or not isinstance(method, str) or not method.isascii() or not method.isalpha()
            or len(method) > 16):
        raise ContactError(400, "Invalid visit.")
    location = []
    for key in ("country", "region", "city"):
        value = payload.get(key)
        if value is not None and (not isinstance(value, str) or not value.isprintable() or len(value) > 160):
            raise ContactError(400, "Invalid location.")
        location.append(value)
    for key, limit in (("latitude", 90), ("longitude", 180)):
        value = payload.get(key)
        if value is not None and (type(value) not in (float, int) or not -limit <= value <= limit):
            raise ContactError(400, "Invalid coordinates.")
        location.append(value)
    with connect(database_url) as connection:
        connection.execute(
            """INSERT INTO portfolio_traffic
               (id, visit_id, created_at, path, kind, method, country, region, city, latitude, longitude)
               VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s) ON CONFLICT (id) DO NOTHING""",
            (event_id, visit, timestamp, path, kind, method, *location))
        connection.execute("DELETE FROM portfolio_traffic WHERE created_at < NOW() - INTERVAL '90 days'")
    return {"success": True}
