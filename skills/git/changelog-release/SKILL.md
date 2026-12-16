---
name: changelog-release
description: Prepare a release: pick the semver bump, update CHANGELOG.md in Keep a Changelog format, bump versions, and draft release notes. Use when the user wants to cut a release, tag a version, or update the changelog.
---
# Changelog & release

## Steps
1. Find the last tag: `git describe --tags --abbrev=0`. List commits since then.
2. Pick the bump (semver):
   - MAJOR: breaking change (`!` or `BREAKING CHANGE`).
   - MINOR: new feature (`feat`).
   - PATCH: fixes only.
3. Update `CHANGELOG.md` (Keep a Changelog):
   ```
   ## [x.y.z] - YYYY-MM-DD
   ### Added / Changed / Deprecated / Removed / Fixed / Security
   ```
   Write user-facing language, not commit messages. Move `[Unreleased]` items in.
4. Bump version in every manifest (`package.json`, `pyproject.toml`, `Cargo.toml`, etc.).
5. Draft release notes: highlights first, upgrade notes for breaking changes.
6. Tag and push only when the user confirms: `git tag vX.Y.Z && git push --tags`.

## Rules
- Never publish packages or push tags without explicit user approval.
