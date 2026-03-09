# Prompt: Refactor Code

## Context
Read before starting:
- `rules/backend.md` or `rules/frontend.md` — depending on what is being refactored
- `agents/context/architecture.md` — layer responsibilities
- `agents/reviewer_agent.md` — review standards to validate after refactor

---

## Goal
Improve code structure, readability, or maintainability without changing observable behavior. All existing tests must still pass after the refactor.

---

## Core Principle
**A refactor must not change behavior.** If tests break, the refactor introduced a regression — not an improvement. Fix it before proceeding.

---

## Instructions

### Step 1 — Define the scope and reason
State clearly:
- What files or modules are being refactored?
- Why is the refactor needed? (e.g. logic leaked into route layer, duplicate code, missing type safety, overly complex function)
- What is the expected outcome?

### Step 2 — Run tests before touching anything
```bash
# Backend
docker compose exec backend pytest

# Frontend
docker compose exec frontend npm test
```
All tests must pass before you start. If they don't, fix the tests first — do not refactor broken code.

### Step 3 — Apply the refactor

#### Backend common refactors

**Move logic from route to service:**
```python
# Before (wrong) — logic in route
@router.post("/demo/")
async def submit(payload: DemoRequest, db: AsyncSession = Depends(get_db)):
    existing = await db.execute(select(DemoRequest).where(...))
    if existing.scalar_one_or_none():
        raise HTTPException(status_code=409, detail="Already exists")
    db.add(DemoRequest(**payload.model_dump()))
    await db.commit()

# After (correct) — logic in service
@router.post("/demo/", response_model=DemoResponse, status_code=201)
async def submit(payload: DemoRequest, db: AsyncSession = Depends(get_db)):
    return await create_demo_request(db, payload)
```

**Replace `session.query()` with `select()` (SQLAlchemy 2.x):**
```python
# Before
user = session.query(User).filter(User.email == email).first()

# After
result = await db.execute(select(User).where(User.email == email))
user = result.scalar_one_or_none()
```

**Extract repeated DB logic into a shared helper in the service:**
```python
async def get_demo_by_email(db: AsyncSession, email: str):
    result = await db.execute(select(DemoRequest).where(DemoRequest.email == email))
    return result.scalar_one_or_none()
```

#### Frontend common refactors

**Move raw `fetch` out of a component into a service:**
```typescript
// Before (wrong) — fetch in component
const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/demo/`, { ... })

// After (correct) — service function
import { submitDemoRequest } from "@/services/demoService";
await submitDemoRequest(data);
```

**Split a large Client Component into Server + Client parts:**
```tsx
// Server Component (no directive) — renders static content
export function PricingSection() { ... }

// Client Component — only the interactive part
"use client";
export function DemoFormSection() { ... }
```

**Replace `any` with a proper type:**
```typescript
// Before
async function handleError(err: any) { ... }

// After
async function handleError(err: unknown) {
  const message = err instanceof Error ? err.message : "Erreur inconnue.";
}
```

### Step 4 — Run tests again
```bash
docker compose exec backend pytest
docker compose exec frontend npm test
```
All tests must still pass. If any break, the refactor changed behavior — fix it.

### Step 5 — Update tests if needed
If the refactor changes function signatures or module structure (not behavior):
- Update import paths in test files
- Do NOT change what the tests assert — only update how they call the code

---

## Constraints
- Do not add new features during a refactor
- Do not change API contracts (request/response shapes, status codes)
- Do not change visible behavior — UI must look and work the same
- Make one type of refactor at a time — do not mix logic extraction + renaming + styling cleanup in one pass
- No `any` types introduced during refactor

---

## Definition of Done
- [ ] Scope and reason stated before starting
- [ ] All tests passed before the refactor
- [ ] Refactor applied — behavior unchanged
- [ ] All tests pass after the refactor
- [ ] No `any` types introduced
- [ ] No business logic left in route handlers
- [ ] No raw `fetch` left in components
