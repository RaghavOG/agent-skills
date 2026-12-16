---
name: playwright-web-automation
description: Write reliable Playwright browser automation scripts for web scraping, E2E flows, and authenticated dashboard tasks using resilient locators, session reuse, and deterministic waits. Use when building or debugging Playwright scripts or browser workflows.
---
# Playwright Web Automation

Write deterministic, low-flake Playwright automations (Node.js or Python) with resilient locators and clean failure artifacts.

## 1. Locator & Waiting Rules
- **Prefer user-facing locators** in priority order: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByTestId`. Avoid brittle XPath or auto-generated CSS class chains.
- **Never use fixed sleeps** (`waitForTimeout` / `time.sleep`) for synchronization. Wait for explicit conditions:
  - `await expect(locator).toBeVisible()`
  - `await page.waitForURL(/dashboard/)`
  - `await Promise.all([page.waitForResponse(r => r.url().includes('/api/') && r.ok()), button.click()])`

## 2. Auth, Rate Limits & Artifacts
- **Reuse auth state**: Save authenticated cookies/storage once with `context.storageState({ path: 'auth.json' })` (gitignored!) rather than logging in on every run.
- **Clean error diagnostics**: On failure, capture screenshot + trace (`context.tracing.start({ screenshots: true, snapshots: true })`) to inspect why a step broke.
- **Respect boundaries**: Rate-limit requests, honor `robots.txt` and platform ToS, and never automate around CAPTCHAs or anti-bot gates (pause for human sign-in/verification instead).

## 3. Headless vs Headed Debugging
- Develop and inspect selectors in headed/UI mode (`npx playwright test --ui` or `PWDEBUG=1`).
- Always close browsers/contexts in `try/finally` so background Chromium processes don't leak across runs.
