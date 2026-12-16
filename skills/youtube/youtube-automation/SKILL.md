---
name: youtube-automation
description: Automate YouTube channel operations via YouTube Data API v3 or MCP: upload videos, update metadata and thumbnails, manage playlists, fetch channel analytics, and triage comments safely. Use when automating YouTube uploads, channel management, playlists, or comment workflows.
---
# YouTube Automation

Automate YouTube Data API v3 / MCP workflows with strict quota budgeting and an approval gate before public mutations.

## Prerequisites & Auth
- Store OAuth client credentials and refresh tokens in environment variables (`$YOUTUBE_CLIENT_ID`, `$YOUTUBE_CLIENT_SECRET`, `$YOUTUBE_REFRESH_TOKEN`) or an MCP OAuth connection — never in code or `SKILL.md`.
- Custom thumbnails via `thumbnails.set` require a phone-verified channel; image must be JPG/PNG, under 2 MB, 1280x720 (16:9).

## Core Workflows
1. **Upload & stage safely**: Call `videos.insert` with `privacyStatus: "private"` (or `"unlisted"`) first. Verify title (<=100 chars), description (<=5000 bytes), tags (<=500 chars total, no `<` or `>`), and `categoryId`.
2. **Metadata & thumbnail updates**: Use `videos.update` (50 units) + `thumbnails.set` (50 units) for edits instead of re-uploading (`videos.insert` = 1600 units).
3. **Channel & uploads lookup**: Resolve `@handle` with `channels.list(forHandle)`. To list all channel uploads cheaply (1 unit/page vs 100 for `search.list`), replace the `UC` channel ID prefix with `UU` and call `playlistItems.list`.
4. **Playlists**: Check `playlists.list(mine=true)` before creating to avoid duplicates. Use `snippet.resourceId.videoId` (not `items[].id`) when reading items.
5. **Comments**: Fetch `commentThreads.list(videoId)`, bucket into questions / feedback / spam, and draft replies matching `VOICE.md` (if present).

## Quota & API Pitfalls
- Default YouTube Data API quota is **10,000 units/day**: `videos.insert` = 1600, `search.list` = 100, `list` endpoints = 1.
- Batch `videos.list(id=...)` up to 50 IDs per call; cast string statistics (`viewCount`, `likeCount`) to integers before math.
- Parse ISO 8601 durations (`PT4M13S`) properly.

## Rules
- Always upload new videos as `private` or `unlisted` and require explicit user approval before switching `privacyStatus` to `public` or deleting videos/comments.
- Never hardcode API keys or OAuth tokens.
