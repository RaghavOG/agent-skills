---
name: dead-code-sweeper
description: Find and safely remove unused files, functions, exports and dependencies. Use when cleaning up a codebase, reducing bundle size, or the user asks to remove dead code or unused packages.
---
# Dead code sweeper

## Find candidates
- JS/TS: `npx knip`, `npx ts-prune`, `npx depcheck`
- Python: `vulture`, `deptry`, `ruff --select F401,F841`
- Go: `staticcheck` (U1000); Rust: compiler warnings
- Also grep for the symbol name across the repo, including strings (dynamic imports,
  reflection, config files, templates, tests).

## Verify each candidate
Not dead if used by: dynamic imports, entry points in configs, CLI scripts, public API
of a library, framework conventions (routes, migrations, fixtures), feature flags.

## Remove
- Small batches, one category per commit.
- Run build, type check and tests after each batch.
- List what was removed and what was kept-but-suspicious for the user.

## Rules
Do not remove public exports of a published library without user approval.
