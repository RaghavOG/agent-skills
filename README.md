# agent-skills

**An engineering system for AI coding agents.** It works with Claude Code, Codex, Cursor, Gemini CLI, Antigravity, and any other tool that reads `SKILL.md` or `AGENTS.md`.

Your agent can already write code. These files make it plan before building, test before claiming done, review its own work, remember what it learned between sessions, and hand off cleanly to another agent when it hits a usage limit.

```
plan -> test -> implement -> review -> verify -> remember -> improve
```

**[Skill Builder](https://raghavog.github.io/agent-skills/):** make your own `SKILL.md` in the browser.

| Included | Count | What it gives you |
|---|---:|---|
| Skills | 34 | Workflow, git, debugging, security, backend, AI apps, shipping |
| Agents | 9 | Planner, architect, reviewers, build fixer, test writer, and more |
| Commands | 8 | `/loop`, `/plan`, `/verify`, `/handoff`, `/resume`, `/learn`, `/audit`, `/new-skill` |
| Rules | 4 packs | Always-on standards: common, TypeScript, Python, Go |
| Hooks + memory | 3 hooks | Loads memory at session start, keeps the handoff fresh, reminds before context compaction |
| AgentGuard | Scanner | Finds secrets, risky permissions and hooks, unpinned MCP servers, and prompt injection |

## Install

**Claude Code plugin** (recommended; includes hooks):
```
/plugin marketplace add RaghavOG/agent-skills
/plugin install agent-skills@agent-skills
```

**Installer** (Node 18+, no dependencies). It copies files into your agent's folders:
```
npx github:RaghavOG/agent-skills install --profile standard
npx github:RaghavOG/agent-skills install --target project --with rules:typescript
npx github:RaghavOG/agent-skills install --target codex --profile minimal --dry-run
npx github:RaghavOG/agent-skills list
npx github:RaghavOG/agent-skills uninstall
```

| Option | Values |
|---|---|
| `--target` | `claude` (`~/.claude`, default), `project` (`./.claude`), `codex` (`~/.codex`), `agents` (`./.agents`) |
| `--profile` | `minimal` (workflow only), `standard` (default), `full` (everything) |
| `--with` | `category:<id>`, `skill:<name>`, `rules:<pack>` (repeatable) |
| `--dry-run` / `--force` | Preview without writing / overwrite skill folders that already exist |

The installer never overwrites a skill folder it didn't create, unless you pass `--force`. `uninstall` removes only the files it installed.

Pick one install path per tool. Don't use both the plugin and the installer for Claude Code, or you'll get duplicate skills.

## Skills

### Workflow & memory  `category:workflow`

| Skill | What it does |
|---|---|
| [`engineering-loop`](skills/engineering-loop/SKILL.md) | Run every non-trivial coding task through plan, test, implement, review, verify, remember, improve. |
| [`handoff`](skills/handoff/SKILL.md) | Maintain a HANDOFF.md so any AI agent (Claude, Codex, Cursor, Antigravity) can resume this work if the session stops from usage limits, crashes or tool switches. |
| [`resume-from-handoff`](skills/resume-from-handoff/SKILL.md) | Resume work left by a previous AI agent session by reading HANDOFF.md, verifying it against the real repo state, and continuing from the next step. |
| [`continuous-learning`](skills/continuous-learning/SKILL.md) | Capture lessons learned during work (gotchas, fixes, user preferences, project quirks) into .agent/learnings.md and promote repeated ones into rules or skills. |
| [`context-budget`](skills/context-budget/SKILL.md) | Work efficiently inside limited context and usage budgets: read narrowly, checkpoint progress, avoid token-heavy habits. |
| [`research-first`](skills/research-first/SKILL.md) | Research before building: check existing code, libraries, docs and prior art before writing new code. |
| [`agents-md-sync`](skills/agents-md-sync/SKILL.md) | Create and keep in sync the instruction files different AI coding tools read: AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules / .cursor/rules, .github/copilot-instructions.md. |
| [`decision-log`](skills/decision-log/SKILL.md) | Record architecture and technical decisions as lightweight ADRs in docs/decisions so future humans and agents know why things are the way they are. |

### Git & collaboration  `category:git`

| Skill | What it does |
|---|---|
| [`commit-craft`](skills/commit-craft/SKILL.md) | Write clean, atomic git commits with Conventional Commit messages and split large mixed diffs into logical commits. |
| [`pr-describer`](skills/pr-describer/SKILL.md) | Write a clear pull request title and description: why, what changed, risk, test plan, screenshots. |
| [`merge-conflict-resolver`](skills/merge-conflict-resolver/SKILL.md) | Resolve git merge and rebase conflicts safely by understanding the intent of both sides. |
| [`changelog-release`](skills/changelog-release/SKILL.md) | Prepare a release: pick the semver bump, update CHANGELOG.md in Keep a Changelog format, bump versions, and draft release notes. |

### Debugging & reliability  `category:debugging`

| Skill | What it does |
|---|---|
| [`repro-first`](skills/repro-first/SKILL.md) | Before fixing any bug, write a minimal reproduction (ideally a failing test) and confirm it fails, then fix and confirm it passes. |
| [`log-detective`](skills/log-detective/SKILL.md) | Triage errors, stack traces and logs down to a root-cause hypothesis and next check. |
| [`flaky-test-hunter`](skills/flaky-test-hunter/SKILL.md) | Find and fix nondeterministic (flaky) tests. |
| [`perf-profiler`](skills/perf-profiler/SKILL.md) | Improve performance by measuring first: profile, find the real bottleneck, optimize, and report before/after numbers. |

### Codebase understanding  `category:codebase`

| Skill | What it does |
|---|---|
| [`onboard-repo`](skills/onboard-repo/SKILL.md) | Understand an unfamiliar codebase fast and produce an architecture map plus a how-to-run guide. |
| [`dead-code-sweeper`](skills/dead-code-sweeper/SKILL.md) | Find and safely remove unused files, functions, exports and dependencies. |
| [`legacy-refactor`](skills/legacy-refactor/SKILL.md) | Refactor untested or legacy code safely: add characterization tests first, then change structure in small verified steps. |

### Security & dependencies  `category:security`

| Skill | What it does |
|---|---|
| [`agent-security-audit`](skills/agent-security-audit/SKILL.md) | Audit an AI agent setup for security risks: secrets in configs, over-broad permissions, risky hooks, untrusted MCP servers, and prompt-injection text in skills or agent files. |
| [`secrets-guard`](skills/secrets-guard/SKILL.md) | Detect leaked secrets (API keys, tokens, passwords, private keys) in code, config and git history, and guide safe removal and rotation. |
| [`dependency-upgrader`](skills/dependency-upgrader/SKILL.md) | Upgrade dependencies safely, including major versions, by reading changelogs, applying migrations, and verifying with tests. |
| [`env-config-auditor`](skills/env-config-auditor/SKILL.md) | Audit environment configuration: make .env.example match what the code reads, add startup validation, and set safe defaults. |

### APIs, data & backend  `category:backend`

| Skill | What it does |
|---|---|
| [`api-contract`](skills/api-contract/SKILL.md) | Design and keep HTTP APIs consistent with an OpenAPI contract: naming, errors, pagination, versioning, docs and contract tests. |
| [`db-migration-safe`](skills/db-migration-safe/SKILL.md) | Write database schema migrations that are safe for production: zero-downtime steps, backfills, and a tested rollback. |
| [`sql-query-optimizer`](skills/sql-query-optimizer/SKILL.md) | Diagnose and speed up slow SQL queries and ORM access patterns using EXPLAIN, indexes and query rewrites. |
| [`error-handling-standard`](skills/error-handling-standard/SKILL.md) | Apply a consistent error handling, retry and structured logging standard across a codebase. |

### AI / LLM apps  `category:ai`

| Skill | What it does |
|---|---|
| [`rag-eval`](skills/rag-eval/SKILL.md) | Evaluate and regression-test retrieval-augmented generation (RAG) systems with a golden question set and retrieval and answer metrics. |
| [`prompt-versioning`](skills/prompt-versioning/SKILL.md) | Manage LLM prompts as versioned files with tests, so prompt changes are reviewed and eval-gated like code. |
| [`llm-cost-tracker`](skills/llm-cost-tracker/SKILL.md) | Track and reduce LLM token usage and cost: log usage per call, find expensive paths, and apply caching, smaller models and trimming. |

### Ship & operate  `category:ship`

| Skill | What it does |
|---|---|
| [`dockerize`](skills/dockerize/SKILL.md) | Containerize an app with a lean, secure multi-stage Dockerfile, .dockerignore, compose file and healthchecks. |
| [`ci-pipeline`](skills/ci-pipeline/SKILL.md) | Set up or fix a GitHub Actions CI pipeline: lint, type check, test, build, with caching and fast feedback. |
| [`deploy-checklist`](skills/deploy-checklist/SKILL.md) | Run a pre-deploy and post-deploy checklist: readiness checks, smoke tests, monitoring and a rollback plan. |
| [`readme-polish`](skills/readme-polish/SKILL.md) | Write or improve a README so a newcomer can understand, install and run the project in minutes. |

## Agents

| Agent | Use it to |
|---|---|
| [`architect`](agents/architect.md) | Evaluates design options and tradeoffs for new systems or big changes, and writes an ADR draft. |
| [`build-fixer`](agents/build-fixer.md) | Fixes a failing build, type check or CI run with minimal changes. |
| [`code-reviewer`](agents/code-reviewer.md) | Reviews the current diff for real bugs, security issues and missing tests. |
| [`codebase-explainer`](agents/codebase-explainer.md) | Answers "how does X work / where is Y" questions about the codebase by tracing the real code path. |
| [`doc-writer`](agents/doc-writer.md) | Writes and updates documentation: README, API docs, architecture notes, docstrings. |
| [`planner`](agents/planner.md) | Turns a feature request into a concrete implementation plan: files, steps, risks, tests. |
| [`refactorer`](agents/refactorer.md) | Performs behavior-preserving refactors in small verified steps. |
| [`security-reviewer`](agents/security-reviewer.md) | Reviews code changes for security vulnerabilities: injection, auth bypass, secrets, SSRF, unsafe deserialization, and agent prompt-injection paths. |
| [`test-writer`](agents/test-writer.md) | Writes focused tests for a given function, module or recent change, following the repo's existing test style. |

## Commands

| Command | What it does |
|---|---|
| `/audit` | Security-audit this agent setup (skills, hooks, MCP, permissions) |
| `/handoff` | Write or refresh HANDOFF.md now so another agent can continue this work |
| `/learn` | Save lessons from this session into .agent/learnings.md |
| `/loop` | Do a task through the full engineering loop |
| `/new-skill` | Interview me and create a new SKILL.md |
| `/plan` | Plan a feature before writing code (planner agent) |
| `/resume` | Read HANDOFF.md, verify it against the repo, and continue the work |
| `/verify` | Run build, type check, lint and tests and report honestly |

## Rules

Short, always-on standards: `rules/common` plus `typescript`, `python` or `go`. See [rules/README.md](rules/README.md).

## Memory and handoff

| Piece | What it does |
|---|---|
| `HANDOFF.md` | Current task state, so any agent can resume after a usage limit (`handoff` / `resume-from-handoff`) |
| `.agent/learnings.md` | Dated lessons and gotchas (`continuous-learning`, `/learn`) |
| `.agent/instincts.md` | Lessons seen more than once, promoted to always-on rules for this project |
| SessionStart hook | Prints the handoff's next steps, the instincts, and recent learnings into every new session |
| Stop hook | Asks the agent to refresh `HANDOFF.md` when files changed after it was last written |
| PreCompact hook | Reminds the agent to update the handoff before the context is compacted |
| Status line | `statusline/context-meter.js` shows a context bar and warns at 80% |

The hooks do nothing in repos without these files.

## Security: AgentGuard

```
npx github:RaghavOG/agent-skills guard            # scans ~/.claude and the current folder
node scripts/agent-guard.js path/to/plugin --json
```
It flags:
- API keys and private keys
- `bypassPermissions` and broad `Bash` permissions
- `curl | sh` and other download-and-run commands in hooks
- secrets that could be sent off the machine
- unpinned MCP servers
- prompt-injection phrases and invisible unicode in skill and agent files

It exits with code 1 if it finds anything high severity, so it can fail CI. Run it before installing any third-party skill or plugin, including this one.

## Repo layout

```
skills/<name>/SKILL.md     34 skills (flat, so every tool can find them)
catalog.json               categories and install profiles
agents/  commands/         subagents and slash commands
rules/                     common, typescript, python, go
hooks/                     SessionStart, Stop, PreCompact
scripts/                   install.js, agent-guard.js, test.js
statusline/  output-styles/  templates/
docs/                      Skill Builder web app (GitHub Pages)
```

## Famous community skills

These are popular skills from other authors. They're linked here rather than copied, so you install each one from its original repo, where the author keeps it up to date.

| Skill | What it does | Install |
|---|---|---|
| [Superpowers](https://github.com/obra/superpowers) | Full dev workflow: brainstorm, plan, TDD, debugging, code review | `/plugin marketplace add obra/superpowers` |
| [Caveman](https://github.com/JuliusBrussee/caveman) | Terse caveman-style replies that cut output tokens by about 75% | `npx skills add JuliusBrussee/caveman` |
| [Ponytail](https://github.com/DietrichGebert/ponytail) | Pushes agents to write less code (lite, full and ultra modes) | `/plugin marketplace add DietrichGebert/ponytail` |
| [Matt Pocock's skills](https://github.com/mattpocock/skills) | Includes a popular handoff skill and TypeScript-focused skills | `npx skills add mattpocock/skills` |
| [Anthropic official skills](https://github.com/anthropics/skills) | skill-creator, frontend-design, mcp-builder, webapp-testing, docx/pdf/pptx/xlsx | `/plugin marketplace add anthropics/skills` |
| [Karpathy guidelines](https://github.com/forrestchang/andrej-karpathy-skills) | Four behavior rules against common LLM coding mistakes | `/plugin marketplace add forrestchang/andrej-karpathy-skills` |
| [Addy Osmani agent-skills](https://github.com/addyosmani/agent-skills) | 24 software lifecycle skills, each with verification gates | `npx skills add addyosmani/agent-skills` |
| [Vercel agent skills](https://github.com/vercel-labs/agent-skills) | React and Next.js best practices | `npx skills add vercel-labs/agent-skills` |
| [Supabase agent skills](https://github.com/supabase/agent-skills) | Postgres best practices | `npx skills add supabase/agent-skills` |
| [Trail of Bits skills](https://github.com/trailofbits/skills) | Security auditing and static analysis | `/plugin marketplace add trailofbits/skills` |
| [Graphify](https://github.com/safishamsi/graphify) | Builds a knowledge-graph map of a large or legacy codebase | see repo |

Bigger directories: [awesome-agent-skills (VoltAgent)](https://github.com/VoltAgent/awesome-agent-skills), [antigravity-awesome-skills](https://github.com/sickn33/antigravity-awesome-skills), [skills.sh](https://skills.sh).

> These are third-party skills. Read a skill's `SKILL.md` and any scripts before you install it.

## How a skill works

Each skill is a folder with a `SKILL.md`:
```markdown
---
name: my-skill
description: What it does AND when to use it. The agent reads only this until the skill is needed.
---
# Instructions the agent follows once the skill loads
```

## Contributing

1. Add `skills/<name>/SKILL.md`, or use the [Skill Builder](https://raghavog.github.io/agent-skills/).
2. Add the skill to a category in `catalog.json`.
3. Run `npm test` and `npm run guard`.
4. Open a PR.

## License

MIT

