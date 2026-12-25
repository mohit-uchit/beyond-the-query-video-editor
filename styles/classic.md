# BTQ Classic (`classic`)

The channel's house look, and the default. Paper white, ink type and a violet accent, with soft pastel scene backgrounds and words that rise from behind a line. This is the look of the Beyond the Query GKE film.

| Intro | Frame | Chapter |
|---|---|---|
| ![](img/classic-intro.png) | ![](img/classic-frame.png) | ![](img/classic-chapter.png) |

## Tokens
| Token | Value |
|---|---|
| background | Paper `#F6F5FA`; alternate scenes: lavender `#E8E1FF`, sky `#DBE7FF`; mint `#D8F1E3` for success, coral `#FFE1D8` for failure |
| surface | `#FFFFFF`, shadow `0 2px 3px rgba(14,11,61,.10), 0 34px 60px -26px rgba(14,11,61,.45)` |
| text / muted | Ink `#0E0B3D` / `#5B5880` |
| accent / accent 2 | Violet `#6A1FE0` / Blue `#1F5BF0` |
| status | Green `#138A52`, Red `#D43D2A`, Gold `#F2B134` |
| display | Inter 800, tracking −0.032em, line height 1.06 |
| body | Inter 500–600, tracking −0.018em |
| mono | JetBrains Mono 500, ligatures off |
| radius | 18 (cards, screens) |

## Motion
- **Headline**: `rise`. Each word slides up from behind its own mask, with a 55 ms stagger and `out` over 0.6 s.
- **Notes**: words turn from faint (25%) to full as they are said.
- **Screens and cards** enter from 90 px below (or the side), fading in over 0.18 s while moving over 0.75 s.
- **Pop-ins** (ticks, tags, file chips) use a spring (ζ 0.72, ω 14).
- **Transitions**: all five (`push`, `up`, `zoom`, `swap`, `none`). Alternate the pastel backgrounds between scenes.
- **Signature intro** (from the GKE film): the line `SELECT * FROM query;` types in mono. "query" grows into the wordmark while the other characters scatter into the logo's node network, the mark builds, and "Beyond the" rises beside "Query".

## Cards
- **Intro**: The mark builds (`<Mark t>`) top left, the title rises at 104 px (one violet word), the subtitle is muted, and the tagline sits in violet spaced caps at the bottom. A faint oversized mark sits in the background at 7%.
- **Chapter**: A pipeline of chapter stations: icons in circles on a line. The camera moves to the next station, which grows and fills violet, with the chapter title at 128 px and "Step 3 of 8" below. Simpler alternative: a white card sweeping in with `03 — CHAPTER` in violet mono, the title and a violet bar.
- **Lower third**: A white card with an 8 px violet bar that grows top to bottom, the title and a muted subtitle.
- **Callout**: A violet ring (5 px) with a soft pulse, and a violet pill label.
- **Recording frame**: Radius 18 with the soft shadow, on paper.
- **Screens**: Light editor `#FFFFFF` with title bar `#ECEAF4`, or dark terminal `#17142F` with bar `#26223F`. Syntax: keywords violet (`#C7A6FF` on dark), strings `#B25E00` (`#F7CE7B` on dark), comments green.
- **Diagrams**: White rounded nodes with tool icons, ink wires 5 px with arrowheads, and a coloured token travelling along them.

Captions `karaoke` (dark plate, highlight `#C9B6FF`). Music `focus`.
