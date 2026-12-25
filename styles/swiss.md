# Swiss Grid (`swiss`)

International Typographic Style. The look is off-white, a black grotesk, one signal red and a visible 12-column grid. It uses hard wipes and big numerals, with no shadows and no rounded corners. It is confident and editorial, for explainers and system overviews.

| Intro | Frame | Chapter |
|---|---|---|
| ![](img/swiss-intro.png) | ![](img/swiss-frame.png) | ![](img/swiss-chapter.png) |

## Tokens
| Token | Value |
|---|---|
| background | `#F1F0EB`; alternate scenes `#FFFFFF`, and `#111111` for a reversed scene |
| text / muted | `#111111` / `#5E5E5A` |
| accent | `#E1251B` (signal red); on red, accent words turn `#111111` |
| success / failure | `#138A52` / `#E1251B` |
| display | Inter 800, tracking −0.045em, line height 1.02–1.08, sentence case |
| body / labels | Inter 500–700; labels 22–26 px |
| mono | JetBrains Mono 500 |
| radius / shadow | 0 / none; cards use a 2 px `#111` outline |
| grid | 12 columns over x 80–1840, 1 px lines at `rgba(0,0,0,.07)` |

## Motion
- **Headline**: `wipe`, a hard left-to-right clip per word (see `references/motion.md`).
- **Transitions**: `push` as a hard horizontal wipe (`clip-path inset` over 0.45 s, `io`), and `none`. No fades, no zoom.
- **Elements** wipe in from the left edge. Rules draw with `scaleX`. Numbers are huge (220–420 px) and act as layout, not decoration.
- **Signature**: grid lines draw down one after another (25 ms stagger) at the start of the intro.

## Cards
- **Intro**: The grid draws, then a red block wipes down over the left third (x 0–667). The block carries "Data, / Engineering, / AI" in white Inter 800 at 48 px, bottom left. The BTQ mark sits on the off-white side, top right. A black 10 px rule draws above the title, which sits in column 6 at 104 px. The subtitle is in Inter 600, `#111`. "Beyond the Query" sits small, bottom left of the column.
- **Chapter (2.6 s)**: A full-screen red panel wipes in from the left (0.45 s) and wipes out to the right. It carries the number in white Inter 800 at 420 px top left, the title in white at 100 px with the accent word in black, and faint white grid lines.
- **Lower third**: A red 26 px stripe plus a black block with a white title (accent `#FF5A50`) and a grey subtitle. It wipes in.
- **Callout**: A red 18 px square on the point, a 3 px black leader (110 px) and a black label with white Inter 700 text. No radius.
- **Recording frame**: Square corners and a 2 px black outline. It enters with a left-to-right clip wipe.
- **Screens**: A white editor with a 2 px black outline and a black title bar with white text. Keywords are red, strings `#8A5A00`, comments `#8A8A85`.
- **Diagrams**: White rectangles with 2 px black outlines and black 3 px wires with square ends. The active node fills red.

Captions `line` on a `#111` plate, with the highlight `#FF5A50`. Music `focus`. Effects: crisp clicks and swishes, no whooshes.

**Don't**: use gradients, shadows, rounded corners, more than one accent, centred text, or italics.
