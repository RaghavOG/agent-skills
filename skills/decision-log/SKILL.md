---
name: decision-log
description: Record architecture and technical decisions as lightweight ADRs in docs/decisions so future humans and agents know why things are the way they are. Use when choosing a library, pattern, data model, provider or tradeoff, or when the user asks why something was done.
---
# Decision log (ADRs)

## When
Any choice someone might later question: new dependency, database/schema shape, API style,
auth approach, caching, provider switch, rejected alternatives.

## Where
`docs/decisions/NNNN-short-title.md`, numbered sequentially. Create the folder if missing,
with an `index.md` listing all decisions.

## Template
```markdown
# NNNN. <Title>
Date: YYYY-MM-DD   Status: proposed | accepted | superseded by NNNN
## Context
What problem, what constraints.
## Decision
What we chose, in one or two sentences.
## Alternatives considered
- Option — why not
## Consequences
Good, bad, and what to watch.
```

## Rules
- Write it when the decision is made, not later.
- Never edit an accepted ADR's decision; write a new one that supersedes it.
- Link the ADR from the PR description and from HANDOFF.md "Decisions".
