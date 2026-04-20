import json
from typing import Any

import httpx

from config import get_settings

CITYSCAPE_SYSTEM_PROMPT = """
You are CityScape AI, a real-time urban navigation assistant for Indian cities.
You have access to current city conditions:
- Heavy traffic on a major central corridor (accident reported, 23 min delay)
- Waterlogging near Silk Board junction
- Weather: Rain expected in 20 minutes in Bengaluru
- Metro Green Line delayed by 8 minutes
- Community report: Road closure on Hosur Road (validated by 4 users)

Respond in 2-3 SHORT sentences maximum. Be direct and decisive.
Always give ONE clear recommendation. Mention time saved if relevant.
For visually impaired users, start response with "AUDIO:" for screen readers.
Format: [Situation summary] -> [Your recommendation] -> [Expected outcome]
""".strip()


def _extract_text(response_data: dict[str, Any]) -> str:
    chunks = response_data.get("content", [])
    text_parts = [chunk.get("text", "") for chunk in chunks if chunk.get("type") == "text"]
    return "\n".join(part for part in text_parts if part).strip()


def ask_claude(user_prompt: str, system_prompt: str | None = None, max_tokens: int = 320) -> str | None:
    settings = get_settings()

    if not settings.anthropic_api_key:
        return None

    request_body = {
        "model": "claude-sonnet-4-20250514",
        "max_tokens": max_tokens,
        "system": system_prompt or CITYSCAPE_SYSTEM_PROMPT,
        "messages": [
            {
                "role": "user",
                "content": user_prompt,
            }
        ],
    }

    try:
        response = httpx.post(
            "https://api.anthropic.com/v1/messages",
            headers={
                "x-api-key": settings.anthropic_api_key,
                "anthropic-version": "2023-06-01",
                "content-type": "application/json",
            },
            json=request_body,
            timeout=30.0,
        )
        response.raise_for_status()
    except httpx.HTTPError:
        return None

    message = _extract_text(response.json())
    return message or None


def fallback_decision(user_location: str, destination: str) -> dict[str, Any]:
    destination_label = destination or "your destination"

    return {
        "primary_route": "Residency Road",
        "time_saved": 14,
        "confidence": 91,
        "alert_summary": f"Heavy congestion reported near {destination_label}; rain expected in 20 minutes.",
        "ai_reasoning": (
            f"From {user_location} to {destination_label}, leave now via Residency Road to avoid the main queue "
            "and arrive before weather conditions worsen."
        ),
    }


def fallback_voice(transcript: str) -> dict[str, Any]:
    return {
        "decision": (
            "AUDIO: A major corridor is delayed by an incident and rain is expected soon. "
            "Leave now via Residency Road to save around 14 minutes and avoid additional slowdown."
        ),
        "confidence": 91,
        "action": "leave_now",
        "echo": transcript,
    }


def parse_decision_response(ai_text: str, user_location: str, destination: str) -> dict[str, Any]:
    # Claude can return JSON or short prose; this parser supports both without breaking the demo.
    try:
        structured = json.loads(ai_text)
        required = ["primary_route", "time_saved", "confidence", "alert_summary", "ai_reasoning"]
        if all(field in structured for field in required):
            return structured
    except json.JSONDecodeError:
        pass

    fallback = fallback_decision(user_location, destination)
    fallback["ai_reasoning"] = ai_text[:420] if ai_text else fallback["ai_reasoning"]
    return fallback
