"""
Template: Pydantic Schemas (Request + Response pair)
Usage: Copy and replace <Resource>, <resource>, adjust fields as needed.
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class <Resource>Request(BaseModel):
    """
    Incoming payload for creating a <resource>.
    All fields validated before hitting the service layer.
    """

    name: str = Field(
        ...,
        min_length=2,
        max_length=255,
        description="Full name",
        examples=["Jean Dupont"],
    )
    email: EmailStr = Field(
        ...,
        description="Email address (must be unique)",
        examples=["jean@restaurant.fr"],
    )
    restaurant_name: str = Field(
        ...,
        min_length=2,
        max_length=255,
        description="Name of the restaurant",
        examples=["Le Petit Bistro"],
    )
    phone: Optional[str] = Field(
        default=None,
        max_length=50,
        description="Phone number (optional)",
        examples=["0612345678"],
    )


class <Resource>Response(BaseModel):
    """
    Response schema for <resource> — returned to client after creation.
    Uses from_attributes=True to map SQLAlchemy model → Pydantic.
    """

    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: str
    restaurant_name: str
    phone: Optional[str]
    created_at: datetime
