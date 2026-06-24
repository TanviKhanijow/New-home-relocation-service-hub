from app.routes.auth import router as auth_router
from app.routes.dashboard import router as dashboard_router
from app.routes.roadmap import router as roadmap_router
from app.routes.inventory import router as inventory_router
from app.routes.neighborhood import router as neighborhood_router
from app.routes.budget import router as budget_router
from app.routes.address import router as address_router
from app.routes.community import router as community_router
from app.routes.services import router as services_router
from app.routes.passport import router as passport_router
from app.routes.upload import router as upload_router
from app.routes.notifications import router as notifications_router
from app.routes.settings import router as settings_router

__all__ = [
    "auth_router", "dashboard_router", "roadmap_router", "inventory_router",
    "neighborhood_router", "budget_router", "address_router", "community_router",
    "services_router", "passport_router", "upload_router", "notifications_router",
    "settings_router",
]
