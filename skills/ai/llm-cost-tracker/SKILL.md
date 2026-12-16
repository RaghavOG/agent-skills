---
name: llm-cost-tracker
description: Track and reduce LLM token usage and cost: log usage per call, find expensive paths, and apply caching, smaller models and trimming. Use when LLM bills are high, adding a new LLM feature, or the user asks about tokens or cost.
---
# LLM cost tracker

## Measure
- Wrap every LLM call to log: model, input tokens, output tokens, cached tokens, latency,
  feature/endpoint name, and computed cost (keep a price table in config).
- Aggregate per feature per day; find the top 3 cost drivers.

## Reduce (in order of usual impact)
1. Prompt caching for long stable prefixes (system prompts, documents, tool definitions).
2. Route easy tasks to smaller/cheaper models; keep the big model for hard ones.
3. Trim context: fewer/shorter retrieved chunks, summarize history, drop unused tools.
4. Cap `max_tokens`; ask for concise or structured output.
5. Cache full responses for repeated identical requests.
6. Batch APIs for offline jobs.

## Verify
Re-run evals (see `rag-eval` / `prompt-versioning`) after each change so quality holds.
Report cost before/after per feature.
