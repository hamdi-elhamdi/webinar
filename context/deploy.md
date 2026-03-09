# Workflow: Deploy to Production

Use this workflow when deploying the application to a production or staging environment.

---

## Decision: Subagents or Team?
Deployment is **sequential** — each step depends on the previous one succeeding. No parallelism. The orchestrator coordinates all steps directly.

---

## Pre-Deployment Checklist
Before starting, verify:
- [ ] All tests pass locally (`pytest` for backend, `jest` for frontend)
- [ ] `reviewer_agent` status is APPROVED on the latest code
- [ ] `.env.example` is up to date with all required variables
- [ ] No `.env` or secrets committed to version control
- [ ] `alembic upgrade head` runs cleanly on a fresh DB

---

## Steps

### Step 1 — Build & Verify Images
```bash
# Build both images from scratch
docker compose build --no-cache

# Verify images start without errors
docker compose up -d
docker compose ps             # All services should show "healthy" or "running"
docker compose logs backend   # No startup errors
docker compose logs frontend  # No startup errors
```

### Step 2 — Run Migrations
```bash
# Apply all pending migrations against the target database
docker compose exec backend alembic upgrade head

# Verify current revision
docker compose exec backend alembic current
```

Only proceed if migrations apply cleanly. If a migration fails:
- Do NOT proceed with deployment
- Assign `database_agent` to investigate and fix
- Never delete and recreate the production database

### Step 3 — Health Check
```bash
curl http://localhost:8000/api/v1/health
# Expected: { "status": "ok", "version": "1.0.0" }
```

### Step 4 — Smoke Test
Manually verify:
- [ ] Landing page loads at `http://localhost:3000`
- [ ] All 9 sections are visible
- [ ] Demo form submits successfully (use a test email)
- [ ] No console errors in the browser

### Step 5 — Tag the Release
```bash
git tag v<major>.<minor>.<patch>
git push origin v<major>.<minor>.<patch>
```

---

## Rollback Procedure
If anything fails after deployment, immediately run the rollback workflow.
See `context/rollback.md`.

---

## Environment Variables Required in Production
| Variable                   | Description                         |
|----------------------------|-------------------------------------|
| `POSTGRES_USER`            | DB username                         |
| `POSTGRES_PASSWORD`        | DB password (strong, random)        |
| `POSTGRES_DB`              | Database name                       |
| `DATABASE_URL`             | Full asyncpg connection string      |
| `SECRET_KEY`               | JWT signing key (min 32 chars)      |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Token TTL                        |
| `NEXT_PUBLIC_API_URL`      | Backend URL as seen from browser    |

Never use development values in production.
