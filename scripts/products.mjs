import { mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
mkdirSync("media", { recursive: true });
execFileSync(
  "blender",
  [
    "-b",
    "--factory-startup",
    "-t",
    "3",
    "--python-exit-code",
    "1",
    "-P",
    "scripts/products.py",
  ],
  { timeout: 780000, stdio: "inherit" },
);
for (const product of ["aureus", "velocity"])
  await sharp("media/" + product + ".png")
    .webp({ quality: 92 })
    .toFile("public/" + product + ".webp");
