---
name: prompt-caching
description: Cut LLM latency and input token cost with provider prompt caching (Anthropic, OpenAI, Gemini) and exact or semantic response caching. Use when optimizing LLM API costs, structuring long system prompts, or adding cache layers.
---
# Prompt Caching

Structure prompts and response caches to maximize cache hits (typically 50–90% input token savings) without serving stale data.

## 1. Prefix Stability (Provider KV-Cache)
Providers cache matching **token prefixes** from the start of the request:
1. **Static first, dynamic last**: Order requests as `System instructions -> Tool schemas -> Static docs/examples -> Conversation history -> Latest user query`.
2. **Never mutate early tokens**: Avoid injecting timestamps (`Now: 12:04:01`), request IDs, or shuffled tool definitions inside the system prompt — a single changed token invalidates everything after it.
3. **Anthropic explicit breakpoints**: Place `cache_control: { type: "ephemeral" }` at the end of stable system/reference blocks (minimum ~1,024–2,048 tokens depending on model; up to 4 breakpoints).
4. **OpenAI & Gemini**: Keep static prefixes >=1,024 tokens identical across requests for automatic prefix caching (or explicit context caching on Gemini for large static corpora).

## 2. Application-Level Response Caching
- **Exact cache (Redis/SQLite)**: Key by SHA-256 of `(model, temperature=0, system_version, normalized_messages, tools)`. Only cache deterministic/low-temperature calls.
- **Semantic cache**: Embed query -> check cosine similarity (>0.95) before hitting LLM; bypass for user-private or time-sensitive queries.

## 3. Measure Cache Effectiveness
Always log `cache_read_input_tokens`, `cache_creation_input_tokens`, and uncached `input_tokens` per request to verify hit rates >60% on repeated workflows.
