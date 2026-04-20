from pydantic import BaseModel, Field


class IncidentCreate(BaseModel):
    title: str = Field(..., min_length=3, max_length=120)
    location: str = Field(..., min_length=2, max_length=120)
    severity: str = Field(default="medium", min_length=3, max_length=20)
    description: str = Field(..., min_length=10, max_length=1000)


class AssistantRequest(BaseModel):
    prompt: str = Field(..., min_length=5, max_length=4000)


class SmartRouteRequest(BaseModel):
    route_query: str = Field(..., min_length=5, max_length=200)


class DecisionRequest(BaseModel):
    user_location: str = Field(..., min_length=2, max_length=120)
    destination: str = Field(..., min_length=2, max_length=120)
    time_of_day: str = Field(..., min_length=2, max_length=30)
    transport_mode: str = Field(..., min_length=2, max_length=30)


class VoiceQueryRequest(BaseModel):
    transcript: str = Field(..., min_length=3, max_length=4000)
