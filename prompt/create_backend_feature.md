# Prompt: Create Backend Feature

## Context
Read before starting:
- `rules/backend.md` — full FastAPI/PostgreSQL standards
- `skills/fastapi_api_design.md` — route and schema patterns
- `skills/sqlalchemy_models.md` — model definition
- `skills/postgres_queries.md` — async query patterns
- `skills/database_migrations.md` — Alembic workflow
- `agents/context/create_feature.md` — end-to-end feature workflow

---

## Goal
Implement a complete backend feature: model (if needed), schema, service logic, and API endpoint.

---

## Instructions

### Step 1 — Analyze the feature request
Answer these before writing code:
- What data does this feature create, read, update, or delete?
- Does it require a new table, new columns, or existing schema?
- What are the business rules? (e.g. unique constraints, required fields, access control)
- What API endpoints are needed?

### Step 2 — Database layer (if schema changes required)
- Add or update the model in `backend/models/`
- Every model must inherit `Base` and `TimestampMixin` from `models/base.py`
- Set `nullable` explicitly on every column
- Define indexes in `__table_args__` for filtered/sorted fields
- Generate migration: `alembic revision --autogenerate -m "<verb>_<what>_<table>"`
- Review the migration — verify `downgrade()` is correct
- Apply: `alembic upgrade head`

### Step 3 — Schemas (`backend/schemas/<resource>.py`)
- `<Resource>Request` — Pydantic v2 input schema with validation constraints
- `<Resource>Response` — output schema with `ConfigDict(from_attributes=True)`
- Never share the same schema for input and output

### Step 4 — Service (`backend/services/<resource>_service.py`)
- All business logic lives here — not in the route
- Use `select()` syntax (SQLAlchemy 2.x async)
- Always `await db.commit()` after writes, `await db.refresh()` after insert
- Raise `HTTPException` with correct status code for expected errors:
  - 404 if resource not found
  - 409 if unique constraint violated
  - 401/403 for auth failures

### Step 5 — Route (`backend/api/v1/routes/<resource>.py`)
- Thin handler — delegates entirely to service
- Declare `response_model`, `status_code`, `tags`
- Inject `db: AsyncSession = Depends(get_db)`

### Step 6 — Register and verify
- Add router to `main.py` if new
- Test manually with `curl` or the FastAPI `/docs` UI

---

## Layer Responsibility Reminder

| Layer     | Owns                        | Must NOT contain        |
|-----------|-----------------------------|-------------------------|
| Route     | HTTP binding only           | Business logic, queries |
| Service   | All business logic          | HTTP concepts           |
| Model     | DB schema only              | Logic                   |
| Schema    | Validation + serialization  | Queries, logic          |

---

## Constraints
- `async def` everywhere
- No raw SQL — use SQLAlchemy ORM
- No secrets hardcoded
- All inputs validated with Pydantic before any DB operation
- Never expose raw DB error messages to the client

---

## Definition of Done
- [ ] Model updated and migration applied (if schema changed)
- [ ] Input and output schemas defined
- [ ] Service implements all logic with correct error handling
- [ ] Route handler is thin and registered in `main.py`
- [ ] Tests cover happy path + validation error + business error
