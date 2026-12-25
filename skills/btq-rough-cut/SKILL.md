---
name: btq-rough-cut
description: Transcript-driven rough cut for Beyond the Query videos. Removes long pauses, filler words (um, uh, erm) and retakes, then lets you review every cut before applying. Use after transcription, or when the user asks to tighten, de-um or shorten a recording.
---

# Rough cut

`BTQ` = `<this skill's base>/../..`. The commands are `python3 pipeline/btq.py plan|apply <slug>`.

## What `plan` does
1. **Pauses.** It measures audio energy every 10 ms. The noise floor is the 10th percentile; speech is anything 12 dB above it (`--threshold`). A quiet stretch longer than `--gap` (0.6 s) is shortened to `--keep` (0.28 s), split evenly on both sides so breaths stay natural. Silence is judged by the audio, not by Whisper, because Whisper's word times drift around pauses.
2. **Fillers.** It removes standalone `um, uh, uhm, erm, er, ah, hmm, mm` words under 1.2 s.
3. **Retakes.** When the same 4 words (`--retake-words`) start again within 15 s after a pause, it removes the earlier, abandoned attempt.
4. It writes `cuts.json` (`keep` segments and `removed` reasons) and `cuts.md` (a table to review).

## Review: always do this
Read `cuts.md` against `transcript.txt`. Restore a cut when:
- a "retake" is actually intentional repetition, such as emphasis or a list ("test it, test it again");
- a pause is a deliberate beat after a reveal or a punchline (keep 0.6–0.9 s);
- a filler is part of a word, such as "Uhh" in a name, or is in a quote.

To restore, edit `cuts.json` `keep` by hand (merge neighbouring segments). Or re-run `plan` with `--no-retakes`, `--no-fillers`, or a larger `--gap`.

Pacing targets:
- tutorials lose 12–25% of their length;
- talking heads lose 8–15%;
- if `plan` removes more than 35%, check the threshold, because the voice may be quiet. Raise `--threshold` toward 15 or lower it toward 8.

## Apply
`apply` renders `cut.mp4` (frame-accurate trims, 12 ms audio fades at every join, 30 fps, H.264 CRF 18) and cleans the voice: high-pass 75 Hz, FFT denoise, gentle 3:1 compression. Add `--no-denoise` for studio audio.

It writes `words.json` (cut-video time, fillers dropped) and `captions.srt`, and fills `edit.json` with media paths and words.

## Checking the joins
Listen at the cut points: `ffmpeg -ss <t-1> -t 2.5 -i cut.mp4 j.wav`. A clipped consonant at a join means the keep pad is too small. Widen that segment by 0.05–0.1 s in `cuts.json` and apply again.
