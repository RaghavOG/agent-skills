---
name: api-contract
description: Design and keep HTTP APIs consistent with an OpenAPI contract: naming, errors, pagination, versioning, docs and contract tests. Use when adding or changing endpoints, writing API docs, or reviewing an API design.
---
# API contract

## Design rules
- Resources as plural nouns: `GET /users/{id}`, `POST /users`.
- Correct status codes: 200, 201 (+Location), 204, 400, 401, 403, 404, 409, 422, 429, 500.
- One error shape everywhere, e.g. RFC 9457 problem details:
  `{ "type", "title", "status", "detail", "instance" }`.
- Pagination: cursor-based (`?cursor=&limit=`) with `next_cursor` in response.
- Filtering/sorting via query params; consistent casing (pick snake or camel, stick to it).
- Versioning: `/v1` prefix or header; never break a published version.
- Idempotency keys for retried POSTs that create resources.

## Steps
1. Update or generate `openapi.yaml` (or framework-generated schema, e.g. FastAPI).
2. Validate the spec (`npx @redocly/cli lint`).
3. Add contract tests: responses match the schema (schemathesis, dredd, or framework tests).
4. Update docs and changelog for any change; flag breaking changes clearly.
