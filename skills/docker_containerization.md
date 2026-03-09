# Skill: Docker Containerization

## Purpose
Build, run, and orchestrate the FastAPI backend and Next.js frontend in isolated, production-ready Docker containers.

## Stack
- Docker & Docker Compose
- Python 3.11 / FastAPI (backend)
- Node 20 / Next.js (frontend)
- PostgreSQL 15

---

## Project Layout
```
project/
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── .dockerignore
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   └── .dockerignore
└── docker-compose.yml
```

---

## Backend Dockerfile (multi-stage)
```dockerfile
# backend/Dockerfile

# ── Stage 1: dependencies ──────────────────────────────────────────
FROM python:3.11-slim AS deps

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# ── Stage 2: production image ──────────────────────────────────────
FROM python:3.11-slim AS runner

WORKDIR /app

# Do not run as root
RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser

COPY --from=deps /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY --from=deps /usr/local/bin /usr/local/bin
COPY . .

USER appuser

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000", "--workers", "2"]
```

---

## Frontend Dockerfile (multi-stage)
```dockerfile
# frontend/Dockerfile

# ── Stage 1: install dependencies ─────────────────────────────────
FROM node:20-alpine AS deps

WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

# ── Stage 2: build ─────────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

# ── Stage 3: production runner ─────────────────────────────────────
FROM node:20-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

USER appuser

EXPOSE 3000

CMD ["node", "server.js"]
```

---

## .dockerignore (both services)
```
node_modules/
.next/
__pycache__/
*.pyc
.env
.env.*
.git/
.gitignore
README.md
```

---

## docker-compose.yml
```yaml
version: "3.9"

services:
  db:
    image: postgres:15-alpine
    restart: unless-stopped
    environment:
      POSTGRES_USER: ${POSTGRES_USER}
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
      POSTGRES_DB: ${POSTGRES_DB}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${POSTGRES_USER}"]
      interval: 10s
      timeout: 5s
      retries: 5

  backend:
    build: ./backend
    restart: unless-stopped
    env_file: .env
    ports:
      - "8000:8000"
    depends_on:
      db:
        condition: service_healthy

  frontend:
    build: ./frontend
    restart: unless-stopped
    env_file: .env
    ports:
      - "3000:3000"
    depends_on:
      - backend

volumes:
  postgres_data:
```

---

## Environment Variables (`.env`)
```env
# Database
POSTGRES_USER=restaurant_user
POSTGRES_PASSWORD=strongpassword
POSTGRES_DB=restaurant_db
DATABASE_URL=postgresql+asyncpg://restaurant_user:strongpassword@db/restaurant_db

# Backend
SECRET_KEY=your-long-random-secret-key
ACCESS_TOKEN_EXPIRE_MINUTES=60

# Frontend
NEXT_PUBLIC_API_URL=http://backend:8000
```

> Never commit `.env` to version control. Use `.env.example` for documentation.

---

## Common Commands
```bash
# Build and start all services
docker compose up --build -d

# View logs
docker compose logs -f backend
docker compose logs -f frontend

# Run migrations inside backend container
docker compose exec backend alembic upgrade head

# Stop all services
docker compose down

# Stop and remove volumes (destructive — deletes DB data)
docker compose down -v
```

---

## Rules
- Always use multi-stage builds to keep images small
- Never run containers as root — create a non-root user in the Dockerfile
- Use `slim` or `alpine` base images
- Never copy `.env` files into the image — inject at runtime via `env_file`
- Always define a `healthcheck` on the database service
- Use `depends_on` with `condition: service_healthy` to ensure DB is ready before the backend starts

---

## Checklist
- [ ] Multi-stage Dockerfile used for both services
- [ ] Non-root user created in each Dockerfile
- [ ] `.dockerignore` present and excludes `.env`, `node_modules`, `__pycache__`
- [ ] Secrets passed via environment variables, not baked into the image
- [ ] `docker compose up --build` runs without errors
- [ ] `alembic upgrade head` runs successfully inside the backend container
