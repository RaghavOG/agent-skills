---
name: pr-describer
description: Write a clear pull request title and description: why, what changed, risk, test plan, screenshots. Use when opening or updating a PR, or when the user asks for a PR description.
---
# PR describer

## Gather
- `git log main..HEAD --oneline`, `git diff main...HEAD --stat`, and read key hunks.
- Linked issue, HANDOFF.md, ADRs if present.

## Template
```markdown
## Why
The problem or goal in 1-3 sentences. Link the issue.

## What changed
- Bullet per logical change, with key file paths.

## Risk & rollout
- What could break, who is affected, migrations, feature flags, rollback.

## Test plan
- [ ] Commands run and their result
- [ ] Manual steps to verify

## Screenshots / output
(for UI or CLI changes)
```

## Rules
- Title: Conventional Commit style, under 70 chars.
- Describe behavior, not a diff narration.
- Say honestly what was not tested.
- Use the repo's PR template if `.github/pull_request_template.md` exists.
