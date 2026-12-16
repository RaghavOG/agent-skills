---
name: n8n-workflow-builder
description: Design, validate, and debug n8n automation workflows for YouTube, Instagram, webhooks, and SaaS pipelines with proper error handling, retries, idempotency, and credential safety. Use when building, fixing, or reviewing n8n workflows or JSON exports.
---
# n8n Workflow Builder

Build reliable, production-safe n8n automations that handle retries, rate limits, and partial failures cleanly.

## 1. Architecture & Node Checklist
Every workflow should define:
- **Trigger**: Webhook (with signature/header auth), Schedule Trigger (explicit timezone), or polling trigger (deduplicated via static data or DB state).
- **Validation & Guardrails**: An `IF` / `Code` node right after the trigger validating required fields and dropping malformed payloads early.
- **Idempotency**: Track processed IDs (e.g., `video_id`, `media_id`, `event_id`) in Data Store / Postgres / Redis before side effects so retries never double-post.
- **Rate-limit & retry settings**: Enable **Retry On Fail** (3–5 tries, exponential wait) on HTTP Request and API nodes; respect platform quotas (YouTube 10k units/day, IG 25 posts/24h).
- **Error workflow**: Attach an Error Trigger workflow that alerts (Slack/email/log) with execution ID, failing node name, and sanitized context.

## 2. Webhook & Expression Pitfalls
- Verify webhook response mode (`Immediately` vs `When Last Node Finishes`) — slow media/AI pipelines should ack `202` immediately to prevent caller timeouts.
- Use defensive optional chaining in expressions (`{{ $json.body?.data?.id ?? '' }}`) and handle empty arrays without crashing downstream loops.
- When fanning out over items, use `Split In Batches` + `Wait` node to avoid API bursts.

## Rules
- **Never** hardcode API keys, OAuth tokens, or webhook secrets in HTTP Request headers or workflow JSON exports — always reference n8n Credentials or `$env.*` variables.
- For social publishing workflows, stage items in a review status (Notion/Airtable/DB) and require an approval flag before calling publish endpoints.
