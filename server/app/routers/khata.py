"""
Khata (ledger) routes — income/expense tracking.
"""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.dependencies import get_current_user

router = APIRouter()


@router.get("/transactions")
async def list_transactions(
    type: str = None, from_date: str = None, to_date: str = None,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """List transactions. Query: ?type=&from_date=&to_date="""
    return {"message": "list-transactions stub"}


@router.post("/transactions")
async def create_transaction(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Create a new transaction."""
    return {"message": "create-transaction stub"}


@router.patch("/transactions/{id}")
async def update_transaction(
    id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Update a transaction."""
    return {"message": "update-transaction stub"}


@router.delete("/transactions/{id}")
async def delete_transaction(
    id: int,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Delete a transaction."""
    return {"message": "delete-transaction stub"}


@router.get("/summary")
async def get_summary(
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Aggregate income/expense summary. Aggregates by transaction_date."""
    return {"message": "summary stub"}
