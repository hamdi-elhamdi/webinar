"""
Template: SQLAlchemy Async Model
Usage: Copy and replace <Resource>, <resource>, add columns as needed.
"""

from datetime import datetime
from typing import Optional

from sqlalchemy import String, Boolean, DateTime, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


# ----- Base + Mixin (define once in backend/models/base.py) -----

class Base(DeclarativeBase):
    pass


class TimestampMixin:
    """Adds created_at and updated_at to any model."""
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )


# ----- Resource Model (define in backend/models/<resource>.py) -----

class <Resource>(Base, TimestampMixin):
    """
    <Resource> model — replace this docstring.
    Table name: <resource>s
    """
    __tablename__ = "<resource>s"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    # Required string field
    name: Mapped[str] = mapped_column(String(255), nullable=False)

    # Unique field with index
    email: Mapped[str] = mapped_column(String(255), unique=True, index=True, nullable=False)

    # Optional field
    phone: Mapped[Optional[str]] = mapped_column(String(50), nullable=True)

    # Boolean flag with default
    is_active: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)

    def __repr__(self) -> str:
        return f"<{self.__class__.__name__} id={self.id} email={self.email!r}>"
