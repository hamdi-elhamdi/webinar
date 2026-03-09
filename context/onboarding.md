# Workflow: Developer Onboarding

Use this as the starting point for any developer or agent joining the project for the first time.

---

## Project Summary
A conversion-focused landing page for an AI-powered restaurant operations platform.
Single CTA: demo request form. Backend stores submissions in PostgreSQL.
All content is in French.

Stack: **Next.js 14 + TypeScript + Tailwind** (frontend) · **FastAPI + SQLAlchemy + PostgreSQL** (backend) · **Docker Compose** (local environment)

---

## Step 1 — Read These Files First (in order)
1. `CLAUDE.md` — project brief, page structure, tech stack, orchestration rules
2. `rules/backend.md` — FastAPI/PostgreSQL coding standards
3. `rules/frontend.md` — Next.js/TypeScript/Tailwind standards
4. `agents/context/architecture.md` — system diagram, directory structure, API contract

---

## Step 2 — Local Setup

### Prerequisites
- Docker and Docker Compose installed
- Node.js 20+ (for local frontend dev without Docker)
- Python 3.11+ (for local backend dev without Docker)

### Clone and configure environment
```bash
git clone <repo-url>
cd <project>

# Copy and fill in environment variables
cp .env.example .env
# Edit .env — set POSTGRES_PASSWORD and SECRET_KEY at minimum
```

### Start all services
```bash
docker compose up --build -d

# Verify all containers are running
docker compose ps
```

### Run database migrations
```bash
docker compose exec backend alembic upgrade head
```

### Verify the setup
```bash
# Backend health check
curl http://localhost:8000/api/v1/health
# → { "status": "ok", "version": "1.0.0" }

# Frontend
open http://localhost:3000
# → Landing page renders all 9 sections
```

---

## Step 3 — Understand the Agent System

### Agents (who does what)
| Agent              | Responsibility                        |
|--------------------|---------------------------------------|
| `database_agent`   | Models, migrations, DB layer          |
| `backend_agent`    | FastAPI routes, services, schemas     |
| `frontend_agent`   | Next.js sections, components, forms   |
| `devops_agent`     | Docker, docker-compose, env config    |
| `testing_agent`    | pytest + Jest tests                   |
| `reviewer_agent`   | Code review, approval report          |

### Workflows (how to get things done)
| Task                  | Playbook                                  |
|-----------------------|-------------------------------------------|
| New feature           | `agents/context/create_feature.md`        |
| New API endpoint      | `agents/context/create_api.md`            |
| Fix a bug             | `agents/context/fix_bug.md`               |
| Schema change         | `agents/context/add_migration.md`         |
| Deploy                | `agents/context/deploy.md`                |
| Emergency rollback    | `agents/context/rollback.md`              |
| Security audit        | `agents/context/security_audit.md`        |

### Skills (reusable implementation patterns)
Located in `skills/` — always check the relevant skill file before implementing:
- `fastapi_api_design.md`
- `sqlalchemy_models.md`
- `postgres_queries.md`
- `database_migrations.md`
- `authentication.md`
- `api_client_integration.md`
- `docker_containerization.md`
- `vue_components.md` (Next.js components)

---

## Step 4 — Development Workflow

### Making a change
1. Identify the right workflow in `agents/context/`
2. Assign the correct agent(s) following the workflow steps
3. Run tests after every change: `pytest` (backend) · `npm test` (frontend)
4. Request a review from `reviewer_agent` before merging

### Running tests
```bash
# Backend
docker compose exec backend pytest

# Frontend
docker compose exec frontend npm test
```

---

## Key Conventions
- All user-facing text is in **French**
- No `any` types in TypeScript
- No raw SQL — use SQLAlchemy ORM
- No hardcoded secrets — always use environment variables
- Route handlers are thin — all logic lives in service layer
- API calls on the frontend go through `src/services/` only
