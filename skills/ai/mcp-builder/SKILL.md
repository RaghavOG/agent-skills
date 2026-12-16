---
name: mcp-builder
description: Design and build Model Context Protocol (MCP) servers with well-scoped tools, strict input schemas, pagination, actionable errors, and clean stdio or Streamable HTTP transports. Use when creating or improving an MCP server.
---
# MCP Server Builder

Build MCP servers that LLMs can call accurately, safely, and without blowing up context windows.

## 1. Tool Design Principles
- **Action-oriented naming**: Use consistent `<service>_<verb>_<noun>` names (e.g. `github_list_issues`, `youtube_get_transcript`).
- **Focused outputs & pagination**: Never dump unbounded arrays or raw 50 KB JSON blobs. Support `limit`, `cursor`/`pageToken`, and `fields`/summary modes; return `hasMore` + `nextCursor`.
- **Tool annotations**: Mark read-only tools (`readOnlyHint: true`), destructive tools (`destructiveHint: true`), and idempotent tools accurately so clients can gate approvals properly.
- **Actionable errors**: Return clear recovery hints ("Missing `video_id`; pass the 11-character ID from `youtube_search`") instead of raw stack traces.

## 2. Implementation Stack & Transports
- **TypeScript (`@modelcontextprotocol/sdk` + `zod`)** or **Python (`mcp` FastMCP + `pydantic`)**: Validate every argument with descriptions on every field (models read schema descriptions to choose arguments).
- **Local tools**: Use `stdio` transport — **never** write logs to `stdout` (corrupts JSON-RPC framing; log only to `stderr`).
- **Remote services**: Use stateless **Streamable HTTP** with explicit bearer/OAuth auth and timeouts.

## 3. Verify Before Shipping
- Test every tool schema, edge case, and error message interactively using `npx @modelcontextprotocol/inspector`.
- Never hardcode API keys or bypass user confirmation on write/delete operations.
