import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.database import engine, Base, SessionLocal
from app.models.neighborhood import Neighborhood
from app.models.service import Service
from app.middleware.error_handler import register_error_handlers, RequestLoggingMiddleware
from app.routes import (
    auth_router, dashboard_router, roadmap_router, inventory_router,
    neighborhood_router, budget_router, address_router, community_router,
    services_router, passport_router, upload_router, notifications_router,
    settings_router,
)

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger("newhome")


def seed_data():
    db = SessionLocal()
    try:
        if db.query(Neighborhood).count() == 0:
            neighborhoods = [
                Neighborhood(name="Whitefield", city="Bangalore", safety_rating=4.5, average_rent=18000, commute_time=35, compatibility_score=92, description="Tech hub with excellent connectivity and modern amenities."),
                Neighborhood(name="Indiranagar", city="Bangalore", safety_rating=4.3, average_rent=25000, commute_time=25, compatibility_score=88, description="Upscale locality with vibrant nightlife and dining."),
                Neighborhood(name="HSR Layout", city="Bangalore", safety_rating=4.2, average_rent=20000, commute_time=30, compatibility_score=85, description="Popular residential area with good social infrastructure."),
                Neighborhood(name="Electronic City", city="Bangalore", safety_rating=3.9, average_rent=12000, commute_time=15, compatibility_score=78, description="Affordable option close to major IT parks."),
                Neighborhood(name="Koramangala", city="Bangalore", safety_rating=4.4, average_rent=22000, commute_time=28, compatibility_score=90, description="Trendy neighborhood with startups and cafes."),
                Neighborhood(name="JP Nagar", city="Bangalore", safety_rating=4.1, average_rent=16000, commute_time=40, compatibility_score=82, description="Family-friendly area with parks and schools."),
            ]
            db.add_all(neighborhoods)
            logger.info("Seeded %d neighborhoods", len(neighborhoods))

        if db.query(Service).count() == 0:
            services = [
                Service(service_name="ACT Fibernet", category="Internet Setup", description="High-speed broadband with reliable connectivity.", price=799),
                Service(service_name="Jio Fiber", category="Internet Setup", description="Fiber internet with OTT subscriptions.", price=899),
                Service(service_name="Urban Company Electrician", category="Electrician", description="Certified electricians for all home needs.", price=299),
                Service(service_name="Urban Company Plumber", category="Plumber", description="Expert plumbers for repairs and installation.", price=349),
                Service(service_name="Urban Company Cleaning", category="Cleaning", description="Deep cleaning and sanitization services.", price=499),
                Service(service_name="Urban Company Furniture Assembly", category="Furniture Assembly", description="Professional furniture assembly.", price=599),
                Service(service_name="Local Electrician (Rohit)", category="Electrician", description="Trusted local electrician with 15+ years.", price=200),
                Service(service_name="Brijesh Plumbing Services", category="Plumber", description="Reliable plumbing for homes and offices.", price=250),
            ]
            db.add_all(services)
            logger.info("Seeded %d services", len(services))

        db.commit()
    finally:
        db.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Starting NEWHOME Backend...")
    Base.metadata.create_all(bind=engine)
    seed_data()
    logger.info("Database initialized and seeded")
    yield
    logger.info("Shutting down...")


app = FastAPI(
    title="NEWHOME – Personal Relocation Operating System",
    description="Complete relocation management backend API with AI-powered features.",
    version="1.0.0",
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(RequestLoggingMiddleware)
register_error_handlers(app)

app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

app.include_router(auth_router)
app.include_router(dashboard_router)
app.include_router(roadmap_router)
app.include_router(inventory_router)
app.include_router(neighborhood_router)
app.include_router(budget_router)
app.include_router(address_router)
app.include_router(community_router)
app.include_router(services_router)
app.include_router(passport_router)
app.include_router(upload_router)
app.include_router(notifications_router)
app.include_router(settings_router)


@app.get("/")
def root():
    return {"message": "NEWHOME API", "version": "1.0.0", "docs": "/docs"}
