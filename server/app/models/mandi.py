"""
SavedMandi model — bookmarked commodity + mandi combinations.
Lets users personalize their Mandi price dashboard.
"""

from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from app.models.base import Base


class SavedMandi(Base):
    __tablename__ = "saved_mandis"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(
        String(128), ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False, index=True,
    )

    commodity = Column(String(100), nullable=False, comment="e.g. Wheat, Rice, Onion, Tomato")
    mandi_name = Column(String(150), nullable=False)
    state = Column(String(100), nullable=False)
    district = Column(String(100), nullable=False)

    created_at = Column(
        DateTime, nullable=False,
        default=lambda: datetime.now(timezone.utc),
    )

    # ── Relationships ──────────────────────────────────────────────
    user = relationship("User", back_populates="saved_mandis")

    # Prevent duplicate bookmarks
    __table_args__ = (
        UniqueConstraint(
            "user_id", "commodity", "mandi_name",
            name="uq_user_commodity_mandi",
        ),
    )

    def __repr__(self):
        return f"<SavedMandi {self.commodity}@{self.mandi_name}>"

    def to_dict(self):
        return {
            "id": self.id,
            "user_id": self.user_id,
            "commodity": self.commodity,
            "mandi_name": self.mandi_name,
            "state": self.state,
            "district": self.district,
            "created_at": self.created_at.isoformat(),
        }
