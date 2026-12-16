---
name: postgres-best-practices
description: Design and optimize PostgreSQL schemas, indexes, connection pooling, Row-Level Security (RLS), and safe concurrency patterns. Use when writing Postgres queries, designing tables, configuring pools, or fixing DB bottlenecks.
---
# Postgres Best Practices

Apply high-impact PostgreSQL patterns across indexing, connection management, RLS, and locking.

## 1. Query & Index Essentials (Highest Impact)
- **Foreign keys aren't auto-indexed**: Create explicit indexes on FK columns used in joins or parent deletes.
- **Composite index order**: Put equality (`=`) columns first, range/sort (`>`, `<`, `ORDER BY`) columns last; use partial indexes (`WHERE deleted_at IS NULL`) and covering indexes (`INCLUDE (...)`) to cut index size and enable index-only scans.
- **Cursor/keyset pagination**: Prefer `WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 50` over large `OFFSET` scans.
- **Measure first**: Run `EXPLAIN (ANALYZE, BUFFERS)` — watch for `Seq Scan` on large tables, huge `rows` misestimates (run `ANALYZE`), and high `shared read` counts.

## 2. Schema, Concurrency & Connections
- Use `bigint` / `uuidv7` for primary keys, `timestamptz` (never `timestamp`), and `text` instead of arbitrary `varchar(N)` unless a domain constraint requires it.
- **Avoid long locks**: Create production indexes with `CREATE INDEX CONCURRENTLY`; set `lock_timeout = '2s'` and `statement_timeout` before DDL migrations so blocked DDL doesn't queue all traffic.
- **Connection pooling**: Keep direct DB connections bounded (`PgBouncer` transaction mode or app pool sizing), never open a new pool per serverless invocation.

## 3. Row-Level Security (RLS)
- Wrap auth helpers in `(SELECT auth.uid())` inside RLS policies so Postgres evaluates once per query instead of per row, and always index columns referenced in RLS `USING` clauses.
