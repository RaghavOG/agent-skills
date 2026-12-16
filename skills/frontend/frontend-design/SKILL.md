---
name: frontend-design
description: Design and build distinctive, production-grade frontend interfaces with intentional typography, color restraint, cohesive layout, and zero generic AI UI clichés. Use when designing or building landing pages, web apps, dashboards, or UI components.
---
# Frontend Design

Build intentional, high-craft interfaces rather than generic component templates.

## 1. Define Direction Before Coding
Pick and state a clear stance in 3 lines before writing markup:
- **Purpose**: What single primary action or workflow must feel effortless?
- **Aesthetic direction**: One dominant tone (e.g., editorial minimal, industrial utilitarian, warm tactile, high-contrast swiss) — never mix styles randomly.
- **Signature detail**: One memorable structural or interactive element (custom grid rhythm, kinetic hover state, crisp data visualization, typographic hierarchy).

## 2. Visual System Rules
- **Typography**: Pair one expressive display/heading choice with one highly legible body font (`clamp()` fluid scale, tight tracking on display headings, `1.5–1.6` line-height for body, `tabular-nums` for metrics). Avoid default system-only lookalikes or generic purple-gradient hero cards.
- **Color**: Commit to a restrained palette — 1 background surface, 1 elevated surface, 1 primary text, 1 muted text, and 1 deliberate accent (`>=4.5:1` contrast for text).
- **Layout & spacing**: Use asymmetric rhythm, generous whitespace, and clear visual hierarchy instead of wrapping every group of 3 bullets in identical rounded cards.
- **Motion**: Use purposeful micro-transitions (`150–250ms ease-out`) on state changes and honor `prefers-reduced-motion`.

## 3. Production Check
- Real responsive CSS (mobile-first, no horizontal overflow at 375px).
- Semantic HTML, visible `:focus-visible` rings, and real empty/loading/error states.
