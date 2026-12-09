---
name: dockerize
description: Containerize an app with a lean, secure multi-stage Dockerfile, .dockerignore, compose file and healthchecks. Use when adding Docker to a project or fixing slow, large or insecure images.
---
# Dockerize

## Dockerfile rules
- Multi-stage: build stage with tooling, small runtime stage (slim/distroless/alpine when
  compatible).
- Pin base image versions (`python:3.12-slim`, not `latest`).
- Copy dependency manifests first, install, then copy source (layer caching).
- Use cache mounts for package managers (`--mount=type=cache`).
- Run as non-root `USER`.
- `HEALTHCHECK` or a `/health` endpoint used by compose/orchestrator.
- Config via env vars; no secrets in the image or build args.
- Exec form `CMD ["app"]` so signals reach the process.

## Also create
- `.dockerignore`: `.git`, `node_modules`, `.venv`, `__pycache__`, `.env*`, `dist`, logs.
- `compose.yaml` for local dev with dependent services (db, cache), volumes, healthchecks
  and `depends_on: condition: service_healthy`.

## Verify
`docker build`, check size with `docker images`, run it, hit the health endpoint.
