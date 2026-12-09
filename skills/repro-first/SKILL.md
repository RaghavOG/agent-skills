---
name: repro-first
description: Before fixing any bug, write a minimal reproduction (ideally a failing test) and confirm it fails, then fix and confirm it passes. Use for any bug report, unexpected behavior, regression, or 'it doesn't work'.
---
# Repro first

## Steps
1. Restate the bug: expected vs actual, inputs, environment.
2. Reproduce it with the smallest possible case:
   - Preferred: a failing automated test next to existing tests.
   - Otherwise: a tiny script or exact command sequence.
3. Run it and confirm it fails for the reported reason (read the actual error).
4. Find the root cause. Form a hypothesis, check it with logs/prints/debugger,
   not by guessing edits.
5. Fix the cause, not the symptom. Keep the change minimal.
6. Re-run the repro: it must pass. Run nearby tests for regressions.
7. Keep the test in the suite.

## If you cannot reproduce
Say so. List what you tried and what information is missing. Do not ship a speculative fix
silently; label it as speculative.
