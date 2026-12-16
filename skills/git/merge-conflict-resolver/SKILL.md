---
name: merge-conflict-resolver
description: Resolve git merge and rebase conflicts safely by understanding the intent of both sides. Use when git reports conflicts, during rebase/merge/cherry-pick, or when the user says fix conflicts.
---
# Merge conflict resolver

## Steps
1. `git status` to list conflicted files; note whether this is a merge, rebase or cherry-pick.
2. For each file, understand both sides:
   - `git log --oneline -5 --merge -- <file>`
   - `git diff <base>...<ours>` and `<base>...<theirs>` for that file to see intent.
3. Resolve by combining intents, not by picking a side blindly:
   - Both added different things → keep both, order sensibly.
   - One renamed/refactored, other changed logic → apply the logic change to the new shape.
   - Lockfiles → take one side, then regenerate with the package manager.
4. Remove all markers (`<<<<<<<`, `=======`, `>>>>>>>`); grep to confirm none remain.
5. Build and run relevant tests.
6. `git add` resolved files; continue (`git rebase --continue` / commit the merge).

## Rules
- Ask the user when intents genuinely contradict.
- Never `git checkout --ours/--theirs` whole files without reading them.
- Summarize each non-trivial resolution for the user.
