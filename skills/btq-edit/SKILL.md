---
name: btq-edit
description: Edit a raw screen or camera recording into a finished, branded Beyond the Query video (16:9 plus optional Shorts and a thumbnail). Use when the user gives a video or recording path and asks to edit it, often naming a style (classic, midnight, terminal, aurora, minimal, bold, editorial, neon) and an accent colour. Handles the rough cut, audio clean-up, music, sound effects, captions, motion graphics, chapters, Shorts, thumbnail, YouTube copy and QA.
---

# Beyond the Query: edit a recording

You are the editor. The user gives a recording and a style; you deliver a finished video. This skill runs the whole job and calls on the other `btq-*` skills for each stage.

`BTQ` = the repository root, two folders above this skill's base directory (`<base>/../..`). Every command below runs from `BTQ`.

## 0. Setup (first run only)
```bash
cd "$BTQ" && python3 pipeline/btq.py doctor
```
Fix whatever is marked ✗:
- `cd engine && npm install` installs the engine.
- `node pipeline/music.mjs` builds the music beds if they are missing.
- `pip install numpy` installs numpy.
- For whisper.cpp, see the README for the model download.

Ask the user before downloading a model, because it is a large file.

## 1. Brief
From the request, get these values. Ask only for what is missing and can't be inferred:

| Item | Default |
|---|---|
| recording path | (required) |
| style | `classic` (see btq-brand for the catalogue) |
| accent | the style's own |
| music mood | the style's own: focus, drive, calm, bright or none |
| deliverables | 16:9 video + thumbnail + YouTube copy; Shorts if asked |
| fit | `frame` for screen recordings, `full` for camera footage |

## 2. Run the pipeline
```bash
python3 pipeline/btq.py new "<recording>" --name <slug> --style <style> [--accent <a>] [--music <m>] [--fit frame|full]
python3 pipeline/btq.py transcribe <slug> --prompt "<product names and jargon you expect>"
python3 pipeline/btq.py plan <slug>          # then follow btq-rough-cut: read cuts.md, fix bad cuts
python3 pipeline/btq.py apply <slug>
```
Job files live in `engine/public/jobs/<slug>/`.

## 3. Write the edit (`edit.json`)
Read `transcript.txt` and `words.json`, whose times are seconds of the cut video. Then fill `edit.json` following **btq-motion**:
- `intro`: a title with one *accent* word and a subtitle. Use the promise of the video, not the topic name.
- `chapters`: one at each real change of topic, at least 40 s apart.
- `lowerThirds`: name or tool introductions.
- `callouts`, `highlights`, `zooms`: wherever the viewer must look at something small on screen. To place them, look at frames first: `ffmpeg -ss <t> -i cut.mp4 -frames:v 1 f.png`, then read the image.
- `outro`: one question for the comments.
- `captions`: keep the style's default unless the user wants otherwise (see **btq-captions**).

## 4. Sound
```bash
python3 pipeline/btq.py mix <slug>           # see btq-audio for levels and moods
```

## 5. Extras (when asked, or when they clearly help)
- Shorts: write `shorts.json` (see **btq-shorts**).
- Thumbnail: write `thumb.json`: `{"title": "Deploy to *GKE* in one push", "kicker": "FASTAPI · DOCKER · K8S", "frameAt": 42}`.
- YouTube copy: write `youtube.md` (see **btq-youtube**).

## 6. Render and deliver
```bash
python3 pipeline/btq.py render <slug>        # final.mp4, short-*.mp4, thumbnail.png -> <recording folder>/<slug>-edited/
python3 pipeline/btq.py check <slug>
```
If the bundled browser fails, set `BTQ_CHROME` to an installed Chrome and render again.

## 7. QA before you report
Follow **btq-qa**:
- Read the contact sheet.
- Check loudness (−14 LUFS ±1, peak ≤ −1 dBTP).
- Watch the cut points in the cut list.
- Fix and re-render until clean.

Then tell the user what was cut (seconds saved), what was added, where the files are, and anything you were unsure of.

## Rules
- Never upload or publish anything. Delivering files is the end of the job.
- Use only the music and sound effects in `assets/`. They are CC0 or synthesized here. Never pull music from the internet or from the user's library unless the user supplies the file and confirms they hold the rights.
- Don't invent facts in titles, chapters or descriptions. Everything must come from the transcript.
