# Audio: voice, music, effects, master

The voice is the speaker's own (see `transcribe-and-cut.md`). This stage adds music and effects around it and masters the result.

## Music beds (`SKILL/assets/music/`, original, CC0)
Each bed loops seamlessly.

| Mood | Feel | Default for |
|---|---|---|
| `focus.mp3` | 88 BPM, A minor, soft pluck arp, light drums | classic, swiss, blueprint, datadesk; tutorials |
| `drive.mp3` | 118 BPM, D minor, steady kick, 16th arps | terminal, bold; DevOps, Shorts |
| `calm.mp3` | 72 BPM, major-7 pads and bells, no drums | stage, cinema, minimal, editorial; talks and stories |
| `bright.mp3` | 108 BPM, C major keys, claps and shaker | isometric; announcements |

`node SKILL/assets/music/make-music.mjs` regenerates them. Never download music. Use another track only if the user supplies the file and confirms they hold the rights, and credit it as its licence requires.

To loop a bed under a long film, repeat it with a 2–4 s equal-power crossfade (`sqrt` ramps) between copies.

## Ducking
Build a gain envelope at 100 Hz from the edit map:

| Where | Bed level (relative to its own peak) |
|---|---|
| under speech | about −29 dB |
| pauses longer than ~0.7 s | about −21 dB |
| intro, chapter cards, outro | −13 to −17 dB (the music carries the card) |

Smooth the envelope: fast attack (~60 ms down) and slow release (~400 ms up). Hold short gaps down so the bed doesn't pump between sentences. Fade in over 0.4 s at the start and out over the last 2.5 s.

## Sound effects (`SKILL/assets/sfx/`, CC0)
One sound per visual event, placed on the frame the event lands. Read the cue times from the same source times the scenes use.

| Event | Sound | Level vs. voice peak |
|---|---|---|
| intro build | whoosh, then pop-soft, then confirm | −20 to −26 dB |
| scene transition (push/up) | swish-1 … swish-4, varied | −27 dB |
| zoom/iris reveal | whoosh | −25 dB |
| chapter card | whoosh 0.25 s before, glass on the title | −20 / −26 dB |
| a command starts typing | key or click (once, not per character) | −30 dB |
| a node, tick or tag pops in | pop or pop-soft | −26 dB |
| success result | confirm or confirm-big | −24 dB |
| failure result | error | −24 dB |
| highlight | select | −28 dB |
| lower third | swish-2 | −25 dB |
| outro | bong | −24 dB |

Others available: tick, toggle, drop, drop-heavy, switch, open, scroll, mouse-click, rollover. Keep effects at least 20 dB under the voice. Never stack two effects within 0.2 s, and skip effects on very dense stretches.

## Mix and master
1. Sum voice + ducked bed + effects in float. Normalise the premix peak to −1 dBFS.
2. Run two-pass loudnorm to **−14 LUFS integrated, −1 dBTP**:
```bash
J=$(ffmpeg -hide_banner -i premix.wav -af loudnorm=I=-14:TP=-1.2:LRA=9:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
# feed measured_I, measured_TP, measured_LRA, measured_thresh and offset from $J into the second pass:
ffmpeg -i premix.wav -af "loudnorm=I=-14:TP=-1.2:LRA=9:measured_I=..:measured_TP=..:measured_LRA=..:measured_thresh=..:offset=..:linear=true" -ar 48000 mix.wav
ffmpeg -i mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:"
```
Accept −14 ±1 LU with a true peak at or below −1 dBTP.

## Voice problems
| Problem | Fix |
|---|---|
| hiss | `afftdn` tuned to the measured floor |
| hum | `highpass=f=120` or a notch at 50/60 Hz and harmonics |
| harsh "s" sounds | `deesser` |
| plosives | `highpass=f=90` and a short fade over the pop |
| level jumps between takes | per-segment gain matching before the master |
| room echo, clipping | Can't be fixed well. Tell the user. |
