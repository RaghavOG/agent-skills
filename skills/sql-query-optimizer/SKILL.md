---
name: sql-query-optimizer
description: Diagnose and speed up slow SQL queries and ORM access patterns using EXPLAIN, indexes and query rewrites. Use when a query or endpoint is slow, for N+1 problems, or for index design.
---
# SQL query optimizer

## Steps
1. Get the actual SQL (enable ORM query logging if needed).
2. Run `EXPLAIN (ANALYZE, BUFFERS)` (Postgres) / `EXPLAIN ANALYZE` (MySQL) on realistic data.
3. Read the plan: seq scans on big tables, bad row estimates, nested loops over many rows,
   sorts spilling to disk, filters applied late.
4. Fix, most impactful first:
   - Add/adjust index matching WHERE + JOIN + ORDER BY (column order matters; consider
     partial and covering indexes).
   - Remove N+1: eager load (`select_related`/`prefetch_related`, `include`, `joinedload`)
     or batch with `IN`.
   - Select only needed columns; paginate with keyset instead of large OFFSET.
   - Rewrite correlated subqueries as joins; avoid functions on indexed columns.
5. Re-run EXPLAIN and report time before/after.

## Rules
Indexes cost writes and storage; justify each one. Create on prod with `CONCURRENTLY`.
