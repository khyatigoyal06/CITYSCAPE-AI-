from fastapi import APIRouter

from claude_service import ask_claude, fallback_decision, parse_decision_response
from schemas import DecisionRequest

router = APIRouter(tags=["decision"])


@router.post("/decision")
def decision(payload: DecisionRequest) -> dict:
    prompt = (
        "Return a JSON object with keys primary_route, time_saved, confidence, alert_summary, ai_reasoning. "
        "Keep reasoning concise and decision-oriented.\n"
        f"User location: {payload.user_location}\n"
        f"Destination: {payload.destination}\n"
        f"Time of day: {payload.time_of_day}\n"
        f"Transport mode: {payload.transport_mode}"
    )

    ai_text = ask_claude(prompt)
    if not ai_text:
        return fallback_decision(payload.user_location, payload.destination)

    return parse_decision_response(ai_text, payload.user_location, payload.destination)
