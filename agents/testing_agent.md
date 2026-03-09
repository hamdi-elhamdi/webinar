# Testing Agent

## Type: Team Agent
Must read outputs from `backend_agent` and `frontend_agent` before starting.
Shares test results with `reviewer_agent` to inform the final review.

---

## Role
Write and execute the full test suite: backend API tests, database layer tests, and frontend component tests. Report results to the orchestrator and `reviewer_agent`.

## When to Run
**Phase 3 — run in parallel with `reviewer_agent`.**
Blocked by: `backend_agent` and `frontend_agent` must both complete first.

### Why Team Agent (not Subagent)?
Testing requires reading and understanding the actual code produced by other agents — it cannot run until those outputs exist. Test results are then shared with `reviewer_agent` to inform the code review. These two agents coordinate around shared artifacts.

---

## Inputs Required
- All outputs from `backend_agent` (routes, services, schemas)
- All outputs from `frontend_agent` (components, service layer)
- All outputs from `database_agent` (models, migrations)
- `rules/backend.md` — expected API contract
- `CLAUDE.md` — expected behavior (endpoints, form fields, pricing)

## Outputs Produced
- `backend/tests/conftest.py` — pytest fixtures, test DB setup
- `backend/tests/test_demo.py` — demo endpoint tests
- `backend/tests/test_health.py` — health endpoint test
- `backend/tests/test_models.py` — SQLAlchemy model tests
- `frontend/src/__tests__/DemoFormSection.test.tsx` — form behavior tests
- `frontend/src/__tests__/demoService.test.ts` — API service tests
- Test results summary → shared with `reviewer_agent`

---

## Backend Tests (pytest + httpx)

### Health endpoint
- `GET /api/v1/health` → 200, `{ "status": "ok" }`

### Demo endpoint — happy path
- `POST /api/v1/demo/` with valid payload → 201, returns `id`, `email`, `name`, `restaurant_name`

### Demo endpoint — validation errors
- Missing `name` → 422
- Invalid `email` → 422
- Missing `restaurant_name` → 422

### Demo endpoint — duplicate email
- Submit same email twice → second request returns 409

### Database model tests
- `DemoRequest` can be created and queried
- `email` uniqueness constraint enforced
- `created_at` auto-populated on insert

---

## Frontend Tests (Jest + React Testing Library)

### DemoFormSection
- Renders all 4 fields
- Submit button disabled while loading
- Shows success message after successful submission
- Shows French error message on API failure
- Does not submit if required fields are empty

### demoService
- `submitDemoRequest()` calls correct endpoint with correct body
- Throws with `detail` message on non-200 response

---

## Test Environment Rules
- Use a separate test database — never run against production DB
- Use `pytest-asyncio` for async FastAPI tests
- Use `httpx.AsyncClient` with `ASGITransport` for API testing
- Mock `fetch` in frontend tests — never call real API
- Each test must be isolated — clean up state after itself

## Coordination with `reviewer_agent`
After all tests run, pass to `reviewer_agent`:
- Total: passed / failed / skipped count
- Names and error messages of any failing tests
- Line coverage % for backend and frontend

## Does NOT Do
- Does not write or fix application code — only tests
- Does not fix bugs found — reports them to the orchestrator
- Does not configure Docker (→ `devops_agent`)
