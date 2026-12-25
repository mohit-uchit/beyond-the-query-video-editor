---
name: btq-video-editor
description: Edit a raw screen or camera recording into a finished, high-quality Beyond the Query video in a chosen style. The speaker's own voice is kept and tightened, and the picture is rebuilt as motion graphics synced to every sentence. Use when the user gives a video or recording path and asks to edit it, often naming a style (swiss, blueprint, stage, datadesk, isometric, cinema, classic, terminal, minimal, bold, editorial) and an accent colour. Covers voice clean-up and cutting, scene design, 2D/3D motion, copyright-free music and sound effects, captions, chapters, Shorts, thumbnail, YouTube copy and QA.
---

# Beyond the Query video editor

The user gives you a recording and a style. You are the editor, the motion designer and the sound mixer. You deliver a finished video at the quality of a studio-made explainer.

**The method in one paragraph.** Keep the speaker's real voice, cleaned and tightened, as the spine of the film. Don't just put overlays on the recording. Rebuild the picture scene by scene, one scene for each idea the speaker says:

- Retype the commands, code and output from the recording as crisp, animated screens.
- Draw the concepts as diagrams.
- Show the result as it lands.

Use the original footage only where nothing else can show it, such as a live GUI demo, and frame it in the style when you do. Every element enters at the word that introduces it.

Paths below are relative to this skill's base directory. Call it `SKILL/`.

## What's in this skill

| Path | Use |
|---|---|
| `styles/<id>.md` | The style you were asked for: tokens, type, motion language, transitions, cards. Read it before designing anything. |
| `styles/README.md` | The catalogue and how to pick. Previews are in `styles/img/`. |
| `brand/BRAND.md`, `brand/Mark.tsx` | The brand kit and the animated logo as a component. Copy `Mark.tsx` into the project; never redraw the logo. |
| `assets/music/*.mp3` | Four CC0 music beds: focus, drive, calm, bright. |
| `assets/sfx/*.wav` | 24 CC0 interface sounds. |
| `references/*.md` | How to do each stage well. Read the one for the stage you are on. |

## Workflow

### 0. Brief
From the request, settle these values. Ask only for what you can't infer.

| Item | Default |
|---|---|
| recording | required |
| style, accent | `classic`, the style's own accent |
| deliverables | 16:9 film + `captions.srt` + `youtube.md` + thumbnail; Shorts only if asked |
| resolution | 1920×1080 at 30 fps; 3840×2160 if the source is 4K or the user asks |

### 1. Set up a workspace
Create `<recording folder>/<name>-edit/`, and never write inside `SKILL/`. In it, make a fresh Remotion project and copy in `SKILL/brand/Mark.tsx`, the music bed and the sound effects you'll use. Details are in `references/setup.md`. If a tool is missing, say exactly what to install. Ask before downloading anything large, such as a Whisper model.

### 2. Listen and look
- Probe the file, extract the audio at 48 kHz, and measure its noise floor and loudness.
- Transcribe with **word-level timestamps**. Pass a prompt that lists the names and jargon you expect. Read the whole transcript before you plan anything.
- Watch the recording through its frames. Detect scene changes, pull a frame at each one plus one every few seconds, and read the images. You need to know exactly what is on screen when each sentence is spoken: commands, code, outputs, errors, UI.

See `references/transcribe-and-cut.md`.

### 3. Edit the voice (keep it original)
The voice must stay the speaker's own. Never replace it, resynthesise it, or move words out of order.
- Shorten long pauses, remove fillers, false starts and retakes, and leave deliberate beats in.
- Put short fades at every join. Use light clean-up only: high-pass, plus gentle denoise if the noise floor calls for it.
- Write an edit list that maps every source second to film time. Leave room for the intro and for chapter cards, where the voice pauses.

Everything else syncs to this map. See `references/transcribe-and-cut.md`.

### 4. Plan the scenes (beat sheet)
Split the transcript into beats: one idea each, usually 4–12 s. For each beat, write down:
- the source time it starts;
- a short headline with one `*accent*` word;
- the visual: a retyped screen, a diagram, a concept animation, a result, or a framed recording clip;
- the moments inside the beat where things appear, as source times of the words;
- the transition into the beat.

Mark the chapters: real topic changes, 3–8 per 10 minutes. Save the plan as `beats.md` in the workspace. See `references/scenes.md`.

### 5. Build it in the style
Read `styles/<id>.md` and implement its tokens and motion language exactly:
- headline entrance, scene backgrounds and transitions;
- intro, chapter cards, lower thirds, callouts;
- how the recording is framed, the outro and the captions.

Fonts come only from `@remotion/google-fonts`, never from system font files. Sync every element to its word through the edit map. Follow `references/motion.md` for timing, easing and 2D/3D technique, and `references/scenes.md` for how screens and diagrams are built.

### 6. Sound
- Lay the style's music bed under the voice and duck it.
- Put one interface sound on each visual event that deserves one.
- Master to −14 LUFS integrated and −1 dBTP.

See `references/audio.md`.

### 7. Render
Render short stills and segments while you build. Render the full film last. If Remotion's bundled browser fails, pass `--browser-executable` with an installed Chrome.

### 8. QA (required)
Follow `references/qa.md`:
- contact sheets of every scene;
- stills at the key moments;
- word-sync checks;
- every retyped screen compared with the recording, character for character;
- secrets masked;
- loudness and black-frame checks.

Fix the problems and re-render until it is clean.

### 9. Deliver
Put these files in `<recording folder>/<name>-edited/`:
- `final.mp4`;
- `captions.srt`, from `references/captions.md`;
- `youtube.md` and `thumbnail.png`, from `references/youtube.md`;
- `short-*.mp4` if asked, from `references/shorts.md`.

Then tell the user:
- how much was cut;
- how the film is structured (scenes, chapters);
- where the files are;
- anything you were unsure of.

## Rules
- **The voice is the speaker's.** Cut and clean it, never generate or replace it. Don't change what they said.
- **Retype exactly.** Screens you rebuild must match the recording character for character. Never invent commands, output, numbers or results. If a value can't be read, show less rather than guess.
- **Mask secrets.** API keys, tokens, passwords, emails, account IDs and private URLs visible in the recording are replaced with `▒▒▒▒` in rebuilt screens and blurred in footage.
- **Copyright-free sound only.** Use the beds and effects in `assets/`. Use other music only if the user supplies the file and confirms they hold the rights. Never download music.
- **One style per film.** Shorts may use `bold`.
- **Facts come from the transcript.** Titles, chapters and descriptions say only what the video says.
- **Never upload or publish.** Delivering files ends the job.
