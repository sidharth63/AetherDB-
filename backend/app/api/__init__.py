from app.api.auth import router as auth_router
from app.api.database import router as database_router
from app.api.chat import router as chat_router
from app.api.admin import router as admin_router

__all__ = [
    "auth_router",
    "database_router",
    "chat_router",
    "admin_router",
]