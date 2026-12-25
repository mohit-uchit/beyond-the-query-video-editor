---
name: btq-qa
description: Quality check a Beyond the Query edit before delivery. Covers contact sheets, cut-point listening, loudness and peak checks, black-gap detection, caption accuracy, safe areas and graphic timing, with a fix-and-re-render loop. Use after rendering, before telling the user a video is done, or when the user reports something looks or sounds wrong.
---

# QA: review pictures, not code

From `BTQ` (`<base>/../..`) run `python3 pipeline/btq.py check <slug>`. It prints:
- the duration;
- loudness and true peak;
- black gaps;
- a 16-frame contact sheet at `final.sheet.png`.

## Checklist (all must pass)
1. **Loudness.** −14 LUFS ±1 integrated; true peak ≤ −1 dBTP. Otherwise re-run `mix`.
2. **Black gaps.** None, except an intentional fade under 0.5 s.
3. **Contact sheet.** Read the image:
   - the intro title is complete;
   - no overlay covers the content the speaker is talking about;
   - lower thirds and captions don't overlap;
   - chapter cards are readable;
   - the watermark doesn't sit on top of UI;
   - the outro has room for end-screen elements.
4. **Cut points.** For 3–5 cuts from `cuts.md` (the longest retakes especially), extract 2.5 s around the join in `cut.mp4`. Then:
   - listen for clipped words or breaths that end abruptly;
   - look at the frames for a jump that loses meaning.
5. **Captions.** Spot-check 5 lines against the audio. Names and numbers must be right.
6. **Graphics timing.** Render stills at each chapter, callout and zoom time: `cd engine && npx remotion still Edit f.png --props=../engine/public/jobs/<slug>/edit.json --frame=<(intro + t) * 30>`. Check that each callout points at the right thing at that moment.
7. **Shorts.**
   - The first frame shows the hook.
   - Nothing important is in the bottom 280 px or the right 120 px.
   - The end card is fully on screen.
   - The duration is 15–60 s.
8. **Thumbnail.** Downscale to 320 px wide: the title must still read.

## Fix loop
Fix the cause in `cuts.json`, `edit.json` or the levels, re-render only what changed (`render --what edit|shorts|thumb`), and check again. Report to the user honestly:
- what passed;
- what you fixed;
- anything you could not fix, such as noisy source audio.
