---
name: deploy-checklist
description: Run a pre-deploy and post-deploy checklist: readiness checks, smoke tests, monitoring and a rollback plan. Use before deploying or releasing to staging/production, or when the user says ship it or go live.
---
# Deploy checklist

## Before
- [ ] CI green on the exact commit being deployed.
- [ ] Migrations reviewed (see `db-migration-safe`), backward compatible with old code.
- [ ] Env vars/secrets present in the target environment (see `env-config-auditor`).
- [ ] Feature flags set; risky features off by default.
- [ ] Rollback plan written: previous version/tag, how to revert, data implications.
- [ ] Who is on watch and for how long.

## During
- Deploy to staging first; run smoke tests.
- Production: gradual (canary/percent) when available.

## After (first 15-30 min)
- [ ] Health endpoint OK; key user flows smoke-tested.
- [ ] Error rate, latency, CPU/memory vs baseline.
- [ ] Logs free of new error types.
- [ ] Announce done, with version and changelog link.

## Rules
Never deploy to production without explicit user go-ahead. If metrics degrade, recommend
rollback first, debug second.
