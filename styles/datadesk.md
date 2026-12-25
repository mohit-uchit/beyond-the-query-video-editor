# Data Desk (`datadesk`)

Newsroom data graphics. The look is cool paper, navy type, orange annotations with leader lines, and charts that draw. It explains with evidence. For explainers with numbers, benchmarks, before/after results and cost breakdowns.

| Intro | Frame | Chapter |
|---|---|---|
| ![](img/datadesk-intro.png) | ![](img/datadesk-frame.png) | ![](img/datadesk-chapter.png) |

## Tokens
| Token | Value |
|---|---|
| background | `#ECEFF3`; alternate scenes `#FFFFFF` and `#E3E8EE` |
| surface | `#FFFFFF`, shadow `0 1px 2px rgba(15,27,45,.12), 0 18px 40px -26px rgba(15,27,45,.45)` |
| text / muted | `#0F1B2D` (navy) / `#596579` |
| accent | `#E4572E` (annotation orange) |
| data colours | primary series `#1F5BF0`, comparison `#A8B2C1`, gridlines `#C7CFDA` dashed 4/6 |
| success / failure | `#138A52` / `#C23B22` |
| display | Inter 800, tracking −0.035em, left-aligned |
| kicker | Inter 700, UPPERCASE, letter-spacing 0.14em, 20–24 px, orange, with a 16 px square |
| radius | 4 |

## Motion
- **Headline**: `fade` (opacity plus 14 px rise).
- **Charts draw.** Axes first (0.5 s), gridlines fade in, the comparison series draws, then the primary series draws over 1–1.6 s with `io`. The end point pops (spring), and its annotation leader draws before the label fades in.
- **Annotations, not legends.** Label lines directly at their ends. A thin navy leader runs from the point to a short text label.
- **Transitions**: `push` and `swap`. Keep the axis in place when only the data changes, and animate the values.
- **Signature**: a top rule (navy, 3–4 px) that draws across the full width, with an orange square at its start.

## Cards
- **Intro**: A navy rule draws across at y 168. Below it, the orange kicker `BEYOND THE QUERY · EXPLAINER`, the mark (navy) top right, the title at 96 px and the subtitle. A white chart card on the right ("Fig. 1") draws its axes, a grey comparison line and a blue primary line, with an orange end dot and a label. A footer rule carries the source line "Beyond the Query · Data, Engineering, AI". Only put real numbers in a chart if the video states them.
- **Chapter**: Light overlay (94%). The number is huge in orange Inter 800 at 250 px. A navy 5 px rule draws across, with the title below at 88 px.
- **Lower third**: A white card with a 5 px navy top border, an orange uppercase kicker (the subtitle) above, and the title in navy.
- **Callout**: An orange dot with a white ring on the point, a navy leader up and across, and a white label with an orange 5 px side border.
- **Recording frame**: Radius 4 with a soft shadow, plus a top rule with an orange square above the frame.
- **Screens**: White panels with light grey title bars. Syntax: keywords `#1F5BF0`, strings `#B4441F`, comments `#8592A3`.
- **Diagrams and charts**: Flat. Bars and lines in the data colours, values in tabular figures, and annotations in navy with orange highlights.

Captions `line` on a navy plate, with the highlight `#FFB08F`. Music `focus`. Effects: tick on data points, pop on annotations.

**Don't**: use 3D charts, pie charts with many slices, rainbow palettes, legends where a direct label fits, or invented data.
