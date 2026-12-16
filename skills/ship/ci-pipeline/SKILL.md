---
name: ci-pipeline
description: Set up or fix a GitHub Actions CI pipeline: lint, type check, test, build, with caching and fast feedback. Use when adding CI, CI is slow or failing, or the user asks for GitHub Actions.
---
# CI pipeline

## Baseline workflow `.github/workflows/ci.yml`
- Triggers: `pull_request` and `push` to main.
- `concurrency` group to cancel outdated runs.
- Jobs: lint → typecheck → test (matrix if needed) → build.
- Cache dependencies (`actions/setup-node` cache, `actions/setup-python` cache, `uv` cache).
- Pin actions to versions (or SHAs for security-sensitive repos).
- Minimal `permissions:` (default `contents: read`).
- Upload test reports/coverage as artifacts.

## Speed
- Run fast checks first; fail fast.
- Path filters to skip unaffected parts in monorepos.
- Split slow test suites across a matrix.

## Fixing a red CI
1. Read the failing step's log (`gh run view --log-failed`).
2. Reproduce locally with the same versions.
3. Fix the cause; do not disable the check.

## Rules
Secrets only via `secrets.*`; never echo them.
