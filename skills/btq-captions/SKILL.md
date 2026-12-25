---
name: btq-captions
description: Burned-in and sidecar captions for Beyond the Query videos. Covers word-accurate karaoke, one-word pop captions for Shorts, line subtitles and SRT export, plus fixing transcription mistakes in names and jargon. Use when the user asks about subtitles or captions, or when words on screen are wrong.
---

# Captions

The words come from `words.json`, the transcription remapped onto the cut video. The caption style is set by `edit.json` → `captions`, or by the style's default.

| Mode | Look | Best for | Default in |
|---|---|---|---|
| `karaoke` | a short line, the spoken word lights up in the accent | tutorials, talking heads | classic, midnight, neon |
| `pop` | one word at a time, big, springs in; capitalised terms get an accent box | Shorts, hooks | aurora, bold |
| `line` | plain two-line subtitle on a dark plate | courses, long talks | terminal, minimal, editorial |
| `off` | none (upload `captions.srt` instead) | dense screen recordings with text everywhere | |

## Accuracy first
1. Transcribe with a prompt that lists names and jargon: `transcribe <slug> --prompt "FastAPI, MLflow, GKE, kubectl, joblib"`.
2. Read `transcript.txt` and fix misheard terms directly in `words.json`. Edit only the `w` text and keep the times, then run `apply` again. Or patch `edit.json.words` and re-render. Common fixes: product names, acronyms (k8s, GKE), numbers and ports, code identifiers (`week_6`).
3. Never caption the fillers that were cut. `apply` drops them.

## Placement
- 16:9 frame fit: captions sit in the bottom margin at y≈905, inside the frame's lower edge, never over the top half.
- If the recording has important text at the bottom (terminal prompts), switch to `off` or `line` for that video, or move the content with a zoom.
- Shorts: captions sit at y≈1330 (crop layout) or 1420 (stack layout), at most 20 characters per line.

## Sidecar
`render` writes `captions.srt` timed to `final.mp4` (intro offset included) and copies it to the delivery folder. Tell the user to upload it to YouTube as subtitles. That keeps the captions accurate even when burned-in captions are off.
