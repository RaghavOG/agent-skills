# Rules

Rules are short, always-on standards. Load **common** plus one pack for your stack.

| Pack | For |
|---|---|
| `common/` | Every project |
| `typescript/` | TypeScript, React, Next.js, Node |
| `python/` | Python, FastAPI, data/ML |
| `go/` | Go services |

Install with the installer (`--with rules:typescript`) or copy manually:
```
mkdir -p ~/.claude/rules/agent-skills
cp -R rules/common rules/typescript ~/.claude/rules/agent-skills/
```
For other tools, paste the relevant files into `AGENTS.md`.
