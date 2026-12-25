# Captions

Captions come from `words.json` mapped to film time with `T()`. Fillers that were cut are never captioned.

## Modes
| Mode | Look | Use |
|---|---|---|
| `karaoke` | A short line on a plate; the spoken word turns to the style's caption highlight colour. | tutorials, talking heads |
| `pop` | One word at a time, large, springing in; capitalised terms get an accent box. | Shorts, hooks |
| `line` | A plain line on a dark plate. | courses, long talks |
| `off` | None burned in; upload the SRT instead. | Scenes full of on-screen text (rebuilt films usually) |

Each style file names its default. **In a rebuilt film where the headline and notes already tell the story, prefer `off` for the 16:9 film and always deliver `captions.srt`.** Burned-in captions suit talking-head stretches and Shorts.

## Lines
- Use at most about 38 characters per line (20 in Shorts), and break at punctuation or at pauses over 0.55 s.
- Show a line from 50 ms before its first word to about 0.35 s after its last.
- Place captions in the bottom safe area (y ≈ 905–960 at 1080p). Never cover the thing being discussed; move the captions or drop them for that scene.

## Accuracy
Before writing captions, fix misheard names, numbers and identifiers in `words.json` (see `transcribe-and-cut.md`). Spot-check five lines against the audio.

## SRT sidecar
Write `captions.srt` in **film time**, including the intro offset and chapter-card gaps, so it matches `final.mp4`:
```
1
00:00:05,120 --> 00:00:07,840
Start from the registered model.
```
Tell the user to upload it to YouTube as subtitles.
