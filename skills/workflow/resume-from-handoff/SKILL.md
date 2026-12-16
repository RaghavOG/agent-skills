---
name: resume-from-handoff
description: Resume work left by a previous AI agent session by reading HANDOFF.md, verifying it against the real repo state, and continuing from the next step. Use at the start of a session when HANDOFF.md, NOTES.md or a similar handoff file exists, or when the user says continue, pick up where we left off, or resume.
---
# Resume from handoff

## Steps
1. Read `HANDOFF.md` (or `NOTES.md`, `PROGRESS.md`, `TODO.md` if that is what exists).
2. Verify before trusting:
   - `git status`, `git log --oneline -10`, `git diff --stat` — does it match "Git state"?
   - Do the files named in "Done" / "In progress" exist and contain the described changes?
   - Re-run the reproduce command from "Broken / known issues" if cheap.
3. Report to the user in at most 5 lines:
   - What the project is, what was done, what you verified, any mismatch, and the
     step you will do first.
4. If the handoff and the repo disagree, trust the repo and say so. Ask only if the
   mismatch changes what to do next.
5. Continue with "Next steps" #1. Keep the handoff updated as you go (see `handoff` skill).

## Do not
- Redo work marked done without checking it is actually broken.
- Undo half-finished edits from "In progress" — finish them or ask.
- Delete the handoff file; overwrite it with the new state instead.
