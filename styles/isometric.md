# Isometric (`isometric`)

2.5D on warm grey with a dot grid. Solid extruded tiles, slab stacks that drop into place, and words that flip up from their baseline. Made for architecture, layers and data-flow explainers.

| Intro | Frame | Chapter |
|---|---|---|
| ![](img/isometric-intro.png) | ![](img/isometric-frame.png) | ![](img/isometric-chapter.png) |

## Tokens
| Token | Value |
|---|---|
| background | `#E7E3DA` + dots `radial-gradient(rgba(60,50,30,.14) 1.4px, transparent 1.6px)` at 28 px |
| surface | `#FFFFFF` |
| extrusion | a stack `1px 1px 0 #BDB5A6 … 10px 10px 0 #BDB5A6` + `18px 26px 40px -12px rgba(40,30,10,.28)` |
| text / muted | `#1A1A1E` / `#6A665E` |
| accent / accent 2 | `#FF5A36` (vermilion, side `#C7401F`) / `#2B59C3` (blue, side `#1E3F8A`) |
| success / failure | `#1F9D61` / `#E0442B` |
| display | Space Grotesk 700, tracking −0.03em |
| labels | Space Grotesk 700, UPPERCASE, letter-spacing 0.14em, 24 px, with a 60 px leader line |
| radius | 14 (tiles), 18 (slabs) |

## Motion
- **Headline**: `flip`. Each word hinges up `perspective(600px) rotateX(−95°→0)` from its baseline on a spring (ζ 0.62, ω 13).
- **Isometric stacks**: in a container with `rotateX(56deg) rotateZ(-45deg)` and `preserve-3d`, each slab is 14 layers at `translateZ(k·3px)`. Slabs drop from +700 px on a spring (ζ 0.6, ω 9), 0.32 s apart. Labels slide in beside them with leader lines (screen y ≈ `cy − z·0.83`).
- **Recording / screen entrance**: from isometric to flat. `perspective(4000px) rotateX(50°→0) rotateZ(−34°→0) scale(.62→1)` over 1.7 s, `io`.
- **Diagrams in isometric**: nodes as extruded tiles on the ground plane, and wires as flat paths on the same plane, with a small cube travelling along them.
- **Transitions**: `push` and `up`. The flip card is for chapters.

## Cards
- **Intro**: The mark (ink) top left and the title at 94 px (`flip`). On the right, three slabs (white, blue, vermilion) drop into a stack labelled DATA / ENGINEERING / AI, or the video's own layers. "BEYOND THE QUERY" sits in vermilion caps at the bottom.
- **Chapter**: A warm overlay (92%). A white extruded tile flips down from `rotateX(−90°)` (origin top, spring). It has a vermilion block on the left with the number in white at 130 px, and on the right "CHAPTER 03" in muted caps above the title at 80 px. Exit by flipping to 90°.
- **Lower third**: A white extruded tile with a vermilion 18 px square and the title. It hinges up from `rotateX(−80°)`.
- **Callout**: A vermilion diamond with a white ring on the point, a short ink leader, and a vermilion label with a solid darker extrusion that rises on a spring.
- **Recording frame**: Radius 14 with the extrusion shadow, entering from isometric.
- **Screens**: White windows with the extrusion and a light title bar. Syntax: keywords `#2B59C3`, strings `#C7401F`, comments `#8A857B`.

Captions `karaoke` on a `#1A1A1E` plate, with the highlight `#FF8A6E`. Music `bright`. Effects: drop and drop-heavy when slabs land, pop for tiles.

**Don't**: use perspective cameras on isometric stacks (keep them orthographic), more than three slab colours, or textures on faces.
