# Review and block before push

## Pre-push hook (enforced)

A Git pre-push hook runs **before every push** and blocks the push if tests fail.

- **Location:** `scripts/pre-push` (install once: `cp scripts/pre-push .git/hooks/pre-push && chmod +x .git/hooks/pre-push`)
- **What it runs:** Backend tests (pytest), then frontend tests (jest). If either fails, `git push` is blocked.

## Before the user pushes

1. **Remind to run tests locally** so the hook does not block:
   - Backend: `PYTHONPATH=. python -m pytest backend/tests`
   - Frontend: `cd frontend && npm run test`
2. **Suggest a code review** for non-trivial changes (e.g. against `rules/backend.md`, `rules/frontend.md`, or the reviewer agent workflow).
3. **NEVER suggest `git push --no-verify`** unless the user explicitly asks for an emergency push and accepts the risk.

## If the user was blocked by pre-push

- Explain that the hook runs pytest and jest; the push was blocked because at least one test failed.
- Suggest running the failing suite locally, fixing failures, then pushing again.
- Do not suggest disabling the hook or using `--no-verify` as the default solution.
