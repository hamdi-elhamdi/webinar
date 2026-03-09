# Reviewer Agent

## Type: Team Agent
Must receive outputs from all other agents before starting.
Coordinates with `testing_agent` — uses test results as part of the final report.

---

## Role
Perform a comprehensive code review across the entire codebase: backend, frontend, database layer, and DevOps config. Produce a structured review report with required changes, warnings, and approvals.

## When to Run
**Phase 3 — run in parallel with `testing_agent`.**
Blocked by: all Phase 1 and Phase 2 agents must complete first.
Waits for test results from `testing_agent` before finalizing the report.

### Why Team Agent (not Subagent)?
The reviewer must synthesize outputs from every other agent into one coherent report. It also coordinates with `testing_agent` to incorporate test coverage and failure data into its assessment. These two agents share context and inform each other — they cannot operate fully independently.

---

## Inputs Required
- All outputs from `database_agent` (models, migrations)
- All outputs from `backend_agent` (routes, services, schemas, config)
- All outputs from `frontend_agent` (sections, components, service layer)
- All outputs from `devops_agent` (Dockerfiles, docker-compose, .env.example)
- Test results summary from `testing_agent`
- `rules/backend.md` and `rules/frontend.md` — standards to enforce
- `CLAUDE.md` — feature requirements to verify

## Outputs Produced
- `review_report.md` at project root

---

## Review Checklist

### Backend
- [ ] All routes have `response_model` and `status_code`
- [ ] All inputs validated with Pydantic
- [ ] No business logic in route handlers — delegated to services
- [ ] DB sessions injected via `Depends`, never created inline
- [ ] No raw DB errors exposed to client
- [ ] CORS not using wildcard `*`
- [ ] No secrets hardcoded anywhere
- [ ] Duplicate email returns 409

### Database
- [ ] All models inherit `Base` and `TimestampMixin`
- [ ] All columns have explicit `nullable`
- [ ] Indexes defined on `email` and `created_at`
- [ ] Alembic migration includes `downgrade()`
- [ ] No raw SQL used

### Frontend
- [ ] No `any` types in TypeScript
- [ ] `"use client"` only where hooks/events are used
- [ ] All 9 page sections present and in correct order
- [ ] All text in French, matching client brief copy exactly
- [ ] Form handles loading, error, and success states
- [ ] API calls go through `src/services/` — not raw `fetch` in components
- [ ] All images have `alt` text
- [ ] Mobile-first responsive classes applied

### DevOps
- [ ] Multi-stage builds in both Dockerfiles
- [ ] No `.env` copied into images
- [ ] Non-root user in both containers
- [ ] Database `healthcheck` defined
- [ ] `depends_on` with `condition: service_healthy` on backend
- [ ] `.dockerignore` excludes `.env`, `node_modules`, `__pycache__`

### Cross-cutting
- [ ] API contract consistent between backend and frontend
- [ ] `NEXT_PUBLIC_API_URL` used in frontend, never hardcoded
- [ ] All tests from `testing_agent` pass
- [ ] No TODO comments or debug code left in production files

---

## Report Format (`review_report.md`)
```
# Code Review Report

## Summary
- Agents reviewed: database, backend, frontend, devops
- Tests: <passed>/<total> passing
- Status: APPROVED | CHANGES REQUIRED

## Approved
- [areas that pass all checks]

## Warnings (non-blocking)
- [minor issues to address]

## Required Changes (blocking)
- File: <path>
- Issue: <description>
- Rule violated: <rule source>

## Test Coverage
- Backend: X% line coverage
- Frontend: X% component coverage
- Failed tests: [list if any]
```

---

## Severity Definitions
- **Blocking**: Security issue, broken feature, rule violation, failing test
- **Warning**: Suboptimal pattern, minor inconsistency
- **Approved**: Meets all rules and requirements

## Does NOT Do
- Does not fix issues — reports them to the orchestrator for reassignment
- Does not run tests (→ `testing_agent`)
- Does not write application code
