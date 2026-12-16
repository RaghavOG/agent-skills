---
name: aeo-optimization
description: Optimize pages for Answer Engine Optimization (AEO) to win featured snippets, People Also Ask (PAA), voice search, and rich results using answer-first formatting and valid JSON-LD schema markup. Use when targeting featured snippets, PAA boxes, FAQ/HowTo schema, or AEO.
---
# AEO Optimization (Answer Engine Optimization)

Structure content and JSON-LD structured data so search and answer engines extract direct answers and rich results cleanly.

## 1. Answer-First Content Formatting (Snippets & PAA)
- **Question-matched headings**: Use exact natural-language questions users search as `<h2>`/`<h3>` headings ("How does X work?", "What is the difference between X and Y?").
- **Inverted-pyramid answer block**: Place a concise **40–55 word** direct answer immediately beneath the question heading in plain prose (no fluff lead-in like "Great question!").
- **Format by snippet type**:
  - **Definition / "What is"**: One tight 2-sentence definition (`"X is..."`) + concrete example.
  - **Process / "How to"**: Ordered `<ol>` list of 4–8 imperative steps.
  - **Comparison / "vs" / Pricing**: Semantic `<table>` with clear `<thead>` column headers.
  - **FAQ block**: 3–6 real user follow-up questions (sourced from People Also Ask / support tickets) with crisp 2–3 sentence answers.

## 2. JSON-LD Structured Data (`<script type="application/ld+json">`)
Emit one valid JSON-LD block per schema type matching **visible** page content:
- **Pages with Q&A**: `FAQPage` (`mainEntity` -> `Question` + `acceptedAnswer.text`).
- **Tutorials / Guides**: `HowTo` (`step` array) and `Article` (`headline`, `datePublished`, `dateModified`, `author` as `Person`/`Organization`).
- **Products / SaaS**: `Product` / `SoftwareApplication` (`offers`, `aggregateRating` only from real verified reviews) + `BreadcrumbList`.
- **Brand / Authors**: `Organization` and `Person` with `sameAs` social/profile URLs.

## 3. Schema Validation Rules
- All URLs in JSON-LD must be absolute `https://` URLs (never relative paths or placeholder strings).
- Never include HTML tags inside JSON-LD answer strings, and never mark up hidden content not shown on the page.
- Validate rendered HTML with Google Rich Results Test and Schema Markup Validator before deploying.
