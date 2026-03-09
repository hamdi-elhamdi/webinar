# Workflow: Deploy

## Purpose
Full deployment pipeline: pre-checks → build → migrate → smoke test → tag.

---

## Agent Chain

```
orchestrator (pre-checks) → devops_agent (build) → database_agent (migrate) → testing_agent (smoke) → orchestrator (tag)
```

---

## Step 1 — Orchestrator: Pre-Checks

Before any build:

- [ ] All tests pass locally: `pytest` + `npm test`
- [ ] No uncommitted changes: `git status`
- [ ] `.env.example` matches all required env vars
- [ ] `review_report.md` status is APPROVED
- [ ] Docker daemon is running

If any check fails — **stop deployment**.

---

## Step 2 — `devops_agent`: Build

```bash
# Build all images
docker compose build --no-cache

# Verify images exist
docker images | grep -E "backend|frontend"
```

Check:
- [ ] Build completes without errors
- [ ] Non-root users in both images
- [ ] No secrets in image layers (`docker history` check)

---

## Step 3 — `database_agent`: Migrate

```bash
# Start only the database service
docker compose up -d db

# Wait for healthcheck
docker compose ps db  # must show "healthy"

# Run migrations
docker compose run --rm backend alembic upgrade head

# Verify
docker compose run --rm backend alembic current
```

Check:
- [ ] Migration applies without errors
- [ ] `alembic current` shows HEAD revision
- [ ] Downgrade tested in staging: `alembic downgrade -1`

---

## Step 4 — Full Stack Startup

```bash
docker compose up -d
docker compose ps  # all services: Up (healthy)
```

Check:
- [ ] `db` container: healthy
- [ ] `backend` container: healthy
- [ ] `frontend` container: healthy

---

## Step 5 — `testing_agent`: Smoke Tests

```bash
# Health endpoint
curl -f http://localhost:8000/api/v1/health
# Expected: {"status":"ok","version":"1.0.0"}

# Frontend loads
curl -f http://localhost:3000
# Expected: 200 OK, HTML contains "restoAI"

# Demo form submission
curl -X POST http://localhost:8000/api/v1/demo/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"smoke@test.com","restaurant_name":"Test Resto","phone":"0600000000"}'
# Expected: 201 Created
```

All 3 must pass. If any fails — rollback (see `workflows/rollback.md`).

---

## Step 6 — Orchestrator: Tag Release

```bash
git tag -a v<major>.<minor>.<patch> -m "Release v<version>: <description>"
git push origin --tags
```

Update `CHANGELOG.md` with:
- Version number
- Date
- What changed (features, fixes, migrations)

---

## Rollback Trigger

If Step 4 or Step 5 fails:
1. `docker compose down`
2. Follow `context/rollback.md`
3. `alembic downgrade -1` if migration was the issue
4. Re-tag previous known-good release

---

## Environment Variables Required

All must be set before deployment:

```
DATABASE_URL=postgresql+asyncpg://user:pass@db:5432/restoai
SECRET_KEY=<min 32 char random string>
ALLOWED_ORIGINS=https://yourdomain.com
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
```
