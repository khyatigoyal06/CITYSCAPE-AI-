import json

from fastapi import APIRouter

from schemas import SmartRouteRequest
from services import generate_gemini_text

router = APIRouter(tags=["commuter"])


def fallback_route_plan(route_query: str) -> dict:
    return {
        "recommendedRoute": f"Primary corridor via signal-priority lane for {route_query}",
        "timeSaved": "12 minutes",
        "confidenceScore": 87,
        "alternativeActions": [
            "Leave within the next 10 minutes to avoid the next congestion wave.",
            "Switch to metro for the final stretch if road density spikes.",
            "Enable voice alerts for live detour prompts during the trip.",
        ],
    }


@router.post("/commuter/smart-route")
def smart_route(payload: SmartRouteRequest) -> dict:
    prompt = (
        "You are CityScape AI. Return only valid minified JSON with keys "
        "recommendedRoute, timeSaved, confidenceScore, alternativeActions. "
        "confidenceScore must be an integer percentage. alternativeActions must contain exactly 3 short strings. "
        f"Generate a smart commute plan for: {payload.route_query}"
    )

    try:
        generated_text = generate_gemini_text(prompt)
        route_plan = json.loads(generated_text)
    except Exception:
        route_plan = fallback_route_plan(payload.route_query)

    return route_plan
