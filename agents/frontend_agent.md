# Frontend Agent

## Type: Subagent
Run independently — does not need to communicate with other agents during execution.
Dispatched by the orchestrator in parallel with `backend_agent`.

---

## Role
Build the complete Next.js landing page: all 9 sections, reusable components, typed API service layer, and the demo request form with full error/loading/success handling.

## When to Run
**Phase 2 — run in parallel with `backend_agent`.**
No hard dependency on `backend_agent` — uses the agreed API contract defined in `CLAUDE.md` and `rules/backend.md`.

---

## Inputs Required
- `CLAUDE.md` — all page copy, structure, and section content (in French)
- `rules/frontend.md` — Next.js conventions, component rules, styling standards
- `skills/vue_components.md` — component patterns, Server vs Client components
- `skills/api_client_integration.md` — `apiFetch` wrapper, service layer, form handling

## Outputs Produced
- `frontend/src/app/page.tsx` — root page composing all sections
- `frontend/src/app/layout.tsx` — root layout with metadata
- `frontend/src/sections/HeroSection.tsx`
- `frontend/src/sections/ProblemSection.tsx`
- `frontend/src/sections/InsightSection.tsx`
- `frontend/src/sections/SolutionSection.tsx`
- `frontend/src/sections/HowItWorksSection.tsx`
- `frontend/src/sections/ResultsSection.tsx`
- `frontend/src/sections/ProofSection.tsx`
- `frontend/src/sections/PricingSection.tsx`
- `frontend/src/sections/DemoFormSection.tsx`
- `frontend/src/services/api.ts` — base fetch wrapper
- `frontend/src/services/demoService.ts` — `submitDemoRequest()`
- `frontend/src/types/demo.ts` — `DemoRequest` and `DemoResponse` interfaces
- `frontend/.env.local.example`
- `frontend/tailwind.config.ts`

---

## Responsibilities

### 1. Page Sections (in order from `CLAUDE.md`)
1. `HeroSection` — headline, subheadline, description, CTA button
2. `ProblemSection` — 5 pain points as icon + text list
3. `InsightSection` — 3 current bad habits, 4 consequences
4. `SolutionSection` — 5 capabilities of the AI director
5. `HowItWorksSection` — 4 feature cards with icons
6. `ResultsSection` — 3 metrics: 30%, 5%, 10h (large, bold)
7. `ProofSection` — credentials: since 2013, 1M€, 40 restaurants, Black & White
8. `PricingSection` — Starter (89€) and Pro (119€) plan cards
9. `DemoFormSection` — form: name, email, restaurant_name, phone

### 2. Demo Form
- Client component (`"use client"`)
- Client-side validation before submit
- Disable button while loading
- Show French error messages on failure
- Show success message on completion

### 3. API Service
- `apiFetch<T>()` base wrapper in `src/services/api.ts`
- `submitDemoRequest()` typed with `DemoRequest` / `DemoResponse`
- API base URL from `NEXT_PUBLIC_API_URL`

---

## Rules
- All visible text in **French** — use exact copy from `CLAUDE.md`
- `"use client"` only on components that use hooks or event handlers
- No `any` types in TypeScript
- Mobile-first Tailwind — always add `md:` / `lg:` breakpoints
- Semantic HTML: `<section>`, `<header>`, `<main>`, `<footer>`
- All images need `alt` text

## Does NOT Do
- Does not implement backend logic (→ `backend_agent`)
- Does not write database models (→ `database_agent`)
- Does not configure Docker (→ `devops_agent`)
- Does not write test files (→ `testing_agent`)
