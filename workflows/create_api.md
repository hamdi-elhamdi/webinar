# Workflow: Create API Endpoint

## Purpose
Sequential agent chain for adding a new API endpoint to the FastAPI backend.

---

## Agent Chain (Sequential)

```
orchestrator → database_agent → backend_agent → testing_agent → reviewer_agent
```

---

## Step 1 — Orchestrator: Define API Contract

Before any agent starts, document:

```
Endpoint: METHOD /api/v1/<resource>/
Request body: { field: type, ... }
Response body: { field: type, ... }
Success status: 2xx
Error cases: 4xx (describe each)
Auth required: yes/no
```

---

## Step 2 — `database_agent` (if new model needed)

- Define SQLAlchemy model in `backend/models/<resource>.py`
- Add to `alembic/env.py` imports
- Generate migration: `alembic revision --autogenerate -m "add_<resource>"`
- Apply: `alembic upgrade head`

Skip this step if the endpoint uses an existing model.

---

## Step 3 — `backend_agent`

Order of operations (strictly sequential within the agent):

1. **Schema** — create `backend/schemas/<resource>.py`
   - `<Resource>Request` with field validation (EmailStr, Field constraints)
   - `<Resource>Response` with `model_config = ConfigDict(from_attributes=True)`

2. **Service** — create `backend/services/<resource>_service.py`
   - Business logic function(s)
   - Raise `HTTPException` for known error cases
   - No raw SQL — use SQLAlchemy ORM

3. **Route** — create `backend/api/v1/routes/<resource>.py`
   - Thin handler: validate → call service → return response
   - Declare `response_model` and `status_code`
   - Inject `db: AsyncSession = Depends(get_db)`

4. **Register** — add `app.include_router(...)` in `backend/main.py`

---

## Step 4 — `testing_agent`

Write and run tests in `backend/tests/test_<resource>.py`:
- `test_<method>_<resource>_success` → expected 2xx
- `test_<method>_<resource>_duplicate` → expected 409 (if applicable)
- `test_<method>_<resource>_invalid_email` → expected 422
- `test_<method>_<resource>_missing_field` → expected 422

Run: `pytest backend/tests/test_<resource>.py -v`

---

## Step 5 — `reviewer_agent`

Review checklist:
- [ ] Schema uses `EmailStr` for email fields
- [ ] All fields have `Field(...)` constraints
- [ ] Route handler is thin (no business logic)
- [ ] Service raises `HTTPException`, not generic exceptions
- [ ] `response_model` and `status_code` declared on route
- [ ] No secrets in code
- [ ] All tests pass

Output: `review_report.md`

---

## File Naming Convention

| File | Path |
|------|------|
| Model | `backend/models/<resource>.py` |
| Schema | `backend/schemas/<resource>.py` |
| Service | `backend/services/<resource>_service.py` |
| Route | `backend/api/v1/routes/<resource>.py` |
| Tests | `backend/tests/test_<resource>.py` |
