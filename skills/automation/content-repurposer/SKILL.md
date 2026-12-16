---
name: content-repurposer
description: Repurpose one long-form asset (YouTube video, podcast, blog post, or release notes) into platform-native YouTube Shorts, Instagram Reels, carousels, X/LinkedIn posts, and newsletter snippets. Use when turning long content into multi-platform social assets.
---
# Content Repurposer

Turn one high-effort source piece into a week of platform-native posts — adapting hook, pacing, and format instead of copy-pasting.

## Inputs
- Source asset: YouTube transcript, article, README/changelog, or raw notes.
- Optional `VOICE.md` (or `templates/VOICE.md`) for consistent tone across platforms.

## Extraction Workflow
1. **Mine 3–5 standalone angles** from the source:
   - One counter-intuitive takeaway or myth-bust
   - One step-by-step tactical framework / checklist
   - One concrete before/after or real metric story
   - One common mistake + fix
2. **Generate platform-native deliverables**:
   - **YouTube Shorts / Instagram Reel (20–45s)**: 3-second hook + single tight story + safe-zone text cues (see `youtube-shorts-clipper` / `instagram-reels-script`).
   - **Instagram Carousel (6–8 slides)**: Framework or checklist broken into 1 idea/slide + <=125 char hook caption (see `instagram-carousel-caption`).
   - **X / LinkedIn Post**: Skimmable hook line -> 3-5 concrete bullets or mini-thread -> discussion question.
   - **Newsletter Blurb**: Personal 2-sentence intro + key insight + link back to the main YouTube video or post.

## Rules
- Never reuse the exact same opening sentence across platforms; tailor to how each feed is consumed.
- Preserve factual accuracy from the source — never invent quotes, benchmarks, or stats.
- Stage drafts locally for review before queuing or publishing.
