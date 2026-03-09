from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from backend.api.v1.dependencies import get_db
from backend.schemas.demo import DemoRequest, DemoResponse
from backend.services.demo_service import create_demo_request

router = APIRouter()


@router.post(
    "/",
    response_model=DemoResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit a demo request",
    description="Register a new demo request. Returns 409 if the email is already in use.",
)
async def submit_demo_request(
    payload: DemoRequest,
    db: AsyncSession = Depends(get_db),
) -> DemoResponse:
    try:
        demo = await create_demo_request(db=db, data=payload)
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        ) from exc

    return demo
