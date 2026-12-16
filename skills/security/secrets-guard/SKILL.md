---
name: secrets-guard
description: Detect leaked secrets (API keys, tokens, passwords, private keys) in code, config and git history, and guide safe removal and rotation. Use before commits, before publishing a repo, or when a secret may have leaked.
---
# Secrets guard

## Scan
- Working tree and history: `gitleaks detect`, `trufflehog git file://.`
- Quick grep: `grep -rnE "(api[_-]?key|secret|token|passwd|password|BEGIN .*PRIVATE KEY)" --exclude-dir={node_modules,.git,dist}`
- Check `.env*`, `*.pem`, `*credentials*`, notebooks output, logs, test fixtures.

## If something is found
1. Treat it as compromised if it was ever pushed. Tell the user to **rotate it first** at the
   provider (you do not do this for them).
2. Remove from code; load from env vars or a secret manager instead.
3. Add patterns to `.gitignore` and provide `.env.example` with placeholder values.
4. History cleanup (`git filter-repo`) only with explicit user approval — it rewrites history.

## Prevent
- Add a pre-commit hook (`gitleaks protect --staged`) and a CI scan.

## Rules
Never print full secret values in output; show first 4 chars + `***`.
