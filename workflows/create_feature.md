# Workflow: Create Feature

## Purpose
End-to-end workflow for implementing a new feature that spans database, backend, and frontend.

---

## Agent Assignments

| Phase | Agent(s) | Mode | Blocked by |
|-------|----------|------|------------|
| 1 — Plan | orchestrator | sequential | — |
| 2 — Database | `database_agent` | subagent | Phase 1 |
| 3 — Implementation | `backend_agent` + `frontend_agent` | parallel subagents | Phase 2 |
| 4 — QA | `testing_agent` + `reviewer_agent` | team (coordinated) | Phase 3 |

---

## Phase 1 — Orchestrator: Define Feature Brief

Output a feature brief before dispatching any agent:

```
Feature: <name>
Database changes: <yes/no — describe tables/columns>
New endpoints: <METHOD /path — request/response shape>
Frontend changes: <sections/components affected>
Acceptance criteria:
  - [ ] ...
```

---

## Phase 2 — `database_agent`

1. Add or modify SQLAlchemy model in `backend/models/`
2. Create Alembic migration: `alembic revision --autogenerate -m "<description>"`
3. Review generated migration — verify upgrade() and downgrade()
4. Apply: `alembic upgrade head`
5. Confirm schema matches model before proceeding

---

## Phase 3 — Parallel: `backend_agent` + `frontend_agent`

Both receive the feature brief and API contract. They work independently.

**`backend_agent`:**
- Create/update Pydantic schemas in `backend/schemas/`
- Implement service logic in `backend/services/`
- Add route handler in `backend/api/v1/routes/`
- Register router in `backend/main.py`

**`frontend_agent`:**
- Add TypeScript types in `frontend/src/types/`
- Add service function in `frontend/src/services/`
- Build or update section in `frontend/src/sections/`
- Connect to API using `apiFetch`
- Handle loading / error / success states

---

## Phase 4 — Team: `testing_agent` + `reviewer_agent`

**`testing_agent`** runs first:
- Backend: happy path, validation errors, business errors
- Frontend: render, form behavior, API mocking
- Run suite, report pass/fail to `reviewer_agent`

**`reviewer_agent`** (after test results received):
- Check code against `rules/backend.md` and `rules/frontend.md`
- Verify acceptance criteria from feature brief
- Check test coverage
- Output `review_report.md`: APPROVED or CHANGES REQUIRED

---

## Parallelism Rules

- Phases 2 and 3 must NOT overlap — database must be stable before backend starts
- Phase 3 agents are fully independent of each other — always run in parallel
- Phase 4 agents coordinate: testing_agent passes results, reviewer_agent consumes them

---

## Done Criteria

- [ ] Migration applied cleanly with downgrade()
- [ ] API endpoint returns 2xx for valid input
- [ ] API endpoint returns correct errors (4xx) for invalid input
- [ ] Frontend section renders on mobile and desktop
- [ ] Form handles all 3 states: loading, error, success
- [ ] All tests pass
- [ ] `review_report.md` status: APPROVED
- [ ] No secrets hardcoded, no `any` types, no raw SQL
