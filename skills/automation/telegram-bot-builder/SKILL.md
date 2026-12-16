---
name: telegram-bot-builder
description: Build production-ready Telegram bots using Telegraf, grammY, or aiogram with webhook/polling setup, inline keyboards, rate-limit handling, and graceful shutdown. Use when creating or debugging a Telegram bot or notification pipeline.
---
# Telegram Bot Builder

Build responsive, maintainable Telegram bots in Node.js (`grammY` / `telegraf`) or Python (`aiogram` / `python-telegram-bot`).

## 1. Architecture & Setup
- Store `$BOT_TOKEN` and `$WEBHOOK_SECRET` in environment variables — never commit tokens or hardcode them.
- **Local dev**: Long polling (`bot.launch()`); **Production**: HTTPS webhooks with `secret_token` verified via `X-Telegram-Bot-Api-Secret-Token` header and quick `200 OK` ack before slow work.
- Handle `SIGINT`/`SIGTERM` gracefully so polling/webhooks drain cleanly without duplicate updates.

## 2. UX & Bot Reliability
- Register slash commands (`/start`, `/help`, `/status`) via `setMyCommands` so users get native autocomplete.
- Use inline keyboards (`callback_data` <=64 bytes) for multi-step flows and call `answerCallbackQuery` immediately to clear the loading spinner.
- **Telegram rate limits**: ~30 msgs/sec globally and 1 msg/sec per private chat (20 msgs/min in groups) — queue broadcast messages and honor `429 retry_after` delays.
- Keep conversational state in Redis/SQLite/Postgres rather than in-memory `Map`s so restarts don't wipe active user flows.

## Rules
- Restrict admin commands by numeric `ctx.from.id` allowlist, not mutable `@username`.
- Escape user-supplied text when sending with `MarkdownV2` or `HTML` parse modes.
