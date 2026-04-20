from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.assistant import router as assistant_router
from routes.city_data import router as city_data_router
from routes.commuter import router as commuter_router
from routes.decision import router as decision_router
from routes.health import router as health_router
from routes.incidents import router as incidents_router
from routes.pulse import router as pulse_router
from routes.voice import router as voice_router

app = FastAPI(
    title="CityScape AI API",
    version="0.1.0",
    description="FastAPI backend for CityScape AI by team dodushman.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api")
app.include_router(incidents_router, prefix="/api")
app.include_router(assistant_router, prefix="/api")
app.include_router(commuter_router, prefix="/api")
app.include_router(city_data_router, prefix="/api")
app.include_router(decision_router, prefix="/api")
app.include_router(pulse_router, prefix="/api")
app.include_router(voice_router, prefix="/api")


@app.get("/")
def read_root() -> dict[str, str]:
    return {"message": "CityScape AI backend is online."}
