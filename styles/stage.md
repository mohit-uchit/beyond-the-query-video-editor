# Stage (`stage`)

A keynote stage: true black, large calm type that resolves from soft focus, and plenty of space. The recording and screens arrive with a slow 3D tilt. For launches, announcements and big results.

| Intro | Frame | Chapter |
|---|---|---|
| ![](img/stage-intro.png) | ![](img/stage-frame.png) | ![](img/stage-chapter.png) |

## Tokens
| Token | Value |
|---|---|
| background | `#000000`; alternate scenes `#0B0B0C` |
| surface | `#1A1A1C` (cards, screens); plates `rgba(20,20,22,.78)` |
| text / muted | `#F5F5F7` / `#8E8E93` |
| accent | `#7EA6FF` (soft blue), used sparingly on one word |
| success / failure | `#5FD38D` / `#FF6B5E` |
| display | Inter 700, tracking −0.04em, often centred, 96–120 px for statements |
| body | Inter 500–600 |
| radius / shadow | 22 / `0 50px 120px -40px #000` |

## Motion
- **Headline**: `blur`. Each word resolves from 16 px blur and 106% scale over 1.0 s, with a 1.6 × 55 ms stagger.
- **Pace**: slower than other styles. Entrances run 0.8–1.8 s with `out`, and holds are longer. One thing on screen at a time.
- **3D tilt-in** for screens and the recording: `perspective(2400px) rotateX(24°→0) translateY(140→0) scale(.84→1)` over 1.8 s, origin bottom centre, with opacity over the first 0.5 s.
- **Statement scenes**: a single centred sentence at 110 px on black, with a slow push of the whole scene (scale 1 → 1.035 over the scene).
- **Transitions**: soft cross-fades through black (0.6 s) and `zoom` for reveals. No hard pushes.
- **Numbers**: big count-ups (200+ px, tabular figures) for results.

## Cards
- **Intro**: Black. The mark (white, no nodes) blurs in at top centre. The title is centred at 112 px with the `blur` entrance, the subtitle centred and muted. "Beyond the Query" sits small at the bottom centre. The whole scene pushes in slowly.
- **Chapter**: Black at 94%. "Chapter 3" in muted Inter 600, 30 px, centred; the title centred at 104 px (`blur`).
- **Lower third**: A dark plate (radius 18) with a 3 px white left edge, the title at 44 px and a muted subtitle.
- **Callout**: A thin white ring (3 px) and a white pill label with black Inter 600 text. The label resolves from blur.
- **Recording frame**: Radius 22 with a deep shadow. It uses the tilt-in on entry and nothing else around it.
- **Screens**: Dark `#1A1A1C` windows (radius 18) with a muted title bar. Syntax: keywords `#7EA6FF`, strings `#F2C27B`, comments `#6E6E73`.
- **Diagrams**: Dark rounded cards with white labels and 2 px white 60% wires. The active node gets a white border.

Captions `line` on `rgba(28,28,30,.82)`. Music `calm`. Effects: few and soft (whoosh on reveals, confirm on results).

**Don't**: use glows, coloured gradients, more than one accent word per screen, busy layouts, or fast cuts.
