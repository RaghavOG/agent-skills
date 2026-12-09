---
name: context-budget
description: Work efficiently inside limited context and usage budgets: read narrowly, checkpoint progress, avoid token-heavy habits. Use on long tasks, large repos, when context was already compacted, or when the user mentions limits, credits, tokens or slow sessions.
---
# Context budget

## Reading
- Search before reading: grep/glob for symbols, then read only the relevant range.
- Never dump whole lockfiles, minified bundles, generated code, logs or datasets.
  Use `head`, `tail`, `grep -n`, or `wc -l` first.
- Summarize big outputs in one line instead of re-reading them.

## Working
- Break the task into steps that each finish with something verifiable.
- Prefer small targeted edits over rewriting files.
- Run the narrowest test (`pytest path::test_name`, `npm test -- file`) not the full suite every time.
- Pipe noisy commands: `cmd 2>&1 | tail -40`.

## Checkpointing
- After each step, update `HANDOFF.md` (see `handoff`) and commit if the user allows.
- If the session was compacted or feels long: write the handoff now, then continue.

## Delegation
- For broad searches, use a subagent if available and keep only its conclusion.
