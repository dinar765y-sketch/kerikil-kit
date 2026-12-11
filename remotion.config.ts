import { Config } from "@remotion/cli/config";

// Three.js butuh renderer OpenGL "angle" di Chromium headless.
Config.setChromiumOpenGlRenderer("angle");
// Frame PNG supaya kontur hitam dan caption tajam sebelum dikompres ke video.
Config.setVideoImageFormat("png");
Config.setCodec("h264");
Config.setCrf(14);
Config.setPixelFormat("yuv420p");
Config.setOverwriteOutput(true);
