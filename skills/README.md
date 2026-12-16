# Skills

Skills are organized by category under `skills/<category>/<skill-name>/SKILL.md` so the repository stays clean and browsable while remaining compatible with Claude Code plugins, `npx skills`, and `scripts/install.js`.

When installed into `~/.claude/skills/`, `.claude/skills/`, `~/.codex/skills/`, or `.agents/skills/`, `scripts/install.js` flattens each skill to `<target>/skills/<skill-name>/SKILL.md` so every AI coding agent discovers it automatically.

See [catalog.json](../catalog.json) for all categories and install profiles (`minimal`, `standard`, `full`).
