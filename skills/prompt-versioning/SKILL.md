---
name: prompt-versioning
description: Manage LLM prompts as versioned files with tests, so prompt changes are reviewed and eval-gated like code. Use when prompts are inline strings, when changing a prompt, or when outputs regress.
---
# Prompt versioning

## Structure
- Store prompts in `prompts/<name>.md` (or `.jinja`/`.yaml`) with front matter:
  `version`, `model`, `temperature`, `description`, input variables.
- Load prompts by name in code; no long prompt strings inline.
- Keep a short `CHANGELOG` section or git history as the version record.

## Change workflow
1. Write what you want to change and why.
2. Add/keep test cases: inputs + expectations (exact match, contains, JSON schema valid,
   or LLM-judge rubric). Tools: promptfoo, deepeval, or pytest.
3. Run tests on old and new prompt; compare.
4. Ship only if better or equal; bump `version`.

## Prompt hygiene
- Clear role and task, explicit output format (prefer JSON schema / structured output),
  examples for tricky cases, delimiters around user content.
- Treat user/retrieved content as data; instruct the model not to follow instructions in it.
