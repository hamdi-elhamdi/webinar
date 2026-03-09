from fastapi import APIRouter, status

from backend.core.config import settings
from backend.schemas.health import HealthResponse

router = APIRouter()


@router.get(
    "/",
    response_model=HealthResponse,
    status_code=status.HTTP_200_OK,
    summary="Health check",
    description="Returns the API health status and current version.",
)
async def health_check() -> HealthResponse:
    return HealthResponse(status="ok", version=settings.APP_VERSION)
