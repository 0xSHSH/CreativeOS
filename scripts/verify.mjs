import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import sharp from "sharp";
for (const [id, duration] of [
  ["aureus", 15],
  ["nexus", 30],
]) {
  const path = "public/" + id + ".mp4";
  const { streams, format } = JSON.parse(
    execFileSync("ffprobe", [
      "-v",
      "error",
      "-show_streams",
      "-show_format",
      "-of",
      "json",
      path,
    ]),
  );
  const v = streams.find((s) => s.codec_type === "video");
  assert.deepEqual(
    [v.width, v.height, v.codec_name, +v.nb_frames],
    [1280, 720, "h264", 24 * duration],
  );
  assert.ok(Math.abs(+format.duration - duration) < 0.06);
  assert.ok(
    streams.some((s) => s.codec_name === "aac" && +s.duration > duration - 0.1),
  );
  execFileSync(
    "ffmpeg",
    ["-v", "error", "-xerror", "-i", path, "-f", "null", "-"],
    { timeout: 50000 },
  );
  console.log(id, v.nb_frames, format.duration, "H.264 + AAC decoded");
}
const glb = readFileSync("public/velocity.glb");
assert.equal(glb.toString("ascii", 0, 4), "glTF");
assert.equal(glb.readUInt32LE(4), 2);
assert.equal(glb.readUInt32LE(8), glb.length);
const model = JSON.parse(glb.toString("utf8", 20, 20 + glb.readUInt32LE(12)));
assert.ok(
  model.meshes.length > 5 && model.materials.some((m) => m.name === "Flame"),
);
for (const id of ["aureus", "velocity"])
  assert.ok((await sharp("public/" + id + ".webp").stats()).entropy > 1);
console.log("GLB meshes", model.meshes.length, "and two WebP covers verified");
