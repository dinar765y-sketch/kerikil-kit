// Render komposisi RelKerikil ("Kenapa Rel Kereta Dialasi Batu Kerikil?", 1845 frame
// @30fps, 1080x1920) ke JPEG frames dengan @remotion/renderer renderFrames.
// Proyek standalone Remotion + Three.js (bukan animated-shorts-kit engine):
// tidak ada VIDEO env / alias @story — komposisi selalu "RelKerikil".
//
// Usage: node scripts/render-frames-kerikil.mjs <outDir> <frameRange> [scale]
//   frameRange: "start-end" inklusif, mis. "513-531" (test, shot 9 amblas)
//   atau "0-153" (chunk c01). scale: 1 = 1080x1920.
// Chromium: headless-shell via `npx remotion browser ensure`; gl swangle
// (SwiftShader) + enable-unsafe-swiftshader — TERBUKTI lokal: --gl=angle
// gagal "Error creating WebGL context", swangle berhasil merender still.
// Google Fonts (Montserrat) dimuat runtime oleh @remotion/google-fonts;
// di runner GitHub internet normal, font termuat. Di VM lokal yang pakai
// proxy egress MITM, Chromium gagal SSL — itu masalah lokal, bukan kit.
import fs from "node:fs";
import path from "node:path";
import { globSync } from "node:fs";
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition } from "@remotion/renderer";

const remTmp = process.env.REMOTION_TMP || path.resolve("remotion-tmp");
fs.mkdirSync(remTmp, { recursive: true });
process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP = remTmp;

const outDir = path.resolve(process.argv[2] || "out/kit/frames");
const frameRange = process.argv[3] ? process.argv[3].split("-").map(Number) : undefined;
const scale = process.argv[4] ? Number(process.argv[4]) : 1;
fs.mkdirSync(outDir, { recursive: true });

const browserExecutable =
  process.env.CHROME_EXECUTABLE ||
  globSync("node_modules/.remotion/chrome-headless-shell/**/chrome-headless-shell")[0];
if (!browserExecutable) {
  console.error("no chrome-headless-shell found: run `npx remotion browser ensure` or set CHROME_EXECUTABLE");
  process.exit(1);
}
console.log("browser:", browserExecutable);

// swangle (CPU) + disable-dev-shm-usage: runner Actions punya /dev/shm kecil.
const chromiumOptions = {
  gl: "swangle",
  flags: { "enable-unsafe-swiftshader": true, "disable-dev-shm-usage": true },
};

console.log("Bundling...");
const serveUrl = await bundle({
  entryPoint: path.resolve("src/index.ts"),
  publicDir: path.resolve("public"),
});

console.log("Selecting composition RelKerikil...");
const composition = await selectComposition({
  serveUrl,
  id: "RelKerikil",
  browserExecutable,
  chromiumOptions,
});
console.log(
  "composition:",
  composition.id,
  composition.width + "x" + composition.height,
  composition.durationInFrames + "f @" + composition.fps + "fps",
  "scale:",
  scale,
  "-> output:",
  Math.round(composition.width * scale) + "x" + Math.round(composition.height * scale),
);
if (composition.durationInFrames !== 1845) {
  console.error(`UNEXPECTED total frames: ${composition.durationInFrames} (expected 1845)`);
  process.exit(1);
}

const t0 = Date.now();
console.log(`Rendering frames ${frameRange ? frameRange[0] + ".." + frameRange[1] : "all"} -> ${outDir} ...`);
await renderFrames({
  composition,
  serveUrl,
  outputDir: outDir,
  imageFormat: "jpeg",
  jpegQuality: 85,
  scale,
  concurrency: 2,
  frameRange,
  browserExecutable,
  chromiumOptions,
  onFrameUpdate: (f) => {
    if (f % 25 === 0) console.log(`  frame ${f} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
  },
});
console.log(`Done in ${((Date.now() - t0) / 1000).toFixed(0)}s -> ${outDir}`);
