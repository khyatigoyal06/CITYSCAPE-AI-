import copy
import json
import random
from datetime import datetime, timezone
from pathlib import Path

import firebase_admin
import httpx
from firebase_admin import credentials, firestore
from fastapi import HTTPException

from config import get_settings


def get_firestore_client():
    settings = get_settings()

    if not settings.firebase_config:
        return None

    if not firebase_admin._apps:
        firebase_credentials = credentials.Certificate(settings.firebase_config)
        firebase_admin.initialize_app(firebase_credentials)

    return firestore.client()


def utc_timestamp() -> str:
    return datetime.now(timezone.utc).isoformat()


def load_mock_city_data() -> dict:
    mock_data_path = (
        Path(__file__).resolve().parent.parent / "server" / "data" / "mockCity.js"
    )
    file_contents = mock_data_path.read_text(encoding="utf-8")
    prefix = "const mockCityData = "
    suffix = ";\n\nexport default mockCityData;"

    if prefix not in file_contents or suffix not in file_contents:
        raise ValueError("mockCity.js is not in the expected format")

    json_blob = file_contents.split(prefix, maxsplit=1)[1].split(
        suffix, maxsplit=1
    )[0]
    return json.loads(json_blob)


def _clamp(value: int, lower: int, upper: int) -> int:
    return max(lower, min(upper, value))


def get_live_city_data() -> dict:
    city_data = copy.deepcopy(load_mock_city_data())

    for zone in city_data["traffic"]:
        zone["congestionPercent"] = _clamp(
            zone["congestionPercent"] + random.randint(-4, 4), 5, 100
        )
        zone["vehicleCount"] = _clamp(
            zone["vehicleCount"] + random.randint(-120, 120), 100, 10000
        )
        zone["avgSpeedKph"] = _clamp(zone["avgSpeedKph"] + random.randint(-3, 3), 5, 90)

    for zone in city_data["airQuality"]:
        zone["aqi"] = _clamp(zone["aqi"] + random.randint(-6, 6), 10, 500)
        zone["pm25"] = _clamp(zone["pm25"] + random.randint(-4, 4), 5, 300)
        zone["co2"] = _clamp(zone["co2"] + random.randint(-12, 12), 250, 1000)

    for hour in city_data["energy"]:
        hour["usageMw"] = _clamp(hour["usageMw"] + random.randint(-8, 8), 50, 1000)

    for district in city_data["water"]:
        district["dailyConsumptionLiters"] = _clamp(
            district["dailyConsumptionLiters"] + random.randint(-25000, 25000),
            100000,
            10000000,
        )

    pending_statuses = ["Pending", "Overdue"]
    for ward in city_data["waste"]:
        if ward["status"] in pending_statuses and random.random() < 0.2:
            ward["status"] = "Collected"
        elif ward["status"] == "Collected" and random.random() < 0.1:
            ward["status"] = random.choice(pending_statuses)

    city_data["timestamp"] = utc_timestamp()
    return city_data


def generate_gemini_text(prompt: str) -> str:
    settings = get_settings()

    if not settings.gemini_api_key or settings.gemini_api_key == "your-gemini-api-key":
        raise HTTPException(
            status_code=503,
            detail="Gemini is not configured. Add GEMINI_API_KEY in backend/.env.",
        )

    endpoint = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-1.5-flash:generateContent?key={settings.gemini_api_key}"
    )
    request_body = {
        "contents": [
            {
                "parts": [
                    {
                        "text": prompt,
                    }
                ]
            }
        ]
    }

    try:
        response = httpx.post(endpoint, json=request_body, timeout=30.0)
        response.raise_for_status()
    except httpx.HTTPError as exc:
        raise HTTPException(
            status_code=502,
            detail="Gemini request failed. Verify your API key and network access.",
        ) from exc

    response_data = response.json()
    candidate = response_data.get("candidates", [{}])[0]
    parts = candidate.get("content", {}).get("parts", [])
    generated_text = "\n".join(
        part.get("text", "") for part in parts if part.get("text")
    ).strip()

    if not generated_text:
        raise HTTPException(
            status_code=502,
            detail="Gemini returned an empty response.",
        )

    return generated_text
