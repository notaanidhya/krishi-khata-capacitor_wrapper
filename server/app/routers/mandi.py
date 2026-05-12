"""
Mandi price routes — live prices and user bookmarks.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user

router = APIRouter()


@router.get("/prices")
async def get_prices(
    commodity: str = None, state: str = None, district: str = None,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """List mandi prices. Query: ?commodity=&state=&district="""
    return {"message": "prices stub"}


@router.get("/commodities")
async def get_commodities(current_user: dict = Depends(get_current_user)):
    """List available commodities."""
    return {"message": "commodities stub"}


@router.post("/saved")
async def save_mandi(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Bookmark a mandi+commodity combination."""
    return {"message": "save-mandi stub"}


@router.get("/saved")
async def get_saved(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get user's bookmarked mandis."""
    return {"message": "get-saved stub"}


@router.delete("/saved/{id}")
async def delete_saved(
    id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Remove a bookmark."""
    return {"message": "delete-saved stub"}
