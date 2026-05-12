"""
CropCycle model — tracks planting-to-harvest lifecycle per farm.
Includes agronomic growth_stage for stage-specific advisory.
"""

from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Date, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from app.models.base import Base


class CropCycle(Base):
    __tablename__ = "crop_cycles"

    id = Column(Integer, primary_key=True, autoincrement=True)
    farm_id = Column(
        Integer, ForeignKey("farms.id", ondelete="CASCADE"),
        nullable=False, index=True,
    )

    crop_name = Column(String(100), nullable=False)
    variety = Column(String(100), nullable=True)
    sowing_date = Column(Date, nullable=False)
    expected_harvest = Column(Date, nullable=True)
    actual_harvest = Column(Date, nullable=True)
    status = Column(
        String(20), nullable=False, default="planned",
        comment="planned | active | completed",
    )
    growth_stage = Column(
        String(50), nullable=True,
        comment="Germination | Vegetative | Flowering | Fruiting | Mature",
    )
    notes = Column(Text, nullable=True)

    created_at = Column(
        DateTime, nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )
    updated_at = Column(
        DateTime, nullable=False,
        default=lambda: datetime.now(timezone.utc),
        onupdate=lambda: datetime.now(timezone.utc),
    )

    # ── Relationships ──────────────────────────────────────────────
    farm = relationship("Farm", back_populates="crop_cycles")

    def __repr__(self):
        return f"<CropCycle {self.crop_name} [{self.status}]>"

    def to_dict(self):
        return {
            "id": self.id,
            "farm_id": self.farm_id,
            "crop_name": self.crop_name,
            "variety": self.variety,
            "sowing_date": self.sowing_date.isoformat(),
            "expected_harvest": self.expected_harvest.isoformat() if self.expected_harvest else None,
            "actual_harvest": self.actual_harvest.isoformat() if self.actual_harvest else None,
            "status": self.status,
            "growth_stage": self.growth_stage,
            "notes": self.notes,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat(),
        }
