# Prompt: Create Frontend Feature

## Context
Read before starting:
- `rules/frontend.md` — Next.js/TypeScript/Tailwind standards
- `skills/vue_components.md` — Server vs Client component patterns
- `skills/api_client_integration.md` — `apiFetch` wrapper and service layer
- `agents/context/create_feature.md` — end-to-end feature workflow

---

## Goal
Implement a new UI feature in Next.js (App Router) using TypeScript and Tailwind CSS, connected to the FastAPI backend.

---

## Instructions

### Step 1 — Analyze the feature request
Answer before writing code:
- Which section or component is being added or modified?
- Does it need to call the backend? If yes, which endpoint?
- Does it need interactivity (hooks, events)? → Client Component
- Or is it static content? → Server Component (default)

### Step 2 — Define TypeScript types (`src/types/<resource>.ts`)
- Define interfaces for request payload and API response
- No logic in type files — interfaces only

```typescript
export interface DemoRequest {
  name: string;
  email: string;
  restaurant_name: string;
  phone?: string;
}

export interface DemoResponse {
  id: number;
  name: string;
  email: string;
  restaurant_name: string;
}
```

### Step 3 — Add service function (`src/services/<resource>Service.ts`)
- Use the `apiFetch<T>()` base wrapper from `src/services/api.ts`
- Type both the request and response
- Never call `fetch` directly in a component

```typescript
import { apiFetch } from "./api";
import type { DemoRequest, DemoResponse } from "@/types/demo";

export async function submitDemoRequest(data: DemoRequest): Promise<DemoResponse> {
  return apiFetch<DemoResponse>("/api/v1/demo/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
```

### Step 4 — Build the component (`src/sections/` or `src/components/`)

**Server Component (default — no directive needed):**
```tsx
export function ProofSection() {
  return (
    <section className="py-20 px-6">
      {/* static content */}
    </section>
  );
}
```

**Client Component (only when using hooks/events):**
```tsx
"use client";
import { useState } from "react";

export function DemoFormSection() {
  const [loading, setLoading] = useState(false);
  // ...
}
```

### Step 5 — Implement form state (if the feature has a form)
Three states are required — all must be handled:

| State   | UI behavior                                      |
|---------|--------------------------------------------------|
| Loading | Button disabled, shows `"Envoi en cours..."`     |
| Error   | French error message shown below the form        |
| Success | Form replaced with French confirmation message   |

### Step 6 — Compose in `src/app/page.tsx`
- Import and render the new section in the correct position
- Sections must appear in the order defined in `rules/frontend.md`

---

## Styling Rules
- Tailwind CSS only — no inline `style` attributes
- Mobile-first: base → `md:` → `lg:`
- Section baseline padding: `py-20 px-6`
- Hover states: use `transition-colors`

## Accessibility Rules
- Semantic HTML: `<section>`, `<header>`, `<main>`, `<nav>`, `<footer>`
- All `<img>` must have descriptive `alt`
- All interactive elements keyboard-navigable

---

## Constraints
- TypeScript strict mode — no `any` types
- Named exports only — no `export default` for components
- `"use client"` only when hooks or event handlers are used
- All visible text in **French**
- API base URL from `NEXT_PUBLIC_API_URL` — never hardcoded
- All API calls through `src/services/` — never `fetch` in components

---

## Definition of Done
- [ ] TypeScript types defined in `src/types/`
- [ ] Service function added in `src/services/`
- [ ] Component renders correctly on mobile and desktop
- [ ] Form handles loading, error, and success states (if applicable)
- [ ] All text is in French
- [ ] Section is composed in `page.tsx` in correct order
- [ ] Tests cover render, form behavior, and API call mocking
