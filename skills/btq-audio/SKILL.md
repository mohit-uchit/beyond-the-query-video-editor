---
name: btq-audio
description: Sound for Beyond the Query videos. Covers voice clean-up, choosing a copyright-free music bed, ducking music under speech, placing UI sound effects on motion events, and mastering to YouTube loudness. Use when mixing, when the user mentions music, sound effects, levels or loudness, or when audio sounds wrong.
---

# Audio

Run `python3 pipeline/btq.py mix <slug> [--music focus|drive|calm|bright|none]` from `BTQ` (`<base>/../..`).

## Music beds (all original, CC0)
Built by `node pipeline/music.mjs`. They are synthesized here, so there are no samples and no claims. Each file loops seamlessly.

| Mood | Feel | Use for |
|---|---|---|
| focus | 88 BPM, A minor, soft pluck arp, light drums | tutorials, code walk-throughs (default for classic and midnight) |
| drive | 118 BPM, D minor, four-on-the-floor, 16th arps | DevOps, launches, terminal and bold styles, Shorts |
| calm | 72 BPM, major-7 pads and bells, no drums | talks, courses, editorial and minimal styles |
| bright | 108 BPM, C major keys, claps and shaker | announcements, the aurora style |

Never download music or use the user's library. Use other music only if the user gives the file and confirms the rights. Then copy it to `assets/music/<name>.mp3` and pass `--music <name>`. This also needs `choices` widened in btq.py.

## Ducking (defaults)
| Where | Level |
|---|---|
| under speech | `--speech-db -30` |
| in gaps longer than about 0.7 s | `--gap-db -21` |
| intro and outro cards | `--card-db -13` |

The bed follows a smoothed envelope (fast down, slow up) so it doesn't pump between sentences. It fades in over 0.4 s and out over the last 2.5 s.

If the speaker is quiet or music is distracting, lower `speech-db` to −34. For energetic Shorts, use −27.

## Sound effects (CC0, `assets/sfx`)
These are placed automatically from `edit.json`:

| Event | Sound | Level |
|---|---|---|
| intro build | whoosh + pop-soft + confirm | −20 to −26 dB |
| chapter | whoosh (0.25 s before) + glass | −20 / −26 |
| lower third | swish-2 | −25 |
| callout | pop | −26 |
| highlight | select | −28 |
| zoom | swish-1 | −29 |
| outro | bong | −24 |

Other files are available for custom cues: click, tick, confirm-big, error, toggle, drop, drop-heavy, switch, key, open, scroll, mouse-click, rollover, swish-3, swish-4. Keep effects at least 20 dB under the voice. One sound per visual event; never stack two within 0.2 s.

## Mastering
Two-pass `loudnorm` to **−14 LUFS integrated, −1 dBTP**, linear mode, 48 kHz. `check` verifies the final video. Accept ±1 LU. If the true peak is over −1, re-run `mix`.

## Voice problems
| Problem | Fix |
|---|---|
| hiss | default `afftdn` |
| hum | add `,highpass=f=120` in `apply` |
| harsh esses | add `deesser` |
| room echo | can't be fixed well; tell the user |
| clipped recording | tell the user; it can't be restored |
