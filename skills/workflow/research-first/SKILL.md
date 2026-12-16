---
name: research-first
description: Research before building: check existing code, libraries, docs and prior art before writing new code. Use before adding a dependency, building a feature that probably exists already, or when using an API you have not used in this repo.
---

# Research first

## Steps
1. **Search the repo** for an existing helper, pattern or similar feature. Reuse it.
2. **Check installed dependencies** (`package.json`, `pyproject.toml`) before adding new ones.
3. **Read the official docs** for the exact version in the lockfile, not memory.
   Note breaking changes between versions.
4. **Compare at most 3 options** in a small table: maturity, size, license, maintenance,
   fit. Recommend one.
5. Only then implement. Link the doc pages you relied on in the PR or ADR.

## Rules
- Do not guess API signatures; look them up or read the source in `node_modules`/site-packages.
- Prefer the standard library and existing deps over new packages.
