import { Config } from "@remotion/cli/config";
Config.setEntryPoint("src/index.ts");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
// If the bundled headless browser fails on your machine, point Remotion at an installed Chrome:
if (process.env.BTQ_CHROME) Config.setBrowserExecutable(process.env.BTQ_CHROME);
