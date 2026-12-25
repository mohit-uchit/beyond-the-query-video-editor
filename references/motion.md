# Motion: timing, easing, 2D and 3D

## House rules
- **Nothing moves linearly.** Use `out = cubic-bezier(0.16, 1, 0.3, 1)` for entrances, `io = cubic-bezier(0.65, 0, 0.2, 1)` for moves and wipes, and `inn = cubic-bezier(0.6, 0, 0.9, 0.4)` for exits.
- **Springs** for things that land: a damped spring with ζ ≈ 0.6–0.72 and ω ≈ 12–14 rad/s gives a small, confident overshoot. Never bounce more than once.
- **Stagger** words 55 ms, list items 80–120 ms, and diagram nodes 150–300 ms.
- **Durations.** Small elements take 0.35–0.6 s, panels 0.6–0.8 s, scene transitions 0.5–0.7 s, and slow "stage" reveals 1.0–1.8 s.
- **Motion has a reason**: something new, something to look at, or a change of state. Nothing loops idly on screen except a cursor blink.
- **Restraint reads as quality.** One accent colour, one or two type families, flat or subtle shadows.

Don't use the looks that read as generated templates:
- neon glows and text-shadow halos;
- purple-to-blue gradients behind everything;
- frosted glass;
- floating blobs;
- lens flares;
- constant wiggle;
- particle bursts;
- every word in a different colour.

```ts
import { Easing, interpolate } from "remotion";
export const out = Easing.bezier(0.16, 1, 0.3, 1), io = Easing.bezier(0.65, 0, 0.2, 1), inn = Easing.bezier(0.6, 0, 0.9, 0.4);
export const ramp = (t: number, a: number, b: number, e = out) => interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
export const spr = (t: number, z = 0.72, w = 14) => { if (t <= 0) return 0; const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t)); };
export const life = (t: number, a: number, b: number, fi = 0.35, fo = 0.3) => Math.min(ramp(t, a, a + fi), 1 - ramp(t, b - fo, b, io));
```
All times are in seconds, from `useCurrentFrame() / fps`. Everything must be a pure function of the frame (no `Math.random`; use a seeded hash), so renders are deterministic.

## Headline entrances (pick the one your style names)
`d` is the word's stagger delay and `k` its progress. Starred words take the accent.

| Name | Per-word recipe |
|---|---|
| rise | Wrapper `overflow:hidden`; inner `translateY((1−k)·118%)`, k = ramp(t, d, d+0.6) |
| wipe | `clip-path: inset(-10% (1−q)·100% -20% 0)`, q = ramp(t, 0.7d, 0.7d+0.42, io), plus `translateX((1−q)·−10px)` |
| blur | opacity q, `filter: blur((1−q)·16px)`, `scale(1.06−0.06q)`, q = ramp(t, 1.6d, 1.6d+1.0) |
| flip | `perspective(600px) rotateX((1−q)·−95deg)`, origin bottom, q = spr(t−d, 0.62, 13) |
| track | opacity q, `letter-spacing: (1−q)·0.22em`, q = ramp(t, 0.8d, 0.8d+1.6) |
| type | characters appear at ~28/s with a block cursor in the accent, blinking at about 2.2 Hz when done |
| fade | opacity and `translateY(14px→0)` over 0.5–0.7 s |
| slab | spring scale 0.6→1; the starred word sits on an accent box |

## 2D techniques
- **Mask reveals.** Use `clip-path: inset(...)` for wipes, `circle(r at x y)` for iris transitions, and `overflow:hidden` wrappers for rising text.
- **Line drawing.** On an SVG `path`/`rect`/`circle`, set `pathLength={1} strokeDasharray="1 1" strokeDashoffset={1-k}`. Use it for diagrams, dimension lines, underlines, ticks and wires.
- **Travelling tokens.** To move a small chip along a wire, interpolate the position along the path. Use `path.getPointAtLength` precomputed, or a quadratic bezier formula.
- **Highlights inside screens.** Dim every row to 35% except the spotlighted rows. Add a soft accent bar at the left of the highlighted rows.
- **Counters.** To count up a number, use `Math.round(value * ramp(...))` with tabular figures (`font-variant-numeric: tabular-nums`).
- **Camera moves in 2D.** Put the whole scene in a container and animate `translate`/`scale` to move between parts of a large layout. Use this for diagrams bigger than the frame, and for chapter rows of stations.

## 3D techniques (CSS first)
- **Tilt-in of a screen or the recording.** `perspective(2400px) rotateX(24deg→0) translateY(140px→0) scale(.84→1)` over about 1.8 s with `out`, origin bottom centre. Use it for a stage-style reveal.
- **Isometric stacks.** Use a container with `transform: rotateX(56deg) rotateZ(-45deg); transform-style: preserve-3d`, which gives an orthographic look with no perspective. Each slab is about 14 stacked layers, each `translateZ(k·3px)`, with the top layer in the face colour and the rest in a darker side colour. Drop slabs in with a spring on `translateZ`. To put a label beside a slab, its top face's screen y ≈ `cy − z·0.83`.
- **Extruded cards.** A box-shadow stack `1px 1px 0 c, 2px 2px 0 c, … 10px 10px 0 c` plus a soft drop shadow makes a solid tile without real 3D.
- **Flip cards.** Use a parent with `perspective: 1600px`, and on the card `rotateX(-90deg→0)` with origin top and a spring. Exit by flipping to `90deg`.
- **Depth parallax.** Move background layers at 0.3× and foreground layers at 1.2× the camera move.
- **Real 3D** (models, lighting, orbiting objects): use `@remotion/three` with `<ThreeCanvas width height>`. Use an orthographic camera for isometric shots and drive every value from the frame. Only reach for this when CSS can't do it, because it renders slower.

## Texture (sparingly)
- **Film grain.** An SVG `feTurbulence` (fractalNoise, baseFrequency ≈ 0.85, seed = frame % 12) at 8–12% opacity with `mix-blend-mode: overlay`, plus a soft radial vignette. Use it for the cinema look only.
- **Paper.** A very faint noise (3–5%) on cream styles is optional.
- **Grids.** Use 1 px lines at 5–8% opacity, with a major line every 5 cells.

## Checking motion
Render stills at the start, middle and end of every entrance. Render a 2–3 s segment of anything that moves fast and watch it. Look for:
- jumps;
- elements that arrive after their word;
- text that is hard to read while moving;
- two things competing for the eye at once.
