# Workflow: Create API Endpoint

Use this workflow whenever a new REST endpoint needs to be added to the backend.

---

## Decision: Subagents or Team?
- `database_agent` and `backend_agent` run **sequentially** (backend needs the model first)
- `testing_agent` runs **after** both complete
- Each agent works independently within its phase — **subagents** per phase

---

## Steps

### Step 1 — `database_agent` (if new data is required)
Determine if the endpoint needs a new table or column.

Tasks:
- Add or update the SQLAlchemy model in `backend/models/`
- Add the new column/table to `TimestampMixin` pattern if applicable
- Generate Alembic migration: `alembic revision --autogenerate -m "describe change"`
- Review and verify the migration file before applying
- Apply: `alembic upgrade head`

Skip this step if the endpoint only reads from existing tables.

---

### Step 2 — `backend_agent`
Implement the endpoint following the layered architecture.

Tasks:
1. **Schema** — create or update `backend/schemas/<resource>.py`
   - Define `<Resource>Request` (Pydantic input, with validators)
   - Define `<Resource>Response` (Pydantic output, `from_attributes=True`)

2. **Service** — implement logic in `backend/services/<resource>_service.py`
   - Query or write to DB using SQLAlchemy async patterns
   - Raise `HTTPException` for expected errors (404, 409, etc.)

3. **Route** — add handler in `backend/api/v1/routes/<resource>.py`
   - Declare `response_model`, `status_code`, `tags`
   - Inject `db: AsyncSession = Depends(get_db)`
   - Delegate all logic to the service — keep handler thin

4. **Register router** — ensure the new router is included in `main.py`

---

### Step 3 — `frontend_agent` (if the endpoint needs a UI integration)
Tasks:
- Add TypeScript types to `frontend/src/types/<resource>.ts`
- Add service function to `frontend/src/services/<resource>Service.ts` using `apiFetch`
- Update the relevant section component to call the new service
- Handle loading, success, and error states in the component

---

### Step 4 — `testing_agent`
Tasks:
- Add tests in `backend/tests/test_<resource>.py`:
  - Happy path → correct status code and response shape
  - Validation errors → 422 for each required field
  - Business errors → 404 / 409 as applicable
  - Auth errors → 401 if the endpoint is protected
- Add frontend tests if a new form or data-fetch was added

---

## Checklist Before Marking Complete
- [ ] Route has `response_model` and `status_code`
- [ ] Input validated with Pydantic (types, lengths, formats)
- [ ] Service layer handles all business logic
- [ ] Migration applied and `downgrade()` written
- [ ] At least 3 test cases: happy path, validation error, business error
- [ ] Frontend service function added and typed
- [ ] API contract consistent between `backend/schemas/` and `frontend/src/types/`
