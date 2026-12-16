---
name: whatsapp-cloud-api
description: Integrate the official Meta WhatsApp Business Cloud API for template messaging, interactive replies, webhook HMAC verification, media uploads, and 24-hour session rules. Use when building WhatsApp notifications, support bots, or webhooks.
---
# WhatsApp Cloud API

Integrate Meta's official WhatsApp Cloud API (`graph.facebook.com`) safely and reliably.

## 1. Webhook Security & Ack
- Verify `GET` webhook challenge (`hub.verify_token === $WHATSAPP_VERIFY_TOKEN`, return `hub.challenge`).
- Verify `POST` webhook payloads with `X-Hub-Signature-256` HMAC-SHA256 using `$WHATSAPP_APP_SECRET` (raw request body + constant-time comparison).
- Return `200 OK` quickly and process slow downstream AI/DB tasks asynchronously; deduplicate incoming `messages[].id` because Meta retries webhooks.

## 2. Messaging Rules & Templates
- **24-hour customer service window**: Free-form text, media, and interactive buttons/lists are only allowed within 24 hours of the user's last inbound message.
- **Outside 24 hours**: Must send a pre-approved **Template Message** (`type: "template"`) matching exact language code and variable count.
- Mark inbound messages read and check `statuses[]` webhook events (`sent` -> `delivered` -> `read` -> `failed` with error codes like `131047` expired window).

## Rules
- Read `$WHATSAPP_ACCESS_TOKEN` and `$WHATSAPP_PHONE_NUMBER_ID` from environment variables only.
- Require explicit opt-in tracking and respect opt-out keywords (`STOP`) before sending marketing templates.
