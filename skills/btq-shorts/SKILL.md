---
name: btq-shorts
description: Cut vertical 9:16 Shorts or Reels (15–60 s) out of a Beyond the Query video. Covers picking the strongest self-contained moments from the transcript, writing a hook, choosing crop or stack layout, and rendering with big captions and an end card. Use when the user asks for Shorts, Reels, TikToks, clips or highlights.
---

# Shorts

`shorts.json` lives in the job folder, and `render` renders each entry:
```json
[
  { "id": "1", "from": 41.0, "to": 78.5, "hook": "Your API test *timed out*. Here's why", "layout": "stack", "cta": "Full video on *Beyond the Query*" },
  { "id": "2", "from": 120.2, "to": 152.0, "hook": "Retry *only* temporary failures", "layout": "crop", "cropX": 0.42, "style": "bold" }
]
```
`from`/`to` are seconds of the **cut** video. Each short gets its own mastered audio (`mix --window`), with music at −30 dB under speech.

## Picking moments
Read `transcript.txt` with times. A good short:
- **stands alone.** It doesn't depend on "as I said before" or unexplained setup.
- **has a turn**: a problem → fix, a surprising result, a mistake → lesson, or a one-line rule.
- **starts on a strong sentence.** Never start on "so", "and" or "um". Begin 0.1 s before the first word.
- **ends on a resolved sentence.** The end card takes the last 2.4 s, so leave a beat.
- runs 20–45 s, or 60 s at most. Shorter is better if the idea is complete.

Offer 3–5 candidates with timestamps and a one-line reason each. Render the ones the user picks, or all of them if they asked for a batch.

## Hook
The hook card shows on frame 1. Write 5–9 words that state the payoff or the tension, with one *accent* word. Base it only on what is actually said in the clip; no clickbait.

## Layout
- `stack` (default for screen recordings): the whole 16:9 frame sits in the middle, the hook stays on top and big captions go below. Nothing gets cropped away.
- `crop`: a full-height 9:16 crop. Use for camera footage or when the action is in one column. `cropX` is the horizontal centre (0..1). Find it by looking at a frame.
- `zooms` from `edit.json` apply in Shorts too. Add short-specific zooms in the entry if needed (same format).

Captions in Shorts are always word-level (`pop` or `karaoke`). The brand chip sits at top-left. Everything important stays out of the bottom 280 px and the right 120 px, where the platform's buttons go.
