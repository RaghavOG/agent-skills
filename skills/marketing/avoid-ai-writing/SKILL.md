---
name: avoid-ai-writing
description: Audit and rewrite prose to remove AI writing tells, filler transitions, hype adjectives, and robotic cadence while preserving technical accuracy. Use when polishing docs, blog posts, marketing copy, or emails so they read naturally.
---
# Avoid AI Writing

Strip machine-generated clichés and restore direct, human prose without changing facts or losing technical precision.

## 1. High-Signal AI Tells to Catch
- **Significance inflation**: "pivotal", "testament to", "landscape", "era of", "evolving world", "paradigm shift".
- **Empty verbs & buzzwords**: "leverage" -> `use`, "utilize" -> `use`, "delve into" -> `inspect`/`read`, "streamline" -> `simplify`/`speed up`, "foster" -> `build`/`encourage`, "robust" -> `reliable`/`strict`, "seamless" -> `smooth`/`automatic`, "elevate" -> `improve`, "unlock" -> `enable`.
- **Filler openers & transitions**: "In today's fast-paced world", "Let's dive in", "Without further ado", "Moreover,", "Furthermore,", "Additionally,", "It's worth noting that...".
- **Structural tells**: Everything forced into groups of three; repetitive bold-lead bullet lists (`- **Speed:** ...`); excessive em-dashes; generic wrap-up paragraphs ("In conclusion, by embracing X...").

## 2. Rewrite Workflow
1. Quote the specific flagged phrases/patterns found in the draft.
2. Rewrite using concrete nouns, active verbs, varied sentence lengths, and plain transitions (check `VOICE.md` if present).
3. Do a second quick pass to confirm no new filler crept in and all numbers/commands remain exact.

## Rules
- Only audit/rewrite prose — never alter code snippets, CLI flags, or factual claims.
