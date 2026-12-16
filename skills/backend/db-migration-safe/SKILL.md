---
name: db-migration-safe
description: Write database schema migrations that are safe for production: zero-downtime steps, backfills, and a tested rollback. Use when changing tables, columns, indexes or constraints.
---
# Safe DB migrations

## Expand → migrate → contract
1. Expand: add new column/table as nullable or with default; deploy code that writes both.
2. Backfill in batches (e.g. 1k-10k rows, with sleep), idempotent and resumable.
3. Switch reads to the new shape.
4. Contract: drop old column/constraint in a later release.

## Dangerous operations (avoid on big tables)
- Renaming/dropping columns still read by running code.
- Adding NOT NULL without default; changing column type in place.
- Creating indexes without `CONCURRENTLY` (Postgres) / online DDL (MySQL).
- Long transactions holding locks; set `lock_timeout` and `statement_timeout`.

## Every migration must have
- A down migration or a written rollback plan.
- Been run against a copy of realistic data, with duration noted.
- Notes in the PR: lock impact, expected runtime, rollback steps.

## Rules
Never run migrations against production yourself; prepare them for the user.
