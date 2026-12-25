# Transcribe, look, and cut the voice

## 1. Audio and loudness
```bash
ffprobe -v error -show_entries format=duration:stream=codec_type,width,height,r_frame_rate -of json rec.mp4
ffmpeg -i rec.mp4 -vn -ac 1 -ar 48000 source/raw.wav
ffmpeg -i source/raw.wav -af ebur128=peak=true -f null - 2>&1 | tail -12
```
Next, measure the noise floor. Compute RMS in 10 ms windows; the floor is roughly the 5th–10th percentile of the non-silent windows.
- A floor below −60 dBFS needs no denoise.
- Between −60 and −45, use gentle `afftdn=nr=10:nf=<floor>`.
- Above −45, the recording is noisy. Denoise with care and tell the user.

## 2. Transcribe with word times
Prompt the transcriber with the names and terms you expect. Read a few frames first to collect them: product names, commands, file names.

whisper.cpp, in chunks of about 2 minutes run two at a time:
```bash
ffmpeg -v error -y -ss 0 -to 124 -i source/raw.wav -ar 16000 w/0.wav
whisper-cli -m ~/.cache/whisper/ggml-small.en.bin -f w/0.wav -ml 1 -sow -ojf -of w/0 --prompt "FastAPI, GKE, kubectl, ..." -np
```
`-ml 1 -sow -ojf` gives one token per segment with times. Merge the chunks and offset the times. Save `[{"w","s","e"}]` in source seconds to `source/words.json`, and the plain text with timestamps every sentence to `transcript.txt`.

With faster-whisper: `model.transcribe(path, word_timestamps=True, initial_prompt=...)`.

Then **read the transcript against the audio** at the places that look wrong. Fix misheard names, numbers, ports and identifiers in `words.json`. Change only the text and keep the times.

## 3. Look at the recording
```bash
ffmpeg -i rec.mp4 -vf "select='gt(scene,0.08)',showinfo" -vsync vfr source/frames/s_%04d.png 2>&1 | grep pts_time   # frames at visual changes
ffmpeg -i rec.mp4 -vf fps=1/4 source/frames/t_%04d.png                                                         # one every 4 s
ffmpeg -ss 83.5 -i rec.mp4 -frames:v 1 -q:v 2 f.png                                                            # one exact moment
```
Read the frames. For each stretch of the talk, note what is on screen:
- the command typed and its output;
- the file and the lines shown;
- the UI state;
- errors.

These notes are the raw material for retyped screens. Crop and upscale a region when the text is small:
`ffmpeg -ss 83.5 -i rec.mp4 -frames:v 1 -vf "crop=900:400:60:620,scale=iw*2:-1" f.png`

## 4. Decide the cuts
Judge silence from the **audio energy**, not from Whisper times, because word times drift into pauses. Speech is anything roughly 10–14 dB above the noise floor.

| Remove | Rule |
|---|---|
| Long pauses | A gap over ~0.55 s shrinks to 0.25–0.4 s. Keep 0.6–1.2 s where the speaker lands a point or a result appears on screen. |
| Fillers | Standalone "um", "uh", "erm", "ah" under ~1 s, and stray "so"/"okay" only where they carry nothing. |
| False starts and retakes | A phrase restarted within a few seconds keeps only the final, complete attempt. Listen to both; sometimes the first is better. |
| Dead air during waiting | Builds, uploads, page loads. Cut the voice gap, and in the picture show the wait compressed (a progress bar, a spinner that resolves). |

Don't cut breaths entirely; a join that removes every breath sounds robotic. Tutorials usually lose 12–25%. Over 35% means the threshold is wrong.

## 5. Build the edit map
Lay out the film's timeline:
- the intro (about 4–6 s, the voice starts as it ends);
- then the voice segments;
- a chapter card (about 2.7 s) inserted at each chapter boundary, with ~0.4 s before and ~0.3 s after;
- the outro (5–8 s).

Represent it as `segs = [[srcStart, srcEnd, filmStart], ...]` plus `cards = [[filmStart, filmEnd], ...]` in `film/src/edl.json`.

Render the voice from the map, with a 20–30 ms fade at both ends of each segment so joins don't click:
```python
for a, b, o in segs:
    c = x[int(a*sr):int(b*sr)].copy(); f = int(.025*sr); r = np.linspace(0, 1, f)
    c[:f] *= r; c[-f:] *= r[::-1]; out[int(o*sr):int(o*sr)+len(c)] += c
```
Pad each segment ~0.05 s before the first word and ~0.09 s after the last, so consonants aren't clipped.

Clean the voice before or after cutting, lightly: `highpass=f=75`, the denoise from step 1 if needed, and optionally `acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120`. Never use pitch, voice-changing or AI voice effects. Save the result as `film/public/voice.wav`.

## 6. Source time → film time
Every animation is keyed to a **source** time: the moment the word is spoken in the raw recording. Convert it with the map:

```ts
export const T = (s: number) => {           // source second -> film second
  if (s <= S[0][0]) return S[0][2] + s - S[0][0];
  for (let i = 0; i < S.length; i++) {
    const [a, b, o] = S[i];
    if (s <= b) {
      if (s >= a) return o + s - a;
      const p = S[i - 1], pe = p[2] + p[1] - p[0];   // inside a cut pause: interpolate, never go backwards
      return pe + ((s - p[1]) / (a - p[1])) * (o - pe);
    }
  }
  const l = S[S.length - 1]; return l[2] + s - l[0];
};
```

Scene code then says, for example, "this line types when the speaker says 'docker build' at 145.9": `at={145.9}`. Re-cutting the voice moves every animation with it.

Listen to 3–5 joins (`ffmpeg -ss <film t − 1> -t 2.5 -i voice.wav j.wav`). Widen any segment that clips a word.
