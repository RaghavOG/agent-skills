---
name: youtube-transcript-research
description: Extract YouTube video transcripts, scan channels or playlists, benchmark competitor outlier videos, and synthesize structured research briefs. Use when summarizing YouTube videos, researching niches, or analyzing competitor channels.
---
# YouTube Transcript & Channel Research

Pull transcripts and channel performance data reliably, then turn raw video content into actionable research.

## 1. Fetch Transcripts (Local -> Cloud Fallback)
Try in order depending on environment:
1. **Python `youtube-transcript-api`** (fast, no API key):
   ```bash
   python -c "from youtube_transcript_api import YouTubeTranscriptApi; print(YouTubeTranscriptApi().fetch('VIDEO_ID'))"
   ```
2. **`yt-dlp` subtitles only** (no video download):
   ```bash
   yt-dlp --skip-download --write-auto-subs --sub-lang en --convert-subs srt -o "%(id)s" "URL"
   ```
3. **Cloud / CI environments**: YouTube often blocks datacenter IPs for `yt-dlp`; use YouTube Data API v3 (`captions.list`) or a transcript API endpoint configured via env vars.

## 2. Competitor Outlier Analysis
When researching a topic or niche across channels:
1. Pull recent 20-50 uploads per competitor channel (use `UU...` uploads playlist or `yt-dlp --flat-playlist --dump-json`).
2. Compute each channel's **median views** (avoid mean, which mega-hits skew).
3. Flag **outliers** where `views / channel_median >= 2.5x`.
4. Group outliers by hook angle, title pattern, and video length to find repeatable formats.

## 3. Synthesis Output Format
For single-video research, output:
- **TL;DR** (2-3 sentences)
- **Key Claims & Evidence** (timestamped `[MM:SS]`)
- **Actionable Takeaways / Playbook**
- **Notable Quotes or Frameworks**

## Rules
- Ground every claim and timestamp strictly in the fetched transcript; mark missing/auto-caption errors explicitly.
