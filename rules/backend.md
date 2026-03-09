# Backend Rules

## Tech Stack
- **Language:** Python 3.11+
- **Framework:** FastAPI 0.110+
- **ORM:** SQLAlchemy 2.x (async)
- **Validation:** Pydantic v2
- **Database:** PostgreSQL 15
- **Migrations:** Alembic
- **Driver:** asyncpg
- **Config:** pydantic-settings
- **Auth:** python-jose + passlib (bcrypt)
- **Server:** Uvicorn

## Dependencies (`requirements.txt`)
```
fastapi
uvicorn[standard]
sqlalchemy[asyncio]
asyncpg
alembic
pydantic[email]
pydantic-settings
python-jose[cryptography]
passlib[bcrypt]
pytest
pytest-asyncio
httpx
```

---

## Project Structure
```
backend/
├── main.py                     # FastAPI app entry point — routers + middleware only
├── requirements.txt
├── Dockerfile
├── .dockerignore
│
├── core/
│   ├── config.py               # Settings via pydantic-settings (loads from .env)
│   ├── database.py             # Async engine, AsyncSessionLocal, get_db()
│   └── security.py             # JWT encode/decode, bcrypt hashing
│
├── models/
│   ├── base.py                 # Base (DeclarativeBase) + TimestampMixin
│   └── demo.py                 # DemoRequest model
│
├── schemas/
│   ├── demo.py                 # DemoRequest (input) + DemoResponse (output)
│   └── health.py               # HealthResponse
│
├── services/
│   └── demo_service.py         # All business logic for demo submissions
│
├── api/
│   └── v1/
│       ├── dependencies.py     # get_db, get_current_user
│       └── routes/
│           ├── demo.py         # POST /api/v1/demo/
│           └── health.py       # GET  /api/v1/health
│
├── alembic/
│   ├── env.py                  # Async Alembic config — imports all models
│   └── versions/               # Migration files — never edit after applied
│
└── tests/
    ├── conftest.py             # Fixtures: test client, test DB session
    ├── test_demo.py
    ├── test_health.py
    └── test_models.py
```

---

## Layer Responsibilities

| Layer      | Owns                                      | Must NOT contain              |
|------------|-------------------------------------------|-------------------------------|
| `routes/`  | HTTP binding, status codes, response_model | Business logic, DB queries    |
| `services/`| Business logic, validation rules          | HTTP concepts, raw SQL        |
| `models/`  | DB schema definition                      | Business logic                |
| `schemas/` | Serialization, input validation           | DB queries, business logic    |
| `core/`    | Config, DB connection, security utils     | Route or business logic       |

---

## Coding Standards

### General
- Use Python 3.11+
- Follow PEP 8
- Type hints required on all function signatures
- Functions must be small and single-responsibility
- Use `async def` everywhere — no blocking I/O

### FastAPI Routes
- One `APIRouter` per resource, one file per resource
- Every route must declare `response_model`, `status_code`, and `tags`
- Route handlers must be thin — delegate all logic to the service layer
- Version all routes under `/api/v1/`
- Use `Depends(get_db)` for DB sessions — never instantiate inline

```python
@router.post("/", response_model=DemoResponse, status_code=status.HTTP_201_CREATED, tags=["Demo"])
async def submit_demo(payload: DemoRequest, db: AsyncSession = Depends(get_db)) -> DemoResponse:
    return await create_demo_request(db, payload)
```

### Pydantic v2 Schemas
- Separate schemas for input (`Request`) and output (`Response`)
- Use `model_config = ConfigDict(from_attributes=True)` on all response schemas
- Constrain string lengths with `Field(min_length=, max_length=)`
- Use `EmailStr` for email fields
- Never reuse the same schema for input and output

### SQLAlchemy (async, 2.x)
- Use `select()` syntax — never `session.query()`
- All models must inherit `Base` and `TimestampMixin`
- `TimestampMixin` provides: `id`, `created_at`, `updated_at`
- Set `nullable` explicitly on every column
- Define indexes in `__table_args__` — index FKs and filtered/sorted columns
- Use `await db.commit()` after writes, `await db.refresh()` after insert

### Database Migrations (Alembic)
- Every schema change requires a new Alembic migration
- Never edit an already-applied migration file
- Always write and test `downgrade()` before applying
- Name migrations descriptively: `add_<col>_to_<table>`, `create_<table>_table`
- All models must be imported in `alembic/env.py` for autogenerate to work

### Security
- Never hardcode secrets — load all from environment variables via `core/config.py`
- Never expose raw database errors to the client
- Validate all user inputs with Pydantic before any DB operation
- CORS: set explicit `allow_origins` — never use `"*"` in production
- Passwords: hash with bcrypt via passlib — never store plain text
- JWT: sign with `HS256`, set expiry, validate on every protected request

### Error Handling

| Scenario                  | HTTP Status | Response body                         |
|---------------------------|-------------|---------------------------------------|
| Validation failure        | 422         | Pydantic default error format         |
| Resource not found        | 404         | `{ "detail": "Not found" }`           |
| Duplicate (e.g. email)    | 409         | `{ "detail": "Email already registered" }` |
| Unauthorized              | 401         | `{ "detail": "..." }` + `WWW-Authenticate` header |
| Unexpected server error   | 500         | `{ "detail": "Internal server error" }` (log full error server-side) |

Always use `HTTPException` — never let raw exceptions propagate to the client.

### Config (`core/config.py`)
```python
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    DATABASE_URL: str
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    ALLOWED_ORIGINS: list[str] = []

settings = Settings()
```

### Environment
- All secrets in `.env` — loaded via `pydantic-settings`
- Never commit `.env` — commit `.env.example` with empty values
- Required variables: `DATABASE_URL`, `SECRET_KEY`, `ACCESS_TOKEN_EXPIRE_MINUTES`

---

## API Endpoints

### `POST /api/v1/demo/`
- **Auth:** None
- **Request body:** `{ name, email, restaurant_name, phone? }`
- **201 Created:** `{ id, name, email, restaurant_name }`
- **409 Conflict:** email already registered
- **422:** validation error

### `GET /api/v1/health`
- **Auth:** None
- **200 OK:** `{ "status": "ok", "version": "1.0.0" }`

---

## Testing Standards
- Framework: `pytest` + `pytest-asyncio`
- HTTP client: `httpx.AsyncClient` with `ASGITransport`
- Use a separate test database — never use the production DB
- Each test must be isolated — clean up state after itself
- Minimum test cases per endpoint: happy path + validation error + business error
- Regression test required for every bug fix

### Test file ownership
| File                   | Tests                                      |
|------------------------|--------------------------------------------|
| `test_health.py`       | GET /health → 200                          |
| `test_demo.py`         | POST /demo → 201, 409, 422                 |
| `test_models.py`       | Model creation, uniqueness, timestamps     |
