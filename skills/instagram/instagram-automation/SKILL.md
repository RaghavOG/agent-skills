---
name: instagram-automation
description: Automate Instagram Business/Creator accounts via Instagram Graph API or MCP: two-phase container publishing (posts, Reels, carousels), status polling, insights, comment moderation, and publishing quota checks. Use when automating Instagram posting, analytics, or comment workflows.
---
# Instagram Automation

Automate Instagram Graph API workflows for Business/Creator accounts with strict container polling, rate-limit checks, and human approval before publishing.

## Prerequisites & Auth
- Requires an Instagram **Business or Creator** account linked to a Facebook Page (personal accounts cannot use the Graph API).
- Read access tokens from `$IG_ACCESS_TOKEN` and `$IG_USER_ID` (never hardcode tokens).

## Core Workflows
1. **Check publishing quota first**: Call `GET /{ig-user-id}/content_publishing_limit` — Instagram enforces a rolling **25 posts per 24 hours** limit.
2. **Single image / Reel (two-phase publish)**:
   - Phase 1: `POST /{ig-user-id}/media` with public HTTPS `image_url` or `video_url` (`media_type=REELS` for Reels) + `caption` (<=2200 chars).
   - Poll `GET /{creation-id}?fields=status_code` until `status_code == "FINISHED"` (required for videos/Reels before publishing).
   - Phase 2: `POST /{ig-user-id}/media_publish` with `creation_id`.
3. **Carousel post (2–10 items)**:
   - Create each child container with `is_carousel_item=true`, poll until `FINISHED`, then create the parent container with `media_type=CAROUSEL` and `children=[...]`, then publish.
4. **Insights & comments**:
   - Post metrics via `GET /{media-id}/insights` (metrics depend on media type: `reach`, `saved`, `shares`, `likes`, `comments`, `plays`). Note: insights can lag up to 48 hours.
   - Paginate `GET /{media-id}/comments` using cursors; triage and draft replies before posting.

## Known Pitfalls
- Media URLs **must** be publicly accessible HTTPS links (no auth headers, cookies, or expiring short-lived presigned URLs).
- Exponential backoff on `429` / rate-limit errors.

## Rules
- Require explicit user confirmation with the exact media preview, caption, and account ID before calling `media_publish`, replying publicly, or sending DMs.
- Never use unofficial private APIs or credential scraping that violates platform ToS.
