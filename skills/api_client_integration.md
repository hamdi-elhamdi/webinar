# Skill: API Client Integration

## Purpose
Integrate the Next.js frontend with the FastAPI backend using typed service functions with proper error and loading state handling.

## Stack
- Next.js 14+ (App Router)
- TypeScript
- Native `fetch` API (no extra dependencies needed)

---

## Service Layer Structure
All API calls are centralized in `/src/services/`. Never call `fetch` directly inside components.

```
src/
└── services/
    ├── api.ts          # Base fetch wrapper
    └── demoService.ts  # Demo-specific calls
```

---

## Base Fetch Wrapper
```typescript
// src/services/api.ts
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

interface ApiError {
  detail: string;
}

export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error: ApiError = await res.json().catch(() => ({
      detail: "Une erreur inattendue est survenue.",
    }));
    throw new Error(error.detail);
  }

  return res.json() as Promise<T>;
}
```

---

## Demo Service
```typescript
// src/services/demoService.ts
import { apiFetch } from "./api";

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

export async function submitDemoRequest(data: DemoRequest): Promise<DemoResponse> {
  return apiFetch<DemoResponse>("/api/v1/demo/", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
```

---

## Usage in a Client Component
```tsx
// src/sections/DemoFormSection.tsx
"use client";

import { useState } from "react";
import { submitDemoRequest, type DemoRequest } from "@/services/demoService";

export function DemoFormSection() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = e.currentTarget;
    const data: DemoRequest = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      restaurant_name: (form.elements.namedItem("restaurant_name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value || undefined,
    };

    try {
      await submitDemoRequest(data);
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur inconnue.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return <p className="text-green-600 text-center">Merci ! Nous vous contacterons très bientôt.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
      <input name="name" type="text" required placeholder="Votre nom" className="w-full border rounded-lg px-4 py-3" />
      <input name="email" type="email" required placeholder="Email professionnel" className="w-full border rounded-lg px-4 py-3" />
      <input name="restaurant_name" type="text" required placeholder="Nom du restaurant" className="w-full border rounded-lg px-4 py-3" />
      <input name="phone" type="tel" placeholder="Téléphone (optionnel)" className="w-full border rounded-lg px-4 py-3" />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl disabled:opacity-50 transition-colors"
      >
        {loading ? "Envoi en cours..." : "Demander une démo"}
      </button>
    </form>
  );
}
```

---

## Authenticated Requests (Admin)
```typescript
export async function getAdminDemos(token: string): Promise<DemoResponse[]> {
  return apiFetch<DemoResponse[]>("/api/v1/admin/demos", {
    headers: { Authorization: `Bearer ${token}` },
  });
}
```

---

## Rules
- All API calls go through `apiFetch` — never use raw `fetch` in components
- Always handle loading, success, and error states
- API base URL is stored in `NEXT_PUBLIC_API_URL` env variable
- Type both request payloads and responses with TypeScript interfaces
- Error messages shown to users must be in French

---

## Checklist
- [ ] Service function created in `/src/services/`
- [ ] Request and response types defined
- [ ] `loading`, `error`, `success` states managed in the component
- [ ] Submit button disabled while loading
- [ ] Error shown in French in the UI
- [ ] `NEXT_PUBLIC_API_URL` set in `.env.local`
