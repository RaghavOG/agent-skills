---
name: seo-audit
description: Audit websites and web pages for technical SEO, crawlability, indexation, Core Web Vitals, on-page structure, and structured data with prioritized fixes. Use when auditing SEO, fixing indexing drops, or optimizing landing pages for search.
---
# SEO Audit

Identify and prioritize real organic search blockers across crawlability, technical health, and on-page intent.

## 1. Priority Audit Order
1. **Crawlability & Indexation**:
   - Check `robots.txt` isn't blocking key routes or assets; confirm `sitemap.xml` exists, returns HTTP 200, and lists only canonical `200`-status indexable URLs.
   - Verify `<link rel="canonical">` points to the exact preferred URL (no staging/http/trailing-slash mismatches) and check for accidental `noindex` meta/header tags.
   - Flag orphan pages, redirect chains (`301 -> 301`), and soft 404s.
2. **Performance & Core Web Vitals**:
   - Check LCP (<2.5s), INP (<200ms), CLS (<0.1): preload hero image/fonts, set explicit dimensions on media, avoid render-blocking scripts.
3. **On-Page & Semantic Structure**:
   - One clear `<h1>` matching primary search intent; unique `<title>` (~50–60 chars) and `<meta name="description">` (~140–160 chars).
   - Clean internal links with descriptive anchor text; proper JSON-LD schema (`Article`, `Product`, `FAQPage`, `SoftwareApplication`) matching visible content.
4. **Content & E-E-A-T**:
   - Clear authorship, publish/update dates, concrete proof/examples, and no thin/duplicate programmatic pages.

## Output Format
Present findings as a prioritized table (`Critical` / `High` / `Medium`) with `URL or file`, `Issue`, `Impact`, and `Exact fix`.
