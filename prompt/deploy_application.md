# Prompt: Deploy Application

## Context
Read before starting:
- `agents/context/deploy.md` — full deployment workflow and checklist
- `agents/context/rollback.md` — emergency rollback procedure
- `agents/devops_agent.md` — Docker and environment configuration
- `skills/docker_containerization.md` — Docker patterns and commands

---

## Goal
Build, verify, and deploy the full application (PostgreSQL + FastAPI backend + Next.js frontend) using Docker Compose.

---

## Pre-Deployment Checklist
Do not proceed until all items are confirmed:
- [ ] All tests pass: `pytest` (backend) and `npm test` (frontend)
- [ ] `reviewer_agent` status is APPROVED on the latest code
- [ ] `.env` is configured with production values (strong `SECRET_KEY`, real DB credentials)
- [ ] No `.env` committed to version control
- [ ] `.env.example` is up to date with all required variables
- [ ] `alembic upgrade head` runs cleanly on a fresh database locally

---

## Instructions

### Step 1 — Configure environment
```bash
cp .env.example .env
# Edit .env — set at minimum:
# POSTGRES_PASSWORD (strong, random)
# SECRET_KEY (min 32 characters, random)
# POSTGRES_USER, POSTGRES_DB
# DATABASE_URL=postgresql+asyncpg://<user>:<pass>@db/<db>
# NEXT_PUBLIC_API_URL=http://backend:8000
```

### Step 2 — Build images from scratch
```bash
docker compose build --no-cache
```
Fix any build errors before continuing — do not proceed with a broken image.

### Step 3 — Start all services
```bash
docker compose up -d
```

### Step 4 — Verify all services are healthy
```bash
docker compose ps
# All services must show status "running" or "healthy"

docker compose logs backend --tail=30
# Must show: "Uvicorn running on http://0.0.0.0:8000"
# Must NOT show: connection errors, import errors

docker compose logs frontend --tail=30
# Must show: server started on port 3000
```

### Step 5 — Run database migrations
```bash
docker compose exec backend alembic upgrade head
docker compose exec backend alembic current
# Confirm the expected revision is applied
```

If migration fails:
- Stop — do NOT continue with deployment
- Read the error in `docker compose logs backend`
- Fix the migration issue using `agents/context/add_migration.md`
- Never delete and recreate the production database to fix a migration

### Step 6 — Health check
```bash
curl http://localhost:8000/api/v1/health
# Expected: { "status": "ok", "version": "1.0.0" }
```
If this fails, the backend is not running correctly — check logs before proceeding.

### Step 7 — Smoke test
Manually verify in a browser:
- [ ] `http://localhost:3000` — landing page loads with all 9 sections
- [ ] All French copy is visible and correct
- [ ] Demo form submits successfully (use a test email)
- [ ] Success message appears after form submission
- [ ] No console errors in browser DevTools

### Step 8 — Tag the release
```bash
git tag v<major>.<minor>.<patch> -m "Release v<version>"
git push origin v<major>.<minor>.<patch>
```

---

## Required Environment Variables

| Variable                      | Description                             | Example                        |
|-------------------------------|-----------------------------------------|--------------------------------|
| `POSTGRES_USER`               | DB username                             | `restaurant_user`              |
| `POSTGRES_PASSWORD`           | DB password — strong and random         | (generate with `openssl rand`) |
| `POSTGRES_DB`                 | Database name                           | `restaurant_db`                |
| `DATABASE_URL`                | Full asyncpg connection string          | `postgresql+asyncpg://...`     |
| `SECRET_KEY`                  | JWT signing key — min 32 chars          | (generate with `openssl rand`) |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | JWT token TTL                           | `60`                           |
| `NEXT_PUBLIC_API_URL`         | Backend URL reachable from the browser  | `http://backend:8000`          |

Generate strong secrets:
```bash
openssl rand -hex 32
```

---

## Rollback
If anything fails after deployment:
```bash
# Immediate: bring down the current deployment
docker compose down

# Roll back the database if a migration was applied
docker compose exec backend alembic downgrade -1

# Restore the previous image/tag and restart
git checkout v<previous-tag>
docker compose build --no-cache
docker compose up -d
```

See `agents/context/rollback.md` for the full rollback procedure.

---

## Constraints
- Never use development `.env` values in production
- Never use `SECRET_KEY=secret` or any obvious placeholder
- Never skip the health check step
- Never skip migrations — always run `alembic upgrade head` before smoke testing
- If any step fails, stop and diagnose before proceeding

---

## Definition of Done
- [ ] All containers running and healthy
- [ ] Migrations applied and verified
- [ ] Health check returns 200
- [ ] Smoke test passes (all 9 sections visible, form submits)
- [ ] Release tagged in git
