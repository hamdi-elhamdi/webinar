# Skill: FastAPI API Design

## Purpose
Design, create, and maintain production-grade REST APIs using FastAPI with proper structure, validation, and error handling.

## Stack
- Python 3.11+
- FastAPI
- Pydantic v2
- SQLAlchemy (async)

---

## Project Structure
```
api/
└── v1/
    ├── __init__.py
    ├── routes/
    │   ├── demo.py
    │   └── health.py
    ├── dependencies.py      # Shared DI (DB session, auth)
    └── errors.py            # Custom exception handlers
```

---

## Route Design Rules
- Always version routes under `/api/v1/`
- One `APIRouter` per resource domain
- Always declare `response_model`, `status_code`, and `tags`
- Use `async def` for all route handlers
- Keep route handlers thin — delegate logic to the service layer

```python
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from schemas.demo import DemoRequest, DemoResponse
from services.demo_service import create_demo_request
from core.database import get_db

router = APIRouter(prefix="/demo", tags=["Demo"])

@router.post(
    "/",
    response_model=DemoResponse,
    status_code=status.HTTP_201_CREATED,
)
async def submit_demo(
    payload: DemoRequest,
    db: AsyncSession = Depends(get_db),
) -> DemoResponse:
    return await create_demo_request(db, payload)
```

---

## Pydantic Schemas
- Separate schemas for Request, Response, and DB models
- Use `model_config = ConfigDict(from_attributes=True)` on response schemas
- Always constrain string lengths and validate formats

```python
from pydantic import BaseModel, EmailStr, ConfigDict, Field

class DemoRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    restaurant_name: str = Field(..., min_length=2, max_length=150)
    phone: str = Field(..., pattern=r"^\+?[\d\s\-]{7,20}$")

class DemoResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: str
    restaurant_name: str
```

---

## Dependency Injection
- DB sessions are always injected via `Depends(get_db)`
- Never instantiate services or DB sessions inside route handlers

```python
from core.database import AsyncSessionLocal
from sqlalchemy.ext.asyncio import AsyncSession
from typing import AsyncGenerator

async def get_db() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        yield session
```

---

## Error Handling
- Use `HTTPException` for expected client errors
- Register global handlers in `main.py` for unexpected errors
- Never leak internal error details to the client

```python
from fastapi import HTTPException, status

raise HTTPException(
    status_code=status.HTTP_404_NOT_FOUND,
    detail="Resource not found",
)
```

---

## App Bootstrap (`main.py`)
```python
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api.v1.routes import demo, health

app = FastAPI(title="Restaurant AI API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],  # Never use "*" in production
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(demo.router, prefix="/api/v1")
app.include_router(health.router, prefix="/api/v1")
```

---

## Checklist
- [ ] Route has `response_model` and `status_code`
- [ ] Input validated with Pydantic
- [ ] Logic delegated to service layer
- [ ] DB session injected via `Depends`
- [ ] Errors use `HTTPException` with clear messages
- [ ] No secrets hardcoded
