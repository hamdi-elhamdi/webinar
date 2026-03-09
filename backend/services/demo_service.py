from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from backend.models.demo import DemoRequest as DemoRequestModel
from backend.schemas.demo import DemoRequest


async def create_demo_request(
    db: AsyncSession, data: DemoRequest
) -> DemoRequestModel:
    """
    Create a new demo request after verifying the email is not already registered.

    Raises:
        ValueError: If a demo request with the given email already exists.
    """
    result = await db.execute(
        select(DemoRequestModel).where(DemoRequestModel.email == data.email)
    )
    existing = result.scalars().first()

    if existing is not None:
        raise ValueError("Un compte avec cet email existe déjà.")

    demo = DemoRequestModel(
        name=data.name,
        email=data.email,
        restaurant_name=data.restaurant_name,
        phone=data.phone,
    )

    db.add(demo)
    await db.flush()
    await db.refresh(demo)

    return demo
