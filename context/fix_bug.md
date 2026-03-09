# Workflow: Fix Bug

Use this workflow when a bug is reported or discovered in any layer of the application.

---

## Decision: Subagents or Team?
Bug fixing requires **team coordination** — the diagnosing agent must communicate findings to the fixing agent. Steps are sequential, not parallel.

---

## Steps

### Step 1 — Triage (orchestrator)
Classify the bug before assigning agents:

| Type               | Symptoms                                              | Assign to          |
|--------------------|-------------------------------------------------------|--------------------|
| Backend logic bug  | Wrong response, wrong status code, missing validation | `backend_agent`    |
| Database bug       | Data not persisted, constraint error, migration fail  | `database_agent`   |
| Frontend bug       | UI broken, form doesn't submit, wrong text displayed  | `frontend_agent`   |
| Integration bug    | Frontend/backend contract mismatch                    | both agents        |
| Infrastructure bug | Container won't start, env var missing                | `devops_agent`     |

---

### Step 2 — Diagnose
The assigned agent reads:
- The error message or reproduction steps
- The relevant source files
- Related test output if available

Agent produces:
- Root cause statement: what is wrong and why
- Files involved: exact file paths and line numbers
- Proposed minimal fix

---

### Step 3 — Fix
The assigned agent implements the fix:
- Make the **minimal change** required — do not refactor surrounding code
- Do not change behavior of unrelated code
- If a schema change is needed → `database_agent` runs a migration first
- If a config change is needed → `devops_agent` updates the relevant file

---

### Step 4 — `testing_agent`
Write a **regression test** that:
- Reproduces the original bug (test should fail without the fix)
- Passes after the fix is applied
- Is added to the relevant test file, not a new file

---

### Step 5 — `reviewer_agent`
Verify:
- [ ] Fix is minimal — no unrelated changes
- [ ] Regression test added and passing
- [ ] No new rule violations introduced
- [ ] Root cause documented in a code comment if non-obvious

---

## Common Bug Patterns

### 422 Unprocessable Entity (unexpected)
- Check Pydantic schema field types and validators
- Check that the frontend is sending the correct field names and types

### 409 Conflict on first submission
- Check uniqueness constraint in the model
- Check service-level duplicate detection logic

### CORS error in browser
- Check `allow_origins` in `main.py` — must match the frontend's exact origin
- Never use `*` in production

### Container fails to start
- Check `docker compose logs <service>` for the error
- Verify all required env vars are present in `.env`
- Verify `depends_on` + `healthcheck` is correctly configured for `db`

### Migration fails on `upgrade head`
- Check that all models are imported in `alembic/env.py`
- Check for column type mismatches between model and migration file
- Never edit an already-applied migration — create a new one instead
