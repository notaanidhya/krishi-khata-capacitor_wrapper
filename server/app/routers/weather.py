"""
Weather routes — 7-day forecast and current conditions via Open-Meteo.
"""

from fastapi import APIRouter, Depends
from app.dependencies import get_current_user

router = APIRouter()


@router.get("/forecast")
async def get_forecast(
    lat: float, lon: float,
    current_user: dict = Depends(get_current_user),
):
    """7-day forecast. Query: ?lat=&lon="""
    return {"message": "forecast stub"}


@router.get("/current")
async def get_current(
    lat: float, lon: float,
    current_user: dict = Depends(get_current_user),
):
    """Current weather conditions."""
    return {"message": "current stub"}
