# Project Architecture

## Overview
Full-stack web application for the Restaurant AI Operations landing page.
Monorepo with separate `backend/` and `frontend/` directories, orchestrated via Docker Compose.

---

## System Diagram
```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                              │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTPS
┌──────────────────────────▼──────────────────────────────────┐
│                  Next.js Frontend :3000                      │
│   App Router · TypeScript · Tailwind CSS                    │
│   src/sections/ · src/services/ · src/types/                │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP (REST)
                           │ NEXT_PUBLIC_API_URL
┌──────────────────────────▼──────────────────────────────────┐
│                  FastAPI Backend :8000                       │
│   api/v1/routes/ · services/ · schemas/ · core/             │
└──────────────────────────┬──────────────────────────────────┘
                           │ asyncpg
┌──────────────────────────▼──────────────────────────────────┐
│                  PostgreSQL :5432                            │
│   demo_requests table · Alembic migrations                  │
└─────────────────────────────────────────────────────────────┘
```

---

## Tech Stack

| Layer      | Technology              | Version   |
|------------|-------------------------|-----------|
| Frontend   | Next.js (App Router)    | 14+       |
| Frontend   | TypeScript              | 5+        |
| Frontend   | Tailwind CSS            | 3+        |
| Backend    | Python                  | 3.11+     |
| Backend    | FastAPI                 | 0.110+    |
| Backend    | SQLAlchemy (async)      | 2.x       |
| Backend    | Pydantic                | v2        |
| Database   | PostgreSQL              | 15        |
| Migrations | Alembic                 | 1.13+     |
| Container  | Docker + Compose        | latest    |

---

## Directory Structure
```
project/
├── CLAUDE.md                   # Project brief and global rules
├── docker-compose.yml          # Service orchestration
├── .env.example                # Environment variable template
│
├── agents/                     # Agent definitions and workflows
│   ├── backend_agent.md
│   ├── frontend_agent.md
│   ├── database_agent.md
│   ├── devops_agent.md
│   ├── testing_agent.md
│   ├── reviewer_agent.md
│   └── context/                # Workflow playbooks
│
├── rules/                      # Coding standards
│   ├── backend.md
│   └── frontend.md
│
├── skills/                     # Reusable implementation patterns
│
├── backend/
│   ├── main.py                 # FastAPI app entry point
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── core/
│   │   ├── config.py           # Settings (pydantic-settings)
│   │   └── database.py         # Async engine + session factory
│   ├── models/
│   │   ├── base.py             # Base + TimestampMixin
│   │   └── demo.py             # DemoRequest model
│   ├── schemas/
│   │   ├── demo.py             # DemoRequest / DemoResponse
│   │   └── health.py
│   ├── services/
│   │   └── demo_service.py     # Business logic
│   ├── api/v1/
│   │   ├── routes/
│   │   │   ├── demo.py         # POST /api/v1/demo/
│   │   │   └── health.py       # GET  /api/v1/health
│   │   └── dependencies.py     # get_db, get_current_user
│   ├── alembic/
│   │   ├── env.py
│   │   └── versions/
│   └── tests/
│
└── frontend/
    ├── Dockerfile
    ├── tailwind.config.ts
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx        # Root page (all sections)
    │   │   └── layout.tsx      # Root layout + metadata
    │   ├── sections/           # One file per landing page section
    │   ├── components/         # Reusable UI primitives
    │   ├── services/
    │   │   ├── api.ts          # apiFetch<T>() base wrapper
    │   │   └── demoService.ts  # submitDemoRequest()
    │   ├── types/
    │   │   └── demo.ts
    │   └── __tests__/
    └── public/
```

---

## API Contract

### `POST /api/v1/demo/`
- **Request:** `{ name, email, restaurant_name, phone? }`
- **Response 201:** `{ id, name, email, restaurant_name }`
- **Response 409:** `{ detail: "Email already registered" }`
- **Response 422:** Pydantic validation error

### `GET /api/v1/health`
- **Response 200:** `{ status: "ok", version: "1.0.0" }`

---

## Data Model

### `demo_requests`
| Column          | Type         | Constraints              |
|-----------------|--------------|--------------------------|
| id              | Integer      | PK, autoincrement        |
| name            | String(100)  | NOT NULL                 |
| email           | String(255)  | NOT NULL, UNIQUE         |
| restaurant_name | String(150)  | NOT NULL                 |
| phone           | String(30)   | nullable                 |
| contacted       | Boolean      | NOT NULL, default false  |
| created_at      | DateTime(tz) | NOT NULL, server default |
| updated_at      | DateTime(tz) | NOT NULL, server default |

---

## Agent Execution Phases

```
Phase 1 — Parallel (no dependencies):
  database_agent  ──┐
  devops_agent    ──┤
                    ↓
Phase 2 — Parallel (needs Phase 1):
  backend_agent   ──┐
  frontend_agent  ──┤
                    ↓
Phase 3 — Team (needs Phase 2, coordinate with each other):
  testing_agent  ⟷  reviewer_agent
```

## Layer Responsibilities
- **Routes**: HTTP binding only — no business logic
- **Services**: All business logic — no HTTP concepts
- **Models**: Database schema only — no business logic
- **Schemas**: Serialization/validation only
- **Sections**: UI rendering only — no data fetching (except Server Components)
- **Services (frontend)**: All API calls — never `fetch` in components
