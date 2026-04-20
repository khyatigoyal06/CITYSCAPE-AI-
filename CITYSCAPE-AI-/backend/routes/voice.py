from fastapi import APIRouter

from claude_service import CITYSCAPE_SYSTEM_PROMPT, ask_claude, fallback_voice
from schemas import VoiceQueryRequest

router = APIRouter(tags=["voice"])


@router.post("/voice-query")
def voice_query(payload: VoiceQueryRequest) -> dict:
    prompt = f"User question: {payload.transcript}"
    ai_text = ask_claude(prompt, system_prompt=CITYSCAPE_SYSTEM_PROMPT, max_tokens=220)

    if not ai_text:
        return fallback_voice(payload.transcript)

    cleaned = ai_text if ai_text.startswith("AUDIO:") else f"AUDIO: {ai_text}"
    return {
        "decision": cleaned,
        "confidence": 91,
        "action": "follow_recommended_route",
    }
