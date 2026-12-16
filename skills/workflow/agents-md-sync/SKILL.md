---
name: agents-md-sync
description: Create and keep in sync the instruction files different AI coding tools read: AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules / .cursor/rules, .github/copilot-instructions.md. Use when setting up a repo for AI agents, when the user switches tools, or when one of these files changes.
---
# Agent instruction files sync

## Canonical source
`AGENTS.md` is the single source of truth (open standard read by Codex, Cursor, Antigravity,
Gemini CLI and others). Other files point to it or mirror it.

## Steps
1. Find existing files: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`,
   `.cursor/rules/*.mdc`, `.github/copilot-instructions.md`, `.windsurfrules`.
2. Merge their content into `AGENTS.md`, removing duplicates and contradictions
   (ask the user when two rules conflict).
3. Structure `AGENTS.md`:
   - Project overview (3-5 lines)
   - Setup / run / test commands (exact)
   - Code style and conventions
   - Architecture map (key dirs and what lives there)
   - Do / Don't rules
   - "If HANDOFF.md exists, read it first."
4. Make the others thin:
   - `CLAUDE.md`: `@AGENTS.md` (import) plus any Claude-only notes.
   - `GEMINI.md`, `.cursorrules`, copilot instructions: one line "Follow AGENTS.md" plus
     a copy of the critical rules if the tool cannot follow references.
5. Keep it short: under ~200 lines. Agents follow short files better.

## Rules
- Only write commands you verified run in this repo.
- No secrets.
