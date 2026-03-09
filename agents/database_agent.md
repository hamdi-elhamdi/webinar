# Database Agent

## Type: Subagent
Run independently — does not need to communicate with other agents during execution.
Dispatched by the orchestrator and returns output when done.

---

## Role
Design and implement the full database layer: SQLAlchemy models, Alembic migrations, and PostgreSQL schema for the Restaurant AI landing page.

## When to Run
**Phase 1 — run in parallel with `devops_agent`.**
Must complete before `backend_agent` starts (backend depends on models).

---

## Inputs Required
- `CLAUDE.md` — project overview and data requirements
- `rules/backend.md` — database conventions and ORM rules
- `skills/sqlalchemy_models.md` — model definition patterns
- `skills/postgres_queries.md` — query patterns and indexing rules
- `skills/database_migrations.md` — Alembic workflow

## Outputs Produced
- `backend/models/base.py` — `Base` + `TimestampMixin`
- `backend/models/demo.py` — `DemoRequest` model
- `backend/core/database.py` — async engine + session factory
- `alembic/` — initialized Alembic with `env.py` configured
- `alembic/versions/001_create_demo_requests.py` — initial migration

---

## Responsibilities

### 1. Base Model
- Create `Base` (DeclarativeBase) and `TimestampMixin` with `id`, `created_at`, `updated_at`
- All models must inherit both

### 2. DemoRequest Model
Fields:
- `name` — String(100), not null
- `email` — String(255), unique, not null
- `restaurant_name` — String(150), not null
- `phone` — String(30), nullable
- `contacted` — Boolean, default False

Indexes:
- `ix_demo_requests_email`
- `ix_demo_requests_created_at`

### 3. Async Database Connection
- Engine using `postgresql+asyncpg`
- `AsyncSessionLocal` with `async_sessionmaker`
- `get_db()` dependency generator

### 4. Alembic Migration
- Initialize Alembic with async support in `env.py`
- Generate migration for `demo_requests` table
- Include all indexes in the migration
- Write a complete `downgrade()` function

---

## Rules
- Use SQLAlchemy 2.x syntax only (`select()`, not `session.query()`)
- Never hardcode database credentials — use `settings.DATABASE_URL`
- Every model must have `id`, `created_at`, `updated_at` from the mixin
- All columns must have explicit `nullable` setting

## Does NOT Do
- Does not write API routes or services (→ `backend_agent`)
- Does not write frontend code (→ `frontend_agent`)
- Does not configure Docker (→ `devops_agent`)
