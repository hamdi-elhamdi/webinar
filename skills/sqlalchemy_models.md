# Skill: SQLAlchemy Models

## Purpose
Define robust, consistent database models using SQLAlchemy 2.x ORM with PostgreSQL.

## Stack
- SQLAlchemy 2.x (declarative ORM)
- Python 3.11+
- Alembic for migrations

---

## Base Model
All models inherit from a shared `Base` that includes common audit fields.

```python
# models/base.py
from sqlalchemy import Column, Integer, DateTime, func
from sqlalchemy.orm import DeclarativeBase

class Base(DeclarativeBase):
    pass

class TimestampMixin:
    id = Column(Integer, primary_key=True, autoincrement=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
    )
```

---

## Model Definition Rules
- Every model must inherit `Base` and `TimestampMixin`
- Every model must define `__tablename__` as a lowercase snake_case string
- Use `nullable=False` by default — be explicit when `NULL` is intentional
- Use `unique=True` on fields that are business-unique (e.g., email)
- Define `__table_args__` for indexes and constraints

---

## Example: DemoRequest Model
```python
# models/demo.py
from sqlalchemy import Column, String, Boolean, Index
from models.base import Base, TimestampMixin

class DemoRequest(Base, TimestampMixin):
    __tablename__ = "demo_requests"
    __table_args__ = (
        Index("ix_demo_requests_email", "email"),
        Index("ix_demo_requests_created_at", "created_at"),
    )

    name = Column(String(100), nullable=False)
    email = Column(String(255), nullable=False, unique=True)
    restaurant_name = Column(String(150), nullable=False)
    phone = Column(String(30), nullable=True)
    contacted = Column(Boolean, default=False, nullable=False)
```

---

## Relationships
Use SQLAlchemy `relationship()` for ORM-level joins. Always define `back_populates` on both sides.

```python
from sqlalchemy import Column, Integer, ForeignKey
from sqlalchemy.orm import relationship

class Restaurant(Base, TimestampMixin):
    __tablename__ = "restaurants"

    name = Column(String(150), nullable=False)
    demo_requests = relationship("DemoRequest", back_populates="restaurant")

class DemoRequest(Base, TimestampMixin):
    __tablename__ = "demo_requests"

    restaurant_id = Column(Integer, ForeignKey("restaurants.id"), nullable=True)
    restaurant = relationship("Restaurant", back_populates="demo_requests")
```

---

## Enum Columns
```python
from sqlalchemy import Enum
import enum

class PlanType(str, enum.Enum):
    starter = "starter"
    pro = "pro"

class Subscription(Base, TimestampMixin):
    __tablename__ = "subscriptions"

    plan = Column(Enum(PlanType), nullable=False, default=PlanType.starter)
```

---

## Checklist
- [ ] Model inherits `Base` and `TimestampMixin`
- [ ] `__tablename__` is snake_case
- [ ] `id`, `created_at`, `updated_at` provided by mixin
- [ ] `nullable` explicitly set on all columns
- [ ] Indexes defined in `__table_args__`
- [ ] Relationships use `back_populates`
- [ ] No business logic inside the model class
