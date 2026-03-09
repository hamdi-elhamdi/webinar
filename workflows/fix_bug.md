# Workflow: Fix Bug

## Purpose
Structured workflow for diagnosing, fixing, testing, and reviewing a bug.

---

## Agent Chain

```
orchestrator (triage) → [backend_agent | frontend_agent] → testing_agent → reviewer_agent
```

---

## Step 1 — Orchestrator: Triage

Before dispatching:

1. **Reproduce** the bug with a minimal case
2. **Locate** the failing code (backend / frontend / infra)
3. **Classify:**
   - `backend-logic` — wrong service/route behavior
   - `backend-schema` — validation error
   - `backend-db` — query or migration issue
   - `frontend-render` — component displays incorrectly
   - `frontend-form` — form state or submission error
   - `frontend-api` — wrong API call or response handling
   - `infra` — Docker, env var, or config issue

4. Output a **bug brief:**
```
Bug ID: BUG-<n>
Classification: <type>
Symptom: <what the user sees>
Expected behavior: <what should happen>
Root cause hypothesis: <where/why it's broken>
Files to modify: <list>
```

---

## Step 2 — Fix Agent

Assign based on classification:

**→ `backend_agent`** for: backend-logic, backend-schema, backend-db
**→ `frontend_agent`** for: frontend-render, frontend-form, frontend-api
**→ `devops_agent`** for: infra

Fix rules:
- Minimal change — fix only the root cause
- Do not refactor surrounding code
- Do not add new features while fixing
- Add a comment `# BUG-<n> fix: <one-line explanation>` if the fix is non-obvious

---

## Step 3 — `testing_agent`

1. Write a regression test that **fails before** the fix and **passes after**
2. Run the relevant test suite
3. Confirm no existing tests were broken
4. Report: `BUG-<n>: FIXED | tests pass | regression test added`

---

## Step 4 — `reviewer_agent`

Review:
- [ ] Root cause correctly identified and fixed
- [ ] Fix is minimal — no unrelated changes
- [ ] Regression test present
- [ ] All tests pass
- [ ] No new security issues introduced

Output: `review_report.md` with `BUG-<n>: APPROVED` or `CHANGES REQUIRED`

---

## Quick Reference

| Symptom | Classification | Agent |
|---------|---------------|-------|
| 500 on valid POST | backend-logic | backend_agent |
| 422 on valid input | backend-schema | backend_agent |
| DB unique violation leaks | backend-db | backend_agent |
| Section not rendering | frontend-render | frontend_agent |
| Form submits with wrong data | frontend-form | frontend_agent |
| API call 404 in browser | frontend-api | frontend_agent |
| Container fails to start | infra | devops_agent |
