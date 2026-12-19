import { execFileSync as run } from "node:child_process";
import { writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { score } from "../lib/sound.mjs";
const [id] = process.argv.slice(2);
if (!["Aureus", "Nexus"].includes(id)) throw Error("Choose Aureus or Nexus");
const stem = id.toLowerCase(),
  sec = id === "Aureus" ? 15 : 30;
mkdirSync("media/input", { recursive: true });
copyFileSync("public/aureus.webp", "media/input/aureus.webp");
writeFileSync(
  "media/" + stem + ".wav",
  score(sec, sec === 15 ? 98 : 130.81, sec === 15 ? 1.25 : 0.625),
);
run(
  "node_modules/.bin/remotion",
  [
    "render",
    "films/index.jsx",
    id,
    "media/" + stem + ".mp4",
    "--public-dir=media/input",
    "--concurrency=3",
    "--crf=21",
    "--browser-executable=" + (process.env.CHROME_BIN || "/usr/bin/chromium"),
    "--log=warn",
  ],
  { timeout: 600000, stdio: "inherit" },
);
run(
  "ffmpeg",
  [
    "-v",
    "error",
    "-y",
    "-i",
    "media/" + stem + ".mp4",
    "-i",
    "media/" + stem + ".wav",
    "-c:v",
    "libx264",
    "-threads",
    "4",
    "-crf",
    "25",
    "-preset",
    "medium",
    "-c:a",
    "aac",
    "-b:a",
    "96k",
    "-movflags",
    "+faststart",
    "public/" + stem + ".mp4",
  ],
  { timeout: 50000 },
);
