---
name: nextjs-best-practices
description: Apply Next.js App Router patterns cleanly: Server vs Client Component boundaries, caching and revalidation, route conventions, Server Actions, and streaming. Use when building, reviewing, or debugging Next.js App Router applications.
---
# Next.js Best Practices

Build fast, maintainable Next.js App Router apps by keeping client JavaScript minimal and data flow explicit.

## 1. Server vs Client Component Boundary
- Default to **Server Components** for data fetching, auth checks, DB access, and static markup.
- Add `'use client'` **only** at the lowest leaf component that needs `useState`, `useEffect`, browser APIs, or event handlers — pass serializable props down from Server parents.
- Never import server-only secrets, DB clients, or Node modules into Client Components (use `import 'server-only'`).

## 2. Data Fetching, Caching & Mutations
- **Parallel fetches**: Use `Promise.all` or Suspense boundaries around independent async Server Components to avoid request waterfalls.
- **Caching**: Be explicit per request — static/cached by default or `revalidate: N` for ISR, `no-store` for user-specific/live data.
- **Server Actions**: Validate every input with Zod (or equivalent) and re-check authentication/authorization inside the action — treat Server Actions like public HTTP endpoints. Call `revalidatePath` / `revalidateTag` after mutations.

## 3. App Router File Conventions
- `layout.tsx` (shared UI, preserved across navigation), `page.tsx` (route leaf), `loading.tsx` (route-level Suspense fallback), `error.tsx` (`'use client'` error boundary), `not-found.tsx`.
- Use route groups `(marketing)` / `(app)` to organize layouts without polluting URLs.
- Optimize images with `next/image` (explicit `width`/`height` or `fill` + `sizes`) and fonts with `next/font`.
