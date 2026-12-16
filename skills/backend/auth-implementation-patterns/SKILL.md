---
name: auth-implementation-patterns
description: Implement secure authentication, authorization, session/JWT handling, OAuth2/OIDC, RBAC, and API abuse protections. Use when building login flows, securing endpoints, adding RBAC, or auditing auth security.
---
# Auth & API Security Patterns

Build authentication and authorization with minimal attack surface and defense-in-depth.

## 1. Choose the Right Auth Mechanism
- **First-party web apps**: Prefer opaque, server-stored or encrypted `HttpOnly`, `Secure`, `SameSite=Lax` cookies with short TTLs and sliding/rotated refresh.
- **Stateless APIs / mobile / third-party**: Short-lived JWT access tokens (`5–15 min`) + rotated, revocable refresh tokens (hash refresh tokens in DB like passwords).
- **SSO / Social login**: Use OAuth 2.0 + OIDC with **PKCE** (`S256`) and validated `state` + `nonce` parameters.

## 2. Non-Negotiable Security Controls
- **Passwords**: Hash with `Argon2id` (or `bcrypt` cost >=12); never MD5/SHA; enforce rate-limiting/lockout on login, reset, and OTP endpoints.
- **JWT validation**: Pin expected `alg` (reject `none` and symmetric/asymmetric confusion), verify `iss`, `aud`, and `exp` strictly.
- **Authorization (prevent BOLA/IDOR)**: Check resource ownership/tenant/RBAC permissions on **every** endpoint and Server Action — never trust client-sent `userId` or `role` claims outside verified tokens.
- **Abuse & SSRF guards**: Validate and allowlist outbound webhook/fetch URLs (block link-local/private IP ranges `169.254.0.0/16`, `10.0.0.0/8`), sanitize errors (no stack traces/secrets), and enforce strict CORS origin allowlists.

## Rules
- Never log passwords, session IDs, JWTs, or OAuth client secrets.
