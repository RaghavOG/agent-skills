---
name: onboard-repo
description: Understand an unfamiliar codebase fast and produce an architecture map plus a how-to-run guide. Use when opening a new repo, joining a project, or the user asks how this project works.
---
# Onboard repo

## Steps
1. Read: README, AGENTS.md/CLAUDE.md, manifests (`package.json`, `pyproject.toml`, etc.),
   Dockerfile/compose, CI workflows, `.env.example`.
2. Map the structure: top-level dirs, entry points (main, server, CLI), routes, data models,
   background jobs, external services.
3. Trace one real request/flow end to end (e.g. an API call to DB and back).
4. Find how to run and test it; try the commands if allowed.
5. Write `docs/ARCHITECTURE.md` (or reply inline if the user prefers):
   - One-paragraph summary
   - Component diagram (Mermaid) of main parts and data flow
   - Directory guide: dir → responsibility
   - Run / test / build commands (verified ones marked)
   - External dependencies and config
   - Gotchas and open questions

## Rules
Say which parts you verified vs inferred. Keep it under ~2 pages.
