---
name: seo-optimization
description: Implement technical and on-page SEO optimizations: title/meta/OG tags, canonical URLs, XML sitemaps, robots.txt and AI crawler rules, internal linking, SSR crawlability, and Core Web Vitals. Use when optimizing pages, templates, or sites for search rankings.
---
# SEO Optimization

Implement search-ready pages, metadata, and crawl architecture (pair with `seo-audit` when diagnosing existing issues).

## 1. On-Page Metadata & Heading Structure
- **Title tag (`<title>`)**: 50–60 chars, primary keyword near the front, unique per URL.
- **Meta description**: 140–160 chars, clear value prop + implicit CTA, no duplicate boilerplate across routes.
- **Open Graph & Twitter cards**: Always set `og:title`, `og:description`, `og:image` (1200x630 absolute HTTPS URL), `og:url`, and `twitter:card=summary_large_image`.
- **Headings**: Exactly one `<h1>` matching search intent, logical `h2 -> h3` outline without skipped levels.

## 2. Crawlability, Canonicals & Sitemaps
- **Self-referencing canonical**: Emit `<link rel="canonical" href="https://...">` with consistent trailing slash and lowercase host; strip tracking params (`utm_*`, `ref`).
- **SSR / Static HTML**: Ensure critical copy, links, and metadata render in the initial HTML response (avoid client-only loading spinners hiding indexable content).
- **XML Sitemap**: Include only canonical, `200`-status, indexable URLs with accurate `<lastmod>`; reference `Sitemap: https://.../sitemap.xml` inside `robots.txt`.
- **AI Crawler Controls in `robots.txt`**: Separate training bots from search/citation bots deliberately (blocking `Google-Extended` stops Gemini training without blocking `Googlebot`/AI Overviews; `OAI-SearchBot`/`ChatGPT-User` govern ChatGPT search citations vs `GPTBot` training).

## 3. Internal Linking & Performance
- Link related pages with descriptive anchor text (never "click here") so priority pages sit <=3 clicks from home.
- Optimize Core Web Vitals: `fetchpriority="high"` + explicit dimensions on LCP hero image, preload critical fonts, and defer non-critical third-party scripts.
- For programmatic SEO pages, enforce unique value per page (real data, local/tool specifics, unique intro) so thin near-duplicates don't trigger index bloat.
