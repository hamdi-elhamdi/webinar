from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class DemoRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=255)
    email: EmailStr
    restaurant_name: str = Field(..., min_length=2, max_length=255)
    phone: Optional[str] = Field(default=None, max_length=50)


class DemoResponse(BaseModel):
    id: int
    name: str
    email: str
    restaurant_name: str
    phone: Optional[str]
    contacted: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
