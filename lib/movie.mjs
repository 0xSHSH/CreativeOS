import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";
import { esc, validate } from "./projects.mjs";
import { score } from "./sound.mjs";
let busy = false;
const recent = new Map();
export async function movie(input, owner) {
  const p = validate(input);
  const now = Date.now();
  for (const [key, end] of recent) if (end <= now) recent.delete(key);
  if (busy || recent.has(owner)) throw Error("Busy");
  busy = true;
  recent.set(owner, now + 30000);
  let cwd;
  try {
    cwd = await mkdtemp(join(tmpdir(), "creative-"));
    const fps = 6;
    await writeFile(
      join(cwd, "score.wav"),
      score(p.duration, 110, 60 / p.tempo),
    );
    for (let i = 0; i < p.duration * fps; i++) {
      const t = (i / (p.duration * fps)) * 3,
        k = Math.floor(t),
        z = t - k,
        line = p.scenes[k];
      const frame = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">
   <rect width="640" height="360" fill="#100d1b"/>
   <g fill="none" stroke="${p.color}" opacity=".53" transform="rotate(${t * 92} 485 180)">${Array.from({ length: 22 }, (_, n) => `<ellipse cx="485" cy="180" rx="173" ry="${63 + n * 3}" transform="rotate(${n * 8} 485 180)"/>`).join("")}</g>
   <text x="33" y="55" font-size="15" font-family="sans-serif" fill="${p.color}">0${k + 1} / 03</text>
   <text x="32" y="${195 + 28 * (1 - z) ** 7}" font-size="${Math.min(54, 490 / line.length)}" font-weight="bold" font-family="sans-serif" stroke="#100d1b" stroke-width="2" paint-order="stroke" fill="white">${esc(line)}</text>
   <rect y="355" height="5" width="${(640 * t) / 3}" fill="${p.color}"/></svg>`;
      await sharp(Buffer.from(frame))
        .png({ compressionLevel: 1 })
        .toFile(join(cwd, i + ".png"));
    }
    const bin = join(
      process.cwd(),
      "node_modules",
      "@remotion",
      "compositor-linux-x64-gnu",
      "ffmpeg",
    );
    await promisify(execFile)(
      bin,
      [
        "-v",
        "error",
        "-framerate",
        "6",
        "-i",
        "%d.png",
        "-i",
        "score.wav",
        "-threads",
        "2",
        "-c:v",
        "libx264",
        "-pix_fmt",
        "yuv420p",
        "-preset",
        "veryfast",
        "-c:a",
        "aac",
        "-movflags",
        "+faststart",
        "film.mp4",
      ],
      { cwd, timeout: 19000 },
    );
    return await readFile(join(cwd, "film.mp4"));
  } finally {
    busy = false;
    if (cwd) await rm(cwd, { recursive: true, force: true });
  }
}
