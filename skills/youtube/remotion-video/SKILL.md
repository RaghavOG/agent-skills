---
name: remotion-video
description: Build programmatic React videos and motion graphics with Remotion: frame-based animations (interpolate, spring), Sequence timing, SRT/word captions, dynamic metadata, and CLI rendering. Use when creating or editing Remotion video projects.
---
# Remotion Video

Build deterministic, frame-accurate React videos with Remotion (`npx remotion`).

## 1. Frame-Driven Animation Rules
- Drive **all** motion from `useCurrentFrame()` and `fps` from `useVideoConfig()` — never use CSS `transition` or `animation` keyframes (they desync during headless frame-by-frame rendering).
- Use `interpolate(frame, [start, end], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })` for linear/eased motion and `spring({ frame, fps, config: { damping: 14 } })` for natural physics.
- Wrap timed sections in `<Sequence from={...} durationInFrames={...}>` so each scene's local `useCurrentFrame()` starts at `0`.

## 2. Assets, Captions & Dynamic Sizing
- Load local media via `staticFile('...')` and `<Img>` / `<OffthreadVideo>` / `<Audio>` from `@remotion/media` (avoid raw `<img>` / `<video>` tags that skip Remotion's frame-ready wait).
- For YouTube Shorts / Reels (`1080x1920`, `fps: 30`), import word-level captions (`@remotion/captions`) and render 2–4 word highlighted blocks inside platform safe zones.
- Use `calculateMetadata` on `<Composition>` to compute dynamic duration from audio/video length or props.

## 3. Preview & Render
- Preview interactively: `npx remotion studio`
- Render MP4: `npx remotion render src/index.ts <CompositionId> out/video.mp4 --codec=h264`
