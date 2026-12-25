// Renders the README previews: docs/styles/<style>-{frame,intro,chapter}.png and a thumbnail per style.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const browserExecutable = process.env.BTQ_CHROME || undefined;
const only = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const styles = ["classic", "midnight", "terminal", "aurora", "minimal", "bold", "editorial", "neon"].filter((s) => !only.length || only.includes(s));
for (const s of styles) for (const [id, suffix] of [[`Style-${s}`, "frame"], [`Intro-${s}`, "intro"], [`Chapter-${s}`, "chapter"]]) {
  const composition = await selectComposition({ serveUrl, id, browserExecutable });
  const output = path.resolve(`../docs/styles/${s}-${suffix}.png`);
  await renderStill({ serveUrl, composition, output, browserExecutable, imageFormat: "png", scale: 0.5 });
  console.log("ok", output);
}
