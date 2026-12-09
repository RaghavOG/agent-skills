---
name: flaky-test-hunter
description: Find and fix nondeterministic (flaky) tests. Use when a test passes sometimes and fails other times, fails only in CI, or depends on run order.
---
# Flaky test hunter

## Confirm flakiness
- Run the test many times: `pytest -x --count=50` (pytest-repeat), `go test -count=50`,
  or a shell loop. Try random order (`pytest -p randomly`, `jest --randomize`).

## Usual causes (check in this order)
1. Shared state between tests (globals, DB rows, files, env vars, singletons).
2. Time: `now()`, timezones, sleeps, timeouts too tight.
3. Randomness without a fixed seed.
4. Async/race: not awaiting, polling without waiting for condition.
5. Order dependence: test relies on another test's side effects.
6. External network or services.
7. Unordered collections compared as ordered.

## Fix
- Isolate state (fixtures, transactions rolled back, temp dirs).
- Freeze time, seed randomness, mock the network.
- Replace sleeps with wait-for-condition.
- Prove it: run the loop again, 0 failures.

## Rules
Never "fix" by adding retries or raising timeouts alone without naming the cause.
Never delete or skip the test without user approval.
