# Cinema (`cinema`)

Documentary. The look is charcoal, film grain, letterbox bars, a light serif and warm amber, with letter-spaced titles that settle slowly. For stories, case studies, post-mortems and interviews.

| Intro | Frame | Chapter |
|---|---|---|
| ![](img/cinema-intro.png) | ![](img/cinema-frame.png) | ![](img/cinema-chapter.png) |

## Tokens
| Token | Value |
|---|---|
| background | `#0E0D0C`; alternate scenes `#141311` |
| surface | `#181715` |
| text / muted | `#EFE9DE` / `#A0988B` |
| accent | `#E2A447` (amber) |
| success / failure | `#8FBF7A` / `#D9704F` |
| display | Fraunces 300–400, tracking −0.015em, centred for titles |
| labels | Inter 600, UPPERCASE, letter-spacing 0.22–0.5em, 22–24 px, amber or muted |
| radius | 0–2 |
| texture | grain (`feTurbulence` fractalNoise 0.85, seed = frame % 12, 11% overlay) + vignette `radial-gradient(transparent 55%, rgba(0,0,0,.55))` over the whole film |

## Motion
- **Headline**: `track`. Letters settle from +0.22em spacing while fading in over 1.6 s.
- **Pace**: slow. 1–2 s entrances, long holds, gentle pushes (scale +3% across a scene).
- **Letterbox**: bars (132 px, `#000`) slide in for the intro and chapter cards, and slide away for content.
- **Transitions**: cross-fades (0.8 s) and dips to black. Hard cuts are allowed on a beat.
- **Lower thirds and labels** behave like a documentary: a name in serif, a role in spaced caps, and a short amber rule between them.

## Cards
- **Intro**: Letterbox in. "BEYOND THE QUERY" in amber caps whose spacing tightens from 0.5em to 0.36em. The title is centred, Fraunces 300 at 112 px (`track`), followed by a 120 px amber rule and the subtitle in italic Fraunces, muted. Slow push.
- **Chapter**: A dark overlay (90%) with the bars sliding in. "PART THREE" (the number in words) in amber spaced caps, and the title centred in Fraunces 300 at 96 px.
- **Lower third**: A soft black gradient from the bottom left. The name is in Fraunces 52 px, then an amber rule that draws to 80 px, then the role in spaced caps, muted.
- **Callout**: A thin amber ring (2 px), a 1.5 px amber leader, and the label in italic Fraunces 34 px on `rgba(0,0,0,.7)`.
- **Recording frame**: Square corners and no outline. It fades in over 1.2 s. The grain and vignette sit on top.
- **Screens**: Charcoal panels `#181715` with a thin `#2A2825` border. Syntax: keywords amber, strings `#C9B48A`, comments `#6F685E`.
- **Diagrams**: Minimal. Thin warm-white lines with serif labels, and an amber active node.

Captions `line` with no plate: Fraunces at 1.08× size with a heavy soft shadow. Music `calm`. Effects: very few (a low whoosh on chapters, bong at the end).

**Don't**: use bright colours, sans-serif headlines, fast motion, or bouncy springs.
