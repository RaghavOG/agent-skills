---
name: handoff
description: Maintain a HANDOFF.md so any AI agent (Claude, Codex, Cursor, Antigravity) can resume this work if the session stops from usage limits, crashes or tool switches. Use when starting work, after finishing any task or subtask, when something breaks, or when the user says handoff, wrap up, or switching agents.
---
# Handoff

Assume you can be cut off at any moment (usage limit, context limit, crash). Keep a
`HANDOFF.md` at the repo root that is always good enough for a fresh agent to continue.

## When to update
- After every meaningful step: a task done, a test passing/failing, a decision made.
- Before any risky or long operation (migrations, big refactors, installs).
- Immediately when the user says "handoff", "wrap up", "I'm out of credits", "switching agents".
- When you notice context getting long or you have been compacted once already.

Do not wait for the end of the session. A stale handoff is the main failure mode.

## Format (overwrite, keep under ~150 lines)
```markdown
# Handoff — <project> — <YYYY-MM-DD HH:MM>
## Project in one paragraph
## Current goal
## Done
- <what> — `path/to/file` (commit <sha> if any)
## In progress
- Exact state: which file/function, what is half-changed, what was the next edit
## Broken / known issues
- Error message, failing test name, command to reproduce
## Next steps (ordered; the first one doable in 5 minutes)
1.
## Decisions & gotchas
- Why X not Y; env quirks; things that look wrong but are intentional
## How to run / test
## Git state
- Branch, uncommitted files (summary of `git status`), stashes
```

## Rules
- Facts, paths and commands over prose. Quote exact error lines.
- Never write secrets, tokens or personal data.
- Run `git status` and `git diff --stat` before writing the Git state section.
- After writing, tell the user in one line: "HANDOFF.md updated".
- Add `HANDOFF.md` to `.gitignore` unless the user wants it committed.

## Cross-agent tip
Add this line to `AGENTS.md` / `CLAUDE.md` / `.cursorrules` so other tools pick it up:
`If HANDOFF.md exists, read it first and continue from "Next steps". Keep it updated.`
