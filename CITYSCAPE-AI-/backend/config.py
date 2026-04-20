import json
import os
from functools import lru_cache
from pathlib import Path

from dotenv import load_dotenv
from pydantic import BaseModel

load_dotenv(dotenv_path=Path(__file__).resolve().parent / ".env")


class Settings(BaseModel):
    gemini_api_key: str = ""
    anthropic_api_key: str = ""
    openweather_api_key: str = ""
    firebase_config: dict = {}


@lru_cache
def get_settings() -> Settings:
    raw_firebase_config = os.getenv("FIREBASE_CONFIG", "{}")

    try:
        firebase_config = json.loads(raw_firebase_config)
    except json.JSONDecodeError:
        firebase_config = {}

    return Settings(
        gemini_api_key=os.getenv("GEMINI_API_KEY", ""),
        anthropic_api_key=os.getenv("ANTHROPIC_API_KEY", ""),
        openweather_api_key=os.getenv("OPENWEATHER_API_KEY", ""),
        firebase_config=firebase_config,
    )
