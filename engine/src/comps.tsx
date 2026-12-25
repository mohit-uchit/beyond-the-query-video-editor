import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Badge, Mark } from "./brand";
import { bgCss, getStyle, type Style } from "./styles";
import { io, life, ramp, spr } from "./time";
import { introDur, outroDur, type EditProps, type ShortProps, type ThumbProps, type Zoom } from "./types";
import { CalloutView, Captions, Card, ChapterView, DemoScreen, Headline, HighlightView, IntroCard, LowerThirdView, OutroCard, Progress, Watermark } from "./ui";

/** Zoom/punch-in factor and focus at video time t. */
const zoomAt = (zs: Zoom[], t: number) => {
  for (const z of zs) {
    if (t < z.t || t > z.t + z.dur) continue;
    const k = Math.min(ramp(t, z.t, z.t + 0.6, io), 1 - ramp(t, z.t + z.dur - 0.6, z.t + z.dur, io));
    return { s: 1 + ((z.scale ?? 1.6) - 1) * k, x: z.x, y: z.y };
  }
  return { s: 1, x: 0.5, y: 0.5 };
};

/** The recording (or the demo screen), with zooms, inside the style's frame. */
const Footage = ({ p, s, t, box, startFrom = 0 }: { p: EditProps; s: Style; t: number; box: { x: number; y: number; w: number; h: number }; startFrom?: number }) => {
  const { fps } = useVideoConfig(), z = zoomAt(p.zooms ?? [], t);
  const frame = p.fit !== "full";
  return <div style={{ position: "absolute", left: box.x, top: box.y, width: box.w, height: box.h, overflow: "hidden", borderRadius: frame ? s.radius : 0, boxShadow: frame ? s.shadow : undefined, background: "#000" }}>
    <div style={{ width: "100%", height: "100%", transform: `scale(${z.s})`, transformOrigin: `${z.x * 100}% ${z.y * 100}%` }}>
      {p.video ? <OffthreadVideo src={staticFile(p.video)} muted startFrom={Math.round(startFrom * fps)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        : <div style={{ width: 1920, height: 1080, transform: `scale(${box.w / 1920})`, transformOrigin: "0 0" }}><DemoScreen t={t} dark={s.dark} /></div>}
    </div>
  </div>;
};

// ═════════ Edit: the full 16:9 video ═════════
export const Edit = (p: EditProps) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), s = getStyle(p.style, p.accent);
  const I = introDur(p), O = outroDur(p), T = f / fps, t = T - I;
  const box = p.fit === "full" ? { x: 0, y: 0, w: 1920, h: 1080 } : { x: 160, y: 70, w: 1600, h: 900 };
  const caps = p.captions ?? s.captions;
  return <AbsoluteFill style={bgCss(s)}>
    {t >= -0.6 && t < p.duration + 0.6 ? <Sequence from={Math.round(I * fps)} durationInFrames={Math.round(p.duration * fps)} layout="none">
      <Footage p={p} s={s} t={Math.max(0, t)} box={box} />
    </Sequence> : null}
    {t >= 0 && t < p.duration ? <>
      {(p.highlights ?? []).map((h, i) => t >= h.t && t < h.t + (h.dur ?? 3.5) ? <HighlightView key={i} s={s} h={h} t={t - h.t} box={box} /> : null)}
      {(p.callouts ?? []).map((c, i) => t >= c.t && t < c.t + (c.dur ?? 3.5) ? <CalloutView key={i} s={s} c={c} t={t - c.t} box={box} /> : null)}
      <Captions s={s} words={p.words ?? []} t={t} mode={caps} y={p.fit === "full" ? 960 : 905} />
      {(p.lowerThirds ?? []).map((l, i) => t >= l.t && t < l.t + (l.dur ?? 4.5) ? <LowerThirdView key={i} s={s} lt={l} t={t - l.t} /> : null)}
      {(p.chapters ?? []).map((c, i) => t >= c.t && t < c.t + 2.6 ? <ChapterView key={i} s={s} ch={c} n={i + 1} t={t - c.t} /> : null)}
      {p.watermark !== false ? <Watermark s={s} /> : null}
      {p.progress ? <Progress s={s} t={t} dur={p.duration} chapters={p.chapters ?? []} /> : null}
    </> : null}
    {I > 0 && T < I + 0.01 ? <AbsoluteFill style={{ opacity: 1 - ramp(T, I - 0.45, I, io) }}><IntroCard s={s} t={T} title={p.intro!.title} subtitle={p.intro!.subtitle} dur={I} /></AbsoluteFill> : null}
    {O > 0 && t >= p.duration - 0.01 ? <OutroCard s={s} t={t - p.duration} title={p.outro?.title} cta={p.outro?.cta} dur={O} /> : null}
    {p.audio ? <Audio src={staticFile(p.audio)} /> : null}
  </AbsoluteFill>;
};
export const editFrames = (p: EditProps, fps = 30) => Math.max(1, Math.round((introDur(p) + p.duration + outroDur(p)) * fps));

// ═════════ Short: 9:16 highlight ═════════
export const Short = (p: ShortProps) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), s = getStyle(p.style, p.accent);
  const lt = f / fps, dur = p.to - p.from, t = p.from + lt;
  const words = (p.words ?? []).filter((w) => w.s >= p.from - 0.1 && w.e <= p.to + 0.1);
  const crop = p.layout !== "stack";
  const hook = crop ? 1 - ramp(lt, 2.4, 2.9, io) : 1, end = ramp(lt, dur - 2.4, dur - 1.9);
  const srcW = p.srcWidth ?? 1920, srcH = p.srcHeight ?? 1080, scale = 1920 / srcH, vw = srcW * scale, cx = (p.cropX ?? 0.5) * vw;
  const z = zoomAt(p.zooms ?? [], t);
  return <AbsoluteFill style={bgCss(s)}>
    {crop ? <div style={{ position: "absolute", top: 0, left: Math.min(0, Math.max(1080 - vw, 540 - cx)), width: vw, height: 1920, transform: `scale(${z.s})`, transformOrigin: `${z.x * 100}% ${z.y * 100}%` }}>
      {p.video ? <OffthreadVideo src={staticFile(p.video)} muted startFrom={Math.round(p.from * fps)} style={{ width: "100%", height: "100%" }} /> : <div style={{ width: 1920, height: 1080, transform: `scale(${1920 / 1080})`, transformOrigin: "0 0" }}><DemoScreen t={t} dark={s.dark} /></div>}
    </div> : <Footage p={p} s={s} t={t} box={{ x: 40, y: 640, w: 1000, h: 562 }} startFrom={p.from} />}
    {crop ? <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.55) 0%, transparent 22%, transparent 62%, rgba(0,0,0,.6) 100%)" }} /> : null}
    <Captions s={s} words={words} t={t} mode={s.captions === "line" ? "karaoke" : s.captions === "off" ? "pop" : s.captions} y={crop ? 1330 : 1420} size={crop ? 64 : 58} maxChars={20} width={1080} />
    {/* hook: readable on the first frame */}
    <div style={{ position: "absolute", left: 70, right: 70, top: crop ? 260 : 250, opacity: hook }}>
      <Card s={s} style={{ padding: "30px 36px" }}><Headline s={s} text={p.hook} t={lt + 0.6} size={64} w={870} /></Card>
    </div>
    <div style={{ position: "absolute", left: 70, top: 120, display: "flex", alignItems: "center", gap: 14, opacity: 0.9 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, background: crop ? "rgba(255,255,255,.92)" : s.surface, borderRadius: 40, padding: "8px 20px 8px 14px", boxShadow: s.shadow }}><Mark w={86} id="sm" nodes={false} ink={!crop && s.dark ? "#fff" : undefined} />
      <span style={{ fontFamily: s.font, fontWeight: 700, fontSize: 28, color: crop ? "#0E0B3D" : s.text }}>Beyond the Query</span></div>
    </div>
    <AbsoluteFill style={{ ...bgCss(s), opacity: end, justifyContent: "center", alignItems: "center" }}>
      <div style={{ textAlign: "center", transform: `translateY(${(1 - end) * 30}px)` }}>
        <div style={{ display: "inline-block" }}><Badge size={360} /></div>
        <div style={{ marginTop: 50 }}><Headline s={s} text={p.cta ?? "Full video on *Beyond the Query*"} t={lt - (dur - 2.2)} size={62} w={900} align="center" /></div>
      </div>
    </AbsoluteFill>
    {p.shortAudio ? <Audio src={staticFile(p.shortAudio)} /> : null}
  </AbsoluteFill>;
};

// ═════════ Thumbnail 1280×720 ═════════
export const Thumb = (p: ThumbProps) => {
  const s = getStyle(p.style, p.accent);
  return <AbsoluteFill style={bgCss(s)}>
    <div style={{ position: "absolute", right: -40, top: 60, width: 760, height: 428, borderRadius: s.radius, overflow: "hidden", transform: "rotate(-3deg)", boxShadow: s.shadow }}>
      {p.video ? <OffthreadVideo src={staticFile(p.video)} muted startFrom={Math.round((p.frameAt ?? 0) * 30)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <div style={{ width: 1920, height: 1080, transform: `scale(${760 / 1920})`, transformOrigin: "0 0" }}><DemoScreen t={4} dark={s.dark} /></div>}
    </div>
    <AbsoluteFill style={{ background: `linear-gradient(90deg, ${s.bg} 0%, ${s.bg} 48%, ${s.bg}00 78%)` }} />
    <div style={{ position: "absolute", left: 60, top: 70 }}><Mark w={190} ink={s.dark ? "#fff" : s.text} id="th" /></div>
    {p.kicker ? <div style={{ position: "absolute", left: 64, top: 200, fontFamily: s.mono, fontWeight: 700, fontSize: 30, color: s.accent, letterSpacing: "0.06em" }}>{p.kicker}</div> : null}
    <div style={{ position: "absolute", left: 60, top: 250, width: 700 }}><Headline s={s} text={p.title} t={9} size={p.title.length > 26 ? 78 : 92} w={700} /></div>
  </AbsoluteFill>;
};

// ═════════ Style card: the preview image for the README ═════════
export const StyleCard = ({ style }: { style: string }) => {
  const s = getStyle(style);
  const box = { x: 160, y: 70, w: 1600, h: 900 };
  const words = "Now we deploy the model to Kubernetes".split(" ").map((w, i) => ({ w, s: 7 + i * 0.3, e: 7.28 + i * 0.3 }));
  const p: EditProps = { style, duration: 30, words, zooms: [] };
  return <AbsoluteFill style={bgCss(s)}>
    <Footage p={p} s={s} t={9} box={box} />
    <CalloutView s={s} c={{ t: 0, text: "Health check passes", x: 0.36, y: 0.79 }} t={1.4} box={box} />
    <Captions s={s} words={words} t={8.05} mode={s.captions === "off" ? "line" : s.captions} y={905} />
    <LowerThirdView s={s} lt={{ t: 0, title: "Deploy to *GKE*", subtitle: "FastAPI · Docker · GitHub Actions" }} t={1.6} />
    <Watermark s={s} />
    <div style={{ position: "absolute", left: 1920 - 520, top: 26, fontFamily: s.mono, fontSize: 22, fontWeight: 700, color: s.dark ? "#fff" : s.text, background: s.dark ? "rgba(0,0,0,.5)" : "rgba(255,255,255,.7)", padding: "6px 14px", borderRadius: 8, opacity: 0 }}>{s.label}</div>
  </AbsoluteFill>;
};
export const StyleIntro = ({ style }: { style: string }) => {
  const s = getStyle(style);
  return <IntroCard s={s} t={3} title={"Deploy an ML model to *Kubernetes*"} subtitle="FastAPI, Docker and GitHub Actions, end to end" dur={4} />;
};
export const StyleChapter = ({ style }: { style: string }) => {
  const s = getStyle(style);
  return <AbsoluteFill style={bgCss(s)}><Footage p={{ style, duration: 10 }} s={s} t={3} box={{ x: 160, y: 70, w: 1600, h: 900 }} /><ChapterView s={s} ch={{ t: 0, title: "Connect *GitHub Actions* to GKE" }} n={3} t={1.3} /></AbsoluteFill>;
};
export { life, spr };
