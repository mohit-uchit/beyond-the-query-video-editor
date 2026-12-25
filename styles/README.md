# Styles

Read the file for the style the user asked for and implement it exactly. Each file gives the tokens (colours, type, radius), the motion language (headline entrance, transitions, signature moves) and how the intro, chapter cards, lower thirds, callouts, recording frame, screens and diagrams look.

![All styles](img/gallery.png)

| id | Look | Good for | Captions | Music |
|---|---|---|---|---|
| [`swiss`](swiss.md) | Off-white, black grotesk, signal red, 12-column grid, hard wipes, giant numerals | explainers, system overviews | line | focus |
| [`blueprint`](blueprint.md) | Blueprint blue, hairline grid, white line work that draws itself, dimension lines | architecture, system design, data pipelines | line | focus |
| [`stage`](stage.md) | True black, big calm type resolving from blur, 3D tilt-in of screens | launches, announcements, results | line | calm |
| [`datadesk`](datadesk.md) | Newsroom data graphics: navy on cool paper, orange annotations, charts that draw | benchmarks, numbers, before/after | line | focus |
| [`isometric`](isometric.md) | 2.5D warm grey, dot grid, extruded tiles, slab stacks, flip-up words | layers, architecture, data flow | karaoke | bright |
| [`cinema`](cinema.md) | Documentary: charcoal, grain, letterbox, light serif, amber | stories, case studies, post-mortems | line | calm |
| [`classic`](classic.md) | The house look: paper, ink, violet, pastel scenes, rising words | default; tutorials | karaoke | focus |
| [`terminal`](terminal.md) | Near-black, all monospace, green prompt, typed titles | CLI, DevOps | line | drive |
| [`minimal`](minimal.md) | White, black, one accent, quiet fades | courses, long talks | line | calm |
| [`bold`](bold.md) | Heavy type on black, yellow boxes, one word at a time | Shorts, hooks | pop | drive |
| [`editorial`](editorial.md) | Cream paper, serif headlines, red rule | deep dives, opinion | line | calm |

## Picking
- If the user names none, use `classic`.
- Suggest `terminal` for recordings that are mostly a terminal, `blueprint` or `isometric` for architecture, `datadesk` when the talk is about numbers, `stage` for a launch, `cinema` for a story, and `bold` for Shorts.
- Use one style per film.

## Accent colours
Any style takes an accent override: `violet #6A1FE0`, `blue #1F5BF0`, `green #138A52`, `gold #F2B134`, `red #D43D2A`, `cyan #00C2E0`, `pink #FF3E9A`, `orange #FF7A1A`, `teal #14B8A6`, `yellow #FFD23F`, or any hex. Replace the style's accent with it everywhere the style uses its accent. Text on an accent fill is `#111111` when the accent's luminance (0.299R + 0.587G + 0.114B) / 255 is above 0.6, and white otherwise.

![Accents on the stage style](img/accents.png)

## Shorts and thumbnails
| Short (bold) | Short (classic) | Thumbnails |
|---|---|---|
| ![](img/short-bold.png) | ![](img/short-classic.png) | ![](img/thumb-swiss.png) ![](img/thumb-blueprint.png) ![](img/thumb-stage.png) ![](img/thumb-cinema.png) |

## Making a new style
Write `styles/<id>.md` in the same shape: tokens, motion, cards, captions, music and "don't". Use open-licence fonts only. Prefer restraint: one accent, flat surfaces, motion with a reason. Neon glows, purple gradients and glassmorphism read as generic and are not used here.
