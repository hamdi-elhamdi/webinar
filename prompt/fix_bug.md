# Prompt: Fix Bug

## Context
Read before starting:
- `rules/backend.md` or `rules/frontend.md` — depending on bug location
- `agents/context/fix_bug.md` — triage and workflow reference

---

## Goal
Identify the root cause of a bug, implement the minimal fix, and add a regression test.

---

## Instructions

### Step 1 — Triage: classify the bug

| Symptom                                         | Layer          |
|-------------------------------------------------|----------------|
| Wrong HTTP status code or response body         | Backend route  |
| Data not persisted or wrong data saved          | Service or DB  |
| Migration fails on `alembic upgrade`            | Database       |
| UI renders wrong or form doesn't submit         | Frontend       |
| Backend URL not reached from frontend           | Integration    |
| Container won't start                           | DevOps / .env  |

### Step 2 — Reproduce
State the exact reproduction steps:
- What input or action triggers the bug?
- What is the expected behavior?
- What is the actual behavior?
- What is the exact error message or HTTP response?

### Step 3 — Locate root cause
Read the relevant source files — do not guess.
- For backend bugs: read the route → service → model chain
- For frontend bugs: read the component → service → `apiFetch` chain
- For migration bugs: read `alembic/versions/` and `models/`
- For container bugs: read `Dockerfile`, `docker-compose.yml`, `.env`

State:
- **Root cause**: what is wrong and why
- **File and line**: exact location of the defect

### Step 4 — Implement the fix
- Make the **minimal change** to fix the root cause
- Do not refactor surrounding code
- Do not change behavior of unrelated code
- If a schema change is needed, create a new Alembic migration — never edit an applied one
- If a config change is needed, update `.env.example` too

### Step 5 — Add a regression test
Write a test that:
- Reproduces the original bug (would fail without the fix)
- Passes after the fix
- Is added to the existing test file — not a new file

Backend regression test location: `backend/tests/test_<resource>.py`
Frontend regression test location: `frontend/src/__tests__/<Component>.test.tsx`

### Step 6 — Verify
```bash
# Backend
docker compose exec backend pytest

# Frontend
docker compose exec frontend npm test
```

All tests must pass before marking the bug as fixed.

---

## Common Bug Patterns

### Unexpected 422
- Check Pydantic schema field names match what the frontend is sending
- Check field types (e.g. `int` vs `str`)

### 409 on first submission
- Check uniqueness constraint in the model
- Check service-level duplicate detection logic

### CORS error in browser
- Check `allow_origins` in `main.py` matches the exact frontend origin
- Never use `"*"` in production

### Container fails to start
```bash
docker compose logs <service>
```
- Check all required env vars are in `.env`
- Check `depends_on` + DB `healthcheck` is correctly configured

### Migration fails
- Check all models are imported in `alembic/env.py`
- Check for type mismatches between model and migration file
- Never edit an applied migration — create a new one

### Frontend API call not reaching backend
- Check `NEXT_PUBLIC_API_URL` is set in `.env.local`
- Check the service function uses `apiFetch` with the correct path
- Check the path matches exactly: `/api/v1/demo/` (trailing slash matters)

---

## Constraints
- Fix must be minimal — no unrelated changes
- A regression test is required for every bug fix
- Never skip `downgrade()` when a migration is involved
- Do not use `--no-verify` to bypass git hooks

---

## Definition of Done
- [ ] Root cause identified and documented
- [ ] Minimal fix implemented
- [ ] Regression test added and passing
- [ ] All existing tests still pass
- [ ] No new rule violations introduced
