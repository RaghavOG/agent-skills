---
name: continuous-learning
description: Capture lessons learned during work (gotchas, fixes, user preferences, project quirks) into .agent/learnings.md and promote repeated ones into rules or skills. Use after fixing a non-obvious bug, after a user correction, or at the end of a session.
---

# Continuous learning

Agents forget between sessions. This skill keeps a small, curated memory in the repo.

## Files
- `.agent/learnings.md` — short dated bullets, newest first, max ~100 lines.
- `.agent/instincts.md` — promoted, durable rules the agent should always follow here.

## When to write a learning
- A bug whose cause was not obvious from the code.
- The user corrected you ("no, we use pnpm", "don't touch that file").
- An environment quirk (Windows paths, ports, flaky service, slow test).
- A command that turned out to be the right way to do something.

## Format
```
- 2026-12-12 [build] Use `pnpm -w build`, plain `pnpm build` skips shared packages.
- 2026-12-12 [user] Prefers small commits; never add co-author lines.
```
Tags: build, test, env, arch, user, security, perf.

## Promote
- Same lesson seen twice → move it to `.agent/instincts.md` as a one-line rule.
- A repeated multi-step procedure → propose a new skill.
- Prune: delete learnings that are now wrong or covered by an instinct.

## Read
At session start, read `.agent/instincts.md` and skim `.agent/learnings.md`
(the plugin's SessionStart hook prints both automatically).

## Rules
No secrets or personal data. Facts only, one line each.
