import type { CaptionMode } from "./styles";

/** One spoken word, in seconds of the cut video. */
export type Word = { w: string; s: number; e: number };
export type Chapter = { t: number; title: string };
export type LowerThird = { t: number; dur?: number; title: string; subtitle?: string };
export type Callout = { t: number; dur?: number; text: string; x: number; y: number };
export type Zoom = { t: number; dur: number; x: number; y: number; scale?: number };
export type Highlight = { t: number; dur?: number; x: number; y: number; w: number; h: number; label?: string };

/**
 * edit.json: the whole edit, written by the pipeline (words, duration, media) and by Claude
 * (chapters, lower thirds, callouts, zooms, highlights). All times are seconds of the cut video;
 * the engine adds the intro in front.
 */
export type EditProps = {
  style: string;
  accent?: string;
  captions?: CaptionMode;
  /** Cut video in engine/public, e.g. "jobs/my-video/cut.mp4". Leave out to preview on a demo screen. */
  video?: string;
  /** Final mix in engine/public (voice + music + sound effects, mastered). */
  audio?: string;
  duration: number;
  srcWidth?: number;
  srcHeight?: number;
  /** "frame": the recording sits in a rounded frame on the style's background. "full": full-bleed. */
  fit?: "frame" | "full";
  words?: Word[];
  intro?: { title: string; subtitle?: string; dur?: number } | null;
  outro?: { title?: string; cta?: string; dur?: number } | null;
  chapters?: Chapter[];
  lowerThirds?: LowerThird[];
  callouts?: Callout[];
  zooms?: Zoom[];
  highlights?: Highlight[];
  progress?: boolean;
  watermark?: boolean;
};

export type ShortProps = EditProps & {
  /** Window of the cut video to use, in seconds. */
  from: number;
  to: number;
  hook: string;
  /** Horizontal centre of the 9:16 crop, 0..1 of the source width. */
  cropX?: number;
  /** "crop": fill 9:16 by cropping. "stack": full 16:9 video in the middle with big captions around it. */
  layout?: "crop" | "stack";
  cta?: string;
  /** Mastered audio for this window (pipeline: mix --window). */
  shortAudio?: string;
};

export type ThumbProps = { style: string; accent?: string; title: string; highlight?: string; kicker?: string; video?: string; frameAt?: number };

export const INTRO_DEFAULT = 4;
export const OUTRO_DEFAULT = 6;
export const introDur = (p: EditProps) => (p.intro === null ? 0 : p.intro?.dur ?? INTRO_DEFAULT);
export const outroDur = (p: EditProps) => (p.outro === null ? 0 : p.outro?.dur ?? OUTRO_DEFAULT);
