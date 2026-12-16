---
name: social-calendar-planner
description: Build realistic weekly and monthly social media publishing calendars across YouTube and Instagram with content pillars, batch-production blocks, and draft-to-publish staging. Use when planning a content schedule, batching shoots, or organizing social queues.
---
# Social Calendar Planner

Design a sustainable publishing calendar around the creator's actual weekly hours, content pillars, and batching workflow.

## 1. Gather Constraints First
- Weekly production hours available (never plan a 7-day cadence for a 4-hour/week solo creator).
- Core **content pillars** (3–4 themes: e.g., Tutorials, Behind-the-build, Opinions/Teardowns, Proof/Case Studies).
- Target platforms & realistic cadence (e.g., 1 YouTube long-form + 2–3 Shorts/Reels + 1–2 IG Carousels/week).

## 2. Anchor -> Satellite Batching Model
1. **Anchor asset first**: One weekly long-form YouTube video or deep-dive build.
2. **Derive satellites**: Slice 2–3 Reels/Shorts + 1 Carousel from that anchor (using `content-repurposer`), leaving 1 slot for a timely/experimental post.
3. **Batch by mode, not day**:
   - Research & scripting block
   - Filming / recording block
   - Editing, packaging & scheduling block

## 3. Calendar Table Format
Track every item with explicit status gates (`idea -> scripted -> recorded -> packaged -> approved -> scheduled -> published`):
```markdown
| Day | Platform | Format | Pillar | Hook / Working Title | Status |
|---|---|---|---|---|---|
```

## Rules
- Keep 1-2 weeks of buffer in `approved` or `scheduled` state before increasing cadence.
- Never auto-schedule unapproved drafts; mark items `approved` only after packaging lint passes.
