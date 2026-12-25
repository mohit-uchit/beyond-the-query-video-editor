---
name: btq-youtube
description: Package a finished Beyond the Query video for YouTube. Writes the title, description, chapters with timestamps, tags, the pinned comment and the thumbnail spec in the channel's voice. Use when the user asks for YouTube copy, a title, a description, chapters, tags or a thumbnail.
---

# YouTube package: `youtube.md`

Write `youtube.md` in the job folder; `render` copies it to the delivery folder. Base every claim on the transcript.

## Title (≤ 60 characters)
Outcome plus the main named tool, and no clickbait. Examples:
- "Deploy a FastAPI model to GKE with GitHub Actions"
- "Why my Kubernetes API test timed out (and the fix)"

Give 3 options and mark the one you recommend.

## Description
Follow the channel's existing format:
1. Two sentences: what the viewer builds or learns, with real tool names.
2. A short paragraph on the problem or twist covered (the moment that makes the video worth watching).
3. "To follow along, you need …": the prerequisites, and any costs ("The GKE cluster and load balancer can incur charges.").
4. **Chapters.**
   - The first line must be `00:00`.
   - Use at least 3 chapters, each at least 10 s long.
   - Times are `final.mp4` times, which means edit time plus the intro length.
   - Use the `edit.json` chapter titles without asterisks.
   - Add `00:00 <what the intro promises>` first.
5. One useful command or link from the video, if there is one.
6. The question for the comments, the same as the outro.
7. Credits:
   - "Music: original bed made for Beyond the Query (CC0). Sound effects: Kenney (kenney.nl) and OpenGameArt, CC0."
   - If the user supplied other music, use its required attribution instead.
8. 3 hashtags, for example `#GKE #FastAPI #MLOps`.

## Tags
8–15 lowercase search phrases a person would type.

## Thumbnail
Write `thumb.json`, then render with `render --what thumb`:
- `title`: 3–6 big words, one *accent* word, and different from the video title.
- `kicker`: the tools, in small caps (e.g. "FASTAPI · DOCKER · GKE").
- `frameAt`: a cut-video second where the screen shows something recognisable (a green check, a dashboard, the result).

Check it at 320 px wide: the title must still read.

## Pinned comment
One line that restates the question and adds a small extra tip that isn't in the video.
