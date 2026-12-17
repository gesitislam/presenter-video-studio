#!/usr/bin/env node
/**
 * Termux / proot Ubuntu renderer for Presenter Video Studio.
 *
 * From the repository root:
 *   node Termux.js
 *
 * Audio:
 *   Put the TTS file at public/audio/kabel-bawah-laut.mp3
 *   or run: node Termux.js --audio public/audio/nama-file.mp3
 *
 * Visual-only preview (no narration):
 *   node Termux.js --silent
 *
 * Optional custom Chromium:
 *   REMOTION_BROWSER_EXECUTABLE=/usr/bin/chromium node Termux.js
 */
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = __dirname;
const args = process.argv.slice(2);
const audioFlag = args.indexOf("--audio");
const silent = args.includes("--silent");
const audioPath = audioFlag >= 0 ? args[audioFlag + 1] : "public/audio/kabel-bawah-laut.mp3";
const output = path.join(ROOT, "out", "internet-kabel-bawah-laut-149s.mp4");

function run(command, commandArgs) {
  console.log("\n$ " + command + " " + commandArgs.join(" "));
  const result = spawnSync(command, commandArgs, {
    cwd: ROOT,
    stdio: "inherit",
    env: process.env,
  });
  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status || 1);
}

if (!fs.existsSync(path.join(ROOT, "package.json"))) {
  console.error("ERROR: Jalankan script ini dari folder repository presenter-video-studio.");
  process.exit(1);
}

// Native Android is not a supported Remotion browser target. Use Ubuntu inside proot-distro.
if (process.platform === "android") {
  console.error("Remotion membutuhkan Chrome Headless Shell yang tidak berjalan langsung di Node native Android.");
  console.error("Gunakan Ubuntu melalui proot-distro di Termux, lalu jalankan: node Termux.js");
  console.error("Di Ubuntu proot, pasang Node.js, npm, FFmpeg, dan library Chromium terlebih dahulu.");
  process.exit(1);
}

if (!fs.existsSync(path.join(ROOT, "public", "character", "male-presenter", "model-sheet.png"))) {
  console.error("ERROR: Aset presenter pria tidak ditemukan:");
  console.error("public/character/male-presenter/model-sheet.png");
  process.exit(1);
}

const audioAbsolute = audioPath ? path.resolve(ROOT, audioPath) : "";
const audioExists = Boolean(audioAbsolute && fs.existsSync(audioAbsolute));
if (!audioExists && !silent) {
  console.error("AUDIO TTS BELUM DITEMUKAN.");
  console.error("Simpan audio berdurasi 2:29 ke public/audio/kabel-bawah-laut.mp3");
  console.error("Atau jalankan: node Termux.js --audio public/audio/nama-file.mp3");
  console.error("Untuk preview tanpa suara: node Termux.js --silent");
  process.exit(1);
}
if (audioExists && !audioAbsolute.startsWith(path.join(ROOT, "public") + path.sep)) {
  console.error("File audio harus berada di dalam folder public/ agar bisa dibaca Remotion.");
  process.exit(1);
}

if (!fs.existsSync(path.join(ROOT, "node_modules", "@remotion", "cli"))) {
  console.log("Dependensi belum tersedia. Menjalankan npm install...");
  run("npm", ["install"]);
}

fs.mkdirSync(path.dirname(output), { recursive: true });

const browser = process.env.REMOTION_BROWSER_EXECUTABLE;
if (!browser) {
  // Download/verify the matching Remotion browser before the long render.
  run("npx", ["remotion", "browser", "ensure"]);
}

const renderArgs = [
  "remotion", "render", "src/index.ts", "UnderseaCableDocumentary",
  "out/internet-kabel-bawah-laut-149s.mp4",
  "--codec", "h264",
  "--crf", "18",
  "--pixel-format", "yuv420p",
  "--concurrency", "2",
];

if (audioExists) {
  const relativeAudio = path.relative(path.join(ROOT, "public"), audioAbsolute).split(path.sep).join("/");
  renderArgs.push("--props", JSON.stringify({ audioFile: relativeAudio }));
  console.log("Audio narasi: " + audioPath);
} else {
  console.warn("MODE PREVIEW: video dirender tanpa audio narasi.");
}
if (browser) renderArgs.push("--browser-executable", browser);

console.log("\nRender: 1080x1920 • 30 FPS • 149 detik • 4.470 frame");
run("npx", renderArgs);
console.log("\nSelesai. File video: " + output);
