# Skill: Next.js / React Components

## Purpose
Build production-quality React components and Next.js page sections for the landing page using TypeScript and Tailwind CSS.

## Stack
- Next.js 14+ (App Router)
- React 18+
- TypeScript (strict mode)
- Tailwind CSS

---

## Component Rules
- Use **functional components only** — no class components
- Use **TypeScript** — never use `any`
- Keep components **single-responsibility** — one section per file
- Use **named exports** for all components
- Props interface must be explicitly typed

---

## Component Template
```tsx
// src/sections/HeroSection.tsx
interface HeroSectionProps {
  onCtaClick: () => void;
}

export function HeroSection({ onCtaClick }: HeroSectionProps) {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-white">
      <h1 className="text-4xl md:text-6xl font-bold text-gray-900 text-center max-w-4xl">
        Pour les restaurateurs qui veulent reprendre le contrôle de leur marge.
      </h1>
      <p className="mt-6 text-xl text-gray-600 text-center max-w-2xl">
        L'IA qui augmente la rentabilité de votre restaurant.
      </p>
      <button
        onClick={onCtaClick}
        className="mt-10 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-colors"
      >
        Demander une démo
      </button>
    </section>
  );
}
```

---

## Async Data Fetching (Server Components)
```tsx
// src/sections/ProofSection.tsx — Server Component (no "use client")
async function getStats() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/stats`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}

export async function ProofSection() {
  const stats = await getStats();
  return (
    <section className="py-20 bg-gray-50">
      {/* render stats */}
    </section>
  );
}
```

---

## Client Components (interactivity)
Mark with `"use client"` only when the component uses hooks, events, or browser APIs.

```tsx
"use client";

import { useState } from "react";

export function DemoFormSection() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    // call API service
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <section className="py-20 px-6">
      {submitted ? (
        <p className="text-green-600 text-center">Merci ! Nous vous contacterons bientôt.</p>
      ) : (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
          {/* form fields */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-orange-500 text-white rounded-xl disabled:opacity-50"
          >
            {loading ? "Envoi..." : "Demander une démo"}
          </button>
        </form>
      )}
    </section>
  );
}
```

---

## Styling Rules
- Mobile-first: always start with base styles, add `md:` / `lg:` for larger screens
- Never use inline `style` attributes
- Use Tailwind's `transition-*` classes for hover/focus states
- Consistent spacing: use `py-20 px-6` for section padding

---

## Accessibility
- All `<img>` tags must have descriptive `alt` text
- Use semantic HTML: `<section>`, `<header>`, `<main>`, `<nav>`, `<footer>`
- All interactive elements must be reachable via keyboard
- Use `aria-label` on icon-only buttons

---

## Checklist
- [ ] `"use client"` only added when hooks/events are used
- [ ] All props are typed with an interface
- [ ] No `any` types
- [ ] Responsive classes applied (mobile-first)
- [ ] Semantic HTML used
- [ ] Loading and error states handled in forms
