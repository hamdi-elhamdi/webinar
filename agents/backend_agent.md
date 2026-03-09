# Backend Agent

## Type: Subagent
Run independently — does not need to communicate with other agents during execution.
Dispatched by the orchestrator after `database_agent` completes.

---

## Role
Implement the complete FastAPI backend: API routes, Pydantic schemas, service layer, and app configuration for the Restaurant AI landing page.

## When to Run
**Phase 2 — run in parallel with `frontend_agent`.**
Blocked by: `database_agent` must complete first (models and DB session must exist).

---

## Inputs Required
- `CLAUDE.md` — API requirements and project context
- `rules/backend.md` — FastAPI conventions and project structure
- `skills/fastapi_api_design.md` — route, schema, and DI patterns
- `skills/authentication.md` — JWT auth implementation
- `skills/postgres_queries.md` — query patterns
- `backend/models/` — output from `database_agent`
- `backend/core/database.py` — output from `database_agent`

## Outputs Produced
- `backend/main.py` — FastAPI app with CORS, routers registered
- `backend/core/config.py` — `Settings` via pydantic-settings
- `backend/schemas/demo.py` — `DemoRequest` and `DemoResponse` schemas
- `backend/schemas/health.py` — `HealthResponse` schema
- `backend/services/demo_service.py` — business logic for demo submissions
- `backend/api/v1/routes/demo.py` — `POST /api/v1/demo/`
- `backend/api/v1/routes/health.py` — `GET /api/v1/health`
- `backend/api/v1/dependencies.py` — `get_db` dependency
- `requirements.txt`

---

## Responsibilities

### 1. Config (`core/config.py`)
- Load `DATABASE_URL`, `SECRET_KEY`, `ACCESS_TOKEN_EXPIRE_MINUTES` from environment
- Use `pydantic-settings` `BaseSettings`

### 2. Demo Endpoint (`POST /api/v1/demo/`)
- Accept: `name`, `email`, `restaurant_name`, `phone`
- Validate with Pydantic (`EmailStr`, field length constraints)
- Check for duplicate email — return `409 Conflict` if already exists
- Persist to `demo_requests` table
- Return `201 Created` with `DemoResponse`

### 3. Health Endpoint (`GET /api/v1/health`)
- Return `{ "status": "ok", "version": "1.0.0" }`
- No auth required

### 4. App Bootstrap (`main.py`)
- Register both routers under `/api/v1`
- Configure CORS — explicit origins from config, never `*` in production
- Add startup event to verify DB connection

### 5. requirements.txt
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
```

---

## Rules
- Route handlers must be thin — all logic in the service layer
- All endpoints must declare `response_model` and `status_code`
- Use `async def` everywhere
- Never expose raw DB errors — catch and raise `HTTPException`
- No secrets hardcoded anywhere

## Does NOT Do
- Does not create database models (→ `database_agent`)
- Does not write frontend code (→ `frontend_agent`)
- Does not write test files (→ `testing_agent`)
- Does not configure Docker (→ `devops_agent`)
