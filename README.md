# agent-skills

**An engineering system for AI coding agents.** It works with Claude Code, Codex, Cursor, Gemini CLI, Antigravity, and any other tool that reads `SKILL.md` or `AGENTS.md`.

Your agent can already write code. These files make it plan before building, test before claiming done, review its own work, remember what it learned between sessions, and hand off cleanly to another agent when it hits a usage limit.

```
plan -> test -> implement -> review -> verify -> remember -> improve
```

**[Skill Builder](https://raghavog.github.io/agent-skills/):** make your own `SKILL.md` in the browser.

| Included | Count | What it gives you |
|---|---:|---|
| Skills | 67 | Workflow, git, debugging, security, backend, frontend, AI/MCP, shipping, YouTube, Instagram, SEO/GEO/AEO, automation |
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
| [`engineering-loop`](skills/workflow/engineering-loop/SKILL.md) | Run every non-trivial coding task through plan, test, implement, review, verify, remember, improve. |
| [`handoff`](skills/workflow/handoff/SKILL.md) | Maintain a HANDOFF.md so any AI agent (Claude, Codex, Cursor, Antigravity) can resume this work if the session stops from usage limits, crashes or tool switches. |
| [`resume-from-handoff`](skills/workflow/resume-from-handoff/SKILL.md) | Resume work left by a previous AI agent session by reading HANDOFF.md, verifying it against the real repo state, and continuing from the next step. |
| [`continuous-learning`](skills/workflow/continuous-learning/SKILL.md) | Capture lessons learned during work (gotchas, fixes, user preferences, project quirks) into .agent/learnings.md and promote repeated ones into rules or skills. |
| [`context-budget`](skills/workflow/context-budget/SKILL.md) | Work efficiently inside limited context and usage budgets: read narrowly, checkpoint progress, avoid token-heavy habits. |
| [`research-first`](skills/workflow/research-first/SKILL.md) | Research before building: check existing code, libraries, docs and prior art before writing new code. |
| [`agents-md-sync`](skills/workflow/agents-md-sync/SKILL.md) | Create and keep in sync the instruction files different AI coding tools read: AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules / .cursor/rules, .github/copilot-instructions.md. |
| [`decision-log`](skills/workflow/decision-log/SKILL.md) | Record architecture and technical decisions as lightweight ADRs in docs/decisions so future humans and agents know why things are the way they are. |

### Git & collaboration  `category:git`

| Skill | What it does |
|---|---|
| [`commit-craft`](skills/git/commit-craft/SKILL.md) | Write clean, atomic git commits with Conventional Commit messages and split large mixed diffs into logical commits. |
| [`pr-describer`](skills/git/pr-describer/SKILL.md) | Write a clear pull request title and description: why, what changed, risk, test plan, screenshots. |
| [`merge-conflict-resolver`](skills/git/merge-conflict-resolver/SKILL.md) | Resolve git merge and rebase conflicts safely by understanding the intent of both sides. |
| [`changelog-release`](skills/git/changelog-release/SKILL.md) | Prepare a release: pick the semver bump, update CHANGELOG.md in Keep a Changelog format, bump versions, and draft release notes. |

### Debugging & reliability  `category:debugging`

| Skill | What it does |
|---|---|
| [`repro-first`](skills/debugging/repro-first/SKILL.md) | Before fixing any bug, write a minimal reproduction (ideally a failing test) and confirm it fails, then fix and confirm it passes. |
| [`log-detective`](skills/debugging/log-detective/SKILL.md) | Triage errors, stack traces and logs down to a root-cause hypothesis and next check. |
| [`flaky-test-hunter`](skills/debugging/flaky-test-hunter/SKILL.md) | Find and fix nondeterministic (flaky) tests. |
| [`perf-profiler`](skills/debugging/perf-profiler/SKILL.md) | Improve performance by measuring first: profile, find the real bottleneck, optimize, and report before/after numbers. |

### Codebase understanding  `category:codebase`

| Skill | What it does |
|---|---|
| [`onboard-repo`](skills/codebase/onboard-repo/SKILL.md) | Understand an unfamiliar codebase fast and produce an architecture map plus a how-to-run guide. |
| [`dead-code-sweeper`](skills/codebase/dead-code-sweeper/SKILL.md) | Find and safely remove unused files, functions, exports and dependencies. |
| [`legacy-refactor`](skills/codebase/legacy-refactor/SKILL.md) | Refactor untested or legacy code safely: add characterization tests first, then change structure in small verified steps. |

### Security & dependencies  `category:security`

| Skill | What it does |
|---|---|
| [`agent-security-audit`](skills/security/agent-security-audit/SKILL.md) | Audit an AI agent setup for security risks: secrets in configs, over-broad permissions, risky hooks, untrusted MCP servers, and prompt-injection text in skills or agent files. |
| [`secrets-guard`](skills/security/secrets-guard/SKILL.md) | Detect leaked secrets (API keys, tokens, passwords, private keys) in code, config and git history, and guide safe removal and rotation. |
| [`dependency-upgrader`](skills/security/dependency-upgrader/SKILL.md) | Upgrade dependencies safely, including major versions, by reading changelogs, applying migrations, and verifying with tests. |
| [`env-config-auditor`](skills/security/env-config-auditor/SKILL.md) | Audit environment configuration: make .env.example match what the code reads, add startup validation, and set safe defaults. |

### APIs, data & backend  `category:backend`

| Skill | What it does |
|---|---|
| [`api-contract`](skills/backend/api-contract/SKILL.md) | Design and keep HTTP APIs consistent with an OpenAPI contract: naming, errors, pagination, versioning, docs and contract tests. |
| [`db-migration-safe`](skills/backend/db-migration-safe/SKILL.md) | Write database schema migrations that are safe for production: zero-downtime steps, backfills, and a tested rollback. |
| [`sql-query-optimizer`](skills/backend/sql-query-optimizer/SKILL.md) | Diagnose and speed up slow SQL queries and ORM access patterns using EXPLAIN, indexes and query rewrites. |
| [`error-handling-standard`](skills/backend/error-handling-standard/SKILL.md) | Apply a consistent error handling, retry and structured logging standard across a codebase. |
| [`postgres-best-practices`](skills/backend/postgres-best-practices/SKILL.md) | Optimize PostgreSQL schemas, composite/partial indexes, connection pooling, Row-Level Security (RLS), and lock-safe DDL. |
| [`auth-implementation-patterns`](skills/backend/auth-implementation-patterns/SKILL.md) | Implement secure session/JWT/OIDC auth, RBAC, password hashing, SSRF guards, and API abuse protections. |

### Frontend & UI  `category:frontend`

| Skill | What it does |
|---|---|
| [`frontend-design`](skills/frontend/frontend-design/SKILL.md) | Design distinctive, production-grade web interfaces with intentional typography, color restraint, and cohesive layout. |
| [`nextjs-best-practices`](skills/frontend/nextjs-best-practices/SKILL.md) | Apply Next.js App Router patterns: Server vs Client boundaries, caching/revalidation, Server Actions, and streaming. |
| [`react-patterns`](skills/frontend/react-patterns/SKILL.md) | Write clean React/TypeScript components, custom hooks, derived state, and React 19 patterns without effect spaghetti. |
| [`tailwind-patterns`](skills/frontend/tailwind-patterns/SKILL.md) | Configure Tailwind CSS v4 with CSS-first `@theme` tokens, OKLCH palettes, container queries, and clean utility composition. |
| [`web-accessibility`](skills/frontend/web-accessibility/SKILL.md) | Audit and fix web UIs for WCAG 2.2 AA accessibility: semantic HTML, keyboard focus, contrast, and screen reader labels. |

### AI / LLM apps  `category:ai`

| Skill | What it does |
|---|---|
| [`rag-eval`](skills/ai/rag-eval/SKILL.md) | Evaluate and regression-test retrieval-augmented generation (RAG) systems with a golden question set and retrieval and answer metrics. |
| [`prompt-versioning`](skills/ai/prompt-versioning/SKILL.md) | Manage LLM prompts as versioned files with tests, so prompt changes are reviewed and eval-gated like code. |
| [`llm-cost-tracker`](skills/ai/llm-cost-tracker/SKILL.md) | Track and reduce LLM token usage and cost: log usage per call, find expensive paths, and apply caching, smaller models and trimming. |
| [`mcp-builder`](skills/ai/mcp-builder/SKILL.md) | Build Model Context Protocol (MCP) servers with focused tools, strict schemas, pagination, actionable errors, and Inspector checks. |
| [`prompt-caching`](skills/ai/prompt-caching/SKILL.md) | Cut LLM latency and token cost using stable prefix KV caching (Anthropic, OpenAI, Gemini) and exact/semantic response caches. |
| [`llm-evaluation`](skills/ai/llm-evaluation/SKILL.md) | Design and run systematic LLM evals with golden datasets, deterministic assertions, calibrated judge rubrics, and CI gates. |

### Ship & operate  `category:ship`

| Skill | What it does |
|---|---|
| [`dockerize`](skills/ship/dockerize/SKILL.md) | Containerize an app with a lean, secure multi-stage Dockerfile, .dockerignore, compose file and healthchecks. |
| [`ci-pipeline`](skills/ship/ci-pipeline/SKILL.md) | Set up or fix a GitHub Actions CI pipeline: lint, type check, test, build, with caching and fast feedback. |
| [`deploy-checklist`](skills/ship/deploy-checklist/SKILL.md) | Run a pre-deploy and post-deploy checklist: readiness checks, smoke tests, monitoring and a rollback plan. |
| [`readme-polish`](skills/ship/readme-polish/SKILL.md) | Write or improve a README so a newcomer can understand, install and run the project in minutes. |

### YouTube & video  `category:youtube`

| Skill | What it does |
|---|---|
| [`youtube-automation`](skills/youtube/youtube-automation/SKILL.md) | Automate YouTube Data API v3 / MCP workflows: staged uploads, metadata/thumbnail updates, playlists, analytics, and comment triage within quota limits. |
| [`youtube-script-hooks`](skills/youtube/youtube-script-hooks/SKILL.md) | Write retention-focused YouTube scripts with scored hook archetypes, promise-to-payoff bridges, and 60-90s re-engagement beats. |
| [`youtube-seo-packaging`](skills/youtube/youtube-seo-packaging/SKILL.md) | Pair titles and thumbnail text as a single promise, lint mobile truncation, write above-the-fold descriptions, 00:00 chapters, and tags. |
| [`youtube-shorts-clipper`](skills/youtube/youtube-shorts-clipper/SKILL.md) | Extract 9:16 YouTube Shorts from long-form videos using Whisper word timestamps, FFmpeg crops, and safe-zone captions. |
| [`youtube-transcript-research`](skills/youtube/youtube-transcript-research/SKILL.md) | Fetch transcripts, inspect playlists/channels, spot 2.5x+ outlier videos against channel medians, and produce timestamped briefs. |
| [`remotion-video`](skills/youtube/remotion-video/SKILL.md) | Build programmatic React videos with Remotion: frame-driven animations, `Sequence` timing, word captions, and CLI rendering. |

### Instagram & social  `category:instagram`

| Skill | What it does |
|---|---|
| [`instagram-automation`](skills/instagram/instagram-automation/SKILL.md) | Automate Instagram Business/Creator accounts via Graph API: two-phase container publishing, status polling, insights, comments, and 25/24h quota checks. |
| [`instagram-reels-script`](skills/instagram/instagram-reels-script/SKILL.md) | Script Reels with 3-second visual/verbal hooks, 140-160 WPM pacing, 9:16 safe-zone text placement, and save/share triggers. |
| [`instagram-carousel-caption`](skills/instagram/instagram-carousel-caption/SKILL.md) | Structure 5-10 slide educational carousels and lint captions for mobile fold truncation, formatting, hashtags, and natural voice. |
| [`instagram-growth-audit`](skills/instagram/instagram-growth-audit/SKILL.md) | Audit Instagram profile conversion and post performance (save rate, share rate, non-follower reach) to guide content decisions. |

### Growth, SEO & copy  `category:marketing`

| Skill | What it does |
|---|---|
| [`seo-audit`](skills/marketing/seo-audit/SKILL.md) | Audit websites for technical SEO, crawlability, indexation, Core Web Vitals, on-page structure, and structured data. |
| [`seo-optimization`](skills/marketing/seo-optimization/SKILL.md) | Implement technical and on-page SEO: title/meta/OG tags, canonicals, XML sitemaps, robots.txt AI crawler rules, and Core Web Vitals. |
| [`geo-optimization`](skills/marketing/geo-optimization/SKILL.md) | Optimize for Generative Engine Optimization (ChatGPT, Perplexity, Claude, Gemini, AI Overviews) via citable passages, entity authority, and `llms.txt`. |
| [`aeo-optimization`](skills/marketing/aeo-optimization/SKILL.md) | Optimize for Answer Engine Optimization (featured snippets, PAA, voice search) via answer-first formatting and valid JSON-LD schema. |
| [`copywriting`](skills/marketing/copywriting/SKILL.md) | Write clear, conversion-focused landing page and email copy anchored on audience pain, outcomes, and honest proof. |
| [`avoid-ai-writing`](skills/marketing/avoid-ai-writing/SKILL.md) | Audit and rewrite prose to strip AI writing tells, filler transitions, and hype clichés while keeping facts exact. |

### Content & workflow automation  `category:automation`

| Skill | What it does |
|---|---|
| [`content-repurposer`](skills/automation/content-repurposer/SKILL.md) | Turn one long-form video, podcast, or post into platform-native Shorts, Reels, carousels, X/LinkedIn threads, and newsletter blurbs. |
| [`social-calendar-planner`](skills/automation/social-calendar-planner/SKILL.md) | Build realistic weekly/monthly publishing calendars around creator hours, content pillars, batching blocks, and approval gates. |
| [`n8n-workflow-builder`](skills/automation/n8n-workflow-builder/SKILL.md) | Design and debug n8n workflows with webhook auth, idempotency keys, exponential retries, rate-limit batching, and error alerts. |
| [`playwright-web-automation`](skills/automation/playwright-web-automation/SKILL.md) | Write deterministic Playwright browser automations with resilient role/label locators, saved auth state, and failure traces. |
| [`telegram-bot-builder`](skills/automation/telegram-bot-builder/SKILL.md) | Build Telegram bots with Telegraf, grammY, or aiogram: webhooks/polling, inline keyboards, rate-limit handling, and shutdown hooks. |
| [`whatsapp-cloud-api`](skills/automation/whatsapp-cloud-api/SKILL.md) | Integrate the official Meta WhatsApp Business Cloud API with HMAC webhook verification, 24h session rules, and templates. |
| [`linkedin-automation`](skills/automation/linkedin-automation/SKILL.md) | Automate LinkedIn publishing via official REST APIs: URN resolution, two-step image uploads, and approval-gated posts. |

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
skills/<category>/<name>/SKILL.md   67 skills organized by category (flattened on install)
catalog.json                         categories and install profiles
agents/  commands/                   subagents and slash commands
rules/                               common, typescript, python, go
hooks/                               SessionStart, Stop, PreCompact
scripts/                             install.js, agent-guard.js, test.js
statusline/  output-styles/          context meter and concise output style
templates/                           AGENTS.md, CLAUDE.md, HANDOFF.md, VOICE.md
docs/                                Skill Builder web app (GitHub Pages)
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
| [YouTube agent skills](https://github.com/Jakeschincariol/youtube-agent-skill) | 11 modular Claude skills for YouTube scripting, packaging, EDLs, and retention | `npx skills add Jakeschincariol/youtube-agent-skill` |
| [Instagram agent skills](https://github.com/Jakeschincariol/instagram-agent-skill) | 13 modular skills for Reels hooks, carousels, caption linting, and audits | `npx skills add Jakeschincariol/instagram-agent-skill` |
| [YouTube automation agent](https://github.com/darkzOGx/youtube-automation-agent) | Self-hosted end-to-end YouTube channel automation pipeline | see repo |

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

1. Add `skills/<category>/<name>/SKILL.md`, or use the [Skill Builder](https://raghavog.github.io/agent-skills/).
2. Add the skill to a category in `catalog.json`.
3. Run `npm test` and `npm run guard`.
4. Open a PR.

## License

MIT

