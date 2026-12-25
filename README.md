# Beyond the Query: video editor

Give Claude a raw recording and a style. It gives you back a finished, on-brand video.

```
> edit ~/Movies/gke-demo.mp4 in the terminal style with a cyan accent, and make two Shorts
```

This repository is a set of [Claude Code](https://claude.com/claude-code) skills with a rendering engine behind them. Claude reads your transcript, decides the cuts and writes the motion graphics. The pipeline does the audio work and renders the result with [Remotion](https://www.remotion.dev) and ffmpeg.

![The 8 styles](docs/styles/gallery.png)

## What you get

From one recording, in `<recording folder>/<name>-edited/`:

| File | What it is |
|---|---|
| `final.mp4` | 1920×1080, 30 fps: animated intro, the cut recording, chapter cards, lower thirds, callouts, zooms, captions, progress bar, end screen |
| `short-1.mp4`, ... | 1080×1920 Shorts or Reels, 15 to 60 s, with a hook title and big captions |
| `thumbnail.png` | 1280×720 YouTube thumbnail in the same style |
| `captions.srt` | Subtitles timed to `final.mp4`, for upload |
| `youtube.md` | Title options, description, chapter timestamps, tags, pinned comment |

What the edit does:

- **Rough cut.** Shortens long pauses, removes filler words ("um", "uh") and retakes. You approve the cut list before anything is cut.
- **Audio.** High-pass, de-noise and compression on the voice. A music bed that ducks under speech. UI sound effects on every card and callout. Mastered to -14 LUFS and -1 dBTP, which is YouTube's target.
- **Motion graphics.** An intro, chapter cards, lower thirds, callouts, highlight boxes and smooth punch-in zooms, all in the chosen style.
- **Captions.** Word-accurate, in one of four modes: karaoke, pop, line or off.
- **QA.** Loudness and peak check, a black-frame scan and a contact sheet that Claude looks at before it delivers.

## Styles

Pick a style by name. Each one sets the background, type, card animation, caption mode and music mood. You can override any of them.

| Style | Look | Captions | Music |
|---|---|---|---|
| `classic` | The house look: paper white, ink type, violet accent. Words rise from behind a line. | karaoke | focus |
| `midnight` | Deep ink with a violet-to-blue glow. Night mode and AI topics. | karaoke | focus |
| `terminal` | Near-black and monospace, with a green prompt. Titles are typed. CLI and DevOps videos. | line | drive |
| `aurora` | Blue-to-violet gradient, frosted glass cards, warm highlight. Launches and explainers. | pop | bright |
| `minimal` | White, black and one accent. Quiet fades. Long talks and courses. | line | calm |
| `bold` | Heavy type on black with yellow highlight boxes. Shorts and hooks. | pop | drive |
| `editorial` | Cream paper, serif headlines, a red rule. Deep dives and opinion. | line | calm |
| `neon` | Black with cyan and magenta glow. Gaming, hacking, late-night builds. | karaoke | drive |

### What each style looks like

Each row shows the frame around your recording, the intro card and a chapter card.

| | Frame | Intro | Chapter |
|---|---|---|---|
| **classic** | ![](docs/styles/classic-frame.png) | ![](docs/styles/classic-intro.png) | ![](docs/styles/classic-chapter.png) |
| **midnight** | ![](docs/styles/midnight-frame.png) | ![](docs/styles/midnight-intro.png) | ![](docs/styles/midnight-chapter.png) |
| **terminal** | ![](docs/styles/terminal-frame.png) | ![](docs/styles/terminal-intro.png) | ![](docs/styles/terminal-chapter.png) |
| **aurora** | ![](docs/styles/aurora-frame.png) | ![](docs/styles/aurora-intro.png) | ![](docs/styles/aurora-chapter.png) |
| **minimal** | ![](docs/styles/minimal-frame.png) | ![](docs/styles/minimal-intro.png) | ![](docs/styles/minimal-chapter.png) |
| **bold** | ![](docs/styles/bold-frame.png) | ![](docs/styles/bold-intro.png) | ![](docs/styles/bold-chapter.png) |
| **editorial** | ![](docs/styles/editorial-frame.png) | ![](docs/styles/editorial-intro.png) | ![](docs/styles/editorial-chapter.png) |
| **neon** | ![](docs/styles/neon-frame.png) | ![](docs/styles/neon-intro.png) | ![](docs/styles/neon-chapter.png) |

### Accent colours

Any style takes any accent: `violet`, `blue`, `green`, `gold`, `red`, `cyan`, `pink`, `orange`, `teal`, `yellow`, or a hex value such as `#FF7A00`. Text on the accent switches between black and white automatically so it stays readable.

![Accent colours on the midnight style](docs/accents.png)

### Shorts and thumbnails

Shorts come in two layouts. `stack` keeps the full 16:9 frame in the middle with the hook above and captions below. `crop` fills the 9:16 screen. Thumbnails take a frame from your video and put the title on top.

| Short, `bold`, stack | Short, `classic`, stack | Thumbnails: classic, bold, aurora |
|---|---|---|
| ![](docs/short-bold.png) | ![](docs/short-classic.png) | ![](docs/thumb-classic.png) ![](docs/thumb-bold.png) ![](docs/thumb-aurora.png) |

## Install

### 1. Requirements

| Tool | Why | Install (macOS) |
|---|---|---|
| ffmpeg | Cutting, audio, encoding | `brew install ffmpeg` |
| Node.js 18+ | The Remotion engine | `brew install node` |
| Python 3.9+ with numpy | The pipeline | `pip3 install numpy` |
| A Whisper transcriber | Word timings | One of the three options below |
| Google Chrome (recommended) | Rendering | Already installed on most machines |

Transcription: pick one.

- **whisper.cpp**, fastest on a Mac: `brew install whisper-cpp`, then download a model (about 140 MB):
  ```bash
  mkdir -p ~/.cache/btq
  curl -L -o ~/.cache/btq/ggml-base.en.bin https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-base.en.bin
  ```
  `ggml-small.en.bin` in the same folder is more accurate. For other languages, or a model stored elsewhere, set `BTQ_WHISPER_MODEL=/path/to/model.bin` (for example `ggml-small.bin`).
- **faster-whisper**: `pip3 install faster-whisper`
- **openai-whisper**: `pip3 install openai-whisper`

### 2. Get the skills

As a Claude Code plugin:

```
/plugin marketplace add mohit-uchit/beyond-the-query-video-editor
/plugin install btq-video-editor@beyond-the-query
```

Or clone the repo and open Claude Code inside it. The skills in `skills/` load from there:

```bash
git clone https://github.com/mohit-uchit/beyond-the-query-video-editor.git
cd beyond-the-query-video-editor
```

### 3. Set up the engine

```bash
cd engine && npm install && cd ..
python3 pipeline/btq.py doctor
```

`doctor` checks every requirement and tells you what is missing.

If rendering crashes with a headless-browser error, point Remotion at your installed Chrome:

```bash
export BTQ_CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
```

## Use it

### With Claude (recommended)

Tell Claude where the recording is, and how you want it to look:

```
> edit ~/Movies/rec.mp4
> edit ~/Desktop/talk.mov in editorial style, calm music, no captions
> edit ~/Movies/demo.mp4 in neon with a pink accent and make 3 Shorts
> edit ~/Movies/cam.mp4 in aurora, it's camera footage so make it full screen
```

Claude runs the `btq-edit` skill. It will:

1. Transcribe the recording and show you the cut list (pauses, fillers, retakes) for approval.
2. Cut, clean the audio and write the edit: intro, chapters, lower thirds, callouts and zooms placed where they help.
3. Mix the voice with the music and sound effects, and master the result.
4. Render, then check the result: watch a contact sheet, measure loudness, scan for black frames.
5. Deliver the files next to your recording and tell you where they are.

### By hand

Every step is a command, so you can run the pipeline yourself:

```bash
python3 pipeline/btq.py new ~/Movies/rec.mp4 --name my-video --style terminal --accent cyan
python3 pipeline/btq.py transcribe my-video --prompt "Kubernetes, FastAPI, GKE"
python3 pipeline/btq.py plan my-video        # writes cuts.md: review it, edit cuts.json if needed
python3 pipeline/btq.py apply my-video       # cut.mp4, words.json, and a starter edit.json
#   now fill in edit.json (see examples/edit.example.json)
python3 pipeline/btq.py mix my-video         # voice + music + sfx, mastered to -14 LUFS
python3 pipeline/btq.py render my-video      # final.mp4, Shorts, thumbnail, captions.srt
python3 pipeline/btq.py check my-video       # loudness, peaks, black frames, contact sheet
```

The job's working files are in `engine/public/jobs/<name>/`. To see and scrub the edit live, run `cd engine && npm run studio`.

Useful options:

| Command | Option | Default |
|---|---|---|
| `new` | `--style`, `--accent`, `--music focus\|drive\|calm\|bright\|none`, `--fit frame\|full` | `classic`, the style's own, the style's own, `frame` |
| `transcribe` | `--backend whisper-cli\|faster-whisper\|openai-whisper`, `--model`, `--language`, `--prompt` | first one found |
| `plan` | `--gap` (pauses longer than this get shortened), `--keep` (seconds of pause to keep), `--no-fillers`, `--no-retakes` | 0.6 s, 0.28 s |
| `apply` | `--no-denoise` | denoise on |
| `mix` | `--music`, `--lufs` | style's mood, -14 |
| `render` | `--what edit\|shorts\|thumb\|all`, `--out <folder>` | all, next to the recording |

### The edit file

All motion graphics live in one JSON file. Times are seconds of the cut video, and positions are fractions of the frame (0 to 1). Wrap one word in `*stars*` to put it in the accent colour.

```json
{
  "style": "terminal",
  "accent": "cyan",
  "intro":   { "title": "Ship an ML model to *Kubernetes*", "subtitle": "FastAPI, Docker and GitHub Actions" },
  "chapters": [{ "t": 42.0, "title": "Test the *API* locally" }],
  "lowerThirds": [{ "t": 0.5, "title": "Beyond the *Query*", "subtitle": "Data, Engineering, AI" }],
  "callouts":   [{ "t": 58.0, "text": "Health check", "x": 0.36, "y": 0.79 }],
  "highlights": [{ "t": 75.2, "x": 0.12, "y": 0.30, "w": 0.40, "h": 0.08, "label": "loads once" }],
  "zooms":      [{ "t": 140.0, "dur": 3.5, "x": 0.5, "y": 0.6, "scale": 1.4 }],
  "outro":   { "cta": "Which check would you add before the next release?" }
}
```

Full examples: [edit](examples/edit.example.json), [Shorts](examples/shorts.example.json), [thumbnail](examples/thumb.example.json). Put `shorts.json` and `thumb.json` in the job folder next to `edit.json`.

## Music and sound

Everything here is copyright-free and safe for monetised YouTube. Nothing will get a Content ID claim.

- **Music.** Four original beds, synthesised note by note in [pipeline/music.mjs](pipeline/music.mjs) and released as CC0: `focus` (88 BPM, steady), `drive` (118 BPM, energetic), `calm` (72 BPM, soft), `bright` (108 BPM, upbeat). Each one loops seamlessly under a video of any length.
- **Sound effects.** 24 UI sounds (clicks, pops, swishes, whooshes, confirms) from CC0 packs by Kenney and OpenGameArt contributors.

Sources and licences: [LICENSE-ASSETS.md](LICENSE-ASSETS.md).

## Brand kit

[assets/brand/BRAND.md](assets/brand/BRAND.md) has the full Beyond the Query brand: logo files and rules, the colour palette, type, motion and sound rules, and voice.

| Ink | Violet | Blue | Paper | Green | Red | Gold |
|---|---|---|---|---|---|---|
| `#0E0B3D` | `#6A1FE0` | `#1F5BF0` | `#F6F5FA` | `#138A52` | `#D43D2A` | `#F2B134` |

Tagline: **Data, Engineering, AI**.

## The skills

| Skill | Does |
|---|---|
| [btq-edit](skills/btq-edit/SKILL.md) | Runs the whole job from recording to delivery, calling the skills below |
| [btq-rough-cut](skills/btq-rough-cut/SKILL.md) | Transcript-driven cut: pauses, fillers, retakes, plus a review of every cut |
| [btq-audio](skills/btq-audio/SKILL.md) | Voice clean-up, music choice, ducking, sound-effect placement, mastering |
| [btq-motion](skills/btq-motion/SKILL.md) | Writes the intro, chapters, lower thirds, callouts, highlights and zooms |
| [btq-captions](skills/btq-captions/SKILL.md) | Caption modes, line breaking, the SRT sidecar |
| [btq-shorts](skills/btq-shorts/SKILL.md) | Finds self-contained moments and cuts 9:16 Shorts with a hook |
| [btq-youtube](skills/btq-youtube/SKILL.md) | Title, description, chapters, tags, pinned comment, thumbnail text |
| [btq-brand](skills/btq-brand/SKILL.md) | The brand kit and the style catalogue |
| [btq-qa](skills/btq-qa/SKILL.md) | The pre-delivery checks |

## Layout

```
.claude-plugin/     plugin and marketplace manifests
skills/             the Claude Code skills
pipeline/btq.py     the command-line pipeline (transcribe, cut, mix, render, check)
pipeline/music.mjs  the music synthesiser
engine/             the Remotion project: styles, cards, captions, compositions
assets/brand/       logo files and BRAND.md
assets/music/       the music beds (mp3)
assets/sfx/         the sound effects (wav)
docs/               the preview images in this README
examples/           sample edit, Shorts and thumbnail files
```

To rebuild the preview images after changing a style: `cd engine && npm run styles`.

## Licence

The code is MIT. The sound effects and music are CC0. The Beyond the Query name and logo belong to the channel, so swap in your own if you use this for another brand. Details are in [LICENSE](LICENSE) and [LICENSE-ASSETS.md](LICENSE-ASSETS.md).
