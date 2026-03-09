# Prompt: Create API Endpoint

## Context
Read before starting:
- `rules/backend.md` — FastAPI standards, layer responsibilities, error codes
- `skills/fastapi_api_design.md` — route, schema, and DI patterns
- `skills/postgres_queries.md` — async query patterns
- `agents/context/create_api.md` — full workflow reference

---

## Goal
Implement a new REST API endpoint in the FastAPI backend, following the established layered architecture.

---

## Instructions

### Step 1 — Define the contract
Before writing any code, state:
- HTTP method and path (e.g. `POST /api/v1/demo/`)
- Request body fields and types
- Success response shape and status code
- Expected error responses (404, 409, 422, etc.)

### Step 2 — Schema (`backend/schemas/<resource>.py`)
- Create `<Resource>Request` with Pydantic v2
  - Use `EmailStr` for email fields
  - Use `Field(min_length=, max_length=)` for strings
- Create `<Resource>Response` with `model_config = ConfigDict(from_attributes=True)`
- Never reuse the same schema for input and output

### Step 3 — Service (`backend/services/<resource>_service.py`)
- Implement all business logic here — nothing in the route handler
- Use async SQLAlchemy 2.x patterns (`select()`, not `session.query()`)
- Raise `HTTPException` for expected errors with correct status code
- Check for duplicates before insert — return 409 if violated
- `await db.commit()` then `await db.refresh()` after insert

### Step 4 — Route (`backend/api/v1/routes/<resource>.py`)
- Use `APIRouter` with `prefix`, `tags`
- Declare `response_model`, `status_code` on every handler
- Inject DB session via `Depends(get_db)`
- Keep the handler body to 2–4 lines — all logic in the service

```python
@router.post("/", response_model=DemoResponse, status_code=status.HTTP_201_CREATED)
async def submit(payload: DemoRequest, db: AsyncSession = Depends(get_db)):
    return await create_demo_request(db, payload)
```

### Step 5 — Register router (`backend/main.py`)
- Add `app.include_router(router, prefix="/api/v1")`
- Only if this is a new router not yet registered

### Step 6 — Database (if new table or column needed)
- Update or create the SQLAlchemy model in `backend/models/`
- Run: `alembic revision --autogenerate -m "<description>"`
- Review the generated migration file
- Write and verify `downgrade()`
- Apply: `alembic upgrade head`

---

## Constraints
- Route handler must be thin — NO business logic in routes
- Use `async def` everywhere
- Every endpoint must have `response_model` and `status_code`
- Never hardcode secrets or base URLs
- Never expose raw DB errors to the client
- CORS must use explicit origins — never `"*"` in production

---

## Definition of Done
- [ ] Pydantic schemas defined (Request + Response)
- [ ] Service function handles all logic and error cases
- [ ] Route registered and returns correct status code
- [ ] Migration applied if schema changed
- [ ] At minimum 3 test cases: happy path, validation error, business error
