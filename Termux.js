#!/usr/bin/env node
/**
 * Termux renderer for Presenter Video Studio.
 *
 * Run from the repository root:
 *   node Termux.js
 *
 * Optional:
 *   node Termux.js --audio public/audio/kabel-bawah-laut.mp3
 *   REMOTION_BROWSER_EXECUTABLE=/path/to/chromium node Termux.js
 */
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = __dirname;
const args = process.argv.slice(2);
const audioFlag = args.indexOf("--audio");
const audioPath = audioFlag >= 0 ? args[audioFlag + 1] : "public/audio/kabel-bawah-laut.mp3";
const output = path.join(ROOT, "out", "internet-kabel-bawah-laut-149s.mp4");
const audioExists = Boolean(audioPath && fs.existsSync(path.resolve(ROOT, audioPath)));

function run(command, commandArgs, options = {}) {
  console.log("\n$ " + command + " " + commandArgs.join(" "));
  const result = spawnSync(command, commandArgs, {
    cwd: ROOT,
    stdio: "inherit",
    env: process.env,
    ...options,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}

if (!fs.existsSync(path.join(ROOT, "package.json"))) {
  console.error("ERROR: Jalankan script ini dari dalam folder repository presenter-video-studio.");
  process.exit(1);
}

if (!fs.existsSync(path.join(ROOT, "node_modules", "@remotion", "cli"))) {
  console.log("Dependensi belum tersedia. Menjalankan npm install...");
  run("npm", ["install"]);
}

if (!fs.existsSync(path.join(ROOT, "public", "character", "male-presenter", "model-sheet.png"))) {
  console.error("ERROR: Aset presenter pria tidak ditemukan di public/character/male-presenter/model-sheet.png");
  console.error("Pastikan repository dan aset presenter sudah tersinkron.");
  process.exit(1);
}

fs.mkdirSync(path.dirname(output), { recursive: true });

const renderArgs = [
  "remotion", "render", "src/index.ts", "UnderseaCableDocumentary",
  "out/internet-kabel-bawah-laut-149s.mp4",
  "--codec", "h264",
  "--crf", "18",
  "--pixel-format", "yuv420p",
  "--concurrency", "2",
];

if (audioExists) {
  renderArgs.push("--props", JSON.stringify({ audioFile: path.relative(path.join(ROOT, "public"), path.resolve(ROOT, audioPath)).replace(/\\/g, "/") }));
  console.log("Audio narasi ditemukan: " + audioPath);
} else {
  console.warn("\nPERHATIAN: Audio narasi belum ditemukan.");
  console.warn("Video tetap dirender selama 149 detik, tetapi tanpa suara.");
  console.warn("Letakkan audio TTS di public/audio/kabel-bawah-laut.mp3 atau gunakan --audio <path-file>.");
}

const browser = process.env.REMOTION_BROWSER_EXECUTABLE;
if (browser) renderArgs.push("--browser-executable", browser);

console.log("\nMulai render 1080x1920 • 30 FPS • 149 detik • 4.470 frame");
run("npx", renderArgs);

console.log("\nSelesai. File video: " + output);
