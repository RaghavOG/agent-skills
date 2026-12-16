---
name: web-accessibility
description: Audit and fix web UIs for WCAG 2.2 AA accessibility and interface quality: semantic HTML, keyboard navigation, focus management, color contrast, and screen reader labels. Use when building or reviewing frontend UI, forms, dialogs, or accessibility.
---
# Web Accessibility & UI Quality

Catch and fix real accessibility barriers before shipping UI changes.

## 1. Semantics & Keyboard First
- Use native elements (`<button>`, `<a href>`, `<input>`, `<select>`) before reaching for `role="button"` on a `<div>`.
- Every interactive control must be reachable via `Tab`, activatable via `Enter`/`Space`, and show a clear `:focus-visible` outline (never `outline: none` without a visible replacement).
- Modals/drawers must trap focus while open, close on `Escape`, and restore focus to the trigger element on close.

## 2. Labels, Contrast & Media
- Every form input needs a visible `<label for="...">` (or `aria-label` when visually hidden) plus `aria-describedby` for validation errors.
- Text contrast >= **4.5:1** (normal text) and >= **3:1** (large text >=18pt / 14pt bold, UI borders, icons). Never rely on color alone to convey status.
- Meaningful `<img>` elements require descriptive `alt`; decorative icons get `aria-hidden="true"`.
- Maintain heading hierarchy (`h1` -> `h2` -> `h3` without skipping levels) and landmark regions (`<header>`, `<main>`, `<nav>`, `<footer>`).

## 3. Audit Output Format
Report findings with exact `file:line`, severity (`critical` / `major` / `minor`), user impact, and minimal code fix. Respect `prefers-reduced-motion: reduce` for animations.
