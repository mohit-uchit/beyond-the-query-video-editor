# Beyond the Query video editor: a Claude skill

A [Claude Code](https://claude.com/claude-code) skill that turns Claude into a video editor. Give it a recording and a style; it gives back a finished, studio-quality video.

```
> edit ~/Movies/gke-demo.mp4 in the blueprint style
```

There is no app here and no pipeline to run. Claude does the editing with its own tools: ffmpeg, a transcriber and [Remotion](https://www.remotion.dev). This skill gives it the method, the brand kit, the styles, and the copyright-free music and sound effects.

![The styles](styles/img/gallery.png)

## What Claude does with your recording

1. **Keeps your voice.** Your own narration is the spine of the film. Claude cleans it lightly and tightens it: long pauses, "um"s, false starts and retakes come out. It is never replaced or generated.
2. **Rebuilds the picture.** Instead of putting stickers on a screen recording, Claude designs a scene for every idea you say:
   - Commands and code from your recording are retyped as crisp, animated screens, exactly as they were, with secrets masked.
   - Concepts become diagrams.
   - Results land with a tick.
   - Your original footage is used, framed and zoomed, where nothing else can show it.
3. **Syncs everything to your words.** Each element enters at the word that introduces it.
4. **Adds the brand and the sound.** The intro with the animated BTQ logo, chapter cards, lower thirds and an outro with end-screen space. A music bed ducked under your voice, one sound effect per visual event, and a master at −14 LUFS.
5. **Checks its work.** Contact sheets of every scene, retyped screens compared with the recording, word-sync and loudness checks.
6. **Delivers** `final.mp4`, `captions.srt`, `youtube.md` (titles, description, chapters, tags) and a thumbnail. It also makes Shorts if you ask.

## Install

```bash
git clone https://github.com/mohit-uchit/beyond-the-query-video-editor.git ~/.claude/skills/btq-video-editor
```

That's it. Claude Code picks up the skill from `~/.claude/skills/`. To use it in one project only, clone it into `<project>/.claude/skills/btq-video-editor` instead.

Claude also needs a few tools on your machine. It checks for them and tells you what's missing:

| Tool | Install (macOS) |
|---|---|
| ffmpeg | `brew install ffmpeg` |
| Node.js 18+ | `brew install node` |
| Python 3 with numpy and scipy | `pip3 install numpy scipy` |
| A transcriber: whisper.cpp with a model, or `faster-whisper` | `brew install whisper-cpp` (Claude asks before downloading a model) |
| Google Chrome | for rendering |

## Use

Tell Claude where the recording is and how it should look:

```
> edit ~/Movies/rec.mp4
> edit ~/Desktop/talk.mov in cinema style
> edit ~/Movies/k8s-demo.mp4 in isometric with a teal accent, and make 3 Shorts
> edit ~/Movies/benchmark.mp4 in datadesk, 4K
```

Claude reads [SKILL.md](SKILL.md) and follows it. It works in a folder next to your recording (`<name>-edit/`) and puts the finished files in `<name>-edited/`.

## Styles

Every style is a full motion language, not just a colour swap. Each one defines its palette, type, headline entrance, transitions, intro, chapter card, lower third, callout, how the recording is framed, and how screens and diagrams look. The specs are in [styles/](styles/).

| Style | Intro | Recording frame | Chapter card |
|---|---|---|---|
| **swiss**: grid, signal red, hard wipes, giant numerals | ![](styles/img/swiss-intro.png) | ![](styles/img/swiss-frame.png) | ![](styles/img/swiss-chapter.png) |
| **blueprint**: line work that draws itself, dimension lines, title block | ![](styles/img/blueprint-intro.png) | ![](styles/img/blueprint-frame.png) | ![](styles/img/blueprint-chapter.png) |
| **stage**: true black, type resolving from blur, 3D tilt-in | ![](styles/img/stage-intro.png) | ![](styles/img/stage-frame.png) | ![](styles/img/stage-chapter.png) |
| **datadesk**: newsroom charts that draw, orange annotations | ![](styles/img/datadesk-intro.png) | ![](styles/img/datadesk-frame.png) | ![](styles/img/datadesk-chapter.png) |
| **isometric**: 2.5D slabs that drop in, extruded tiles, flip-up words | ![](styles/img/isometric-intro.png) | ![](styles/img/isometric-frame.png) | ![](styles/img/isometric-chapter.png) |
| **cinema**: documentary, grain, letterbox, light serif | ![](styles/img/cinema-intro.png) | ![](styles/img/cinema-frame.png) | ![](styles/img/cinema-chapter.png) |
| **classic**: the house look, paper, ink, violet, rising words | ![](styles/img/classic-intro.png) | ![](styles/img/classic-frame.png) | ![](styles/img/classic-chapter.png) |
| **terminal**: all monospace, green prompt, typed titles | ![](styles/img/terminal-intro.png) | ![](styles/img/terminal-frame.png) | ![](styles/img/terminal-chapter.png) |
| **minimal**: white, black, one accent, quiet fades | ![](styles/img/minimal-intro.png) | ![](styles/img/minimal-frame.png) | ![](styles/img/minimal-chapter.png) |
| **bold**: heavy type, yellow boxes, for Shorts | ![](styles/img/bold-intro.png) | ![](styles/img/bold-frame.png) | ![](styles/img/bold-chapter.png) |
| **editorial**: cream paper, serif, red rule | ![](styles/img/editorial-intro.png) | ![](styles/img/editorial-frame.png) | ![](styles/img/editorial-chapter.png) |

The images show each style's cards over a stand-in screen. In a real edit, the scenes are rebuilt from your recording.

### Accent colours

Any style takes an accent: `violet`, `blue`, `green`, `gold`, `red`, `cyan`, `pink`, `orange`, `teal`, `yellow`, or a hex value.

![Accent colours](styles/img/accents.png)

### Shorts and thumbnails

| Short, bold | Short, classic | Thumbnails |
|---|---|---|
| ![](styles/img/short-bold.png) | ![](styles/img/short-classic.png) | ![](styles/img/thumb-swiss.png) ![](styles/img/thumb-blueprint.png) ![](styles/img/thumb-stage.png) ![](styles/img/thumb-cinema.png) |

## Music and sound

Everything is copyright-free and safe for monetised YouTube:
- **Music**: four original beds, `focus`, `drive`, `calm` and `bright`. They are synthesised note by note in [assets/music/make-music.mjs](assets/music/make-music.mjs) and released as CC0.
- **Sound effects**: 24 interface sounds from CC0 packs by Kenney and OpenGameArt contributors.

Sources and licences are in [LICENSE-ASSETS.md](LICENSE-ASSETS.md). Claude never downloads music. It uses other tracks only if you supply the file and hold the rights.

## Brand kit

[brand/BRAND.md](brand/BRAND.md) holds the logo rules, colours, type, motion, sound and voice of Beyond the Query. [brand/Mark.tsx](brand/Mark.tsx) is the animated logo as a self-contained Remotion component.

| Ink | Violet | Blue | Paper | Green | Red | Gold |
|---|---|---|---|---|---|---|
| `#0E0B3D` | `#6A1FE0` | `#1F5BF0` | `#F6F5FA` | `#138A52` | `#D43D2A` | `#F2B134` |

## What's inside

```
SKILL.md        the editing method Claude follows
styles/         11 style specs + preview images
references/     how to do each stage: setup, transcribe and cut, scenes, motion (2D/3D), audio, captions, Shorts, YouTube, QA
brand/          brand kit, logos, the animated logo component
assets/music/   CC0 music beds (+ the generator)
assets/sfx/     CC0 sound effects
```

## Licence

The skill text and code are MIT. The sound effects and music are CC0. The Beyond the Query name and logo belong to the channel, so swap in your own if you use this for another brand. See [LICENSE](LICENSE) and [LICENSE-ASSETS.md](LICENSE-ASSETS.md).
