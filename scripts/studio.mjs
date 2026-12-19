import { createProject, validate, artwork, website } from "../lib/projects.mjs";
import { score } from "../lib/sound.mjs";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import sharp from "sharp";
const dir = "media/kit/";
mkdirSync(dir, { recursive: true });
const put = (file, data) => writeFileSync(dir + file, data);
const json = (file, data) => put(file + ".json", JSON.stringify(data, null, 2));
const project = validate(
  createProject(
    process.argv[2] ||
      'A gold campaign for "Solar" with soft light and modern typography',
    "Video",
    "campaign",
  ),
);
json("project", project);
json(
  "storyboard",
  project.scenes.map((caption, i) => ({
    caption,
    start: (i * project.duration) / 3,
    end: ((i + 1) * project.duration) / 3,
  })),
);
const lock = JSON.parse(readFileSync("package-lock.json"));
json(
  "review",
  Object.entries(lock.packages)
    .filter(([path]) => path)
    .map(([path, p]) => ({
      path,
      version: p.version,
      license: p.license || "Review required",
      hasInstallScript: !!p.hasInstallScript,
    })),
);
put("poster.svg", artwork(project));
put("motion.svg", artwork(project, true));
await sharp(Buffer.from(artwork(project)))
  .png()
  .toFile(dir + "poster.png");
put("score.wav", score(project.duration, 110, 60 / project.tempo));
put("index.html", website(project));
put("game.html", website(project, true));
console.log("Created kit in", dir);
