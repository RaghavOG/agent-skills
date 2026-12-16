---
name: tailwind-patterns
description: Apply Tailwind CSS v4 patterns: CSS-first @theme configuration, OKLCH semantic design tokens, container queries, and clean utility composition. Use when styling apps with Tailwind CSS or setting up design tokens.
---
# Tailwind CSS Patterns

Use Tailwind CSS v4's CSS-native architecture for fast builds and maintainable design tokens.

## 1. CSS-First Configuration (`@theme`)
In Tailwind v4, define tokens directly in CSS instead of `tailwind.config.js`:
```css
@import "tailwindcss";

@theme {
  --color-surface: oklch(0.98 0.005 90);
  --color-ink: oklch(0.18 0.01 60);
  --color-accent: oklch(0.62 0.19 35);
  --font-sans: "Inter", system-ui, sans-serif;
}
```
- Prefer semantic token names (`surface`, `ink`, `accent`, `muted`) over raw palette names so dark mode and re-theming work cleanly via CSS variables.

## 2. Responsive & Container Queries
- **Viewport breakpoints** (`sm:`, `md:`, `lg:`): Use for page-level grids and navigation.
- **Container queries** (`@container` on parent, `@sm:` / `@md:` on children): Use for reusable cards, widgets, and sidebars that adapt to their slot width regardless of viewport.

## 3. Clean Utility Habits
- Avoid `@apply` chains in CSS files — extract a reusable React/UI component instead.
- Use `cn()` (`clsx` + `tailwind-merge`) when components accept a `className` override.
- Never construct dynamic class names with string interpolation (e.g. `` `bg-${color}-500` ``); map variants in a lookup object so static scanning includes every class.
