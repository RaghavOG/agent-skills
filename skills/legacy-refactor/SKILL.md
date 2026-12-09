---
name: legacy-refactor
description: Refactor untested or legacy code safely: add characterization tests first, then change structure in small verified steps. Use when modifying old, messy or untested code, or the user asks to clean up or restructure a module.
---
# Legacy refactor

## Steps
1. Pin current behavior with characterization tests: call the code with realistic inputs
   and assert on whatever it outputs today (even if it looks wrong — note it).
2. Find seams: places you can insert tests or swap dependencies (parameters, interfaces).
3. Refactor in tiny steps, each one behavior-preserving:
   extract function, rename, inline, move, introduce parameter, replace conditional with
   lookup, split module.
4. Run tests after every step. Commit often.
5. Only after structure is clean, change behavior (fix bugs) as separate commits.

## Rules
- Never mix refactoring and behavior change in one commit.
- Keep public interfaces stable unless the user approves.
- Report weird behavior you pinned so the user decides whether it is a bug.
