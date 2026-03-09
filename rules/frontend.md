# Frontend Rules

## Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript 5+ (strict mode)
- **Styling:** Tailwind CSS 3+
- **Runtime:** Node.js 20+
- **Testing:** Jest + React Testing Library

---

## Project Structure
```
frontend/
├── Dockerfile
├── tailwind.config.ts
├── next.config.ts              # output: "standalone" required for Docker
├── .env.local.example
├── public/                     # Static assets (images, fonts, icons)
└── src/
    ├── app/
    │   ├── layout.tsx          # Root layout — metadata, fonts, global styles
    │   └── page.tsx            # Root page — composes all sections in order
    │
    ├── sections/               # One file per landing page section
    │   ├── HeroSection.tsx
    │   ├── ProblemSection.tsx
    │   ├── InsightSection.tsx
    │   ├── SolutionSection.tsx
    │   ├── HowItWorksSection.tsx
    │   ├── ResultsSection.tsx
    │   ├── ProofSection.tsx
    │   ├── PricingSection.tsx
    │   └── DemoFormSection.tsx
    │
    ├── components/             # Reusable UI primitives (buttons, cards, icons)
    │
    ├── services/               # All API communication
    │   ├── api.ts              # apiFetch<T>() base wrapper
    │   └── demoService.ts      # submitDemoRequest()
    │
    ├── types/                  # TypeScript interfaces only — no logic
    │   └── demo.ts             # DemoRequest, DemoResponse
    │
    ├── hooks/                  # Custom React hooks — prefix with `use`
    │
    └── __tests__/              # Jest + RTL test files
        ├── DemoFormSection.test.tsx
        └── demoService.test.ts
```

---

## Server Components vs Client Components

This is the most important architectural decision in the App Router.

| Use Server Component (default) | Use Client Component (`"use client"`) |
|-------------------------------|---------------------------------------|
| Static content rendering      | `useState`, `useEffect`, other hooks  |
| Data fetching at build time   | Event handlers (`onClick`, `onSubmit`)|
| SEO-critical sections         | Browser APIs                          |
| Most landing page sections    | `DemoFormSection` (form + API call)   |

**Rule:** Default to Server Components. Only add `"use client"` when the component uses React hooks or browser events. Never add it to a parent just because a child needs it — split the interactive part into its own child component instead.

---

## Coding Standards

### General
- TypeScript strict mode — `"strict": true` in `tsconfig.json`
- Never use `any` — use `unknown` and narrow, or define an interface
- Functional components only — no class components
- Named exports only — no `export default` for components
- One component per file — file name must match the component name exactly

### Naming Conventions
| Type         | Convention   | Example                  |
|--------------|--------------|--------------------------|
| Components   | `PascalCase` | `HeroSection.tsx`        |
| Hooks        | `camelCase`  | `useDemoForm.ts`         |
| Services     | `camelCase`  | `demoService.ts`         |
| Types        | `PascalCase` | `DemoRequest`            |
| CSS classes  | Tailwind only | `px-6 py-20 md:py-32`   |

### Component Props
Always define an explicit interface for props — even if there are none:
```tsx
interface HeroSectionProps {
  onCtaClick?: () => void;
}

export function HeroSection({ onCtaClick }: HeroSectionProps) { ... }
```

### Styling
- Tailwind CSS utility classes only — never inline `style` attributes
- Mobile-first: write base styles first, add `md:` and `lg:` overrides
- Consistent section padding: `py-20 px-6` as the baseline
- Use `transition-colors` for all hover states
- Color contrast must meet WCAG AA minimum

### Accessibility
- All `<img>` tags require a descriptive `alt` attribute
- Use semantic HTML: `<section>`, `<header>`, `<main>`, `<nav>`, `<footer>`
- All interactive elements must be keyboard-navigable (Tab + Enter/Space)
- Use `aria-label` on icon-only buttons
- Never remove focus outlines — style them instead

---

## API Integration Rules

### Service Layer
All API calls must go through `src/services/` — never call `fetch` directly in a component.

```
Component → service function → apiFetch<T>() → backend API
```

### `apiFetch` base wrapper (`src/services/api.ts`)
- Reads base URL from `NEXT_PUBLIC_API_URL`
- Sets `Content-Type: application/json` by default
- Throws `Error` with the `detail` message from the API error body
- Returns typed response via generic `<T>`

### `demoService.ts`
```typescript
export async function submitDemoRequest(data: DemoRequest): Promise<DemoResponse>
```
- Calls `POST /api/v1/demo/`
- Types are imported from `src/types/demo.ts`

### Environment Variable
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```
- Defined in `.env.local` for development
- Never hardcode the API URL in service files or components

---

## Forms

All forms must implement three states:

| State     | UI behavior                                              |
|-----------|----------------------------------------------------------|
| Loading   | Submit button disabled + shows "Envoi en cours..."       |
| Error     | Error message displayed in French below the form         |
| Success   | Form replaced with a French confirmation message         |

- Validate required fields client-side before calling the API
- Error messages must be in **French**
- Use `e.preventDefault()` on form submit handlers
- Never trust client-side validation alone — backend validates too

---

## Page Sections (required, in this order)

| # | Component            | Content                                           |
|---|----------------------|---------------------------------------------------|
| 1 | `HeroSection`        | Headline, subheadline, description, CTA button    |
| 2 | `ProblemSection`     | 5 operational pain points                         |
| 3 | `InsightSection`     | 3 bad decision habits, 4 consequences             |
| 4 | `SolutionSection`    | 5 AI director capabilities                        |
| 5 | `HowItWorksSection`  | 4 feature cards (stock, waste, planning, agents)  |
| 6 | `ResultsSection`     | 3 metrics: 30%, 5%, 10h — large and bold          |
| 7 | `ProofSection`       | Since 2013, 1M€, 40 restaurants, Black & White    |
| 8 | `PricingSection`     | Starter 89€/month · Pro 119€/month                |
| 9 | `DemoFormSection`    | name, email, restaurant_name, phone (optional)    |

---

## Content Rules
- All visible text must be in **French**
- Use the exact copy from `CLAUDE.md` — do not paraphrase
- Tone: professional, direct, reassuring for non-technical users
- CTA button text: `"Demander une démo"` (used in Hero and after Pricing)

---

## Docker / Build Requirements
- `next.config.ts` must include `output: "standalone"` for the Docker multi-stage build
- The production Docker image runs `node server.js` — not `npm start`
- `NEXT_PUBLIC_API_URL` must be set at **build time** for Next.js to embed it in the client bundle

---

## Testing Standards
- Framework: Jest + React Testing Library
- Mock all API calls — never call the real backend in tests
- Test files live in `src/__tests__/`

### Required tests

| File                          | Tests                                                        |
|-------------------------------|--------------------------------------------------------------|
| `DemoFormSection.test.tsx`    | Renders all fields, disables on load, shows success, shows French error |
| `demoService.test.ts`         | Calls correct URL, throws on non-200 with detail message     |

---

## Performance
- All images: WebP format, `loading="lazy"`, explicit `width` and `height`
- Avoid installing heavy third-party libraries — prefer native browser APIs
- Target Lighthouse score 90+ on mobile
- Use Next.js `<Image>` component for all images
