from fastapi import APIRouter

from services import get_live_city_data

router = APIRouter(tags=["city-data"])


@router.get("/city-data")
def city_data() -> dict:
    return get_live_city_data()
