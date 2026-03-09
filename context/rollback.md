# Workflow: Emergency Rollback

Use this workflow when a deployment causes a critical failure and the application must be reverted immediately.

---

## Decision: Subagents or Team?
Rollback is an **emergency sequential workflow** — speed and correctness matter more than parallelism. The orchestrator runs all steps directly, not through agents.

---

## Severity Classification

| Severity | Condition                                              | Action          |
|----------|--------------------------------------------------------|-----------------|
| Critical | App down, data loss risk, security breach              | Rollback NOW    |
| High     | Core feature broken (form won't submit, 500 on health) | Rollback NOW    |
| Medium   | Visual bug, non-critical section broken                | Fix forward     |
| Low      | Minor copy error, styling issue                        | Fix forward     |

Only roll back for Critical or High severity. For Medium/Low, use `fix_bug.md` instead.

---

## Step 1 — Stop the Bleeding
Take the service offline or revert to the previous image immediately.

```bash
# Option A: Roll back to the previous Docker image tag
docker compose down
docker compose up -d --build  # only if previous image is available locally

# Option B: Roll back to a previous git tag
git checkout v<previous-tag>
docker compose build --no-cache
docker compose up -d
```

---

## Step 2 — Roll Back the Database (if migrations were applied)

### Check current revision
```bash
docker compose exec backend alembic current
```

### Roll back one migration
```bash
docker compose exec backend alembic downgrade -1
```

### Roll back to a specific revision
```bash
docker compose exec backend alembic downgrade <revision_id>
# Find revision IDs with: alembic history --verbose
```

> Only roll back the database if the new migration introduced a breaking change.
> If the schema is backward-compatible with the previous code version, skip this step.

---

## Step 3 — Verify Recovery
```bash
# Health check
curl http://localhost:8000/api/v1/health
# → { "status": "ok" }

# Check all containers are running
docker compose ps

# Check for errors in logs
docker compose logs --tail=50 backend
docker compose logs --tail=50 frontend
```

---

## Step 4 — Diagnose Root Cause
After the service is stable, assign `fix_bug.md` workflow:
- What triggered the failure?
- Which agent introduced the breaking change?
- Was it a code bug, migration error, or config issue?

Document findings before attempting re-deployment.

---

## Step 5 — Re-deploy Safely
Once the root cause is fixed and all tests pass:
1. Follow `context/deploy.md` from the beginning
2. Do not skip the pre-deployment checklist
3. Test the specific scenario that caused the rollback

---

## Prevention Checklist (after every rollback)
- [ ] Root cause identified and documented
- [ ] Regression test added to prevent recurrence
- [ ] `alembic downgrade` was tested locally before this deployment
- [ ] Pre-deployment checklist in `deploy.md` was followed
- [ ] `reviewer_agent` had approved the code before it was deployed

---

## Database Safety Rules During Rollback
- Never drop a table or column to "undo" a migration — always use `alembic downgrade`
- Never modify migration files that have already been applied to production
- If `downgrade()` fails, stop and escalate — do not attempt manual SQL fixes without understanding the full impact
