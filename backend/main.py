import logging
from contextlib import asynccontextmanager
from urllib.parse import urlparse, urlunparse
from typing import AsyncGenerator

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api.v1.routes.demo import router as demo_router
from backend.api.v1.routes.health import router as health_router
from backend.core.config import settings

logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    # Startup: log DB host (credentials stripped) and app version
    db_url: str = settings.DATABASE_URL
    try:
        parsed = urlparse(db_url)
        safe_url = urlunparse(parsed._replace(netloc=parsed.hostname or ""))
    except Exception:
        safe_url = "<unparseable url>"
    logger.info("restoAI API starting up — database host: %s", safe_url)
    logger.info("App version: %s", settings.APP_VERSION)
    yield
    # Shutdown (nothing to clean up at this stage)


app = FastAPI(
    title="restoAI API",
    version="1.0.0",
    description="Backend API for the restoAI restaurant operations management platform.",
    lifespan=lifespan,
)

# ---------------------------------------------------------------------------
# CORS
# ---------------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# Routers
# ---------------------------------------------------------------------------
app.include_router(demo_router, prefix="/api/v1/demo", tags=["demo"])
app.include_router(health_router, prefix="/api/v1/health", tags=["health"])
