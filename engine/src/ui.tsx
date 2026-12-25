import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { Mark } from "./brand";
import { bgCss, type CaptionMode, type Style } from "./styles";
import { io, life, out, ramp, rand, spr } from "./time";
import type { Callout, Chapter, Highlight, LowerThird, Word } from "./types";

const abs = (x: number, y: number, o: CSSProperties = {}): CSSProperties => ({ position: "absolute", left: x, top: y, ...o });

/** Headline. *Starred* words take the accent. The entrance follows the style's card kind. t = seconds since it began. */
export const Headline = ({ s, text, t, size = 74, color, align = "left", w, weight }: { s: Style; text: string; t: number; size?: number; color?: string; align?: "left" | "center"; w?: number; weight?: number }) => {
  const base: CSSProperties = { fontFamily: s.display, fontSize: size, fontWeight: weight ?? s.displayWeight, letterSpacing: s.tracking, lineHeight: 1.08, color: color ?? s.text, width: w, textAlign: align };
  if (s.card === "type") {
    const plain = text.replace(/\*/g, ""), n = Math.floor(ramp(t, 0.05, 0.05 + plain.length * 0.035, (x) => x) * plain.length);
    let k = 0, hot = false;
    return <div style={base}>{text.split("").map((ch, i) => { if (ch === "*") { hot = !hot; return null; } const on = k++ < n; return on ? <span key={i} style={{ color: hot ? s.accent : undefined }}>{ch}</span> : null; })}<span style={{ display: "inline-block", width: size * 0.5, height: size * 0.9, background: s.accent, verticalAlign: "text-bottom", marginLeft: 4, opacity: n < plain.length || Math.floor(t * 2.2) % 2 === 0 ? 1 : 0 }} /></div>;
  }
  let n = 0, on = false;
  return <div style={base}>
    {text.split("\n").map((l, i) => <div key={i}>{l.split(" ").map((wd, j) => {
      const c = wd.split("*").length - 1, hot = on || c > 0; if (c === 1) on = !on;
      const d = n++ * 0.055, k = ramp(t, d, d + 0.6), raw = wd.replace(/\*/g, "");
      const col = hot ? (s.card === "slab" ? s.onAccent : s.accent) : undefined;
      let inner: CSSProperties = {}, outer: CSSProperties = { display: "inline-block", marginRight: "0.22em", verticalAlign: "top" };
      if (s.card === "rise") { outer = { ...outer, overflow: "hidden", padding: "0.04em 0.05em 0.16em", margin: "-0.04em 0.17em -0.16em -0.05em" }; inner = { transform: `translateY(${(1 - k) * 118}%)` }; }
      if (s.card === "glow") inner = { opacity: k, filter: `blur(${(1 - k) * 10}px)`, textShadow: hot ? `0 0 30px ${s.accent}` : undefined };
      if (s.card === "glass") inner = { opacity: k, transform: `scale(${0.9 + 0.1 * k}) translateY(${(1 - k) * 20}px)` };
      if (s.card === "fade" || s.card === "rule") inner = { opacity: ramp(t, d * 0.5, d * 0.5 + 0.5), transform: `translateY(${(1 - ramp(t, d * 0.5, d * 0.5 + 0.7)) * 14}px)` };
      if (s.card === "slab") { const p = spr(t - d, 0.6, 16); inner = { transform: `scale(${0.6 + 0.4 * p})`, opacity: Math.min(1, p * 3), background: hot ? s.accent : undefined, padding: hot ? "0 0.12em" : undefined, borderRadius: 6 }; }
      if (s.card === "neon") { const f = t - d; const flick = f < 0 ? 0 : f > 0.45 ? 1 : rand(Math.floor(f * 30) + j * 7) > 0.45 ? 1 : 0.15; inner = { opacity: flick, textShadow: `0 0 18px ${hot ? s.accent2 : s.accent}` }; }
      return <span key={j} style={outer}><span style={{ display: "inline-block", color: col, ...inner }}>{raw}</span></span>;
    })}</div>)}
  </div>;
};

/** A surface in the style: white card, glass, slab, terminal window… */
export const Card = ({ s, children, style }: { s: Style; children: ReactNode; style?: CSSProperties }) => {
  const glass = s.card === "glass";
  return <div style={{ background: s.surface, borderRadius: s.radius, boxShadow: s.shadow, backdropFilter: glass ? "blur(24px)" : undefined, border: glass ? "1px solid rgba(255,255,255,.28)" : s.card === "neon" ? `1px solid ${s.accent}55` : s.card === "type" ? `1px solid ${s.accent}40` : undefined, ...style }}>{children}</div>;
};

// ---------- Lower third ----------
export const LowerThirdView = ({ s, lt, t }: { s: Style; lt: LowerThird; t: number }) => {
  const dur = lt.dur ?? 4.5, o = life(t, 0, dur, 0.5, 0.45), k = ramp(t, 0, 0.7), x = s.card === "rule" ? 0 : (1 - k) * -60;
  return <div style={abs(96, 690, { opacity: o, transform: `translateX(${x}px)` })}>
    <Card s={s} style={{ padding: "22px 34px 24px 30px", display: "flex", gap: 22, alignItems: "stretch" }}>
      <div style={{ width: 8, borderRadius: 4, background: s.accent, transform: `scaleY(${ramp(t, 0.1, 0.6, io)})`, transformOrigin: "top" }} />
      <div>
        <Headline s={s} text={lt.title} t={t - 0.15} size={44} />
        {lt.subtitle ? <div style={{ fontFamily: s.font, fontSize: 26, fontWeight: 500, color: s.muted, marginTop: 6, opacity: ramp(t, 0.4, 0.9) }}>{lt.subtitle}</div> : null}
      </div>
    </Card>
  </div>;
};

// ---------- Chapter card: a slab sweeps in with the chapter number and title ----------
export const ChapterView = ({ s, ch, n, t }: { s: Style; ch: Chapter; n: number; t: number }) => {
  const dur = 2.6, o = life(t, 0, dur, 0.35, 0.4), sweep = ramp(t, 0, 0.55, io), leave = ramp(t, dur - 0.45, dur, io);
  return <AbsoluteFill style={{ pointerEvents: "none" }}>
    <div style={abs(0, 0, { width: 1920, height: 1080, background: s.dark ? "rgba(0,0,0,.6)" : "rgba(20,18,40,.45)", opacity: o })} />
    <div style={abs(110, 330, { opacity: o, transform: `translateX(${(1 - sweep) * -80 + leave * 80}px)` })}>
      <Card s={s} style={{ padding: "44px 60px 50px", maxWidth: 1600 }}>
        <div style={{ fontFamily: s.mono, fontSize: 30, fontWeight: 700, color: s.accent, letterSpacing: "0.08em", marginBottom: 14 }}>{String(n).padStart(2, "0")} {s.card === "type" ? "$" : "—"} CHAPTER</div>
        <Headline s={s} text={ch.title} t={t - 0.1} size={92} w={1480} />
        <div style={{ height: 8, width: 220 * ramp(t, 0.2, 0.9, io), background: s.accent, borderRadius: 4, marginTop: 26 }} />
      </Card>
    </div>
  </AbsoluteFill>;
};

// ---------- Callout: a ring on the point that matters and a label beside it ----------
export const CalloutView = ({ s, c, t, box }: { s: Style; c: Callout; t: number; box: { x: number; y: number; w: number; h: number } }) => {
  const dur = c.dur ?? 3.5, o = life(t, 0, dur, 0.3, 0.35), px = box.x + c.x * box.w, py = box.y + c.y * box.h, right = c.x < 0.62;
  const ring = spr(t, 0.55, 12);
  return <div style={{ position: "absolute", inset: 0, opacity: o, pointerEvents: "none" }}>
    <div style={abs(px - 34, py - 34, { width: 68, height: 68, borderRadius: 68, border: `5px solid ${s.accent}`, transform: `scale(${ring})`, boxShadow: `0 0 0 ${8 + 10 * Math.sin(t * 5) ** 2}px ${s.accent}33` })} />
    <div style={abs(right ? px + 56 : px - 56, py - 34, { transform: `translateX(${right ? 0 : -100}%) translateX(${(1 - ramp(t, 0.1, 0.6)) * (right ? -30 : 30)}px)` })}>
      <div style={{ background: s.accent, color: s.onAccent, fontFamily: s.font, fontWeight: 700, fontSize: 32, padding: "12px 22px", borderRadius: s.radius * 0.7, whiteSpace: "nowrap", boxShadow: s.shadow }}>{c.text}</div>
    </div>
  </div>;
};

// ---------- Highlight: dim everything but a box on the recording ----------
export const HighlightView = ({ s, h, t, box }: { s: Style; h: Highlight; t: number; box: { x: number; y: number; w: number; h: number } }) => {
  const dur = h.dur ?? 3.5, o = life(t, 0, dur, 0.35, 0.35), x = box.x + h.x * box.w, y = box.y + h.y * box.h, w = h.w * box.w, hh = h.h * box.h, k = ramp(t, 0, 0.5, io);
  return <div style={{ position: "absolute", inset: 0, opacity: o, pointerEvents: "none" }}>
    <div style={abs(x - 8, y - 8, { width: w + 16, height: hh + 16, borderRadius: 12, boxShadow: `0 0 0 4px ${s.accent}, 0 0 0 3000px rgba(0,0,0,${0.45 * k})`, transform: `scale(${1.06 - 0.06 * k})` })} />
    {h.label ? <div style={abs(x, y + hh + 20, { background: s.accent, color: s.onAccent, fontFamily: s.font, fontWeight: 700, fontSize: 28, padding: "8px 16px", borderRadius: 8 })}>{h.label}</div> : null}
  </div>;
};

// ---------- Captions ----------
/** Groups words into short lines, breaking at pauses and punctuation. */
export const captionLines = (words: Word[], maxChars = 38) => {
  const lines: Word[][] = []; let cur: Word[] = [];
  for (const w of words) {
    const len = cur.reduce((a, x) => a + x.w.length + 1, 0), gap = cur.length ? w.s - cur[cur.length - 1].e : 0;
    if (cur.length && (len + w.w.length > maxChars || gap > 0.55 || /[.?!]$/.test(cur[cur.length - 1].w))) { lines.push(cur); cur = []; }
    cur.push(w);
  }
  if (cur.length) lines.push(cur);
  return lines;
};
export const Captions = ({ s, words, t, mode, y = 940, size = 46, maxChars = 38, width = 1920 }: { s: Style; words: Word[]; t: number; mode: CaptionMode; y?: number; size?: number; maxChars?: number; width?: number }) => {
  if (mode === "off" || !words.length) return null;
  if (mode === "pop") {
    const w = words.find((x, i) => t >= x.s - 0.02 && t < (words[i + 1]?.s ?? x.e + 0.4) && t < x.e + 0.5);
    if (!w) return null;
    const p = spr(t - w.s, 0.55, 18), hot = /[A-Z0-9]/.test(w.w[0]) && w.w.length > 3;
    return <div style={abs(0, y - size, { width, textAlign: "center" })}>
      <span style={{ display: "inline-block", fontFamily: s.display, fontWeight: s.displayWeight, fontSize: size * 1.5, letterSpacing: s.tracking, color: hot ? s.onAccent : "#FFFFFF", background: hot ? s.accent : "transparent", padding: "0 0.18em", borderRadius: 8, transform: `scale(${0.7 + 0.3 * p})`, textShadow: hot ? undefined : "0 4px 0 rgba(0,0,0,.55), 0 0 24px rgba(0,0,0,.5)", WebkitTextStroke: hot ? undefined : "2px rgba(0,0,0,.6)" }}>{w.w.replace(/[,.]$/, "")}</span>
    </div>;
  }
  const lines = captionLines(words, maxChars), L = lines.find((l) => t >= l[0].s - 0.05 && t <= l[l.length - 1].e + 0.35);
  if (!L) return null;
  const a = L[0].s - 0.05, o = Math.min(ramp(t, a, a + 0.15), 1 - ramp(t, L[L.length - 1].e + 0.2, L[L.length - 1].e + 0.35));
  return <div style={abs(0, y - size * 0.5, { width, display: "flex", justifyContent: "center", opacity: o })}>
    <div style={{ fontFamily: s.font, fontWeight: 600, fontSize: size, lineHeight: 1.3, padding: "10px 24px", borderRadius: 12, background: "rgba(10,8,30,.72)", color: "#FFFFFF", maxWidth: width - 240, textAlign: "center", fontStyle: s.card === "rule" ? "italic" : undefined }}>
      {L.map((w, i) => { const on = mode === "karaoke" && t >= w.s; return <span key={i} style={{ color: on ? (s.dark ? s.accent : "#C9B6FF") : undefined }}>{w.w} </span>; })}
    </div>
  </div>;
};

// ---------- Chapter progress bar ----------
export const Progress = ({ s, t, dur, chapters }: { s: Style; t: number; dur: number; chapters: Chapter[] }) => (
  <div style={abs(0, 1074, { width: 1920, height: 6, background: s.dark ? "rgba(255,255,255,.12)" : "rgba(14,11,61,.10)" })}>
    <div style={{ width: `${Math.min(100, (t / dur) * 100)}%`, height: 6, background: s.accent }} />
    {chapters.map((c, i) => <div key={i} style={abs((c.t / dur) * 1920 - 2, 0, { width: 4, height: 6, background: s.bg })} />)}
  </div>
);

export const Watermark = ({ s, corner = "tr" }: { s: Style; corner?: "tr" | "br" }) => (
  <div style={abs(1772, corner === "tr" ? 40 : 990, { opacity: 0.8 })}><Mark w={130} ink={s.dark ? "#FFFFFF" : s.text} id="wm" nodes={false} /></div>
);

// ---------- Demo screen: a stand-in recording for previews (no real footage needed) ----------
const CODE = ["from fastapi import FastAPI", "import joblib", "", "app = FastAPI()", "model = joblib.load(\"model.joblib\")", "", "@app.get(\"/health\")", "def health():", "    return {\"status\": \"ok\"}", "", "@app.post(\"/predict\")", "def predict(x: Features):", "    y = model.predict([x.values()])", "    return {\"class\": int(y[0])}"];
export const DemoScreen = ({ t, dark = true }: { t: number; dark?: boolean }) => {
  const bg = dark ? "#1E1E2A" : "#FFFFFF", fg = dark ? "#E6E4F2" : "#1B1A2E", kw = dark ? "#C7A6FF" : "#6A1FE0", str = dark ? "#F7CE7B" : "#B25E00", com = dark ? "#8FE0C0" : "#138A52";
  const shown = Math.floor(t * 3) % (CODE.length + 6);
  return <AbsoluteFill style={{ background: dark ? "#14131D" : "#ECEBF3", fontFamily: "JetBrains Mono, Menlo, monospace" }}>
    <div style={abs(0, 0, { width: 1920, height: 70, background: dark ? "#0F0E17" : "#DCDAE8", display: "flex", alignItems: "center", gap: 14, paddingLeft: 30 })}>{["#FF5F57", "#FEBC2E", "#28C840"].map((c) => <div key={c} style={{ width: 22, height: 22, borderRadius: 22, background: c }} />)}<span style={{ marginLeft: 30, color: dark ? "#8F8BB0" : "#55526F", fontSize: 26 }}>main.py — iris-api</span></div>
    <div style={abs(0, 70, { width: 330, height: 1010, background: dark ? "#181723" : "#F3F2F8", padding: 30, color: dark ? "#8F8BB0" : "#55526F", fontSize: 24, lineHeight: 2 })}>{["▾ iris-api", "   main.py", "   model.joblib", "   Dockerfile", "   requirements.txt", "▸ .github", "▸ k8s"].map((x) => <div key={x}>{x}</div>)}</div>
    <div style={abs(360, 100, { width: 1520, height: 600, background: bg, borderRadius: 10, padding: "26px 30px", fontSize: 30, lineHeight: 1.6, color: fg })}>
      {CODE.slice(0, Math.min(CODE.length, shown + 1)).map((l, i) => <div key={i} style={{ whiteSpace: "pre" }}><span style={{ color: dark ? "#5E5A80" : "#A4A1BE", marginRight: 30 }}>{String(i + 1).padStart(2, " ")}</span>{l.split(/(\".*?\")/).map((p, j) => <span key={j} style={{ color: p.startsWith("\"") ? str : /^(from|import|def|return|@app)/.test(p.trim()) ? kw : undefined }}>{p}</span>)}</div>)}
    </div>
    <div style={abs(360, 730, { width: 1520, height: 320, background: dark ? "#0F0E17" : "#1B1A2E", borderRadius: 10, padding: "22px 30px", fontSize: 28, lineHeight: 1.6, color: "#E6E4F2" })}>
      <div><span style={{ color: com }}>$</span> uvicorn main:app --port 8200</div>
      <div style={{ color: "#8F8BB0" }}>INFO: Application startup complete.</div>
      <div><span style={{ color: com }}>$</span> curl localhost:8200/health</div>
      <div style={{ color: str }}>{'{"status":"ok"}'}</div>
    </div>
  </AbsoluteFill>;
};

// ---------- Intro: the BTQ mark builds, then the title rises ----------
export const IntroCard = ({ s, t, title, subtitle, dur }: { s: Style; t: number; title: string; subtitle?: string; dur: number }) => {
  const leave = ramp(t, dur - 0.5, dur, io);
  return <AbsoluteFill style={{ ...bgCss(s), opacity: 1 - leave * 0.0 }}>
    <div style={abs(1080, 120, { opacity: 0.07 * ramp(t, 0.5, 1.5) * (1 - leave), transform: `scale(${1 + t * 0.02})` })}><Mark w={1100} ink={s.dark ? "#FFFFFF" : s.text} id="introbg" /></div>
    <div style={abs(110, 160, { transform: `translateY(${-leave * 40}px)`, opacity: 1 - leave })}><Mark w={330} t={t} ink={s.dark ? "#FFFFFF" : s.text} id="intro" /></div>
    <div style={abs(110, 450, { opacity: 1 - leave, transform: `translateY(${-leave * 30}px)` })}>
      <Headline s={s} text={title} t={t - 1.0} size={104} w={1650} />
      {subtitle ? <div style={{ fontFamily: s.font, fontSize: 38, fontWeight: 500, color: s.muted, marginTop: 26, opacity: ramp(t, 1.7, 2.3), transform: `translateY(${(1 - ramp(t, 1.7, 2.4)) * 16}px)` }}>{subtitle}</div> : null}
    </div>
    <div style={abs(110, 960, { fontFamily: s.font, fontSize: 26, fontWeight: 700, letterSpacing: "0.2em", color: s.accent, opacity: ramp(t, 1.4, 2) * (1 - leave) })}>BEYOND THE QUERY · DATA, ENGINEERING, AI</div>
  </AbsoluteFill>;
};

// ---------- Outro: mark, call to action, room for YouTube end-screen elements ----------
export const OutroCard = ({ s, t, title, cta, dur }: { s: Style; t: number; title?: string; cta?: string; dur: number }) => {
  const o = ramp(t, 0, 0.5) * (1 - ramp(t, dur - 0.4, dur));
  return <AbsoluteFill style={{ ...bgCss(s), opacity: o }}>
    <div style={abs(110, 150)}><Mark w={300} t={t} ink={s.dark ? "#FFFFFF" : s.text} id="outro" /></div>
    <div style={abs(110, 430)}><Headline s={s} text={title ?? "Thanks for *watching*"} t={t - 0.6} size={88} w={760} /></div>
    {cta ? <div style={abs(110, 690, { fontFamily: s.font, fontSize: 36, fontWeight: 600, color: s.muted, width: 720, lineHeight: 1.35, opacity: ramp(t, 1.2, 1.8) })}>{cta}</div> : null}
    {/* end-screen safe areas: a video tile and a subscribe circle go here in YouTube Studio */}
    <div style={abs(1000, 200, { width: 800, height: 450, borderRadius: s.radius, border: `3px dashed ${s.muted}55`, opacity: ramp(t, 0.8, 1.4) * 0.8 })} />
    <div style={abs(1290, 720, { width: 220, height: 220, borderRadius: 220, border: `3px dashed ${s.muted}55`, opacity: ramp(t, 1, 1.6) * 0.8 })} />
  </AbsoluteFill>;
};
export { out };
