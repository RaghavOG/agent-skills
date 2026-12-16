---
name: react-patterns
description: Write clean, maintainable React and TypeScript code: component composition, custom hooks, state placement, React 19 hooks, and avoiding unnecessary effects. Use when writing or refactoring React components and hooks.
---
# React Patterns

Build predictable, composable React components with minimal state and zero effect spaghetti.

## 1. Component & State Discipline
- **Single responsibility**: Split components by clear UI/data boundaries; prefer composition (`children`, slot props) over deep prop drilling or boolean-flag explosion (`isPrimary`, `isSmall`, `noBorder`).
- **Derive instead of syncing**: Compute derived values during render instead of storing duplicate state + syncing via `useEffect`.
- **State placement**: Keep state as local as possible (`useState` / `useReducer`); lift only to the lowest common ancestor; use URL search params for shareable filters/tabs; use TanStack Query / SWR for server cache.

## 2. Effects & Custom Hooks
- Use `useEffect` **only** to synchronize with external systems (subscriptions, DOM APIs, timers), never for transforming props or handling user events (put those in event handlers).
- Always return a cleanup function for listeners, timers, and `AbortController` fetches.
- Extract custom hooks (`useDebounce`, `useMediaQuery`) only when non-trivial stateful logic is reused or clarifies a complex component.

## 3. React 19 & TypeScript Patterns
- Use `useActionState` for async form submissions and `useOptimistic` for instant optimistic UI updates.
- Type props explicitly (`interface Props`), prefer discriminated unions over optional-property bags for mutually exclusive states, and avoid `React.FC` boilerplate.
- Don't wrap everything in `useMemo`/`useCallback` by default — profile first or rely on React Compiler.
