"""
Crop & Farm routes — farm management and crop cycle tracking.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user

router = APIRouter()


# ── Farm CRUD ────────────────────────────────────────────────────
@router.get("/farms")
async def list_farms(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return {"message": "list-farms stub"}


@router.post("/farms")
async def create_farm(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return {"message": "create-farm stub"}


@router.patch("/farms/{id}")
async def update_farm(
    id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return {"message": "update-farm stub"}


@router.delete("/farms/{id}")
async def delete_farm(
    id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return {"message": "delete-farm stub"}


# ── Crop Cycle CRUD ─────────────────────────────────────────────
@router.get("/farms/{farm_id}/crops")
async def list_crops(
    farm_id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return {"message": "list-crops stub"}


@router.post("/farms/{farm_id}/crops")
async def create_crop(
    farm_id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return {"message": "create-crop stub"}


@router.patch("/crops/{id}")
async def update_crop(
    id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return {"message": "update-crop stub"}


@router.delete("/crops/{id}")
async def delete_crop(
    id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return {"message": "delete-crop stub"}
