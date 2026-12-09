---
name: commit-craft
description: Write clean, atomic git commits with Conventional Commit messages and split large mixed diffs into logical commits. Use when the user asks to commit, when a diff mixes unrelated changes, or before opening a PR.
---
# Commit craft

## Steps
1. `git status` and `git diff` (and `git diff --staged`). Understand every change.
2. Group changes by intent: feature, fix, refactor, docs, tests, chore, formatting.
3. Stage per group with `git add <paths>` (or `git add -p` when the user is driving).
   Never stage secrets, `.env`, build output, or unrelated files.
4. Message format (Conventional Commits):
   ```
   type(scope): imperative summary under 72 chars

   Why this change was needed. What it does differently.
   Refs #123
   ```
   Types: feat, fix, refactor, perf, docs, test, build, ci, chore, revert.
   Add `!` and a `BREAKING CHANGE:` footer for breaking changes.
5. Verify each commit builds/tests if cheap.

## Rules
- Only commit when the user asked. Never amend or rewrite pushed history unless asked.
- Never use `--no-verify`. If a hook fails, fix the cause.
- Follow the repo's existing style if it differs (check `git log --oneline -20`).
