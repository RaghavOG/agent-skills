---
name: env-config-auditor
description: Audit environment configuration: make .env.example match what the code reads, add startup validation, and set safe defaults. Use when adding config, onboarding, debugging 'works on my machine', or before deploying.
---
# Env config auditor

## Steps
1. Find every env var the code reads: grep for `process.env`, `os.environ`, `os.getenv`,
   `env::var`, `Settings(` (pydantic), `import.meta.env`, compose/Docker files, CI.
2. Compare with `.env.example` and docs:
   - Used but undocumented → add with a placeholder and comment.
   - Documented but unused → flag for removal.
3. Add validation at startup (fail fast with a clear message):
   pydantic-settings, zod/envalid, or a small check function.
4. Defaults: safe in dev, explicit in prod. Never default secrets.
5. Group `.env.example` by area with comments: required vs optional, format, example.

## Rules
Never copy real values from `.env` into `.env.example`, docs, or chat.
