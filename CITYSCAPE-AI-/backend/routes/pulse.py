import httpx
from fastapi import APIRouter
from firebase_admin import firestore

from config import get_settings
from services import get_firestore_client

router = APIRouter(tags=["city-pulse"])


FALLBACK_ALERTS = [
    {
        "id": 1,
        "type": "CRITICAL",
        "title": "Accident on CBD Corridor",
        "location": "Central Business District, Bengaluru",
        "decision": "Take Residency Road",
        "timeSaved": 14,
        "confidence": 91,
        "minutesAgo": 2,
    },
    {
        "id": 2,
        "type": "MODERATE",
        "title": "Heavy Rain expected",
        "location": "Bengaluru City",
        "decision": "Leave now or delay 45 min",
        "confidence": 84,
        "minutesAgo": 5,
    },
    {
        "id": 3,
        "type": "INFO",
        "title": "Metro delay - Green Line",
        "location": "Green Line",
        "decision": "Switch to bus route 201",
        "confidence": 78,
        "minutesAgo": 8,
    },
]


def _fallback_weather() -> dict:
    return {
        "city": "Bengaluru",
        "temp_c": 28,
        "condition": "Rain likely",
    }


def _fetch_weather() -> dict:
    settings = get_settings()
    if not settings.openweather_api_key:
        return _fallback_weather()

    try:
        response = httpx.get(
            "https://api.openweathermap.org/data/2.5/weather",
            params={
                "q": "Bengaluru,IN",
                "units": "metric",
                "appid": settings.openweather_api_key,
            },
            timeout=10.0,
        )
        response.raise_for_status()
        data = response.json()
        return {
            "city": data.get("name", "Bengaluru"),
            "temp_c": round(data.get("main", {}).get("temp", 28)),
            "condition": data.get("weather", [{}])[0].get("main", "Rain likely"),
        }
    except httpx.HTTPError:
        return _fallback_weather()


def _community_reports() -> list[dict]:
    firestore_client = get_firestore_client()
    if firestore_client is None:
        return [
            {
                "type": "Road closure",
                "location": "Hosur Road",
                "severity": "high",
                "votes": 4,
                "status": "validated",
            }
        ]

    docs = (
        firestore_client.collection("communityReports")
        .order_by("timestamp", direction=firestore.Query.DESCENDING)
        .limit(8)
        .stream()
    )

    reports = []
    for entry in docs:
        data = entry.to_dict()
        reports.append(
            {
                "type": data.get("type", "Unknown"),
                "location": data.get("location", "Unknown"),
                "severity": data.get("severity", "medium"),
                "votes": data.get("votes", 1),
                "status": data.get("status", "pending"),
            }
        )

    return reports


@router.get("/city-pulse")
def city_pulse() -> dict:
    reports = _community_reports()

    return {
        "traffic_index": 73,
        "active_alerts": FALLBACK_ALERTS,
        "weather": _fetch_weather(),
        "community_reports": reports,
        "ai_summary": "High traffic day. Rain in 20 min. Leave now recommended.",
    }
