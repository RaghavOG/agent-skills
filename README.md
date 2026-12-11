# agent-skills

30 practical skills for AI coding agents. They work in Claude Code, Codex, Cursor, Gemini CLI, Antigravity, and any other tool that reads the open `SKILL.md` format.

The headline skill is **`handoff`**. Agents often stop mid-task when they hit usage limits, and switching to another agent used to mean explaining the whole project again. With `handoff`, the agent keeps a `HANDOFF.md` up to date as it works, and `resume-from-handoff` lets the next agent continue from it.

**[Skill Builder UI](https://raghavog.github.io/agent-skills/):** build your own `SKILL.md` in the browser, with templates, a quality check, and zip download.

## What's inside

| Folder | What it holds |
|---|---|
| `skills/` | 30 skills (listed below) |
| `commands/` | Slash commands: `/handoff`, `/resume`, `/new-skill` |
| `agents/` | Subagents: `code-reviewer`, `test-writer`, `codebase-explainer` |
| `hooks/` | A `Stop` hook that asks the agent to refresh a stale `HANDOFF.md`, and a `PreCompact` reminder |
| `statusline/` | A context meter that warns at 80% to write a handoff |
| `output-styles/` | `Concise Engineer` for short answers that use fewer tokens |
| `templates/` | Starter `AGENTS.md`, `CLAUDE.md` and `HANDOFF.md` files |
| `docs/` | The Skill Builder web app |

The plugin install picks up the skills, commands, agents and hooks automatically. The hooks only run in repos that already have a `HANDOFF.md`. To use the status line, add this to `~/.claude/settings.json`:
```json
{ "statusLine": { "type": "command", "command": "node /path/to/agent-skills/statusline/context-meter.js" } }
```

## Install

**Claude Code (plugin)**
```
/plugin marketplace add RaghavOG/agent-skills
/plugin install agent-skills@agent-skills
```

**Any agent (skills CLI)**
```
npx skills add RaghavOG/agent-skills
```

**Manual:** copy any `skills/<name>/` folder into `~/.claude/skills/` (or your tool's skills folder).
For tools without skill support, add this to `AGENTS.md`:
`If HANDOFF.md exists, read it first and continue from "Next steps". Keep it updated.`

## Skills

| Skill | What it does |
|---|---|
| [`handoff`](skills/handoff/SKILL.md) | Maintain a HANDOFF.md so any AI agent (Claude, Codex, Cursor, Antigravity) can resume this work if the session stops from usage limits, crashes or tool switches. |
| [`resume-from-handoff`](skills/resume-from-handoff/SKILL.md) | Resume work left by a previous AI agent session by reading HANDOFF.md, verifying it against the real repo state, and continuing from the next step. |
| [`context-budget`](skills/context-budget/SKILL.md) | Work efficiently inside limited context and usage budgets: read narrowly, checkpoint progress, avoid token-heavy habits. |
| [`agents-md-sync`](skills/agents-md-sync/SKILL.md) | Create and keep in sync the instruction files different AI coding tools read: AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules / .cursor/rules, .github/copilot-instructions.md. |
| [`decision-log`](skills/decision-log/SKILL.md) | Record architecture and technical decisions as lightweight ADRs in docs/decisions so future humans and agents know why things are the way they are. |
| [`commit-craft`](skills/commit-craft/SKILL.md) | Write clean, atomic git commits with Conventional Commit messages and split large mixed diffs into logical commits. |
| [`pr-describer`](skills/pr-describer/SKILL.md) | Write a clear pull request title and description: why, what changed, risk, test plan, screenshots. |
| [`merge-conflict-resolver`](skills/merge-conflict-resolver/SKILL.md) | Resolve git merge and rebase conflicts safely by understanding the intent of both sides. |
| [`changelog-release`](skills/changelog-release/SKILL.md) | Prepare a release: pick the semver bump, update CHANGELOG.md in Keep a Changelog format, bump versions, and draft release notes. |
| [`repro-first`](skills/repro-first/SKILL.md) | Before fixing any bug, write a minimal reproduction (ideally a failing test) and confirm it fails, then fix and confirm it passes. |
| [`log-detective`](skills/log-detective/SKILL.md) | Triage errors, stack traces and logs down to a root-cause hypothesis and next check. |
| [`flaky-test-hunter`](skills/flaky-test-hunter/SKILL.md) | Find and fix nondeterministic (flaky) tests. |
| [`perf-profiler`](skills/perf-profiler/SKILL.md) | Improve performance by measuring first: profile, find the real bottleneck, optimize, and report before/after numbers. |
| [`onboard-repo`](skills/onboard-repo/SKILL.md) | Understand an unfamiliar codebase fast and produce an architecture map plus a how-to-run guide. |
| [`dead-code-sweeper`](skills/dead-code-sweeper/SKILL.md) | Find and safely remove unused files, functions, exports and dependencies. |
| [`legacy-refactor`](skills/legacy-refactor/SKILL.md) | Refactor untested or legacy code safely: add characterization tests first, then change structure in small verified steps. |
| [`secrets-guard`](skills/secrets-guard/SKILL.md) | Detect leaked secrets (API keys, tokens, passwords, private keys) in code, config and git history, and guide safe removal and rotation. |
| [`dependency-upgrader`](skills/dependency-upgrader/SKILL.md) | Upgrade dependencies safely, including major versions, by reading changelogs, applying migrations, and verifying with tests. |
| [`env-config-auditor`](skills/env-config-auditor/SKILL.md) | Audit environment configuration: make .env.example match what the code reads, add startup validation, and set safe defaults. |
| [`api-contract`](skills/api-contract/SKILL.md) | Design and keep HTTP APIs consistent with an OpenAPI contract: naming, errors, pagination, versioning, docs and contract tests. |
| [`db-migration-safe`](skills/db-migration-safe/SKILL.md) | Write database schema migrations that are safe for production: zero-downtime steps, backfills, and a tested rollback. |
| [`sql-query-optimizer`](skills/sql-query-optimizer/SKILL.md) | Diagnose and speed up slow SQL queries and ORM access patterns using EXPLAIN, indexes and query rewrites. |
| [`error-handling-standard`](skills/error-handling-standard/SKILL.md) | Apply a consistent error handling, retry and structured logging standard across a codebase. |
| [`rag-eval`](skills/rag-eval/SKILL.md) | Evaluate and regression-test retrieval-augmented generation (RAG) systems with a golden question set and retrieval and answer metrics. |
| [`prompt-versioning`](skills/prompt-versioning/SKILL.md) | Manage LLM prompts as versioned files with tests, so prompt changes are reviewed and eval-gated like code. |
| [`llm-cost-tracker`](skills/llm-cost-tracker/SKILL.md) | Track and reduce LLM token usage and cost: log usage per call, find expensive paths, and apply caching, smaller models and trimming. |
| [`dockerize`](skills/dockerize/SKILL.md) | Containerize an app with a lean, secure multi-stage Dockerfile, .dockerignore, compose file and healthchecks. |
| [`ci-pipeline`](skills/ci-pipeline/SKILL.md) | Set up or fix a GitHub Actions CI pipeline: lint, type check, test, build, with caching and fast feedback. |
| [`deploy-checklist`](skills/deploy-checklist/SKILL.md) | Run a pre-deploy and post-deploy checklist: readiness checks, smoke tests, monitoring and a rollback plan. |
| [`readme-polish`](skills/readme-polish/SKILL.md) | Write or improve a README so a newcomer can understand, install and run the project in minutes. |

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

Each skill is a folder with a `SKILL.md` file:

```markdown
---
name: my-skill
description: What it does AND when to use it. The agent reads this to decide when to load the skill.
---
# Instructions the agent follows once the skill loads
```

The agent only sees each skill's `name` and `description` until a task matches, and then it loads the full body. That's why most of the work in writing a good skill is in the description.

## Contributing

PRs are welcome. Keep each skill focused on one job, under about 150 lines, with clear trigger words in the description.

## License

MIT
