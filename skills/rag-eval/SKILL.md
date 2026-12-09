---
name: rag-eval
description: Evaluate and regression-test retrieval-augmented generation (RAG) systems with a golden question set and retrieval and answer metrics. Use when building or changing a RAG pipeline, chunking, embeddings, rerankers or prompts.
---
# RAG eval

## Golden set
- 30-100 real questions in `evals/golden.jsonl`:
  `{"id", "question", "expected_answer", "expected_sources": [...], "tags": [...]}`
- Cover: simple lookup, multi-hop, comparisons, unanswerable (should say "I don't know"),
  tables/images if multimodal.

## Metrics
- Retrieval: recall@k / hit rate, MRR — did the expected source appear in top k?
- Answer: faithfulness (grounded in retrieved context), correctness vs expected,
  citation accuracy, refusal correctness for unanswerable ones.
- Ops: latency p50/p95, tokens and cost per query.
- Tools: ragas, deepeval, promptfoo, or a simple LLM-as-judge script with a fixed rubric.

## Workflow
1. Run baseline, save results to `evals/results/<date>-<change>.json`.
2. Change one thing (chunk size, embedding model, k, reranker, prompt).
3. Re-run; compare per-metric and per-tag; inspect regressions by hand.
4. Keep the change only if it wins without hurting key tags.
5. Add an eval run to CI on a small subset.
