---
name: perf-profiler
description: Improve performance by measuring first: profile, find the real bottleneck, optimize, and report before/after numbers. Use when something is slow, uses too much memory, or the user asks to optimize.
---
# Perf profiler

## Steps
1. Define the metric and target (p95 latency, throughput, memory, bundle size, startup time).
2. Build a repeatable benchmark and record a baseline (run 3+ times).
3. Profile, do not guess:
   - Python: `py-spy`, `cProfile` + `snakeviz`, `scalene`
   - Node: `--cpu-prof`, `clinic`, Chrome DevTools
   - Go: `pprof`; Browser: Lighthouse, Performance tab
   - DB: slow query log, `EXPLAIN ANALYZE`
4. Fix the top hotspot only. Common wins: N+1 queries, missing indexes, repeated work in
   loops, no caching, sync I/O, oversized payloads, unnecessary re-renders.
5. Re-measure. Keep the change only if it helps meaningfully.
6. Report a table: metric, before, after, change.

## Rules
- Keep behavior identical; run tests.
- Do not trade readability for micro-gains under ~5%.
