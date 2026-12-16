---
name: geo-optimization
description: Optimize content and sites for Generative Engine Optimization (GEO) to earn citations in ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews via citable passages, entity authority, llms.txt, and AI crawler readiness. Use when optimizing for AI search visibility, LLM citations, or GEO.
---
# GEO Optimization (Generative Engine Optimization)

Make pages easy for AI search engines (Google AI Overviews, ChatGPT Search, Perplexity, Claude, Gemini) to retrieve, trust, and cite.

## 1. Passage-Level Citability
AI retrieval pipelines extract self-contained passages rather than whole articles:
- **Direct lead answers**: Start key H2/H3 sections with a **40–60 word** direct, self-contained answer before expanding into nuance.
- **Citable blocks (130–170 words)**: Write clear, standalone paragraphs with concrete facts, definitions (`"X is..."`), and named tradeoffs that make sense out of context.
- **Original & attributed evidence**: Include specific numbers, benchmarks, dated updates (`Last updated: YYYY-MM-DD`), and attributed primary sources — vague opinions get skipped.
- **Structured comparison**: Use Markdown/HTML tables (`Option | Best for | Tradeoff | Cost`) and numbered steps so RAG chunkers preserve relationships cleanly.

## 2. Entity Authority & Off-Site Presence
LLMs triangulate brand credibility across third-party sources as much as on-site backlinks:
- Maintain consistent entity facts (product name, category, pricing, author credentials, `Organization` / `Person` schema with `sameAs` links to GitHub, YouTube, LinkedIn, Wikipedia/Wikidata).
- Publish verifiable proof where AI engines look most: YouTube walkthroughs, GitHub READMEs/docs, comparison benchmarks, and genuine community discussions.

## 3. Technical AI Readiness (`robots.txt` & `llms.txt`)
- Verify `robots.txt` does not accidentally block search/citation crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Googlebot`, `Applebot`).
- Expose clean Markdown/HTML without auth walls or heavy client-side JS gating for docs and guides.
- Optionally add `/llms.txt` at site root: a concise Markdown index linking your canonical docs, API reference, pricing, and key guides with 1-line summaries.

## 4. Citation Audit Workflow
Test 10–15 target buyer/user prompts across ChatGPT, Perplexity, and Google AI Overviews, log which URLs get cited instead of yours, and close the exact data/structure/entity gaps.
