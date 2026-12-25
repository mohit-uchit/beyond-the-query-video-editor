import { loadFont as inter } from "@remotion/google-fonts/Inter";
import { loadFont as grotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as jet } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as fraunces } from "@remotion/google-fonts/Fraunces";
import { loadFont as archivo } from "@remotion/google-fonts/ArchivoBlack";
import { BLUE, GOLD, GREEN, INK, PAPER, RED, VIOLET } from "../brand";

// Open-licence fonts (SIL OFL), fetched from Google Fonts at render time.
const FONT = {
  inter: inter("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] }).fontFamily,
  grotesk: grotesk("normal", { weights: ["400", "500", "700"], subsets: ["latin"] }).fontFamily,
  mono: jet("normal", { weights: ["400", "500", "700"], subsets: ["latin"] }).fontFamily,
  serif: fraunces("normal", { weights: ["400", "600", "800"], subsets: ["latin"] }).fontFamily,
  heavy: archivo("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily,
};

export type CaptionMode = "karaoke" | "pop" | "line" | "off";
export type CardKind = "rise" | "glow" | "type" | "glass" | "fade" | "slab" | "rule" | "neon";
export type Style = {
  id: string; label: string; blurb: string;
  bg: string; bgImage?: string; surface: string; text: string; muted: string;
  accent: string; accent2: string; onAccent: string;
  font: string; display: string; mono: string; displayWeight: number; tracking: string;
  radius: number; shadow: string; card: CardKind; captions: CaptionMode; dark: boolean;
  music: "focus" | "drive" | "calm" | "bright";
};

const base = { font: FONT.inter, display: FONT.inter, mono: FONT.mono, displayWeight: 800, tracking: "-0.032em", radius: 18 };
const soft = "0 2px 3px rgba(14,11,61,.10), 0 34px 60px -26px rgba(14,11,61,.45)";

export const STYLES: Record<string, Style> = {
  classic: { ...base, id: "classic", label: "BTQ Classic", blurb: "The channel's house look: paper white, ink type, violet accent. Words rise from behind a line.", bg: PAPER, surface: "#FFFFFF", text: INK, muted: "#5B5880", accent: VIOLET, accent2: BLUE, onAccent: "#FFFFFF", shadow: soft, card: "rise", captions: "karaoke", dark: false, music: "focus" },
  midnight: { ...base, id: "midnight", label: "BTQ Midnight", blurb: "Deep ink background with a violet-to-blue glow. Good for night-mode and AI topics.", bg: INK, bgImage: "radial-gradient(ellipse 80% 70% at 70% 20%, rgba(106,31,224,.45), transparent 60%), radial-gradient(ellipse 60% 60% at 10% 90%, rgba(31,91,240,.35), transparent 60%)", surface: "#17142F", text: "#F1EFFA", muted: "#A9A5CC", accent: "#A277FF", accent2: "#3FA0FF", onAccent: "#0E0B3D", shadow: "0 30px 80px -20px rgba(0,0,0,.6)", card: "glow", captions: "karaoke", dark: true, music: "focus" },
  terminal: { ...base, id: "terminal", label: "Terminal", blurb: "Near-black, monospace everything, green prompt accent. Titles are typed. Made for CLI and DevOps videos.", bg: "#0B0F0C", surface: "#111813", text: "#D7F5DD", muted: "#7FA88A", accent: "#3BE07A", accent2: GOLD, onAccent: "#0B0F0C", font: FONT.mono, display: FONT.mono, displayWeight: 700, tracking: "-0.01em", radius: 10, shadow: "0 0 0 1px rgba(59,224,122,.25), 0 24px 60px -20px rgba(0,0,0,.8)", card: "type", captions: "line", dark: true, music: "drive" },
  aurora: { ...base, id: "aurora", label: "Aurora", blurb: "Blue-to-violet gradient with frosted glass cards and a warm highlight. Energetic launches and explainers.", bg: BLUE, bgImage: `linear-gradient(135deg, ${BLUE} 0%, ${VIOLET} 60%, #A33BFF 100%)`, surface: "rgba(255,255,255,.14)", text: "#FFFFFF", muted: "rgba(255,255,255,.75)", accent: "#FFD166", accent2: "#7FE3FF", onAccent: INK, font: FONT.grotesk, display: FONT.grotesk, displayWeight: 700, tracking: "-0.03em", radius: 26, shadow: "0 30px 70px -25px rgba(14,11,61,.6)", card: "glass", captions: "pop", dark: true, music: "bright" },
  minimal: { ...base, id: "minimal", label: "Minimal", blurb: "White, black and one accent. Quiet fades, no flourish. For long talks and courses.", bg: "#FFFFFF", surface: "#F4F4F6", text: "#111111", muted: "#6B6B75", accent: BLUE, accent2: "#111111", onAccent: "#FFFFFF", displayWeight: 700, shadow: "0 1px 2px rgba(0,0,0,.08), 0 20px 40px -24px rgba(0,0,0,.35)", radius: 12, card: "fade", captions: "line", dark: false, music: "calm" },
  bold: { ...base, id: "bold", label: "Bold Pop", blurb: "Heavy type on black with yellow highlight boxes, one word at a time. Shorts and hooks.", bg: "#111111", surface: "#1C1C1C", text: "#FFFFFF", muted: "#BDBDBD", accent: "#FFD23F", accent2: "#FF5A5F", onAccent: "#111111", display: FONT.heavy, displayWeight: 400, tracking: "-0.01em", radius: 8, shadow: "0 20px 50px -20px rgba(0,0,0,.8)", card: "slab", captions: "pop", dark: true, music: "drive" },
  editorial: { ...base, id: "editorial", label: "Editorial", blurb: "Cream paper, serif headlines, a red rule. Feels like a magazine. Deep dives and opinion.", bg: "#F4EDE1", surface: "#FBF7F0", text: "#1D1A16", muted: "#6E655A", accent: RED, accent2: "#1D1A16", onAccent: "#FFFFFF", display: FONT.serif, displayWeight: 600, tracking: "-0.02em", radius: 4, shadow: "0 1px 0 rgba(29,26,22,.15), 0 20px 40px -28px rgba(29,26,22,.5)", card: "rule", captions: "line", dark: false, music: "calm" },
  neon: { ...base, id: "neon", label: "Neon", blurb: "Black with cyan and magenta glow. Gaming, hacking and late-night builds.", bg: "#07060D", bgImage: "radial-gradient(ellipse 70% 60% at 80% 10%, rgba(255,43,214,.22), transparent 60%), radial-gradient(ellipse 70% 60% at 10% 100%, rgba(0,229,255,.18), transparent 60%)", surface: "#110F1C", text: "#EDEBFF", muted: "#9B97C2", accent: "#00E5FF", accent2: "#FF2BD6", onAccent: "#07060D", font: FONT.grotesk, display: FONT.grotesk, displayWeight: 700, tracking: "-0.02em", shadow: "0 0 30px rgba(0,229,255,.25)", radius: 14, card: "neon", captions: "karaoke", dark: true, music: "drive" },
};

/** Named accent overrides: any style can take any of these, or a #hex. */
export const ACCENTS: Record<string, string> = {
  violet: VIOLET, blue: BLUE, green: GREEN, gold: GOLD, red: RED, cyan: "#00C2E0", pink: "#FF3E9A", orange: "#FF7A1A", teal: "#14B8A6", yellow: "#FFD23F",
};

export const getStyle = (id = "classic", accent?: string): Style => {
  const s = STYLES[id] ?? STYLES.classic;
  if (!accent) return s;
  const a = ACCENTS[accent] ?? (accent.startsWith("#") ? accent : undefined);
  if (!a) return s;
  // pick readable text for the accent
  const h = a.replace("#", ""), r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return { ...s, accent: a, onAccent: lum > 0.6 ? "#111111" : "#FFFFFF" };
};
export const bgCss = (s: Style) => ({ backgroundColor: s.bg, backgroundImage: s.bgImage });
