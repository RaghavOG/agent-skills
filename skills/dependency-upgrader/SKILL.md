---
name: dependency-upgrader
description: Upgrade dependencies safely, including major versions, by reading changelogs, applying migrations, and verifying with tests. Use when updating packages, fixing vulnerable dependencies, or the user asks to upgrade a framework.
---
# Dependency upgrader

## Steps
1. Inventory outdated packages: `npm outdated`, `pip list --outdated`, `uv pip list --outdated`,
   `cargo outdated`, `go list -u -m all`. Check vulnerabilities: `npm audit`, `pip-audit`.
2. Group: patch/minor (low risk) vs major (read the changelog / migration guide).
3. Upgrade one major dependency at a time:
   - Read its migration guide and breaking changes.
   - Search the codebase for affected APIs.
   - Apply changes, regenerate the lockfile.
   - Build, type check, test.
4. Batch patch/minor upgrades together, then test.
5. Report: package, from → to, breaking changes handled, anything deferred and why.

## Rules
- Never delete the lockfile to "fix" resolution issues without user approval.
- Keep upgrades in separate commits from feature work.
