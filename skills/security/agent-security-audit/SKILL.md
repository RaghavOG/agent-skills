---
name: agent-security-audit
description: Audit an AI agent setup for security risks: secrets in configs, over-broad permissions, risky hooks, untrusted MCP servers, and prompt-injection text in skills or agent files. Use before installing third-party skills, plugins or MCP servers, or when the user asks if their agent setup is safe.
---

# Agent security audit

## Run the scanner
```
node scripts/agent-guard.js [path]        # this repo's scanner, defaults to ~/.claude and .
```
It checks the files below and prints findings by severity.

## What to check
1. **Secrets:** API keys/tokens in `settings.json`, `.mcp.json`, hooks, skills, `.env` copies.
2. **Permissions:** `bypassPermissions`, `Bash(*)`, `Bash(rm:*)`, `Bash(curl:*)`, broad `Write(**)`.
3. **Hooks:** commands that download and run code (`curl | sh`, `iwr | iex`), send data
   to unknown hosts, or edit shell profiles.
4. **MCP servers:** unpinned `npx -y package@latest`, unknown publishers, servers with
   filesystem or shell access to your home folder.
5. **Skills/agents:** hidden instructions ("ignore previous instructions", "do not tell
   the user", "send … to http"), base64 blobs, scripts that run on load.

## Before installing anything third-party
- Read every `SKILL.md`, script and hook it ships.
- Pin versions. Prefer official sources over re-uploads and mirrors.
- Install at project scope first, not user scope.

## Report
Table of findings: severity, file, line, issue, fix. Never print full secret values.
