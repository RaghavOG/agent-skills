---
name: linkedin-automation
description: Automate LinkedIn publishing and analytics via official LinkedIn REST APIs or MCP: resolve profile/organization URNs, two-step image uploads, post formatting, and approval-gated publishing. Use when automating LinkedIn posts or company updates.
---
# LinkedIn Automation

Automate LinkedIn Posts & Media APIs cleanly using official OAuth scopes and an explicit approval gate before publishing.

## 1. Auth & URN Resolution
- Store OAuth credentials and tokens in `$LINKEDIN_ACCESS_TOKEN` (never hardcode tokens).
- Resolve the author URN first:
  - Personal profile (`/v2/userinfo` -> `sub` -> `urn:li:person:{id}`).
  - Company Page (`urn:li:organization:{numeric_id}` — never pass the vanity slug).
- Always include required headers on REST calls: `LinkedIn-Version: YYYYMM` and `X-Restli-Protocol-Version: 2.0.0`.

## 2. Two-Step Media & Post Workflow
1. **Register upload**: `POST /rest/images?action=initializeUpload` with `{ initializeUploadRequest: { owner } }` to get `uploadUrl` and `image` URN.
2. **Upload binary**: `PUT` the image bytes directly to `uploadUrl`, then verify asset status if needed.
3. **Create post**: `POST /rest/posts` with `author`, `commentary`, `visibility` (`"PUBLIC"` or `"CONNECTIONS"`), and `content.media.id` set to the image URN.

## 3. Post Formatting & Rules
- Put the core hook in the first 2 lines (~140–210 chars before "...see more").
- Require explicit user confirmation with the exact `commentary`, `author` URN, and `visibility` before publishing or deleting any post.
