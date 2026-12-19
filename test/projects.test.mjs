import test from "node:test";
import assert from "node:assert/strict";
import { createProject } from "../lib/projects.mjs";
test("creates brief", () =>
  assert.equal(createProject(" hello ", "Video", "1").brief, "hello"));
test("rejects invalid brief", () =>
  assert.throws(() => createProject(" ", "Video", "1")));
test("rejects invalid kind", () =>
  assert.throws(() => createProject("hello", "other", "1")));

import {
  validate,
  artwork,
  website,
  parseWorkspace,
} from "../lib/projects.mjs";
import { score } from "../lib/sound.mjs";
const p = createProject(
  'Design "Blink" in orange for 45 seconds',
  "Motion",
  "001",
);
test("extracts brief controls, bounds length and serializes safely", () => {
  assert.deepEqual([p.title, p.color, p.duration], ["Blink", "#ff805a", 30]);
  assert.deepEqual(
    validate(JSON.parse(JSON.stringify({ ...p, extra: true }))),
    p,
  );
});
test("rejects invalid render parameters", () => {
  for (const change of [
    { tempo: 1 },
    { duration: 31 },
    { duration: 1.1 },
    { color: "black" },
    { scenes: ["hi"] },
    { title: " " },
    { id: "a/b" },
  ])
    assert.throws(() => validate({ ...p, ...change }));
});
test("bounds saved workspaces and rejects duplicate keys", () => {
  for (const items of [[p, p], Array(31).fill(p)])
    assert.throws(() => parseWorkspace({ projects: items, history: [] }));
  assert.deepEqual(parseWorkspace({ projects: [p], history: [] }).projects, [
    p,
  ]);
});
test("XML and HTML encode captions and generate animations", () => {
  const custom = { ...p, scenes: ["</text><script>bad", "two", "three"] };
  for (const out of [
    website(custom),
    website(custom, true),
    artwork(custom, true),
  ])
    assert.ok(!out.includes("<script>bad"));
  assert.match(artwork(p, true), /animateTransform/);
});
test("WAV has mono samples for the full duration", () => {
  const wav = Buffer.from(score(3));
  assert.equal(wav.readUInt32LE(40), 3 * 24000 * 2);
  assert.ok(wav.subarray(45).some((x) => x !== 0));
});
