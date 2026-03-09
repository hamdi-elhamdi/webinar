# Workflow: Create Feature

Use this workflow when implementing a new end-to-end feature that spans multiple layers.

---

## Decision: Subagents or Team?
- **Phase 1** (planning): orchestrator alone
- **Phase 2** (database): `database_agent` as subagent — independent
- **Phase 3** (backend + frontend): both as subagents — run in parallel
- **Phase 4** (tests + review): team agents — coordinate with each other

---

## Steps

### Step 1 — Orchestrator: Plan
Before dispatching any agent, the orchestrator must define:
- Feature name and user-facing description
- Data requirements: new tables, new columns, or existing schema?
- API contract: new endpoints? changes to existing ones?
- UI requirements: new sections, new form fields, updated components?
- Which agents are needed and in what order

Output a **feature brief** with:
```
Feature: <name>
Database changes: <yes/no — describe>
New endpoints: <list with method + path>
Frontend changes: <list of components/sections affected>
Acceptance criteria: <what "done" looks like>
```

---

### Step 2 — `database_agent` (if schema changes required)
Tasks:
- Add or update SQLAlchemy models
- Generate and verify Alembic migration
- Apply migration: `alembic upgrade head`
- Confirm schema is correct before backend starts

---

### Step 3 — Parallel: `backend_agent` + `frontend_agent`

Both agents receive the feature brief and agreed API contract. They work independently.

**`backend_agent`:**
- Create or update Pydantic schemas
- Implement service logic
- Add route handler
- Register router in `main.py`

**`frontend_agent`:**
- Add TypeScript types
- Add service function in `src/services/`
- Build or update section/component
- Connect to API using `apiFetch`
- Handle loading, error, success states

---

### Step 4 — Team: `testing_agent` + `reviewer_agent`

**`testing_agent`** (runs first):
- Write backend tests: happy path, validation, business errors
- Write frontend tests: render, form behavior, API call mocking
- Run full test suite — report results

**`reviewer_agent`** (waits for test results):
- Review all new code against `rules/backend.md` and `rules/frontend.md`
- Verify acceptance criteria from the feature brief are met
- Confirm test coverage is sufficient
- Output `review_report.md` with APPROVED or CHANGES REQUIRED

---

## Acceptance Criteria Template
A feature is complete when:
- [ ] Database schema updated and migration applied
- [ ] API endpoint returns correct response for happy path
- [ ] API endpoint returns correct errors for invalid input
- [ ] Frontend section renders correctly on mobile and desktop
- [ ] Form submits, shows loading state, handles error, shows success
- [ ] All new code passes `testing_agent` test suite
- [ ] `reviewer_agent` status is APPROVED
- [ ] No secrets hardcoded, no `any` types, no raw SQL
