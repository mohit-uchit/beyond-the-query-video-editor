# Scenes: rebuilding the picture

A recording of someone's screen is hard to watch: small text, idle cursor, scrolling. The film is better when each idea gets a designed scene and the speaker's voice carries it. This is how Beyond the Query films are made.

## The beat sheet (`beats.md`)
One row for each beat:

```
| # | src start | headline                         | visual                                       | cues (src time: what appears)                     | in    |
| 3 | 35.4      | Export the model as *joblib*     | code: export.py (retyped), file chip appears | 36.1 line 1 types · 39.8 model.joblib chip pops     | up    |
| 4 | 46.8      | Check it *loads*                 | terminal: python -c ... (retyped), green tick| 47.5 command types · 50.2 output · 51.0 tick       | push  |
```

- A beat is one idea: usually 4–12 s, one or two sentences. Start a new beat when the speaker moves to a new thing, not on every sentence.
- **Cues are word times.** Find the exact word in `words.json`. An element enters 0.05–0.2 s before its word, never after.
- Group beats into chapters. Each chapter starts with a chapter card from the style.

## Scene types

| Type | Use when the speaker… | Build |
|---|---|---|
| **Terminal** | runs commands | A terminal window in the style. Commands **type** at the moment they're said (about 25–40 chars/s, capped at ~1.6 s per command). Output appears in one step, line by line for logs. Highlight the line that matters (spotlight the rows, dim the rest). |
| **Code** | shows or explains a file | An editor card with filename tab, line numbers and syntax colours. Show only the relevant lines (5–20). Reveal lines as they're explained, and highlight the line being discussed. |
| **Diagram** | explains how parts connect | Nodes (rounded cards with an icon and label) and wires that draw on, with a token travelling along a wire to show flow. Lay it out left to right or top to bottom; at most 6 nodes in view. |
| **Concept** | explains an idea | A small purpose-built animation: a value moving through steps, a bar filling, a list building, a before/after split. Keep the shapes simple and the labels large. |
| **Result** | shows something worked or failed | The output, retyped, with a tick or cross that springs in, a status colour (green success, red failure) and one line of plain-language takeaway. |
| **Recording** | demonstrates a GUI you can't retype (a cloud console, a browser flow) | The original footage, framed in the style. Crop to the area that matters and zoom in when the action is small (1.3–1.8×, ease in and out over 0.6 s, hold at least 2 s). Add callouts, highlights and lower thirds. Blur any secrets. |
| **Talking head** | is on camera | Full-frame footage with lower thirds, and full-screen title cards at chapter changes. Cut to a diagram or screen scene whenever they describe something visual. |

Mix the types: a long run of terminals is tiring. After two or three screens, a diagram or result scene resets attention.

## Layout
- Canvas 1920×1080, with outer margins of 110 px left and right and about 96 px top.
- A scene usually has three layers:
  - a **headline** at the top left (sentence case, one `*accent*` word, 56–80 px, entering with the style's headline motion);
  - the **main visual**, which takes the most space;
  - an optional **note**: one plain sentence, 34–42 px, or a small label.
- Keep the logo bug in a fixed corner during the whole lesson (about 150 px wide, top right). Hide it on full-screen cards.
- Text sizes: keep anything you want read at 28 px or more, and code at 26–34 px. A phone viewer must be able to read it.
- The picture must make sense **with the sound off**. The headline says what is happening, and the visual shows it.

## Timing
- Things that belong to a scene's start arrive *with* the scene, so no scene slides in empty. Clamp early cues to the scene's start plus about 0.12 s.
- Cut the picture to the next scene just before the next beat's first word (about 0.3 s early), or exactly at a chapter card.
- At most one new element every ~1.5 s inside a beat. Let a finished state hold for at least 1 s before the next scene.
- Callouts and highlights last 2.5–4 s. Lower thirds last 4–5 s, at the first mention of a tool, person or repository.

## Transitions between scenes
Pick from the style's list (see the style file). The defaults are:
- `push`: the next scene slides in from the right while the old one leaves left. Use it for the next step in a sequence.
- `up`: a slide from below. Use it when going deeper into a detail.
- `zoom`: a circle or iris reveal from the centre with a slight scale. Use it for a result or a reveal.
- `swap`: a fast cross-fade under 0.2 s. Use it when the same screen changes state.
- `none`: a hard cut. Use it at chapter starts, after a card.

Run transitions over 0.5–0.7 s with the `io` easing. Alternate the scene background tints the style gives (for example paper, lavender, sky) so consecutive scenes read as separate.

## Retyping screens: exact, and safe
- Copy every character from the frames. Include the prompt, flags, paths and output, and keep their spacing (`white-space: pre`, monospace).
- If a long output isn't important, show its first and last lines with a dim `…`. Never invent lines.
- Replace secrets with `▒▒▒▒`: keys, tokens, passwords, emails, project or account IDs, private hosts.
- Syntax colours come from the style (keywords take the accent, strings take a warm colour, comments are muted).

## Intro, chapters, outro
- **Intro (4–6 s).** The style's intro. The BTQ mark builds (`<Mark t={seconds} />`), and the title is the viewer's outcome ("Deploy an ML model to *Kubernetes*"). For a signature open, start on something from the topic: typed query text that resolves into the logo, a diagram that assembles. The voice begins as the intro clears.
- **Chapter cards (about 2.7 s).** The voice pauses for them. Use the style's chapter design with the number and an action title ("Build the *image*"). Optional: show progress along the whole path, such as a row of chapter icons where the camera moves to the next station.
- **Outro (5–8 s).** The mark, one question for the comments, and empty space for YouTube end-screen elements: a 16:9 tile and a subscribe circle, never covered by text.

## Example scene

```tsx
const Build: FC = () => <>
  <H t="Build the *image*" at={145.7} />
  <Cmd x={110} y={250} w={1100} title="Terminal" at={146.1} lines={["docker build -t iris-api:1.0 ."]} />
  <Rec x={110} y={520} w={1100} at={151.2} rows={LOG_LINES} hl={[{ at: 153.0, l: [6, 6] }]} />
  <Pop x={1480} y={560} at={154.4}><Tick size={120} /></Pop>
  <P t="The image is built and tagged 1.0." at={154.6} x={1300} y={700} w={500} />
</>;
```
Here `at` is a source second and the component converts it with `T()`. `Cmd` types the line, `Rec` shows retyped output and spotlights row 6, `Pop` springs the tick in, and `P` fades in the takeaway.

Build these components once per film in `ui.tsx`, in the style's tokens:
- `H` (headline), `P` (note);
- `Cmd`, `Rec`, `Code` (screens);
- `Node`, `Wire`, `Go` (diagram and travelling token);
- `Pop`, `Tick`, `Tag`, `File` (small parts);
- `Callout`, `LowerThird`, `ChapterCard`, `Intro`, `Outro`.

For tool logos, use the `simple-icons` npm package (CC0): `npm i simple-icons`, then read each icon's `path` and `hex`. Draw generic shapes yourself.
