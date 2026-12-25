import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** House easings. Nothing in this engine moves linearly. */
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const io = Easing.bezier(0.65, 0, 0.2, 1);
export const inn = Easing.bezier(0.6, 0, 0.9, 0.4);
export const ramp = (t: number, a: number, b: number, e: (n: number) => number = out) => interpolate(t, [a, b], [0, 1], { ...cl, easing: e });
/** Damped spring, 0 → 1 with a little overshoot. t in seconds since start. */
export const spr = (t: number, z = 0.72, w = 14) => {
  if (t <= 0) return 0;
  const d = w * Math.sqrt(1 - z * z);
  return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t));
};
/** Envelope for something that lives from a to b: in over fi, out over fo. */
export const life = (t: number, a: number, b: number, fi = 0.35, fo = 0.3) => Math.min(ramp(t, a, a + fi), 1 - ramp(t, b - fo, b, io));
export const useNow = () => { const f = useCurrentFrame(); const { fps } = useVideoConfig(); return f / fps; };
/** Seeded random for deterministic renders. */
export const rand = (seed: number) => { const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
