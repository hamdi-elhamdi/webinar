# restoAI — Landing Page

Landing page for an AI-powered restaurant operations management system. Targets restaurateurs who want to improve margins and reduce waste. Content is in **French**; main CTA is **“Demander une démo”** (request a demo).

## Tech stack

- **Backend:** Python 3.11+, FastAPI, SQLAlchemy 2 (async), PostgreSQL 15, Alembic
- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Infra:** Docker, Docker Compose

## Quick start (Docker)

1. Clone the repo and go to the project root:
   ```bash
   cd webinar
   ```

2. Copy env and set values:
   ```bash
   cp .env.example .env
   ```
   Edit `.env`: set `POSTGRES_PASSWORD`, `SECRET_KEY`, and adjust `DATABASE_URL` / `ALLOWED_ORIGINS` / `NEXT_PUBLIC_API_URL` if needed.

3. Run everything:
   ```bash
   docker compose up --build
   ```

4. Open:
   - **Frontend:** http://localhost:3000  
   - **Backend API:** http://localhost:8000  
   - **API docs:** http://localhost:8000/docs  

Startup order: **db** → **backend** (after DB healthy) → **frontend** (after backend healthy). Migrations run automatically in the backend container.

## Project structure

```
├── backend/          # FastAPI app
│   ├── api/v1/routes/ # Demo, health
│   ├── core/          # Config, database
│   ├── models/        # SQLAlchemy models
│   ├── schemas/       # Pydantic request/response
│   └── services/      # Business logic
├── frontend/          # Next.js app
│   └── src/
│       ├── app/       # Layout, page
│       ├── sections/  # Hero, Problem, Solution, Demo form, etc.
│       ├── services/  # API client (demo request)
│       └── types/
├── alembic/           # DB migrations
├── docker-compose.yml
└── .env.example       # Env template (copy to .env)
```

## Environment variables

| Variable | Description |
|----------|-------------|
| `POSTGRES_USER` | PostgreSQL user |
| `POSTGRES_PASSWORD` | PostgreSQL password |
| `POSTGRES_DB` | Database name |
| `DATABASE_URL` | Full URL, e.g. `postgresql+asyncpg://user:pass@db:5432/dbname` |
| `SECRET_KEY` | Backend secret (min 32 chars) |
| `ALLOWED_ORIGINS` | CORS origins, e.g. `["http://localhost:3000"]` |
| `NEXT_PUBLIC_API_URL` | Backend URL used by the browser, e.g. `http://localhost:8000` |

See `.env.example` for a full template.

## Run locally (without Docker)

- **DB:** Run PostgreSQL 15 and create a database; set `DATABASE_URL` (use `localhost` as host).
- **Backend:** `cd backend && pip install -r requirements.txt && alembic upgrade head && uvicorn backend.main:app --reload --port 8000`
- **Frontend:** `cd frontend && npm install && npm run dev` (set `NEXT_PUBLIC_API_URL=http://localhost:8000`).

## Review and block before push

A **pre-push hook** runs backend and frontend tests before every `git push`. If any test fails, the push is blocked.

**One-time setup** (from repo root):

```bash
cp scripts/pre-push .git/hooks/pre-push && chmod +x .git/hooks/pre-push
```

After that, every `git push` will:

1. Run `pytest backend/tests`
2. Run `npm run test` in `frontend/`
3. Block the push if either fails

**Claude Code** is configured so Claude follows these rules: `CLAUDE.md` (section “Review and block before push”) and `.claude/rules/review-before-push.md`. Claude will remind you to run tests and request a review before pushing and will not suggest bypassing the hook unless you explicitly need to (e.g. emergency hotfix). To skip the hook once: `git push --no-verify` (use sparingly).

*(If you use Cursor, the same behavior is enforced via `.cursor/rules/review-before-push.mdc`.)*

## License

Private / internal use unless otherwise stated.
