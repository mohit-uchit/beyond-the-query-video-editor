import React from "react";
import { Composition, Still } from "remotion";
import { Edit, editFrames, Short, StyleCard, StyleChapter, StyleIntro, Thumb } from "./comps";
import { Badge, Mark } from "./brand";
import { STYLES } from "./styles";
import type { EditProps, ShortProps, ThumbProps } from "./types";

const demo: EditProps = {
  style: "classic", duration: 24,
  intro: { title: "Deploy an ML model to *Kubernetes*", subtitle: "FastAPI, Docker and GitHub Actions" },
  outro: { title: "Thanks for *watching*", cta: "Which check would you add before the next release? Tell me in the comments." },
  words: "In this video we build the API test it locally and ship it to Kubernetes with one push".split(" ").map((w, i) => ({ w, s: 1 + i * 0.42, e: 1.36 + i * 0.42 })),
  chapters: [{ t: 9, title: "Test the *API* locally" }],
  lowerThirds: [{ t: 2, title: "Beyond the *Query*", subtitle: "Data, Engineering, AI" }],
  callouts: [{ t: 13, text: "Health check passes", x: 0.36, y: 0.79 }],
  zooms: [{ t: 15.5, dur: 4, x: 0.45, y: 0.82, scale: 1.7 }],
  highlights: [{ t: 20, dur: 3, x: 0.2, y: 0.05, w: 0.78, h: 0.55, label: "main.py" }],
  progress: true,
};

export const Root = () => <>
  <Composition id="Edit" component={Edit as any} width={1920} height={1080} fps={30} durationInFrames={editFrames(demo)} defaultProps={demo}
    calculateMetadata={({ props }) => ({ durationInFrames: editFrames(props as EditProps) })} />
  <Composition id="Short" component={Short as any} width={1080} height={1920} fps={30} durationInFrames={30 * 30}
    defaultProps={{ ...demo, from: 0, to: 24, hook: "Ship an ML API to *Kubernetes* in one push", style: "bold" } as ShortProps}
    calculateMetadata={({ props }) => { const p = props as ShortProps; return { durationInFrames: Math.round((p.to - p.from) * 30) }; }} />
  <Still id="Thumb" component={Thumb as any} width={1280} height={720} defaultProps={{ style: "classic", title: "Deploy to *GKE* in one push", kicker: "FASTAPI · DOCKER · K8S" } as ThumbProps} />
  <Still id="Logo-on-light" component={() => <div style={{ padding: 40 }}><Mark w={1120} id="l1" /></div>} width={1200} height={680} />
  <Still id="Logo-on-dark" component={() => <div style={{ padding: 40, background: "#0E0B3D", width: "100%", height: "100%" }}><Mark w={1120} ink="#FFFFFF" id="l2" /></div>} width={1200} height={680} />
  <Still id="Badge" component={() => <Badge size={1000} />} width={1000} height={1000} />
  {Object.keys(STYLES).map((k) => <Still key={k} id={`Style-${k}`} component={StyleCard as any} width={1920} height={1080} defaultProps={{ style: k }} />)}
  {Object.keys(STYLES).map((k) => <Still key={"i" + k} id={`Intro-${k}`} component={StyleIntro as any} width={1920} height={1080} defaultProps={{ style: k }} />)}
  {Object.keys(STYLES).map((k) => <Still key={"c" + k} id={`Chapter-${k}`} component={StyleChapter as any} width={1920} height={1080} defaultProps={{ style: k }} />)}
</>;
