from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.db import Base, engine
from app.api import (
    auth_router,
    database_router,
    chat_router,
    admin_router,
)


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 AetherDB Backend Starting...")

    Base.metadata.create_all(bind=engine)

    yield

    print("🛑 AetherDB Backend Stopped.")


app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="AI Powered Conversational Database Intelligence Platform",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)
app.include_router(database_router)
app.include_router(chat_router)
app.include_router(admin_router)
from app.api import chat
app.include_router(chat.router)

@app.get("/")
async def root():
    return {
        "application": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "Running",
        "message": "Welcome to AetherDB 🚀",
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy",
    }