---
name: log-detective
description: Triage errors, stack traces and logs down to a root-cause hypothesis and next check. Use when the user pastes an error, stack trace, crash, CI failure output or log file.
---
# Log detective

## Steps
1. Find the first real error, not the last. Scroll up past cascading failures.
2. Extract: exception type, message, the deepest frame in *our* code (not library frames),
   timestamp, request/trace id.
3. Classify: config/env, dependency/version, network/timeout, data/input, logic bug,
   resource (memory/disk/ports), permissions, race condition.
4. Open the code at the deepest own frame. Read the surrounding lines.
5. State 1-3 hypotheses ranked by likelihood, each with a quick check to confirm/refute.
6. Run the cheapest check first.

## For big logs
- `grep -n -E "ERROR|Exception|Traceback|FATAL|panic" file | head`
- Look around the first hit with `sed -n 'N,Mp'`.
- Correlate by request id across services.

## Output to user
Root cause (or best hypothesis + confidence), evidence line(s), fix or next check.
