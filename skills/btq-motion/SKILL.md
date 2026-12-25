---
name: btq-motion
description: Motion graphics for Beyond the Query videos, written as edit.json (intro, chapter cards, lower thirds, callouts, highlights, zoom/punch-ins, progress bar, outro) and rendered by the Remotion engine. Use when adding graphics, zooms, titles or chapters to an edit, or when changing how they look.
---

# Motion graphics: edit.json

The engine is `BTQ/engine` (Remotion 4). The `Edit` composition reads `engine/public/jobs/<slug>/edit.json`. All `t` values are **seconds of the cut video**; the engine puts the intro in front. Positions `x, y, w, h` are **0..1 of the recording's frame**.

```jsonc
{
  "style": "classic", "accent": "violet", "captions": "karaoke", "fit": "frame",
  "intro":  { "title": "Deploy an ML model to *Kubernetes*", "subtitle": "FastAPI, Docker and GitHub Actions", "dur": 4 },
  "outro":  { "title": "Thanks for *watching*", "cta": "Which check would you add before the next release?", "dur": 6 },
  "chapters":    [{ "t": 41.2, "title": "Test the *API* locally" }],
  "lowerThirds": [{ "t": 3.0, "dur": 4.5, "title": "Beyond the *Query*", "subtitle": "Data, Engineering, AI" }],
  "callouts":    [{ "t": 62.4, "dur": 3, "text": "Health check passes", "x": 0.36, "y": 0.79 }],
  "highlights":  [{ "t": 80, "dur": 3.5, "x": 0.2, "y": 0.05, "w": 0.78, "h": 0.55, "label": "main.py" }],
  "zooms":       [{ "t": 95, "dur": 4, "x": 0.45, "y": 0.82, "scale": 1.7 }],
  "progress": true, "watermark": true
}
```
Set `intro` or `outro` to `null` to drop them.

## How to choose
- **Intro (4 s).** The mark builds, then the title rises. The title is the viewer's outcome ("Deploy to GKE in one push"), at most 7 words, with one *accent* word.
- **Chapters.** Only at real topic changes, at least 40 s apart, 3–8 per 10 minutes. Title them as actions ("Build and test the Docker image"). Place each 0.2 s before the first word of the new section. The card covers the screen for 2.6 s, so never put one on top of something the viewer must read.
- **Lower thirds.** Use for people, tools and repositories on first mention. Show for 4–5 s, at most one at a time.
- **Callouts.** Use for one value or button the speaker refers to ("this port", "click Deploy"). Label in 2–4 words. Put the point on the thing; the label flips side automatically.
- **Highlights.** Dim everything except a region (a code block, a log line). Use for "look at this part".
- **Zooms.** Use for small text the viewer must read: terminal output, a line of code, a URL. Scale 1.4–1.8. Hold at least 2 s (default 4). Ease in and out takes 0.6 s each. Never zoom during a chapter card. Never chain zooms with less than 1.5 s between them.
- **Density.** At most one new element every 4–5 s in tutorials. The recording is the content; graphics serve it.
- **Placement.** Find coordinates by looking at the frame: extract it with ffmpeg and read the image, then estimate `x, y` as fractions. Re-render a still to confirm: `cd engine && npx remotion still Edit out.png --props=<edit.json> --frame=<(intro + t) * 30>`.

## Changing the look
- Styles live in `engine/src/styles/index.ts` (palette, fonts, card kind, caption mode, radius, shadow). Accents can be overridden per job with `accent`.
- The overlay components live in `engine/src/ui.tsx`: `Headline` (the per-style entrance), `LowerThirdView`, `ChapterView`, `CalloutView`, `HighlightView`, `Captions`, `IntroCard`, `OutroCard`. Compositions are in `engine/src/comps.tsx`.
- Keep the house motion rules from BTQ/assets/brand/BRAND.md:
  - no linear easing;
  - words staggered 55 ms;
  - every element has a reason to appear.
- Preview live with `cd engine && npm run studio`.
