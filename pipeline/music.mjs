// Original, synthesized music beds for the editor. No samples, no third-party audio: every note is
// generated here, deterministically, so the output is free of copyright claims (CC0, see LICENSE-ASSETS.md).
//   node pipeline/music.mjs            -> assets/music/{focus,drive,calm,bright}.wav + .mp3 (the pipeline reads the mp3)
//   node pipeline/music.mjs focus      -> one mood
import { writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "music");
const SR = 48000;
const db = (d) => Math.pow(10, d / 20);
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
let seed = 0x5eed;
const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 * 2 - 1; };
const buf = (s) => new Float32Array(Math.round(s * SR));
function svf() {
  let a = 0, b = 0;
  return (x, fc, q = 0.707, mode = "lp") => {
    const g = Math.tan(Math.PI * clamp(fc, 20, SR * 0.45) / SR), k = 1 / q, a1 = 1 / (1 + g * (g + k)), a2 = g * a1, a3 = g * a2;
    const v3 = x - b, v1 = a1 * a + a2 * v3, v2 = b + a2 * a + a3 * v3; a = 2 * v1 - a; b = 2 * v2 - b;
    return mode === "lp" ? v2 : mode === "bp" ? v1 : x - k * v1 - v2;
  };
}
const blep = (t, dt) => (t < dt ? ((t /= dt), t + t - t * t - 1) : t > 1 - dt ? ((t = (t - 1) / dt), t * t + t + t + 1) : 0);

// ── instruments ──
const kick = ({ hard = 1, dec = 7, f0 = 46 } = {}) => { const b = buf(0.5); let ph = 0; for (let i = 0; i < b.length; i++) { const t = i / SR; ph += (f0 + 120 * hard * Math.exp(-t * 30)) / SR; b[i] = Math.tanh(1.6 * Math.sin(2 * Math.PI * ph) * Math.exp(-t * dec) + rnd() * 0.2 * hard * Math.exp(-t * 400)); } return b; };
const hat = ({ dec = 55, tone = 7000 } = {}) => { const b = buf(0.15), f = svf(); for (let i = 0; i < b.length; i++) b[i] = f(rnd(), tone, 0.8, "hp") * Math.exp(-(i / SR) * dec) * 0.6; return b; };
const shaker = () => { const b = buf(0.12), f = svf(); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = f(rnd(), 6000, 1.2, "bp") * Math.min(1, t / 0.02) * Math.exp(-t * 40) * 0.6; } return b; };
const clap = () => { const b = buf(0.35), f = svf(); for (let i = 0; i < b.length; i++) { const t = i / SR, e = [0, 0.011, 0.022].reduce((a, o) => a + (t >= o ? Math.exp(-(t - o) * (o < 0.02 ? 180 : 16)) : 0), 0); b[i] = f(rnd(), 1400, 1.2, "bp") * e * 1.3; } return b; };
const rim = () => { const b = buf(0.1); for (let i = 0; i < b.length; i++) { const t = i / SR; b[i] = (Math.sin(2 * Math.PI * 1700 * t) * 0.6 + rnd() * 0.4) * Math.exp(-t * 90) * 0.5; } return b; };
function bass(m, dur, cut = 260) { const b = buf(dur + 0.05), f = svf(), fr = mtof(m); let ph = 0, ps = 0; for (let i = 0; i < b.length; i++) { const t = i / SR, dt = fr / SR; ph += dt; if (ph >= 1) ph -= 1; ps += fr / 2 / SR; const env = Math.min(1, t / 0.005) * (t < dur ? 1 : Math.exp(-(t - dur) * 50)); b[i] = (f(2 * ph - 1 - blep(ph, dt), cut + 400 * Math.exp(-t * 12), 1) * 0.6 + Math.sin(2 * Math.PI * ps * 2) * 0.55) * env; } return b; }
function pad(notes, dur, { cut = 900, atk = 0.4, rel = 1.2 } = {}) {
  const n = Math.round((dur + rel) * SR), L = new Float32Array(n), R = new Float32Array(n);
  notes.forEach((m, ni) => [[-8, L], [0, null], [8, R]].forEach(([c, side], vi) => {
    const dt = mtof(m) * Math.pow(2, c / 1200) / SR, fl = svf(); let ph = (ni * 0.37 + vi * 0.21) % 1;
    for (let i = 0; i < n; i++) { const t = i / SR; ph += dt; if (ph >= 1) ph -= 1; const env = Math.min(1, t / atk) * (t < dur ? 1 : Math.exp(-(t - dur) * 4 / rel)); const v = fl(2 * ph - 1 - blep(ph, dt), cut * (1 + 0.15 * Math.sin(t * 1.3 + ni)), 0.9) * env * 0.1; if (side === L) L[i] += v; else if (side === R) R[i] += v; else { L[i] += v * 0.7; R[i] += v * 0.7; } }
  }));
  return { L, R };
}
function pluck(m, { dec = 0.996, bright = 0.5, dur = 1.1 } = {}) { const P = Math.max(2, Math.round(SR / mtof(m))), line = new Float32Array(P), b = buf(dur); for (let i = 0; i < P; i++) line[i] = rnd(); let idx = 0, last = 0; for (let i = 0; i < b.length; i++) { const cur = line[idx], nx = line[(idx + 1) % P]; line[idx] = (cur * (0.5 + bright * 0.5) + nx * (0.5 - bright * 0.5)) * dec; idx = (idx + 1) % P; last = last * 0.3 + cur * 0.7; b[i] = last * 0.5; } return b; }
function bell(m, { dur = 2.8, amp = 0.4 } = {}) { const b = buf(dur), fr = mtof(m); for (let i = 0; i < b.length; i++) { const t = i / SR, I = 2 * Math.exp(-t * 3); b[i] = Math.sin(2 * Math.PI * fr * t + I * Math.sin(2 * Math.PI * fr * 3.5 * t)) * Math.min(1, t / 0.004) * Math.exp(-t * 2) * amp; } return b; }
function keys(m, dur) { const b = buf(dur + 0.6), fr = mtof(m); for (let i = 0; i < b.length; i++) { const t = i / SR, env = Math.min(1, t / 0.006) * Math.exp(-t * 1.4) * (t < dur ? 1 : Math.exp(-(t - dur) * 8)); b[i] = (Math.sin(2 * Math.PI * fr * t) + 0.35 * Math.sin(4 * Math.PI * fr * t) * Math.exp(-t * 3) + 0.1 * Math.sin(6 * Math.PI * fr * t)) * env * 0.35; } return b; }

function reverb(src, N, { room = 0.84, damp = 0.3 } = {}) {
  const out = { L: new Float32Array(N), R: new Float32Array(N) };
  for (const [side, sp] of [["L", 0], ["R", 23]]) {
    const x = src[side], y = out[side];
    for (const d0 of [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617]) { const d = Math.round(d0 * SR / 44100) + sp, line = new Float32Array(d); let idx = 0, f = 0; for (let i = 0; i < N; i++) { const o = line[idx]; f = o * (1 - damp) + f * damp; line[idx] = x[i] * 0.015 + f * room; idx = (idx + 1) % d; y[i] += o; } }
    for (const d0 of [556, 441, 341, 225]) { const d = Math.round(d0 * SR / 44100) + sp, line = new Float32Array(d); let idx = 0; for (let i = 0; i < N; i++) { const bo = line[idx], v = y[i]; line[idx] = v + bo * 0.5; y[i] = bo - v; idx = (idx + 1) % d; } }
  }
  return out;
}

// ── a song: chords × bars, arranged intro → full, loopable ──
const MOODS = {
  focus: { bpm: 88, chords: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]], drums: "soft", lead: "pluck8", cut: 1100 },
  drive: { bpm: 118, chords: [[50, 57, 62, 65], [46, 53, 58, 62], [53, 57, 60, 65], [48, 55, 60, 64]], drums: "four", lead: "pluck16", cut: 1600 },
  calm: { bpm: 72, chords: [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 57]], drums: "none", lead: "bell", cut: 800 },
  bright: { bpm: 108, chords: [[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57]], drums: "pop", lead: "keys", cut: 1800 },
};

function build(name) {
  const M = MOODS[name]; seed = 0x5eed + name.length * 977;
  const beat = 60 / M.bpm, bar = beat * 4, BARS = 16, DUR = BARS * bar, N = Math.round((DUR + 2) * SR);
  const mus = { L: new Float32Array(N), R: new Float32Array(N) }, send = { L: new Float32Array(N), R: new Float32Array(N) };
  const put = (b, t, gain = 0, pan = 0, sendAmt = 0) => {
    const L = b.L || b, R = b.R || b, g = db(gain), gl = g * Math.cos((pan + 1) * Math.PI / 4) * Math.SQRT2, gr = g * Math.sin((pan + 1) * Math.PI / 4) * Math.SQRT2, o = Math.round(t * SR);
    for (let i = 0; i < L.length; i++) { const j = (o + i) % N; const a = L[i] * gl, c = R[i] * gr; mus.L[j] += a; mus.R[j] += c; if (sendAmt) { send.L[j] += a * sendAmt; send.R[j] += c * sendAmt; } }
  };
  for (let b = 0; b < BARS; b++) {
    const t0 = b * bar, ch = M.chords[b % 4], full = b >= 4, lift = b >= 8 ? 1 : 0;
    put(pad(ch, bar, { cut: M.cut * (full ? 1 : 0.6), atk: b === 0 ? 1.5 : 0.25 }), t0, -6, 0, 0.35);
    // bass
    if (full || name === "calm") for (let q = 0; q < 4; q++) if (name !== "calm" || q === 0) put(bass(ch[0] - 12, name === "calm" ? bar * 0.9 : beat * 0.6, name === "drive" ? 320 : 220), t0 + q * beat + (name === "drive" ? beat / 2 : 0), name === "calm" ? -14 : -10);
    // lead
    const arp = [0, 1, 2, 3, 2, 1, 2, 3].map((k) => ch[k] + 12);
    if (M.lead === "pluck8") for (let s = 0; s < 8; s++) put(pluck(arp[s], { bright: 0.35 }), t0 + s * beat / 2, (full ? -13 : -16) + (s % 4 ? 0 : 2), Math.sin(s * 1.3) * 0.4, 0.3);
    if (M.lead === "pluck16") for (let s = 0; s < 16; s++) put(pluck(arp[s % 8] + (s % 8 > 5 ? 12 : 0), { bright: 0.45, dur: 0.6 }), t0 + s * beat / 4, (full ? -15 : -18) + (s % 4 ? 0 : 2), Math.sin(s * 1.7) * 0.5, 0.25);
    if (M.lead === "bell" && (b % 2 === 0 || lift)) [0, 1.5, 2.5].forEach((q, k) => put(bell(arp[(b + k * 2) % 8] + 12), t0 + q * beat, -17, (k - 1) * 0.5, 0.6));
    if (M.lead === "keys") [0, 1.5, 2, 3].forEach((q, k) => ch.slice(1).forEach((m, i) => put(keys(m + 12, beat * 0.4), t0 + q * beat, -16 + (k ? -2 : 0), (i - 1) * 0.3, 0.2)));
    // drums
    for (let q = 0; q < 4 && full; q++) {
      const t = t0 + q * beat;
      if (M.drums === "soft") { if (q % 2 === 0) put(kick({ hard: 0.6, dec: 9 }), t, -8); put(hat({ dec: 70 }), t + beat / 2, -24, 0.2); if (q % 2) put(rim(), t, -20, -0.2, 0.2); }
      if (M.drums === "four") { put(kick(), t, -5); put(hat({ dec: 30, tone: 8000 }), t + beat / 2, -18, 0.15); put(hat(), t + beat / 4, -27, -0.25); put(hat(), t + beat * 0.75, -27, -0.25); if (q % 2) put(clap(), t, -11, 0, 0.3); }
      if (M.drums === "pop") { if (q === 0 || q === 2) put(kick({ hard: 0.9 }), t, -6); if (q % 2) put(clap(), t, -10, 0, 0.3); put(shaker(), t + beat / 2, -21, 0.3); put(shaker(), t, -25, -0.3); }
    }
  }
  const verb = reverb(send, N);
  const L = new Float32Array(N), R = new Float32Array(N); let pk = 0;
  for (let i = 0; i < N; i++) { L[i] = mus.L[i] + verb.L[i] * 0.9; R[i] = mus.R[i] + verb.R[i] * 0.9; pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); }
  // fold the reverb tail back to the start so the file loops seamlessly, then trim to exact bars
  const n = Math.round(DUR * SR); for (let i = n; i < N; i++) { L[i - n] += L[i]; R[i - n] += R[i]; }
  const g = db(-3) / pk, pcm = Buffer.alloc(n * 4);
  for (let i = 0; i < n; i++) { pcm.writeInt16LE(Math.round(clamp(L[i] * g, -1, 1) * 32767), i * 4); pcm.writeInt16LE(Math.round(clamp(R[i] * g, -1, 1) * 32767), i * 4 + 2); }
  const h = Buffer.alloc(44); h.write("RIFF", 0); h.writeUInt32LE(36 + pcm.length, 4); h.write("WAVEfmt ", 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write("data", 36); h.writeUInt32LE(pcm.length, 40);
  mkdirSync(OUT, { recursive: true }); const wav = join(OUT, `${name}.wav`); writeFileSync(wav, Buffer.concat([h, pcm]));
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", wav, "-c:a", "libmp3lame", "-b:a", "192k", join(OUT, `${name}.mp3`)]);
  console.log(`${name}: ${M.bpm} BPM, ${DUR.toFixed(1)} s loop`);
}
const want = process.argv[2]; for (const k of Object.keys(MOODS)) if (!want || want === k) build(k);
