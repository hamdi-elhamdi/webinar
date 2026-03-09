"""
Template: FastAPI Route Handler
Usage: Copy and replace <Resource>, <resource>, <RequestSchema>, <ResponseSchema>
"""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from backend.api.v1.dependencies import get_db
from backend.schemas.<resource> import <Resource>Request, <Resource>Response
from backend.services.<resource>_service import create_<resource>

router = APIRouter(prefix="/<resource>s", tags=["<resource>s"])


@router.post(
    "/",
    response_model=<Resource>Response,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new <resource>",
)
async def create_<resource>_endpoint(
    payload: <Resource>Request,
    db: AsyncSession = Depends(get_db),
) -> <Resource>Response:
    """Create a new <resource> record."""
    try:
        result = await create_<resource>(db=db, data=payload)
        return result
    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        ) from exc


@router.get(
    "/{<resource>_id}",
    response_model=<Resource>Response,
    status_code=status.HTTP_200_OK,
    summary="Get a <resource> by ID",
)
async def get_<resource>_endpoint(
    <resource>_id: int,
    db: AsyncSession = Depends(get_db),
) -> <Resource>Response:
    """Retrieve a <resource> by its ID."""
    result = await get_<resource>_by_id(db=db, <resource>_id=<resource>_id)
    if result is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="<Resource> not found",
        )
    return result
