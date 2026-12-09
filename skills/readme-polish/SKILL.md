---
name: readme-polish
description: Write or improve a README so a newcomer can understand, install and run the project in minutes. Use when creating a project, preparing a repo for public release, or the user asks to improve docs.
---
# README polish

## Structure
1. Name + one-line description of what it does and for whom.
2. Badges (CI, version, license) — only real ones.
3. Demo: screenshot/GIF or a short example output.
4. Features (3-7 bullets, benefits not internals).
5. Quickstart: copy-paste commands from clone to running, verified.
6. Configuration: table of env vars (name, required, default, description).
7. Usage examples (CLI/API/code).
8. Architecture (short; link to docs/ARCHITECTURE.md).
9. Development: test, lint, contribute.
10. License.

## Rules
- Test every command you write in the quickstart, or mark it unverified.
- Prefer short sections and code blocks over long paragraphs.
- Keep it accurate: remove features that do not exist.
