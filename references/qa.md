# QA: look at pictures, listen at joins

Do all of this before you report. Fix the problems, re-render only what changed, and check again.

## Tools
```bash
# contact sheet: one frame every N seconds, 4 columns
ffmpeg -i final.mp4 -vf "fps=1/6,scale=480:-1,tile=4x6:padding=6" -frames:v 1 sheet.png
# a still at an exact film time
ffmpeg -ss 83.4 -i final.mp4 -frames:v 1 f.png
# loudness and true peak
ffmpeg -i final.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:"
# black frames
ffmpeg -i final.mp4 -vf blackdetect=d=0.2:pix_th=0.05 -an -f null - 2>&1 | grep black_start
```
Read every image you make. Don't judge a scene by its code.

## Checklist
1. **Every scene, once.** Make one still per scene, at the moment its last element has landed. Check that:
   - nothing overlaps or is cut off at the edges;
   - text is at least 28 px and readable;
   - one thing is clearly the focus;
   - the logo bug doesn't sit on content.
2. **Retyped screens match the recording.** Compare each rebuilt terminal and code scene with a frame from the recording, character by character: commands, flags, paths, output, numbers.
3. **Secrets masked.** Check rebuilt screens and footage for keys, tokens, passwords, emails, project or account IDs and private URLs.
4. **Sync.** At 5–10 cue points, step through ±0.3 s around the word. The element must arrive with or just before the word, never after.
5. **Joins.** Listen to 3–5 voice joins, starting with the biggest cuts. Listen for:
   - clipped consonants;
   - abrupt breaths;
   - level jumps.
6. **Cards.** Check that:
   - the intro title is complete before it clears;
   - chapter cards are readable and numbered in order;
   - the outro leaves the end-screen areas empty.
7. **Audio.** −14 LUFS ±1 integrated, true peak ≤ −1 dBTP. The music is never louder than the voice, and no effect pokes out.
8. **Black gaps.** None, except an intended fade under 0.5 s.
9. **Captions/SRT.** Spot-check five lines. Times must line up with `final.mp4`.
10. **Shorts.** Check that:
    - the hook is on frame 1;
    - the safe zones are clear;
    - the end card is fully visible;
    - each short is 15–60 s.
11. **Thumbnail.** At 320 px wide the title still reads.

## Report honestly
Tell the user:
- what passed;
- what you fixed;
- anything you couldn't fix, such as noisy source audio, an unreadable screen region, or a word you weren't sure of.
