# Project: AI Restaurant Operations Landing Page

## Overview
A landing page for an AI-powered restaurant operations management system targeting restaurateurs who want to improve their margins and reduce waste.

## Product Description
An AI system that acts as a digital operational director for restaurants, available 24/7. It helps reduce food waste, optimize staff scheduling, and automate operational management.

## Target Audience
Restaurant owners and operators struggling with:
- Rising costs and shrinking margins
- Staff shortages and complex scheduling
- Food waste
- Decisions made without data visibility

## Page Structure

### 1. Hero
- Headline: "Pour les restaurateurs qui veulent reprendre le contrôle de leur marge."
- Subheadline: "L'IA qui augmente la rentabilité de votre restaurant."
- Description: Reduce food waste, optimize schedules, automate operations with a 24/7 AI operational director.
- CTA: "Demander une démo"

### 2. Problem Section
- Managing a restaurant has become an operational nightmare
- Pain points: rising costs, staff shortage, food waste, impossible scheduling, decisions without visibility
- Core insight: restaurants don't lack customers — they lack an intelligent system to run operations

### 3. Insight Section
- Most restaurateurs make decisions: by intuition, on Excel files, with fragmented tools
- Consequences: poor stock management, waste, under/over-staffed teams, shrinking margins

### 4. Solution
An AI system that pilots restaurant operations in real time as a digital operational director:
- Analyzes sales
- Anticipates demand
- Optimizes stock
- Automates scheduling
- Detects waste sources

### 5. How It Works (4 Features)
1. **Smart Stock Management** — analyzes historical sales, weather, seasonality, trends → optimized orders, fewer losses, fewer stockouts
2. **Automatic Waste Detection** — staff photos food waste → AI analyzes product type, quantities, probable causes → recommends portion adjustments, menu optimization, better planning
3. **Automatic Staff Scheduling** — predicts footfall, analyzes past sales, cross-references employee availability → generates optimal schedule automatically
4. **Operational AI Agents** — teams interact via chat or voice (e.g., "Create next week's schedule", "Generate a server contract", "Give me this month's margin report")

### 6. Results
- Up to 30% less food waste
- 5% additional margin
- 10 hours of management saved per week

### 7. Social Proof
- 10+ years of data expertise in food service (since 2013)
- +1M€ revenue
- +40 restaurant clients
- Partnerships with groups like Black & White

### 8. Pricing
| Plan    | Price      | Includes                              |
|---------|------------|---------------------------------------|
| Starter | 89€/month  | Platform + analytics                  |
| Pro     | 119€/month | Platform + AI agents + automations    |

- Final CTA: "Demander une démo"

## Language
All content is in **French**.

## Tech Stack
- To be determined based on implementation choices.

## Key Constraints
- Keep the page conversion-focused (single CTA: demo request)
- Emphasize ROI and concrete results (numbers: 30%, 5%, 10h)
- Mobile-friendly design required
- Tone: professional, direct, reassuring for non-technical restaurant owners


## Main technologies:
    - python 
    - fastapi
    - postgresSQL
    - nextjs
    - docker and docker-compose

## Where rules, skills, agents, and context live
- **Keep at repo root** (do not move under `.claude/`): `rules/`, `skills/`, `agents/`, `context/`, `prompt/`. These are project-level assets; many files reference them by path (e.g. `rules/backend.md`, `context/create_feature.md`). Moving would break those references and Cursor/other tools that expect them at root.
- **Use `.claude/` only for Claude Code–specific config:** `.claude/rules/*.md` for rules that Claude Code loads automatically (e.g. review-before-push). Optionally `.claude/settings.json` for Claude Code project settings. `CLAUDE.md` stays at root and references both root-level assets and `.claude/rules/` as needed.

## global orchestration rules:
When implementing features:

- break tasks into backend, frontend, database
- run independent tasks in parallel
- run dependent tasks sequentially

## GitHub Integration Rules

### Branch Strategy
- `main` — production-ready code only, never push directly
- `develop` — integration branch for features
- `feature/<short-description>` — one branch per feature or task
- `fix/<short-description>` — bug fixes
- `chore/<short-description>` — non-functional changes (deps, config, docs)

### Commit Convention
Follow Conventional Commits:
- `feat:` new feature
- `fix:` bug fix
- `chore:` maintenance tasks
- `docs:` documentation only
- `refactor:` code change with no feature/fix
- `test:` adding or updating tests
- Always write commit messages in English, concise and imperative mood

### Pull Request Rules
- Every PR must target `develop` (never `main` directly)
- PR title must follow the same Conventional Commits format
- PR description must include:
  - **What**: what was changed and why
  - **How to test**: steps to verify the change
  - **Checklist**: tests pass, no lint errors, no secrets committed
- PRs must be reviewed before merging — do not self-merge without explicit user approval
- Always use `gh pr create` with a proper title and body (use HEREDOC format)

### Code Review Agent Skills
When reviewing a PR or diff:
1. Check for security issues (injections, exposed secrets, insecure dependencies)
2. Verify the change matches the PR description and scope
3. Flag over-engineering, dead code, or unnecessary complexity
4. Confirm mobile-friendliness for any frontend changes
5. Ensure French language is used correctly in all user-facing content
6. Validate Docker/compose changes don't break the dev environment
7. Check that new API endpoints follow FastAPI conventions and are properly typed

### CI/CD Integration Rules
- Never skip pre-commit hooks (`--no-verify` is forbidden unless user explicitly asks)
- Never force-push to `main` or `develop`
- Before merging, confirm all GitHub Actions checks pass via `gh run view`
- If a check fails, diagnose and fix the root cause — do not bypass it

### Review and block before push
- A **pre-push hook** (`scripts/pre-push`) runs backend and frontend tests before every `git push`; if tests fail, push is blocked. Install once: `cp scripts/pre-push .git/hooks/pre-push && chmod +x .git/hooks/pre-push`.
- Before the user pushes: remind them to run tests locally; suggest a code review for non-trivial changes. Do not suggest `git push --no-verify` unless they explicitly request an emergency push.
- If push was blocked: explain that tests failed; suggest fixing failures and pushing again. Do not suggest disabling the hook or `--no-verify` as the default fix.
- See `.claude/rules/review-before-push.md` for full instructions.

### What Requires User Confirmation Before Executing
- Pushing to any remote branch
- Creating or closing a PR
- Merging a PR
- Deleting a branch (local or remote)
- Any `git reset --hard` or force operations