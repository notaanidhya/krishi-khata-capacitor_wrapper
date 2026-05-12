"""
Agroo FastAPI application — entry point.
Run with: uvicorn app.main:app --reload
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine
from app.models.base import Base
from app.routers import auth, mandi, khata, weather, crop

# Create all tables (dev convenience — use Alembic in production)
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Agroo API",
    description="Mobile-first PWA backend for Indian farmers",
    version="1.0.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix=f"{settings.API_V1_STR}/auth", tags=["Authentication"])
app.include_router(mandi.router, prefix=f"{settings.API_V1_STR}/mandi", tags=["Mandi Prices"])
app.include_router(khata.router, prefix=f"{settings.API_V1_STR}/khata", tags=["Kisan Khata"])
app.include_router(weather.router, prefix=f"{settings.API_V1_STR}/weather", tags=["Weather"])
app.include_router(crop.router, prefix=settings.API_V1_STR, tags=["Farms & Crops"])


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "agroo-fastapi"}
