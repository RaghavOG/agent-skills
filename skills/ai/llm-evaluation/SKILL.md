---
name: llm-evaluation
description: Design and run systematic LLM evaluations with golden datasets, deterministic assertions, calibrated LLM-as-judge rubrics, and CI regression gates. Use when testing prompts, comparing models, or preventing LLM quality regressions.
---
# LLM Evaluation

Measure prompt, model, and tool-calling quality systematically instead of eyeballing 3 examples.

## 1. Build a Representative Eval Set
- Curate **30–100+ real cases** in JSONL (`id`, `input`, `expected` or `criteria`, `tags`: `happy_path`, `edge_case`, `adversarial`, `refusal`).
- Pull examples from production failures and bug reports so regressions stay fixed permanently.

## 2. Layer Graders (Fastest -> Smartest)
1. **Deterministic checks first**: JSON schema validity, exact tool/argument match, regex/length bounds, forbidden phrases, latency, and cost.
2. **Code/execution checks**: Compile/run generated code or SQL against fixtures.
3. **LLM-as-judge (for open-ended quality)**:
   - Use a binary/anchored 1–5 rubric on **one criterion per judge call** (faithfulness, tone, completeness) with explicit pass/fail anchors.
   - Use **pairwise A/B** comparison with randomized A/B order to cancel position bias, and validate judge agreement against 20 human-labeled samples.

## 3. Run Controlled Experiments
- Change **one variable** per run (prompt, model, temperature, chunking) and save versioned results (`evals/results/<date>-<id>.json`).
- Gate prompt/model PRs in CI on a fast smoke subset (e.g. 20 critical cases) and run the full suite before major releases.
