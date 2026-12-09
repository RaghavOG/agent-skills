---
name: error-handling-standard
description: Apply a consistent error handling, retry and structured logging standard across a codebase. Use when adding I/O, external calls or new services, or when errors are swallowed, vague or inconsistent.
---
# Error handling standard

## Principles
- Fail fast on programmer errors; handle expected errors (not found, validation, timeouts).
- Never swallow exceptions silently. Log or re-raise with context.
- Wrap low-level errors in domain errors at boundaries, keep the cause (`raise X from e`,
  `new Error(msg, { cause })`).
- Users get a safe message; logs get the detail. Never leak stack traces or secrets to clients.

## External calls
- Always set timeouts.
- Retry only idempotent operations, with exponential backoff + jitter, max attempts.
- Circuit breaker or fallback for critical dependencies.

## Logging
- Structured (JSON) logs with: level, message, error type, request/trace id, key ids.
- One log per error at the boundary that handles it, not at every layer.

## Steps
1. Find bare `except:`/`catch {}`, ignored promises, missing timeouts.
2. Fix them using the rules above.
3. Add tests for the main failure paths.
