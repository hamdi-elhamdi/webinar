# Skill: PostgreSQL Queries

## Purpose
Write efficient, safe, and maintainable database queries using SQLAlchemy async ORM with PostgreSQL.

## Stack
- PostgreSQL 15+
- SQLAlchemy 2.x (async)
- asyncpg driver

---

## Connection Setup
```python
# core/database.py
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from core.config import settings

engine = create_async_engine(
    settings.DATABASE_URL,  # postgresql+asyncpg://user:pass@host/db
    pool_size=10,
    max_overflow=20,
    echo=False,
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    expire_on_commit=False,
    class_=AsyncSession,
)
```

---

## Query Patterns

### Select one by field
```python
from sqlalchemy import select
from models.demo import DemoRequest

async def get_demo_by_email(db: AsyncSession, email: str):
    result = await db.execute(
        select(DemoRequest).where(DemoRequest.email == email)
    )
    return result.scalar_one_or_none()
```

### Select all with filter
```python
async def get_all_demos(db: AsyncSession, limit: int = 50):
    result = await db.execute(
        select(DemoRequest)
        .order_by(DemoRequest.created_at.desc())
        .limit(limit)
    )
    return result.scalars().all()
```

### Insert
```python
async def create_demo(db: AsyncSession, data: dict):
    record = DemoRequest(**data)
    db.add(record)
    await db.commit()
    await db.refresh(record)
    return record
```

### Update
```python
from sqlalchemy import update

async def mark_demo_contacted(db: AsyncSession, demo_id: int):
    await db.execute(
        update(DemoRequest)
        .where(DemoRequest.id == demo_id)
        .values(contacted=True)
    )
    await db.commit()
```

### Delete
```python
from sqlalchemy import delete

async def delete_demo(db: AsyncSession, demo_id: int):
    await db.execute(
        delete(DemoRequest).where(DemoRequest.id == demo_id)
    )
    await db.commit()
```

---

## Rules
- Always use SQLAlchemy ORM — avoid raw SQL unless complex aggregations require it
- Always `await db.commit()` after writes; always `await db.refresh()` after insert if you need the updated object
- Use `scalar_one_or_none()` for single-row queries (raises if multiple rows returned)
- Use `scalars().all()` for multi-row queries
- Never run queries outside of an injected `AsyncSession`
- Index all foreign keys and fields used in `WHERE` or `ORDER BY` clauses

---

## Indexing (in model definition)
```python
from sqlalchemy import Index

class DemoRequest(Base):
    __tablename__ = "demo_requests"
    __table_args__ = (
        Index("ix_demo_email", "email"),
        Index("ix_demo_created_at", "created_at"),
    )
```

---

## Checklist
- [ ] Using async SQLAlchemy 2.x syntax (`select()`, not `session.query()`)
- [ ] Session always passed as parameter — never created inside a function
- [ ] Commits only after confirmed writes
- [ ] Indexed fields that are filtered or sorted on
- [ ] No raw SQL strings for standard CRUD
