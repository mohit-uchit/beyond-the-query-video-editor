---
name: btq-brand
description: The Beyond the Query brand kit and style catalogue. Covers the logo, colours, type, motion and sound rules, and the 8 editing styles (classic, midnight, terminal, aurora, minimal, bold, editorial, neon) with accent colour options. Use when choosing or describing a style, matching the brand, making any Beyond the Query graphic, or when the user asks which styles or colours are available.
---

# Brand and styles

The full kit is in `BTQ/assets/brand/BRAND.md` (`BTQ` = `<base>/../..`), with logos in `assets/brand/`. The preview images for every style are in `docs/styles/<style>-{frame,intro,chapter}.png`. Show these to the user when they are choosing.

## Styles
| id | Name | Look | Captions | Music | Good for |
|---|---|---|---|---|---|
| `classic` | BTQ Classic | paper white, ink type, violet accent, words rise from a line | karaoke | focus | default; tutorials |
| `midnight` | BTQ Midnight | deep ink, violet-to-blue glow, blur-in titles | karaoke | focus | AI, night-mode decks |
| `terminal` | Terminal | near-black, all monospace, green prompt, typed titles | line | drive | CLI, DevOps, Linux |
| `aurora` | Aurora | blue-to-violet gradient, frosted glass, warm yellow highlight | pop | bright | launches, explainers |
| `minimal` | Minimal | white, black and one accent; quiet fades | line | calm | long talks, courses |
| `bold` | Bold Pop | heavy type on black, yellow highlight boxes | pop | drive | Shorts, hooks |
| `editorial` | Editorial | cream paper, serif headlines, red rule | line | calm | deep dives, opinion |
| `neon` | Neon | black with cyan and magenta glow, flicker-in | karaoke | drive | hacking, gaming, late-night builds |

**Accents.** Any style takes `--accent violet|blue|green|gold|red|cyan|pink|orange|teal|yellow|#RRGGBB`. Text on the accent switches between black and white automatically for contrast.

**Picking.** If the user names no style, use `classic`. Suggest `terminal` for mostly-terminal recordings, `bold` for Shorts, and `minimal` or `editorial` for talks. Don't mix styles inside one video; Shorts may use `bold` while the main video uses another style.

## Adding a style
Add an entry to `STYLES` in `engine/src/styles/index.ts`:
- palette;
- fonts: open-licence Google Fonts only, loaded with `@remotion/google-fonts`;
- `card` kind (`rise | glow | type | glass | fade | slab | rule | neon`);
- default captions and music.

Add it to the list in `engine/render-styles.mjs`, run `npm run styles` to make its preview images, and add a row to the README gallery.

## Non-negotiables
- Use the real BTQ mark from `engine/src/brand.tsx` and never redraw it differently.
- Tagline: "Data, Engineering, AI".
- Fonts must be OFL or similar. Never ship SF Pro or other system fonts in this repository.
