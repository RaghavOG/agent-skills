# TypeScript
- `strict: true`. No `any`; use `unknown` and narrow. No non-null `!` without a reason.
- Prefer `type` unions and discriminated unions over enums for state.
- Validate external data at the boundary with zod (or the repo's validator).
- `async/await` over raw promises; never leave a promise unhandled.
- Named exports; one component per file in React.
- React: hooks rules, no state for derived values, keys on lists, effects only for sync
  with external systems.
- Next.js: server components by default, `"use client"` only where needed; never expose
  secrets through `NEXT_PUBLIC_*`.
- Tests: vitest/jest + Testing Library; Playwright for E2E.
