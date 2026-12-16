---
name: youtube-shorts-clipper
description: Turn long-form videos or transcripts into high-retention vertical YouTube Shorts (9:16) with Whisper timestamps, FFmpeg crops, and safe-zone kinetic captions. Use when cutting Shorts/Reels from long videos or automating vertical video clipping.
---
# YouTube Shorts Clipper

Extract self-contained, high-retention vertical clips from long-form video using local tools (`yt-dlp`, `whisper`, `ffmpeg`).

## 1. Find Clip Candidates from Transcript
Score segments of **20-55 seconds** (hard max 60s for Shorts) that work standalone without prior context:
- Starts on a strong claim, question, or surprising contrast (no "So as I was saying...").
- Delivers one complete micro-story, tip, or demonstration.
- Ends on a punchline or clean loop back to the opening line.

## 2. Local Extraction & Vertical Render (`ffmpeg` + Whisper)
1. Transcribe with word-level timestamps (`whisper video.mp4 --model small --word_timestamps True --output_format json` or `faster-whisper`).
2. Cut the segment with re-encoded frame-accurate boundaries:
   ```bash
   ffmpeg -ss START -to END -i input.mp4 -vf "crop=ih*9/16:ih,scale=1080:1920" -c:v libx264 -preset fast -crf 20 -c:a aac clip.mp4
   ```
3. Burn ASS/SRT captions (2-4 words per line, bold sans-serif, high contrast) positioned inside the **safe zone**:
   - Top margin >=150 px (avoid status bar/search).
   - Bottom margin >=380 px (avoid Shorts title, channel handle, and audio bar).
   - Right margin >=140 px (avoid like/comment/share/remix buttons).
4. Trim dead air >0.4s between sentences to keep pacing tight.

## Rules
- Never upscale low-res footage blindly; warn if source height <1080p.
- Confirm clip timing and burned-in captions on a test frame (`-frames:v 1`) before batch rendering.
