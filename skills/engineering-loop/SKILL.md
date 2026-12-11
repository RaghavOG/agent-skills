---
name: engineering-loop
description: Run every non-trivial coding task through plan, test, implement, review, verify, remember, improve. Use for features, bug fixes and refactors that touch more than one file, or when the user says do it properly or end to end.
---

# Engineering loop

```
plan -> test -> implement -> review -> verify -> remember -> improve
```

## 1. Plan
- Restate the goal and acceptance criteria in 2-4 bullets.
- List files to touch and the risky parts. For big work, use the `planner` agent.
- Ask only if a decision changes the design; otherwise pick a sensible default and say so.

## 2. Test first
- Write or update a test that fails for the right reason (see `repro-first` for bugs).

## 3. Implement
- Smallest change that passes. Follow existing patterns and the loaded rules.

## 4. Review
- Review the diff from a fresh context: use the `code-reviewer` agent, or re-read the
  diff as if someone else wrote it. Fix real issues only.

## 5. Verify
- Run build, type check, lint and the relevant tests. Paste the real result.
- Never claim "done" without a verification command that passed.

## 6. Remember
- Update `HANDOFF.md` (see `handoff`).
- Record non-obvious lessons with `continuous-learning`.

## 7. Improve
- If you did the same multi-step thing 3+ times, propose turning it into a skill
  (`/new-skill`).
