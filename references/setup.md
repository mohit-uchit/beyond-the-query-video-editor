# Setup

## Tools

| Tool | Check | Install (macOS) |
|---|---|---|
| ffmpeg, ffprobe | `ffmpeg -version` | `brew install ffmpeg` |
| Node.js 18+ | `node -v` | `brew install node` |
| Python 3 with numpy and scipy | `python3 -c "import numpy, scipy"` | `pip3 install numpy scipy` |
| A word-level transcriber | see below | see below |
| Google Chrome | for Remotion rendering | already installed on most machines |

Transcriber, in order of preference:
1. **whisper.cpp**: `brew install whisper-cpp`, plus a model. `ggml-small.en.bin` (about 470 MB) is accurate for English tech talk, and `ggml-base.en.bin` (about 140 MB) is faster. Download from `https://huggingface.co/ggerganov/whisper.cpp/resolve/main/<model>` into `~/.cache/whisper/`. Use a non-`.en` model for other languages. **Ask the user before downloading.**
2. `pip3 install faster-whisper`
3. `pip3 install openai-whisper`

## Workspace

```
<recording folder>/<name>-edit/
  source/        raw.wav (48 kHz), frames/, words.json, transcript.txt
  film/          the Remotion project
    public/      voice.wav, music.mp3, sfx/*.wav, mix.wav
    src/         Root.tsx, Film.tsx, scenes.tsx, ui.tsx, theme.ts, time.ts, Mark.tsx, edl.json, words.json
  beats.md       the scene plan
```

Make the Remotion project by hand. It's small and you control it:

```bash
mkdir -p film/src film/public && cd film
npm init -y >/dev/null
npm i remotion@4 @remotion/cli@4 @remotion/google-fonts@4 react@19 react-dom@19
npm i -D typescript @types/react
cp "$SKILL/brand/Mark.tsx" src/
```

`src/index.ts` calls `registerRoot(Root)`. `Root.tsx` registers one `<Composition id="Film" width={1920} height={1080} fps={30} durationInFrames={...} />`. Add `<Still>` compositions for the thumbnail and a `Short` composition if Shorts are asked for.

Fonts: `import { loadFont } from "@remotion/google-fonts/Inter"` and the like. Use the families named in the style file: Inter, Space Grotesk, JetBrains Mono, Fraunces, Archivo Black. Never copy font files from the system.

## Render commands

```bash
npx remotion still src/index.ts Film out/f.png --frame=450 --scale=0.5          # look at one moment
npx remotion render src/index.ts Film out/part.mp4 --frames=900-1200            # a segment
npx remotion render src/index.ts Film out/final-video.mp4 --crf=16 --concurrency=4   # the film, picture only
```

If rendering crashes with a headless-shell error, add `--browser-executable "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"`.

Render the picture with the `<Audio src={staticFile("mix.wav")} />` included. Alternatively, render it silent and mux afterwards:
`ffmpeg -i final-video.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -shortest final.mp4`.
