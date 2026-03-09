│ Plan to implement                                                                                                                                                                                  │
│                                                                                                                                                                                                    │
│ Implementation Plan: Restaurant AI Landing Page (magic.md orchestration)                                                                                                                           │
│                                                                                                                                                                                                    │
│ Context                                                                                                                                                                                            │
│                                                                                                                                                                                                    │
│ Executing prompt/magic.md — the main orchestrator prompt. After indexing the full repository, this plan:                                                                                           │
│ 1. Closes the two missing infrastructure gaps (workflows/ and templates/ folders referenced by magic.md but not yet created)                                                                       │
│ 2. Fixes a stale reference in CLAUDE.md (vuejs → nextjs)                                                                                                                                           │
│ 3. Creates the missing agents/context/ui_design.md file (referenced but absent)                                                                                                                    │
│ 4. Delivers the full application implementation roadmap with agent assignments                                                                                                                     │
│                                                                                                                                                                                                    │
│ ---                                                                                                                                                                                                │
│ Repository State Summary                                                                                                                                                                           │
│                                                                                                                                                                                                    │
│ What exists ✅                                                                                                                                                                                     │
│                                                                                                                                                                                                    │
│ - rules/backend.md + rules/frontend.md — complete, up to date                                                                                                                                      │
│ - agents/ — 6 agent definitions (database, devops, backend, frontend, testing, reviewer)                                                                                                           │
│ - agents/context/ — 8 workflow playbooks (architecture, create_api, create_feature, fix_bug, deploy, rollback, add_migration, onboarding)                                                          │
│ - skills/ — 8 skill files with code patterns                                                                                                                                                       │
│ - prompt/ — 9 prompt templates including magic.md                                                                                                                                                  │
│ - design/ — 4 PNG mockups showing complete UI design                                                                                                                                               │
│                                                                                                                                                                                                    │
│ What is missing ❌                                                                                                                                                                                 │
│                                                                                                                                                                                                    │
│ - workflows/ folder — referenced in magic.md, does not exist                                                                                                                                       │
│ - templates/ folder — referenced in magic.md, does not exist                                                                                                                                       │
│ - agents/context/ui_design.md — referenced but absent (only lives at wrong path)                                                                                                                   │
│ - CLAUDE.md still says vuejs instead of nextjs                                                                                                                                                     │
│                                                                                                                                                                                                    │
│ ---                                                                                                                                                                                                │
│ Design Specification (from design/*.png)                                                                                                                                                           │
│                                                                                                                                                                                                    │
│ Brand: restoAI | Color: orange (#F97316 approx) + white + dark gray                                                                                                                                │
│ Navbar: Logo left · Fonctionnalités | Tarifs | Résultats | "Demander une démo" (orange pill CTA)                                                                                                   │
│                                                                                                                                                                                                    │
│ ┌────────────┬────────────────────┬────────────────────────────────────────────────────────────────────────────────────────────────────────────┐                                                   │
│ │  Section   │       Layout       │                                                Key content                                                 │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ Hero       │ Centered           │ Pill badge · H1 "L'IA qui augmente la rentabilité de votre restaurant." · 2 CTAs: orange filled + outlined │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ Problem    │ 2-col grid cards   │ 5 cards: Hausse des coûts, Pénurie personnel, Gaspillage, Plannings impossibles, Zéro visibilité           │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ Insight    │ 2 columns          │ Left: 3 decision habits · Right: 4 consequences (last in orange)                                           │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ Solution   │ Centered + 5 pills │ Headline + 5 icon-cards in a row                                                                           │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ HowItWorks │ Alternating rows   │ 4 modules: text ↔ screenshot, numbered 01–04                                                               │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ Results    │ Orange bg          │ 3 big stats: 30%, 5%, 10h                                                                                  │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ Pricing    │ 2 cards            │ Starter 89€ outlined · Pro 119€ orange (recommended badge)                                                 │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ Final CTA  │ Centered           │ "Prêt à reprendre le contrôle ?" + orange CTA                                                              │                                                   │
│ ├────────────┼────────────────────┼────────────────────────────────────────────────────────────────────────────────────────────────────────────┤                                                   │
│ │ Footer     │ 2 col              │ Logo + links + copyright                                                                                   │                                                   │
│ └────────────┴────────────────────┴────────────────────────────────────────────────────────────────────────────────────────────────────────────┘                                                   │
│                                                                                                                                                                                                    │
│ ---                                                                                                                                                                                                │
│ Part 1 — Infrastructure Completion (before coding)                                                                                                                                                 │
│                                                                                                                                                                                                    │
│ 1.1 Fix CLAUDE.md                                                                                                                                                                                  │
│                                                                                                                                                                                                    │
│ - Change vuejs → nextjs in the tech stack section                                                                                                                                                  │
│                                                                                                                                                                                                    │
│ 1.2 Create agents/context/ui_design.md                                                                                                                                                             │
│                                                                                                                                                                                                    │
│ - Document design system: brand name, color palette, typography, button styles                                                                                                                     │
│ - Document all 9 section layouts with notes from the design mockups                                                                                                                                │
│                                                                                                                                                                                                    │
│ 1.3 Create workflows/ folder (5 files)                                                                                                                                                             │
│                                                                                                                                                                                                    │
│ Based on agents/context/ playbooks but structured as formal workflow definitions:                                                                                                                  │
│ - workflows/create_feature.md — phases, agent assignments, parallelism rules                                                                                                                       │
│ - workflows/create_api.md — sequential agent chain for new endpoints                                                                                                                               │
│ - workflows/fix_bug.md — triage → fix → test → review                                                                                                                                              │
│ - workflows/deploy.md — pre-checks → build → migrate → smoke test → tag                                                                                                                            │
│ - workflows/add_migration.md — model → autogenerate → review → apply                                                                                                                               │
│                                                                                                                                                                                                    │
│ 1.4 Create templates/ folder (5 files)                                                                                                                                                             │
│                                                                                                                                                                                                    │
│ Ready-to-use code scaffolds that agents fill in:                                                                                                                                                   │
│ - templates/fastapi_route.py — APIRouter + route handler with DI                                                                                                                                   │
│ - templates/sqlalchemy_model.py — model with Base + TimestampMixin + indexes                                                                                                                       │
│ - templates/pydantic_schema.py — paired Request + Response schemas                                                                                                                                 │
│ - templates/nextjs_section.tsx — Server Component section scaffold                                                                                                                                 │
│ - templates/api_service.ts — TypeScript service with apiFetch + types                                                                                                                              │
│                                                                                                                                                                                                    │
│ ---                                                                                                                                                                                                │
│ Part 2 — Application Implementation Roadmap                                                                                                                                                        │
│                                                                                                                                                                                                    │
│ Phase 1 — Parallel (no dependencies)                                                                                                                                                               │
│                                                                                                                                                                                                    │
│ database_agent produces:                                                                                                                                                                           │
│ - backend/models/base.py — Base + TimestampMixin                                                                                                                                                   │
│ - backend/models/demo.py — DemoRequest (name, email, restaurant_name, phone, contacted)                                                                                                            │
│ - backend/core/database.py — async engine, AsyncSessionLocal, get_db()                                                                                                                             │
│ - alembic/ — env.py configured for async with all models imported                                                                                                                                  │
│ - alembic/versions/001_create_demo_requests.py — migration with downgrade()                                                                                                                        │
│                                                                                                                                                                                                    │
│ devops_agent produces:                                                                                                                                                                             │
│ - backend/Dockerfile — python:3.11-slim, multi-stage, non-root user                                                                                                                                │
│ - frontend/Dockerfile — node:20-alpine, multi-stage, standalone output, non-root user                                                                                                              │
│ - backend/.dockerignore + frontend/.dockerignore                                                                                                                                                   │
│ - docker-compose.yml — db (postgres:15, healthcheck) + backend (depends_on db) + frontend (depends_on backend)                                                                                     │
│ - .env.example — all required variables documented                                                                                                                                                 │
│                                                                                                                                                                                                    │
│ Phase 2 — Parallel (blocked by Phase 1)                                                                                                                                                            │
│                                                                                                                                                                                                    │
│ backend_agent produces:                                                                                                                                                                            │
│ - backend/main.py — FastAPI app, CORS explicit origins, both routers registered                                                                                                                    │
│ - backend/core/config.py — Settings(BaseSettings): DATABASE_URL, SECRET_KEY, ALLOWED_ORIGINS                                                                                                       │
│ - backend/schemas/demo.py — DemoRequest (EmailStr, Field constraints) + DemoResponse (from_attributes)                                                                                             │
│ - backend/schemas/health.py — HealthResponse                                                                                                                                                       │
│ - backend/services/demo_service.py — create_demo_request() with 409 on duplicate email                                                                                                             │
│ - backend/api/v1/routes/demo.py — POST /api/v1/demo/ → 201                                                                                                                                         │
│ - backend/api/v1/routes/health.py — GET /api/v1/health → 200                                                                                                                                       │
│ - backend/api/v1/dependencies.py — get_db()                                                                                                                                                        │
│ - requirements.txt                                                                                                                                                                                 │
│                                                                                                                                                                                                    │
│ frontend_agent produces (uses design/*.png as visual reference):                                                                                                                                   │
│ - frontend/src/app/layout.tsx — root layout, restoAI metadata, Inter font                                                                                                                          │
│ - frontend/src/app/page.tsx — composes all 9 sections                                                                                                                                              │
│ - 9 section components in frontend/src/sections/:                                                                                                                                                  │
│   - HeroSection.tsx — pill badge + H1 + 2 CTAs                                                                                                                                                     │
│   - ProblemSection.tsx — 5 grid cards with icons                                                                                                                                                   │
│   - InsightSection.tsx — 2-column layout                                                                                                                                                           │
│   - SolutionSection.tsx — 5 horizontal feature pills                                                                                                                                               │
│   - HowItWorksSection.tsx — 4 alternating rows (01–04)                                                                                                                                             │
│   - ResultsSection.tsx — orange bg, 3 big stats                                                                                                                                                    │
│   - ProofSection.tsx — social proof credentials                                                                                                                                                    │
│   - PricingSection.tsx — Starter + Pro cards                                                                                                                                                       │
│   - DemoFormSection.tsx — "use client", form with 3 states                                                                                                                                         │
│ - frontend/src/components/Navbar.tsx — restoAI logo + nav links + CTA                                                                                                                              │
│ - frontend/src/components/Footer.tsx — links + copyright + "Fait avec IA à Paris"                                                                                                                  │
│ - frontend/src/services/api.ts — apiFetch() wrapper                                                                                                                                                │
│ - frontend/src/services/demoService.ts — submitDemoRequest()                                                                                                                                       │
│ - frontend/src/types/demo.ts — DemoRequest + DemoResponse interfaces                                                                                                                               │
│ - frontend/tailwind.config.ts — orange primary color                                                                                                                                               │
│ - frontend/next.config.ts — output: "standalone"                                                                                                                                                   │
│ - frontend/.env.local.example                                                                                                                                                                      │
│                                                                                                                                                                                                    │
│ Phase 3 — Team (blocked by Phase 2, coordinate with each other)                                                                                                                                    │
│                                                                                                                                                                                                    │
│ testing_agent produces:                                                                                                                                                                            │
│ - backend/tests/conftest.py — pytest fixtures, test DB, AsyncClient setup                                                                                                                          │
│ - backend/tests/test_health.py — GET /health → 200                                                                                                                                                 │
│ - backend/tests/test_demo.py — POST /demo → 201, 409, 422                                                                                                                                          │
│ - backend/tests/test_models.py — model creation, uniqueness, timestamps                                                                                                                            │
│ - frontend/src/__tests__/DemoFormSection.test.tsx — render, states                                                                                                                                 │
│ - frontend/src/__tests__/demoService.test.ts — call contract, error handling                                                                                                                       │
│ - Passes test summary to reviewer_agent                                                                                                                                                            │
│                                                                                                                                                                                                    │
│ reviewer_agent produces:                                                                                                                                                                           │
│ - review_report.md — APPROVED / CHANGES REQUIRED with full checklist                                                                                                                               │
│                                                                                                                                                                                                    │
│ ---                                                                                                                                                                                                │
│ Critical Files to Create/Modify                                                                                                                                                                    │
│                                                                                                                                                                                                    │
│ ┌────────┬────────────────────────────────┐                                                                                                                                                        │
│ │ Action │              File              │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ MODIFY │ CLAUDE.md — fix vuejs → nextjs │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ agents/context/ui_design.md    │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ workflows/create_feature.md    │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ workflows/create_api.md        │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ workflows/fix_bug.md           │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ workflows/deploy.md            │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ workflows/add_migration.md     │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ templates/fastapi_route.py     │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ templates/sqlalchemy_model.py  │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ templates/pydantic_schema.py   │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ templates/nextjs_section.tsx   │                                                                                                                                                        │
│ ├────────┼────────────────────────────────┤                                                                                                                                                        │
│ │ CREATE │ templates/api_service.ts       │                                                                                                                                                        │
│ └────────┴────────────────────────────────┘                                                                                                                                                        │
│                                                                                                                                                                                                    │
│ ---                                                                                                                                                                                                │
│ Reused Patterns (from skills/)                                                                                                                                                                     │
│                                                                                                                                                                                                    │
│ - skills/fastapi_api_design.md → used by backend_agent for route/schema patterns                                                                                                                   │
│ - skills/sqlalchemy_models.md → used by database_agent for model + mixin                                                                                                                           │
│ - skills/postgres_queries.md → used by backend_agent for async queries                                                                                                                             │
│ - skills/database_migrations.md → used by database_agent for Alembic setup                                                                                                                         │
│ - skills/vue_components.md (Next.js patterns) → used by frontend_agent                                                                                                                             │
│ - skills/api_client_integration.md → used by frontend_agent for service layer                                                                                                                      │
│ - skills/docker_containerization.md → used by devops_agent                                                                                                                                         │
│ - skills/authentication.md → available if auth needed in future                                                                                                                                    │
│                                                                                                                                                                                                    │
│ ---                                                                                                                                                                                                │
│ Execution Order Summary                                                                                                                                                                            │
│                                                                                                                                                                                                    │
│ Step 1: Fix CLAUDE.md + create ui_design.md (orchestrator, immediate)                                                                                                                              │
│ Step 2: Create workflows/ folder — 5 files                                                                                                                                                         │
│ Step 3: Create templates/ folder — 5 files                                                                                                                                                         │
│ Step 4: Phase 1 parallel — database_agent + devops_agent                                                                                                                                           │
│ Step 5: Phase 2 parallel — backend_agent + frontend_agent                                                                                                                                          │
│ Step 6: Phase 3 team — testing_agent + reviewer_agent                                                                                                                                              │
│                                                                                                                                                                                                    │
│ ---                                                                                                                                                                                                │
│ Verification                                                                                                                                                                                       │
│                                                                                                                                                                                                    │
│ After implementation is complete:                                                                                                                                                                  │
│ 1. docker compose up --build -d — all 3 containers start healthy                                                                                                                                   │
│ 2. docker compose exec backend alembic upgrade head — migration applies cleanly                                                                                                                    │
│ 3. curl http://localhost:8000/api/v1/health → {"status":"ok","version":"1.0.0"}                                                                                                                    │
│ 4. Browser http://localhost:3000 — all 9 sections render, French copy matches design                                                                                                               │
│ 5. Submit demo form with test email → 201, success message shown                                                                                                                                   │
│ 6. Submit same email again → error message in French                                                                                                                                               │
│ 7. docker compose exec backend pytest — all tests green                                                                                                                                            │
│ 8. docker compose exec frontend npm test — all tests green                                                                                                                                         │
│ 9. review_report.md status = APPROVED                        
