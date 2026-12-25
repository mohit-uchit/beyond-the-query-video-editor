# Blueprint (`blueprint`)

An engineering drawing: blueprint blue, a hairline grid, and white line work that draws itself. It has dimension lines, crop marks and a title block. Made for architecture, system design and data pipelines.

| Intro | Frame | Chapter |
|---|---|---|
| ![](img/blueprint-intro.png) | ![](img/blueprint-frame.png) | ![](img/blueprint-chapter.png) |

## Tokens
| Token | Value |
|---|---|
| background | `#123A5C` + grid: 40 px lines at 5% white, 200 px lines at 11% white |
| panel | `#143F63`; label plates `rgba(18,58,92,.94)` |
| text / muted | `#EEF4F9` / `#A3BBD0` |
| line work | `rgba(238,244,249,.75–.9)`, 1.5–2 px, square caps |
| accent | `#F2B134` (gold), for accent words, arrows and labels |
| success / failure | `#5FD39A` / `#FF7A6B` |
| display | Space Grotesk 700, tracking −0.02em |
| labels | JetBrains Mono 700, UPPERCASE, letter-spacing 0.12–0.2em, 15–26 px |
| radius / border | 0 / `1.5px solid rgba(238,244,249,.75)` |

## Motion
- **Headline**: `wipe`.
- **Everything else is drawn.** Rectangles, wires, arrows, circles and dimension lines appear by stroke (`pathLength=1`, dashoffset 1→0) over 0.4–0.7 s, in the order a draughtsman would draw them. Labels fade in after their outline.
- **Transitions**: `push` (with the grid continuous across scenes, so move the content and not the background) and `up`.
- **Signature**: a pipeline of outlined boxes with gold arrows, drawn step by step as the speaker names each stage.

## Cards
- **Intro**: The mark (white ink) top left. The title at 92 px with the subtitle in mono 30 px. On the right, four outlined boxes (INGEST → TRANSFORM → TRAIN → SERVE, or the video's own stages) draw in sequence, joined by gold arrows, with mono step numbers `01–04`. A dimension line draws under the title, and the tagline sits in gold mono caps at the bottom.
- **Chapter**: The background re-covers the screen (95%). A detail bubble (a circle, r 130) draws at left with the number inside in Space Grotesk 110 px. A horizontal line draws out to the right. Above the line sits `SECTION 03 · DETAIL` in gold mono; below it, the title at 80 px.
- **Lower third**: A gold mono tag `NOTE` above an outlined plate; the title, then the subtitle in mono. It reveals by a left-to-right wipe.
- **Callout**: A gold crosshair circle (r 24 plus four ticks) on the point. A white leader angles up, then runs horizontal. The label is in gold mono caps in an outlined plate.
- **Recording frame**: Crop marks at the four corners, a dimension line with arrowheads above (labelled with the source resolution) and one down the left side. A title block bottom right reads `BEYOND THE QUERY / DATA · ENGINEERING · AI | DWG BTQ-01`. All of it draws in over 1.2 s.
- **Screens**: Dark navy panels (`#0E2E4A`) with outlined borders and a mono title bar. Syntax: keywords gold, strings `#9AD1F5`, comments `#7F9BB3`.
- **Diagrams**: Outlined boxes with labels in mono caps, arrows with open heads, and dimension-style annotations. No fills except a gold fill on the active node.

Captions `line` on `rgba(9,32,52,.88)`, with the highlight gold. Music `focus`. Effects: soft clicks, key taps, select.

**Don't**: use photos, gradients, drop shadows, glows, or filled shapes everywhere. Lines must stay thin and precise.
