// The Beyond the Query mark as a React/Remotion component. Self-contained: copy it into any Remotion project.
// <Mark w={300} t={secondsSinceBuildStart} ink="#0E0B3D" id="unique" />  t omitted = finished logo. <Badge size={360} /> = round badge.
import React from "react";
import { Easing, interpolate } from "remotion";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const out = Easing.bezier(0.16, 1, 0.3, 1), io = Easing.bezier(0.65, 0, 0.2, 1);
const ramp = (t: number, a: number, b: number, e: (n: number) => number = out) => interpolate(t, [a, b], [0, 1], { ...cl, easing: e });
const spr = (t: number, z = 0.72, w = 14) => { if (t <= 0) return 0; const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * t) * (Math.cos(d * t) + ((z * w) / d) * Math.sin(d * t)); };
/** Beyond the Query core colours (see brand/BRAND.md). */
export const INK = "#0E0B3D", VIOLET = "#6A1FE0", BLUE = "#1F5BF0", PAPER = "#F6F5FA", GREEN = "#138A52", RED = "#D43D2A", GOLD = "#F2B134";
export const NODES = [[300, -58, 11, 0], [334, -106, 13, 0.1], [406, -128, 16, 0.75], [380, -64, 14, 0.45], [458, -78, 16, 0.85], [426, -26, 12, 0.6], [494, -22, 12, 1]] as const;
const EDGES = [[0, 1], [1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [4, 6]];
const mix = (k: number) => { const A = [31, 91, 240], B = [122, 31, 224]; return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(",")})`; };
/** The refined BTQ mark. t = seconds since the build began (big number = finished). Same parts as the channel's logo, redrawn on one grid. */
export const Mark = ({ w, t = 99, ink = INK, id = "m", nodes = true }: { w: number; t?: number; ink?: string; id?: string; nodes?: boolean }) => {
  const draw = (at: number, d = 0.55) => ({ pathLength: 1, strokeDasharray: "1 1", strokeDashoffset: 1 - ramp(t, at, at + d, io), opacity: t > at ? 1 : 0 });
  const sw = ramp(t, 0.35, 1.15, io), tail = ramp(t, 0.75, 1.15, out);
  return (
    <svg width={w} height={(w * 350) / 650} viewBox="-90 -155 650 350" style={{ display: "block", overflow: "visible" }}>
      <defs>
        <linearGradient id={id + "s"} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#5B21D6" /><stop offset=".55" stopColor="#1F5BF0" /><stop offset="1" stopColor="#3FA0FF" /></linearGradient>
        <linearGradient id={id + "t"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5A1BD0" /><stop offset="1" stopColor="#A33BFF" /></linearGradient>
        <mask id={id + "q"} maskUnits="userSpaceOnUse" x="290" y="-20" width="260" height="230"><rect x="290" y="-20" width="260" height="230" fill="#fff" /><path d="M388 100H446L532 180H474Z" fill="#000" stroke="#000" strokeWidth="16" opacity={tail} /></mask>
        <clipPath id={id + "c"}><rect x="-90" y={170 - 260 * sw} width={400 * Math.min(1, 0.3 + sw)} height="300" /></clipPath>
      </defs>
      <path clipPath={`url(#${id}c)`} d="M-30 152C-104 62 40-78 268-74C96-58-46 34-30 152Z" fill={`url(#${id}s)`} opacity={sw > 0 ? 1 : 0} />
      <g fill="none" stroke={ink} strokeWidth="44">
        <path d="M22 180V0" {...draw(0.1, 0.4)} /><path d="M22 22H76a34 34 0 0 1 0 68H22" {...draw(0.25)} /><path d="M22 90H84a34 34 0 0 1 0 68H22" {...draw(0.35)} />
        <path d="M148 22H298" {...draw(0.4, 0.4)} /><path d="M223 22V180" {...draw(0.55, 0.4)} />
        <g mask={`url(#${id}q)`}>{t > 1.25 ? <circle cx="398" cy="90" r="68" /> : <path d="M398 22a68 68 0 1 1-.01 0" {...draw(0.5, 0.7)} />}</g>
      </g>
      <path d="M388 100H446L532 180H474Z" fill={`url(#${id}t)`} style={{ transformOrigin: "388px 100px", transform: `scale(${tail})` }} />
      {nodes ? <g>
        {EDGES.map(([a, b], i) => { const k = ramp(t, 0.1 + i * 0.05, 0.45 + i * 0.05); const A = NODES[a], B = NODES[b]; return k > 0 ? <line key={i} x1={A[0]} y1={A[1]} x2={A[0] + (B[0] - A[0]) * k} y2={A[1] + (B[1] - A[1]) * k} stroke={mix((A[3] + B[3]) / 2)} strokeWidth="5" /> : null; })}
        {NODES.map((n, i) => <circle key={i} cx={n[0]} cy={n[1]} r={n[2] * Math.max(0, spr(t - i * 0.05 + 0.05))} fill={mix(n[3])} />)}
      </g> : null}
    </svg>
  );
};
export const Badge = ({ size }: { size: number }) => (
  <div style={{ width: size, height: size, borderRadius: size, background: "#fff", boxShadow: `inset 0 0 0 ${size * 0.028}px ${VIOLET}`, position: "relative", overflow: "hidden", fontFamily: "Inter, sans-serif" }}>
    <div style={{ position: "absolute", left: "14.5%", top: "17%" }}><Mark w={size * 0.72} id="badge" /></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: "61%", textAlign: "center", fontSize: size * 0.088, fontWeight: 800, letterSpacing: "-0.035em", color: INK }}>Beyond the <span style={{ color: VIOLET }}>Query</span></div>
    <div style={{ position: "absolute", left: 0, right: 0, top: "74.5%", textAlign: "center", fontSize: size * 0.036, fontWeight: 600, color: INK, opacity: 0.75 }}>Data, Engineering, AI</div>
  </div>
);
