# Beyond the Query: brand kit

**Beyond the Query** makes videos about Data, Engineering and AI. The brand should feel precise and calm, like an engineer explaining something they understand well.

## Logo

| File | Use |
|---|---|
| `btq-logo-on-light.png` | BTQ mark, transparent, for light backgrounds |
| `btq-logo-on-dark.png` | BTQ mark on Ink, for dark backgrounds |
| `btq-badge.png` | Round badge with the name and tagline (avatars, end cards, shorts) |
| `Mark.tsx` | The mark as code, self-contained for any Remotion project: `<Mark w={..} t={..} />` animates the build (strokes draw, the swoosh sweeps, the nodes connect) |

The mark has four parts: **B T Q** letterforms in Ink, a blue-violet swoosh under the B, the violet Q tail, and a node graph above the Q (data → network).

Rules:
- Keep clear space of at least the height of the T bar on every side.
- Minimum size is 90 px wide on video and 24 px in print.
- Never recolour the swoosh or the Q tail. The letterforms may switch between Ink (on light) and White (on dark).
- Don't add shadows, outlines or rotation, and don't place it on busy footage without a backing plate.

## Colour

| Name | Hex | Role |
|---|---|---|
| Ink | `#0E0B3D` | Text on light, dark backgrounds |
| Violet | `#6A1FE0` | Primary accent, one key word per headline |
| Blue | `#1F5BF0` | Secondary accent, gradient partner |
| Paper | `#F6F5FA` | Light background |
| Green | `#138A52` | Success, passing checks |
| Red | `#D43D2A` | Errors, failing checks |
| Gold | `#F2B134` | Warnings, highlights on dark |

Gradient: Blue `#1F5BF0` → Violet `#6A1FE0` → `#A33BFF`, at 135°.

Accent options for any style: `violet`, `blue`, `green`, `gold`, `red`, `cyan`, `pink`, `orange`, `teal`, `yellow`, or any `#hex`.

## Type

The channel was designed in SF Pro, which may not be redistributed. This kit uses open-licence (SIL OFL) equivalents, loaded from Google Fonts:

| Role | Font | Settings |
|---|---|---|
| Headlines | Inter 800 | tracking −0.032em, line height 1.06 |
| Body, captions | Inter 500–600 | tracking −0.018em |
| Code, labels | JetBrains Mono 500–700 | ligatures off |
| Alternates | Space Grotesk (Blueprint, Isometric), Fraunces (Editorial, Cinema), Archivo Black (Bold Pop) | |

Headlines use sentence case. Mark one or two words with `*asterisks*` to take the accent colour, for example `Deploy to *GKE*`.

## Motion

- Nothing moves linearly. Use `out` = cubic-bezier(0.16, 1, 0.3, 1) for entrances and `io` = cubic-bezier(0.65, 0, 0.2, 1) for moves.
- Words enter one after another, 55 ms apart. In the house style they rise from behind a line.
- Every cut and card has a reason: a new chapter, a new idea, or something to point at. No decorative transitions.
- Zoom in to read, zoom out to orient. Hold a zoom at least 2 seconds.

## Sound

- Voice first. Music sits 25–30 dB under speech and comes up only in gaps and on the cards.
- The music beds in `assets/music` are synthesized for this project and are free of copyright claims (CC0). The sound effects are CC0 packs from Kenney and OpenGameArt (see `LICENSE-ASSETS.md`).
- Deliver at −14 LUFS integrated with a true peak of −1 dBTP (YouTube's reference).

## Voice (titles, descriptions, on-screen text)

- Plain, specific and active. Say what the viewer will be able to do.
- Use real names: FastAPI, GKE, MLflow. Don't use "revolutionary", "game-changer" or "in today's video".
- One question at the end that invites a comment, for example "Which check would you add before the next release?".
- Tagline: **Data, Engineering, AI**.
