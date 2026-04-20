from fastapi import APIRouter
from schemas import AssistantRequest
from services import generate_gemini_text

router = APIRouter(tags=["assistant"])


@router.post("/assistant/respond")
def assistant_respond(payload: AssistantRequest) -> dict[str, str]:
    prompt = (
        "You are CityScape AI, an operations copilot for traffic monitoring and city incident response. "
        "Provide concise, actionable guidance for team dodushman.\n\n"
        f"User request: {payload.prompt}"
    )
    return {"response": generate_gemini_text(prompt)}
