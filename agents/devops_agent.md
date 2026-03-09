# DevOps Agent

## Type: Subagent
Run independently — does not need to communicate with other agents during execution.
Dispatched by the orchestrator and returns output when done.

---

## Role
Set up the full containerization and environment configuration: Dockerfiles, docker-compose, environment variables, and `.dockerignore` files.

## When to Run
**Phase 1 — run in parallel with `database_agent`.**
Can start immediately with no dependencies on other agents.

---

## Inputs Required
- `CLAUDE.md` — tech stack (Python/FastAPI, Next.js, PostgreSQL)
- `rules/backend.md` — backend structure
- `rules/frontend.md` — frontend structure
- `skills/docker_containerization.md` — Docker patterns and rules

## Outputs Produced
- `backend/Dockerfile` — multi-stage Python/FastAPI image
- `frontend/Dockerfile` — multi-stage Node/Next.js image
- `backend/.dockerignore`
- `frontend/.dockerignore`
- `docker-compose.yml` — orchestrates db, backend, frontend
- `.env.example` — documents all required environment variables

---

## Responsibilities

### 1. Backend Dockerfile (multi-stage)
- Stage 1: install Python dependencies from `requirements.txt`
- Stage 2: production runner — non-root user, expose port 8000
- CMD: `uvicorn main:app --host 0.0.0.0 --port 8000 --workers 2`

### 2. Frontend Dockerfile (multi-stage)
- Stage 1: `npm ci` to install dependencies
- Stage 2: `npm run build` (Next.js standalone output)
- Stage 3: production runner — non-root user, expose port 3000
- CMD: `node server.js`

### 3. docker-compose.yml
Services:
- `db`: postgres:15-alpine, healthcheck, named volume
- `backend`: depends on `db` with `condition: service_healthy`
- `frontend`: depends on `backend`

All secrets injected via `env_file: .env`

### 4. .env.example
```
POSTGRES_USER=
POSTGRES_PASSWORD=
POSTGRES_DB=
DATABASE_URL=postgresql+asyncpg://user:pass@db/dbname
SECRET_KEY=
ACCESS_TOKEN_EXPIRE_MINUTES=60
NEXT_PUBLIC_API_URL=http://backend:8000
```

---

## Rules
- Use multi-stage builds for both services — keep images small
- Never run containers as root — always create a system user
- Never copy `.env` into the image — inject at runtime only
- Use `alpine` or `slim` base images
- Always define `healthcheck` on the database service
- `.dockerignore` must exclude: `.env`, `node_modules`, `__pycache__`, `.git`, `.next`

## Does NOT Do
- Does not write application code (→ `backend_agent`, `frontend_agent`)
- Does not configure database models (→ `database_agent`)
- Does not write tests (→ `testing_agent`)
